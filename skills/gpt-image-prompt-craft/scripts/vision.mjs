import { createHash, randomInt } from 'node:crypto';
import { copyFile, mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises';
import { basename, extname, join, resolve } from 'node:path';
import sharp from 'sharp';
import { validBox } from './core.mjs';

const limitInputPixels = 50_000_000;
const limitMarkupPixels = 16_777_216;
const open = (file) => sharp(file, { limitInputPixels }).autoOrient().toColourspace('srgb').flatten({ background: '#ffffff' });
const round = (n) => Number(n.toFixed(4));
const zeroGrid = () => Array.from({ length: 6 }, () => Array(6).fill(0));
const pct = (n, d) => round(n / Math.max(1, d));
const hex = (channels) => '#' + channels.map((n) => Math.round(n).toString(16).padStart(2, '0')).join('').toUpperCase();

async function rawImage(file) {
  const { data, info } = await open(file).raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, channels: info.channels };
}

function pixelBox(box, width, height) {
  if (!validBox(box)) throw new Error('Expected normalized [left,top,width,height] within the canvas.');
  const left = Math.min(width - 1, Math.floor(box[0] * width));
  const top = Math.min(height - 1, Math.floor(box[1] * height));
  const right = Math.min(width, Math.ceil((box[0] + box[2]) * width));
  const bottom = Math.min(height, Math.ceil((box[1] + box[3]) * height));
  return { left, top, width: Math.max(1, right - left), height: Math.max(1, bottom - top) };
}

async function orientedSize(file, purpose = 'edit target') {
  const { autoOrient, pages } = await sharp(file, { limitInputPixels }).metadata();
  if ((pages ?? 1) !== 1) throw new Error('Use a single image for the ' + purpose + '.');
  return autoOrient;
}

export async function compareCanvas(canvas, file, tolerancePercent) {
  const actual = await orientedSize(file, 'frame check');
  const plannedCross = canvas.width * actual.height;
  const aspectChange = (actual.width * canvas.height - plannedCross) / plannedCross;
  return {
    design: { width: canvas.width, height: canvas.height },
    actual,
    exactPixels: canvas.width === actual.width && canvas.height === actual.height,
    aspectChangePercent: round(aspectChange * 100),
    tolerancePercent,
    withinTolerance: Math.abs(aspectChange) <= tolerancePercent / 100,
  };
}

export async function detectEdgeBands(file) {
  const { data, width, height, channels } = await rawImage(file);
  const sideSpecs = [
    { side: 'top', first: 0, step: width, across: 1, depth: height, length: width },
    { side: 'right', first: width - 1, step: -1, across: width, depth: width, length: height },
    { side: 'bottom', first: (height - 1) * width, step: -width, across: 1, depth: height, length: width },
    { side: 'left', first: 0, step: 1, across: width, depth: width, length: height },
  ];
  const bands = [];
  for (const { side, first, step, across, depth, length } of sideSpecs) {
    const minimum = Math.max(3, Math.ceil(depth * .005));
    const maximum = Math.floor(depth * .15);
    if (minimum > maximum) continue;

    const toneShare = (distance, tone) => {
      let matches = 0;
      for (let line = 0; line < length; line++) {
        const index = (first + distance * step + line * across) * channels;
        const red = data[index], green = data[index + 1], blue = data[index + 2];
        const matchesTone = tone === 'white'
          ? Math.min(red, green, blue) >= 240
          : Math.max(red, green, blue) <= 18;
        matches += Number(matchesTone);
      }
      return matches / length;
    };

    const tone = toneShare(0, 'white') >= .99 ? 'white' : 'black';
    let pixels = 0;
    while (pixels <= maximum && toneShare(pixels, tone) >= .99) pixels++;
    if (pixels < minimum || pixels > maximum) continue;
    const interiorDistance = Math.min(depth - 1, pixels + Math.max(1, Math.round(depth * .004)));
    const interiorToneShare = toneShare(interiorDistance, tone);
    if (interiorToneShare <= .8) {
      bands.push({ side, tone, pixels, thicknessPercent: round(pixels / depth * 100), interiorToneShare: round(interiorToneShare) });
    }
  }
  return bands;
}

function validatePolygon(polygon, label) {
  if (!Array.isArray(polygon) || polygon.length < 3 || !polygon.every((point) =>
      Array.isArray(point) && point.length === 2 && point.every((n) => Number.isFinite(n) && n >= 0 && n <= 1))) {
    throw new Error(label + ' needs at least three normalized [x,y] points.');
  }
  const doubledArea = polygon.reduce((sum, [x, y], index) => {
    const [nextX, nextY] = polygon[(index + 1) % polygon.length];
    return sum + x * nextY - y * nextX;
  }, 0);
  if (Math.abs(doubledArea) <= Number.EPSILON) throw new Error(label + ' needs a nonzero interior.');
}

function polygonMark(polygon, width, height) {
  const points = polygon.map(([x, y]) => (x * width).toFixed(2) + ',' + (y * height).toFixed(2)).join(' ');
  return '<polygon points="' + points + '"/>';
}

function guideSurface(width, height, content) {
  const vector = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '">' +
    content + '</svg>';
  return sharp(Buffer.from(vector), { limitInputPixels });
}

function coverageSurface(width, height, shapes) {
  const paint = '<rect width="100%" height="100%" fill="#000"/><g fill="#fff">' + shapes + '</g>';
  return guideSurface(width, height, paint).removeAlpha();
}

async function editGuideShapes(target, regions, output, polygons, kind) {
  if (!regions.length && !polygons.length) throw new Error('Give at least one edit region or polygon for the ' + kind + '.');
  const targetPath = await realpath(target);
  const outputPath = await realpath(output).catch((error) => {
    if (error.code === 'ENOENT') return resolve(output);
    throw error;
  });
  if (targetPath === outputPath) throw new Error('Use a different path for the ' + kind + ' and the target image.');
  const { width, height } = await orientedSize(target);
  const rectangles = regions.map((region) => {
    const { left, top, width: boxWidth, height: boxHeight } = pixelBox(region, width, height);
    return '<rect x="' + left + '" y="' + top + '" width="' + boxWidth + '" height="' + boxHeight + '"/>';
  });
  const shapes = polygons.map((polygon) => {
    validatePolygon(polygon, 'An edit polygon');
    return polygonMark(polygon, width, height);
  });
  return { width, height, outlines: rectangles.join('') + shapes.join('') };
}

export async function createEditMask(target, regions = [], output, { polygons = [], guide = false } = {}) {
  const { width, height, outlines } = await editGuideShapes(target, regions, output, polygons, 'mask');
  const coverage = coverageSurface(width, height, outlines);
  let png;
  if (guide) {
    png = await coverage.png().toBuffer();
  } else {
    const alpha = await coverage.extractChannel(0).threshold(128).negate().raw().toBuffer();
    if (!alpha.includes(0)) throw new Error('The marked area must cover at least one pixel on the target.');
    png = await sharp({ create: { width, height, channels: 3, background: '#000000' } })
      .joinChannel(alpha, { raw: { width, height, channels: 1 } }).png().toBuffer();
    if (png.length >= 4_000_000) throw new Error('The edit mask must be smaller than 4 MB.');
  }
  await writeFile(output, png);
  return { width, height, regions, ...(polygons.length ? { polygons } : {}), ...(guide ? { guide: true } : {}) };
}

export async function createEditMarkup(target, regions = [], output, { polygons = [], color = '#ff2d55' } = {}) {
  if (!/^#[a-f\d]{6}$/i.test(color)) throw new Error('Use a six-digit hex color such as #ff2d55 for the markup.');
  const { width, height, outlines } = await editGuideShapes(target, regions, output, polygons, 'markup overlay');
  if (width * height > limitMarkupPixels) throw new Error('The markup overlay and target must each contain at most 16,777,216 pixels.');
  const stroke = Math.max(2, Math.round(Math.min(width, height) * 0.004));
  const marks = '<g fill="none" stroke="' + color + '" stroke-width="' + stroke + '" stroke-linejoin="round">' + outlines + '</g>';
  const png = await guideSurface(width, height, marks).png().toBuffer();
  await checkEditMarkup(target, png);
  await writeFile(output, png);
  return { width, height, regions, ...(polygons.length ? { polygons } : {}), color };
}

export async function checkEditMask(target, file) {
  const size = Buffer.isBuffer(file) ? file.length : (await stat(file)).size;
  if (size >= 4_000_000) throw new Error('The edit mask must be smaller than 4 MB.');
  const image = sharp(file, { limitInputPixels });
  const [targetSize, metadata] = await Promise.all([orientedSize(target), image.metadata()]);
  if (metadata.format !== 'png' || !metadata.hasAlpha || (metadata.pages ?? 1) !== 1) {
    throw new Error('Use a single PNG edit mask with an alpha channel.');
  }
  if (metadata.width !== targetSize.width || metadata.height !== targetSize.height) {
    throw new Error('The edit mask must match the target’s oriented pixel dimensions.');
  }
  const { channels } = await image.stats();
  if (channels.at(-1).min !== 0) throw new Error('The edit mask needs fully transparent pixels in the edit area.');
}

export async function checkEditMarkup(target, file) {
  const size = Buffer.isBuffer(file) ? file.length : (await stat(file)).size;
  if (size > 50_000_000) throw new Error('The markup overlay must be at most 50 MB.');
  const image = sharp(file, { limitInputPixels });
  const [targetSize, metadata] = await Promise.all([orientedSize(target), image.metadata()]);
  if (metadata.format !== 'png' || !metadata.hasAlpha || (metadata.pages ?? 1) !== 1) {
    throw new Error('Use a single PNG markup overlay with an alpha channel.');
  }
  const { width, height } = metadata.autoOrient;
  if (width !== targetSize.width || height !== targetSize.height) {
    throw new Error('The markup overlay must match the target’s oriented pixel dimensions.');
  }
  if (width * height > limitMarkupPixels) throw new Error('The markup overlay and target must each contain at most 16,777,216 pixels.');
  const { channels, isOpaque } = await image.stats();
  if (isOpaque || channels.at(-1).max === 0) throw new Error('Include visible markup on a transparent background.');
}

export async function inspect(file, region) {
  return inspectSource(file, await rawImage(file), region);
}

async function inspectSource(file, source, region, polygon) {
  const box = region ? pixelBox(region, source.width, source.height) : null;
  let view = sharp(source.data, { raw: source });
  if (box) view = view.extract(box);
  const { data, info } = await view.resize({ width: 640, height: 640, fit: 'inside' }).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const included = polygon ?
    await coverageSurface(width, height, polygonMark(polygon, width, height)).extractChannel(0).threshold(128).raw().toBuffer() : null;
  const luma = new Float32Array(width * height);
  const histogram = new Uint32Array(256);
  const grid = zeroGrid();
  const gridCounts = zeroGrid();
  const bins = new Map();
  let total = 0, count = 0;
  let dark = 0, middle = 0, bright = 0, paper = 0, saturated = 0, satTotal = 0, blueMinusRed = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = y * width + x;
      if (included && !included[index]) continue;
      const rgb = Array.from(data.subarray(index * channels, index * channels + 3));
      const [red, green, blue] = rgb;
      const max = Math.max(...rgb);
      const min = Math.min(...rgb);
      const saturation = max ? (max - min) / max : 0;
      const value = (.2126 * red + .7152 * green + .0722 * blue) / 255;
      luma[index] = value;
      count++;
      total += value;
      histogram[Math.round(value * 255)] += 1;
      satTotal += saturation;
      blueMinusRed += blue - red;
      if (value < .15) dark += 1;
      else if (value <= .75) middle += 1;
      else bright += 1;
      if (value > .95 && saturation < .065) paper += 1;
      if (saturation > .58 && value > .15) saturated += 1;
      const row = Math.floor(y * 6 / height);
      const col = Math.floor(x * 6 / width);
      grid[row][col] += value;
      gridCounts[row][col] += 1;
      const code = ((red >> 5) << 6) + ((green >> 5) << 3) + (blue >> 5);
      const bin = bins.get(code) ?? [0, 0, 0, 0];
      bin[0] += 1;
      bin[1] += red;
      bin[2] += green;
      bin[3] += blue;
      bins.set(code, bin);
    }
  }
  if (!count) throw new Error('The sampling polygon must cover at least one pixel in its crop.');
  function quantile(q) {
    const target = Math.ceil(q * count);
    let found = 0;
    for (const [i, n] of histogram.entries()) {
      found += n;
      if (found >= target) return round(i / 255);
    }
    return 1;
  }
  let edges = 0;
  let strong = 0;
  let quiet = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = y * width + x;
      if (included && !included[index]) continue;
      const neighbors = [];
      if (x + 1 < width) neighbors.push(index + 1);
      if (y + 1 < height) neighbors.push(index + width);
      for (const next of neighbors) {
        if (included && !included[next]) continue;
        edges += 1;
        const delta = Math.abs(luma[next] - luma[index]);
        if (delta > .1) strong += 1;
        if (delta < .02) quiet += 1;
      }
    }
  }
  return {
    file,
    source: { width: source.width, height: source.height },
    region: region ?? [0, 0, 1, 1],
    sample: { width, height, ...(polygon ? { pixels: count, edgePairs: edges } : {}) },
    measures: {
      meanLuma: pct(total, count),
      p10: quantile(.1),
      p50: quantile(.5),
      p90: quantile(.9),
      darkShare: pct(dark, count),
      midtoneShare: pct(middle, count),
      brightShare: pct(bright, count),
      nearWhiteShare: pct(paper, count),
      meanSaturation: pct(satTotal, count),
      meanBlueMinusRed: pct(blueMinusRed, count * 255),
      saturatedShare: pct(saturated, count),
      strongEdgeShare: pct(strong, edges),
      quietEdgeShare: pct(quiet, edges),
    },
    lumaGrid: grid.map((row, y) => row.map((value, x) => gridCounts[y][x] ? pct(value, gridCounts[y][x]) : null)),
    palette: [...bins.values()].sort((a, b) => b[0] - a[0]).slice(0, 8).map(([hits, ...channels]) =>
      ({ hex: hex(channels.map((sum) => sum / hits)), share: pct(hits, count) })),
  };
}

const diagnosis = {
  meanLuma: ['values', 'Check the overall balance of light and dark masses.'],
  darkShare: ['values', 'Check how much of the page reads as core shadow or black.'],
  midtoneShare: ['values', 'Check the size of broad midtone fields before changing light positions.'],
  nearWhiteShare: ['space', 'Locate the actual blank or pale regions before changing negative space.'],
  meanSaturation: ['color', 'Check whether accent hues cover more of the page than intended.'],
  meanBlueMinusRed: ['color', 'Compare the red-to-blue balance in corresponding painted regions.'],
  saturatedShare: ['color', 'Check whether saturated paint has spread beyond its intended surfaces.'],
  strongEdgeShare: ['finish', 'Locate strong edges in matching crops before changing ink weight or specular detail.'],
  quietEdgeShare: ['material', 'Inspect a matched material crop to distinguish broad smooth planes from flat blank space.'],
};

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[index] : (sorted[index - 1] + sorted[index]) / 2;
}

export async function compare(candidatePath, referencePaths, { region, refRegions } = {}) {
  if (!referencePaths.length) throw new Error('Supply at least one reference.');
  const candidate = await inspect(candidatePath, region);
  const references = [];
  if (refRegions && refRegions.length !== referencePaths.length) {
    throw new Error('Supply one --ref-region for each reference or use the same --region.');
  }
  for (const [i, file] of referencePaths.entries()) references.push(await inspect(file, refRegions?.[i] ?? region));
  return compareMeasurements(candidate, references);
}

function compareMeasurements(candidate, references) {
  const features = Object.fromEntries(Object.entries(candidate.measures).map(([key, observed]) => {
    const values = references.map((report) => report.measures[key]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const referenceMedian = median(values);
    const outside = observed < min ? observed - min : observed > max ? observed - max : 0;
    return [key, { observed, min, max, median: round(referenceMedian), delta: round(observed - referenceMedian), outside: round(outside) }];
  }));
  const hints = Object.entries(diagnosis)
    .filter(([key]) => Math.abs(features[key].outside) >= .025)
    .sort(([a], [b]) => Math.abs(features[b].outside) - Math.abs(features[a].outside))
    .map(([key, [slot, check]]) => ({ metric: key, slot, check, outside: features[key].outside }));
  const lumaDeltaGrid = candidate.lumaGrid.map((row, y) => row.map((value, x) => {
    const neighborhood = references.map((report) => report.lumaGrid[y][x]).filter((v) => v !== null);
    return value === null || !neighborhood.length ? null : round(value - median(neighborhood));
  }));
  return {
    evidence: 'These statistics describe luminance, color channel balance, saturation and neighboring edges. They do not score visual style, identity or quality.',
    candidate,
    references,
    features,
    lumaDeltaGrid,
    hints,
  };
}

function matchedRegions(spec, candidateCount) {
  const { regions } = spec ?? {};
  if (!Array.isArray(regions) || regions.length < 1 || regions.length > 4) {
    throw new Error('A region comparison needs 1–4 matching detail pairs.');
  }
  const labels = new Set();
  for (const region of regions) {
    const label = typeof region?.label === 'string' ? region.label.trim() : '';
    if (!label || label.length > 40 || labels.has(label) || !validBox(region.reference)) {
      throw new Error('Each pair needs a unique label of at most 40 characters and two normalized boxes.');
    }
    if (region.candidates === undefined) {
      if (!validBox(region.candidate)) throw new Error('Each pair needs a normalized candidate box.');
    } else if (candidateCount === undefined || region.candidate !== undefined ||
      !Array.isArray(region.candidates) || region.candidates.length !== candidateCount ||
      !region.candidates.every(validBox)) {
      throw new Error('For blind review, use candidates instead of candidate and supply one normalized box per input candidate.');
    }
    if (region.candidatePolygon !== undefined || region.referencePolygon !== undefined) {
      if (region.candidates !== undefined || region.candidatePolygon === undefined || region.referencePolygon === undefined) {
        throw new Error('Supply both referencePolygon and candidatePolygon with a single candidate box.');
      }
      validatePolygon(region.referencePolygon, 'A reference polygon');
      validatePolygon(region.candidatePolygon, 'A candidate polygon');
    }
    labels.add(label);
  }
  return regions;
}

export async function compareRegions(candidate, reference, spec, sheet) {
  const regions = matchedRegions(spec);
  const [candidateSource, referenceSource] = await Promise.all([rawImage(candidate), rawImage(reference)]);
  const pairs = [];
  for (const region of regions) {
    const candidateReport = await inspectSource(candidate, candidateSource, region.candidate, region.candidatePolygon);
    const referenceReport = await inspectSource(reference, referenceSource, region.reference, region.referencePolygon);
    const { features, hints } = compareMeasurements(candidateReport, [referenceReport]);
    pairs.push({
      label: region.label.trim(), candidate: region.candidate, reference: region.reference, features, hints,
      ...(region.candidatePolygon ? {
        candidatePolygon: region.candidatePolygon,
        referencePolygon: region.referencePolygon,
        samples: { candidate: candidateReport.sample, reference: referenceReport.sample },
      } : {}),
    });
  }
  if (sheet) {
    await referenceBoard({
      tiles: pairs.flatMap((pair) => [
        { file: reference, region: pair.reference, label: 'Source · ' + pair.label },
        { file: candidate, region: pair.candidate, label: 'Render: ' + pair.label },
      ]),
    }, '.', sheet);
  }
  return { candidate, reference, evidence: 'Measurements locate visible differences for inspection. They are not style scores.', regions: pairs };
}

export async function blindReviewPack(reference, candidates, output, detailSpec, { packs = 1 } = {}) {
  if (candidates.length < 2 || candidates.length > 4) {
    throw new Error('A blind review pack needs two to four candidates.');
  }
  if (!Number.isSafeInteger(packs) || packs < 1) {
    throw new Error('The number of blind review packs must be a positive integer.');
  }
  const regions = detailSpec === undefined ? [] : matchedRegions(detailSpec, candidates.length);
  const inputs = await Promise.all([reference, ...candidates].map((file) => realpath(file)));
  if (new Set(inputs).size !== inputs.length) {
    throw new Error('Choose a different image file for each review input.');
  }
  const [source, ...shuffled] = inputs;
  const candidateOrder = new Map(shuffled.map((original, index) => [original, index]));
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = randomInt(index + 1);
    [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
  }
  const snapshots = new Map();
  const folder = resolve(output);
  if (packs === 1) return writeBlindReviewPack(folder, source, shuffled, regions, candidateOrder, snapshots);

  await mkdir(folder);
  const results = [];
  for (let index = 0; index < packs; index++) {
    const offset = index % shuffled.length;
    const ordered = [...shuffled.slice(offset), ...shuffled.slice(0, offset)];
    const destination = join(folder, 'reviewer-' + (index + 1));
    results.push(await writeBlindReviewPack(destination, source, ordered, regions, candidateOrder, snapshots));
  }
  return { packs: results };
}

async function writeBlindReviewPack(folder, source, candidates, regions, candidateOrder, snapshots) {
  const entries = [
    { id: 'Source', original: source },
    ...candidates.map((original, index) => ({ id: 'ABCD'[index], original })),
  ];
  const review = join(folder, 'review');
  const key = join(folder, 'private-key.json');
  await mkdir(folder);
  await mkdir(review);
  for (const entry of entries) {
    const path = join(review, entry.id + '.png');
    const snapshot = snapshots.get(entry.original);
    if (snapshot) {
      await copyFile(snapshot.path, path);
      entry.sha256 = snapshot.sha256;
    } else {
      const bytes = await readFile(entry.original);
      entry.sha256 = createHash('sha256').update(bytes).digest('hex');
      // PNG output from open normalizes orientation and removes source metadata.
      await open(bytes).png().toFile(path);
      snapshots.set(entry.original, { path, sha256: entry.sha256 });
    }
  }
  const view = async (name, regionOf) => referenceBoard({
    columns: entries.length,
    tiles: entries.map(({ id }, index) => ({
      file: id + '.png', label: id, region: regionOf(index),
    })),
  }, review, join(review, name));
  await view('Overview.png', () => [0, 0, 1, 1]);
  const details = [];
  for (const [index, pair] of regions.entries()) {
    const file = 'Detail-' + (index + 1) + '.png';
    await view(file, (column) => {
      if (column === 0) return pair.reference;
      return pair.candidates?.[candidateOrder.get(entries[column].original)] ?? pair.candidate;
    });
    details.push({ file, label: pair.label.trim() });
  }
  await writeFile(join(review, 'views.json'), JSON.stringify({ overview: 'Overview.png', details }, null, 2) + '\n');
  await writeFile(key, JSON.stringify({ images: entries }, null, 2) + '\n', { flag: 'wx' });
  return { review, key };
}

async function alignedSamples(before, after) {
  const [original, edited] = await Promise.all([rawImage(before), rawImage(after)]);
  const ratioChange = (edited.width / edited.height) / (original.width / original.height) - 1;
  if (Math.abs(ratioChange) > .02) throw new Error('Image aspect ratios differ by more than 2%. Compare aligned frames.');

  const scale = 640 / Math.max(original.width, original.height);
  const width = Math.max(1, Math.round(original.width * scale));
  const height = Math.max(1, Math.round(original.height * scale));
  const resize = (source) => sharp(source.data, { raw: source }).resize(width, height, { fit: 'fill' }).raw().toBuffer();
  const [first, second] = await Promise.all([resize(original), resize(edited)]);
  return { first, second, width, height };
}

export async function compareEditDrift(before, after, regions, { polygons = [], protectedPolygons = [] } = {}) {
  if (!Array.isArray(regions) || (!regions.length && !polygons.length) || regions.some((region) => !validBox(region))) {
    throw new Error('Supply at least one normalized edit region.');
  }
  for (const polygon of polygons) validatePolygon(polygon, 'An edit polygon');
  for (const polygon of protectedPolygons) validatePolygon(polygon, 'A protected polygon');
  const { first, second, width, height } = await alignedSamples(before, after);
  const boxes = regions.map((region) => pixelBox(region, width, height));
  const rasterize = (shapes) => coverageSurface(width, height, shapes.map((polygon) =>
    polygonMark(polygon, width, height)).join('')).extractChannel(0).threshold(128).raw().toBuffer();
  const [editMask, ...protectedMasks] = await Promise.all([
    polygons.length ? rasterize(polygons) : null,
    ...protectedPolygons.map((polygon) => rasterize([polygon])),
  ]);
  if (editMask && !editMask.includes(255) && !boxes.length) {
    throw new Error('The edit polygons must cover at least one pixel at the comparison scale.');
  }
  if (protectedMasks.some((mask) => !mask.includes(255))) {
    throw new Error('Each protected polygon must cover at least one pixel at the comparison scale.');
  }
  const tally = () => ({ pixels: 0, sum: 0, aboveThreshold: 0 });
  const inside = tally();
  const outside = tally();
  const locks = protectedMasks.map(tally);
  const grid = Array.from({ length: 6 }, () => Array.from({ length: 6 }, tally));
  const threshold = 24;
  const add = (area, sum, changed) => {
    area.pixels++;
    area.sum += sum;
    area.aboveThreshold += Number(changed);
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixel = y * width + x;
      const index = pixel * 3;
      const red = Math.abs(first[index] - second[index]);
      const green = Math.abs(first[index + 1] - second[index + 1]);
      const blue = Math.abs(first[index + 2] - second[index + 2]);
      const sum = red + green + blue;
      const changed = Math.max(red, green, blue) >= threshold;
      const inEdit = editMask?.[pixel] ||
        boxes.some((box) => x >= box.left && x < box.left + box.width && y >= box.top && y < box.top + box.height);
      add(inEdit ? inside : outside, sum, changed);
      if (!inEdit) add(grid[Math.floor(y * 6 / height)][Math.floor(x * 6 / width)], sum, changed);
      for (let lock = 0; lock < locks.length; lock++) {
        if (protectedMasks[lock][pixel]) add(locks[lock], sum, changed);
      }
    }
  }
  const summarize = ({ pixels, sum, aboveThreshold }) => ({
    pixels, changedPixels: aboveThreshold,
    meanChannelDelta: pixels ? pct(sum, pixels * 3 * 255) : null,
    changedShare: pixels ? pct(aboveThreshold, pixels) : null,
  });
  return {
    before, after, sample: { width, height, channelThreshold: threshold }, regions,
    ...(polygons.length ? { polygons } : {}),
    ...(locks.length ? {
      protectedPolygons: protectedPolygons.map((polygon, i) => ({ polygon, ...summarize(locks[i]) })),
    } : {}),
    evidence: 'Aligned sRGB pixel differences indicate where to inspect an edit. They are not style or quality scores.',
    edit: summarize(inside), protected: summarize(outside),
    protectedGrid: grid.map((row) => row.map(summarize)),
  };
}

function edgeMask(rgb, width, height, threshold) {
  const values = new Float32Array(width * height);
  for (let index = 0; index < values.length; index++) {
    const pixel = index * 3;
    values[index] = (.2126 * rgb[pixel] + .7152 * rgb[pixel + 1] + .0722 * rgb[pixel + 2]) / 255;
  }
  const mask = new Uint8Array(width * height);
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x;
      const horizontal = Math.abs(values[index + 1] - values[index - 1]);
      const vertical = Math.abs(values[index + width] - values[index - width]);
      mask[index] = Number(horizontal >= threshold) | (Number(vertical >= threshold) << 1);
    }
  }
  return mask;
}

function directionalEdgeMatches(mask, other, box, width, height, radius) {
  let edgePixels = 0;
  let matched = 0;
  for (let y = box.top; y < box.top + box.height; y++) {
    for (let x = box.left; x < box.left + box.width; x++) {
      const direction = mask[y * width + x];
      if (!direction) continue;
      edgePixels++;
      let found = false;
      for (let row = Math.max(0, y - radius); row <= Math.min(height - 1, y + radius) && !found; row++) {
        for (let col = Math.max(0, x - radius); col <= Math.min(width - 1, x + radius); col++) {
          if (direction & other[row * width + col]) {
            found = true;
            break;
          }
        }
      }
      matched += Number(found);
    }
  }
  return { edgePixels, matched, matchShare: edgePixels ? pct(matched, edgePixels) : null };
}

export async function compareEdgeOverlap(before, after, region = [0, 0, 1, 1]) {
  const { first, second, width, height } = await alignedSamples(before, after);
  const box = pixelBox(region, width, height);
  const threshold = .16;
  const radius = 2;
  const firstMask = edgeMask(first, width, height, threshold);
  const secondMask = edgeMask(second, width, height, threshold);
  return {
    before, after, region,
    sample: { width, height, lumaThreshold: threshold, tolerancePixels: radius },
    beforeEdges: directionalEdgeMatches(firstMask, secondMask, box, width, height, radius),
    afterEdges: directionalEdgeMatches(secondMask, firstMask, box, width, height, radius),
    evidence: 'Nearby strong luminance transitions indicate where to inspect aligned drawing. Paint can add or suppress transitions.',
  };
}

export async function crop(file, output, { region, grid = 3, overlap = .12 } = {}) {
  if (!Number.isInteger(grid) || grid < 1 || grid > 6 || !Number.isFinite(overlap) || overlap < 0 || overlap > .5) {
    throw new Error('Grid must be 1–6 and overlap 0–0.5.');
  }
  const source = await rawImage(file);
  const stem = basename(file, extname(file));
  await mkdir(output, { recursive: true });
  const regions = region ? [{ id: 'region', box: region }] : [];
  if (!region) {
    for (let row = 0; row < grid; row++) {
      for (let col = 0; col < grid; col++) {
        const padding = overlap / (2 * grid);
        const left = Math.max(0, col / grid - padding);
        const top = Math.max(0, row / grid - padding);
        const right = Math.min(1, (col + 1) / grid + padding);
        const bottom = Math.min(1, (row + 1) / grid + padding);
        regions.push({ id: 'r' + (row + 1) + 'c' + (col + 1), box: [left, top, right - left, bottom - top] });
      }
    }
  }
  const files = [];
  for (const item of regions) {
    const box = pixelBox(item.box, source.width, source.height);
    const path = join(output, stem + '-' + item.id + '.png');
    await sharp(source.data, { raw: source }).extract(box).resize({ width: 1000, height: 1000, fit: 'inside' }).png().toFile(path);
    files.push({ path, box: item.box.map(round), pixels: box });
  }
  return files;
}

export async function compareSheet(report, file) {
  const sources = [...report.references.slice(0, 3), report.candidate];
  const w = 300, h = 520;
  const count = sources.length + 1;
  const render = async ({ file, region }) => {
    const source = await rawImage(file);
    const box = pixelBox(region, source.width, source.height);
    return sharp(source.data, { raw: source }).extract(box).resize(w, h, {
      fit: 'contain',
      background: '#ffffff',
    }).png().toBuffer();
  };
  const images = await Promise.all(sources.map(render));
  const grid = report.lumaDeltaGrid;
  const heat = grid.flatMap((row, y) => row.map((delta, x) => {
    const d = delta ?? 0;
    const weight = Math.min(1, Math.abs(d) / .35);
    const rgb = d >= 0 ? [235, 109, 39] : [56, 100, 227];
    const fill = hex(rgb.map((c) => 244 + (c - 244) * weight));
    return '<rect x="' + (x * 50) + '" y="' + (y * 50) + '" width="50" height="50" fill="' + fill + '"/>';
  })).join('');
  const markup = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="520"><g transform="translate(0 100)">' +
    heat + '</g></svg>');
  images.push(await sharp(markup).png().toBuffer());
  await sharp({ create: { width: w * count, height: h, channels: 3, background: '#ffffff' } })
    .composite(images.map((input, i) => ({ input, left: i * w, top: 0 }))).png().toFile(file);
}

const escapeXml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

function layoutDimensions(canvas) {
  const scale = Math.min(1, 1400 / Math.max(canvas.width, canvas.height));
  return { width: Math.round(canvas.width * scale), height: Math.round(canvas.height * scale) };
}

function drawLettering(layer, p, color) {
  const lines = layer.text.split(/\r?\n/);
  const tracking = layer.guide?.tracking ?? 0;
  const measurement = Math.max(1, ...lines.map((line) => {
    const characters = [...line];
    const glyphWidth = characters.reduce((width, ch) => width + (/[^\x00-\x7f]/.test(ch) ? 1 : .66), 0);
    return glyphWidth + Math.max(0, characters.length - 1) * tracking;
  }));
  const size = Math.max(1, Math.min((p.width - 8) / measurement, p.height / (lines.length * 1.24 + .32)));
  const alignment = layer.align ?? 'center';
  const anchor = { left: 'start', center: 'middle', right: 'end' }[alignment];
  const left = { left: p.left + 4, center: p.left + p.width / 2, right: p.left + p.width - 4 }[alignment];
  const baseline = p.top + (p.height - lines.length * size * 1.24) / 2 + size;
  const font = layer.guide?.font ?? 'serif';
  const widthScale = layer.guide?.widthScale ?? 1;
  const heightScale = layer.guide?.heightScale ?? 1;
  const weight = layer.guide?.bold ? ' font-weight="bold"' : '';
  const spacing = tracking === 0 ? '' : ' letter-spacing="' + tracking * size + '"';
  const outline = layer.guide?.outline;
  const stroke = outline ? ' stroke="' + outline.color + '" stroke-width="' + outline.width * size +
    '" stroke-linejoin="round" paint-order="stroke fill"' : '';
  return lines.map((line, row) => {
    const y = baseline + row * size * 1.24;
    const transform = widthScale === 1 && heightScale === 1 ? '' : ' transform="translate(' + left + ',' + y +
      ') scale(' + widthScale + ',' + heightScale + ') translate(' + -left + ',' + -y + ')"';
    return '<text x="' + left + '" y="' + y + '" text-anchor="' + anchor + '" font-family="' + font +
      '" font-size="' + size + '" fill="' + color + '"' + weight + spacing + stroke + transform + '>' + escapeXml(line) + '</text>';
  }).join('');
}

function guideMark(layer, p) {
  const fill = layer.guide.fill;
  if (layer.kind === 'text') return drawLettering(layer, p, fill);
  if (layer.guide.shape === 'ellipse') {
    return '<ellipse cx="' + (p.left + p.width / 2) + '" cy="' + (p.top + p.height / 2) +
      '" rx="' + (p.width / 2) + '" ry="' + (p.height / 2) + '" fill="' + fill + '"/>';
  }
  if (layer.guide.shape === 'polygon' || layer.guide.shape === 'polyline') {
    const points = layer.guide.points.map(([x, y]) => (p.left + x * p.width) + ',' + (p.top + y * p.height)).join(' ');
    if (layer.guide.shape === 'polyline') {
      const width = layer.guide.strokeWidth * Math.min(p.width, p.height);
      return '<polyline points="' + points + '" fill="none" stroke="' + fill + '" stroke-width="' +
        width + '" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    return '<polygon points="' + points + '" fill="' + fill + '"/>';
  }
  return '<rect x="' + p.left + '" y="' + p.top + '" width="' + p.width +
    '" height="' + p.height + '" fill="' + fill + '"/>';
}

export async function placementGuide(draft, file, { fullSize = false, transparent = false } = {}) {
  const { width, height } = fullSize ? draft.canvas : layoutDimensions(draft.canvas);
  if (width * height > limitInputPixels) throw new Error('The full-size placement guide exceeds 50 million pixels.');
  const ordered = (draft.layout ?? []).filter((layer) => layer.guide).sort((a, b) => a.z - b.z);
  if (!ordered.length) throw new Error('Add at least one region with a guide fill.');
  const marks = ordered.map((layer, index) => {
    const p = pixelBox(layer.box, width, height);
    const clip = 'guide-' + index;
    const rect = '<rect x="' + p.left + '" y="' + p.top + '" width="' + p.width + '" height="' + p.height + '"/>';
    return '<defs><clipPath id="' + clip + '">' + rect + '</clipPath></defs><g clip-path="url(#' + clip + ')">' +
      guideMark(layer, p) + '</g>';
  }).join('');
  const ground = transparent ? '' : '<rect width="100%" height="100%" fill="#ffffff"/>';
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height +
    '">' + ground + marks + '</svg>');
  await sharp(svg).png().toFile(file);
}

export async function layoutPreview(draft, file, overlay) {
  const { width, height } = layoutDimensions(draft.canvas);
  const stroke = Math.max(1, Math.round(Math.min(width, height) / 225));
  const font = Math.max(9, Math.min(20, Math.round(Math.min(width, height) / 42)));
  const colors = { subject: '#AB1D63', object: '#145BC4', text: '#4821A2', panel: '#117A59', background: '#565E65' };
  const ordered = [...(draft.layout ?? [])].sort((a, b) => a.z - b.z);
  const boxes = ordered.map((layer, index) => {
    const p = pixelBox(layer.box, width, height);
    const color = colors[layer.kind];
    const bg = layer.kind === 'panel' ? '#FFFFFF' : color;
    const rect = 'x="' + p.left + '" y="' + p.top + '" width="' + p.width + '" height="' + p.height + '"';
    const clipId = 'region-' + index;
    const frame = '<rect ' + rect + ' fill="' + bg + '" fill-opacity=".10" stroke="' + color + '" stroke-width="' + stroke + '"/>';
    let label;
    if (layer.kind === 'text') {
      label = drawLettering(layer, p, color);
    } else {
      label = '<text x="' + (p.left + stroke + 4) + '" y="' + (p.top + font + stroke + 1) +
        '" font-family="sans-serif" font-size="' + font + '" fill="' + color + '" stroke="#fff" stroke-width="2" paint-order="stroke">' +
        escapeXml(layer.id + ' · ' + layer.z) + '</text>';
    }
    return '<g><defs><clipPath id="' + clipId + '"><rect ' + rect + '/></clipPath></defs>' + frame +
      '<g clip-path="url(#' + clipId + ')">' + label + '</g></g>';
  }).join('');
  const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '">' + boxes + '</svg>');
  const underlay = overlay ? await open(overlay).resize(width, height, { fit: 'contain', background: '#ffffff' }).png().toBuffer() :
    { create: { width, height, channels: 3, background: '#faf8f4' } };
  await sharp(underlay).composite([{ input: svg }]).png().toFile(file);
}

function validSampleGrid(size) {
  return size === 1 || (Number.isInteger(size) && size >= 4 && size <= 32);
}

export async function referenceBoard(spec, directory, output) {
  const { tiles, columns = 2, labels = true, sampleGrid } = spec ?? {};
  if (!Array.isArray(tiles) || tiles.length < 2 || tiles.length > 8) {
    throw new Error('A reference board needs 2–8 tiles.');
  }
  if (!Number.isInteger(columns) || columns < 1 || columns > Math.min(5, tiles.length) || typeof labels !== 'boolean') {
    throw new Error('Use 1–5 columns and a Boolean labels value.');
  }
  if (sampleGrid !== undefined && !validSampleGrid(sampleGrid)) {
    throw new Error('Use a sampleGrid of 1 for a solid color swatch, or 4–32 for sampled shapes.');
  }
  const destination = resolve(output);
  for (const [i, tile] of tiles.entries()) {
    if (typeof tile?.file !== 'string' || !tile.file.trim() || !validBox(tile.region) ||
        (labels && (typeof tile.label !== 'string' || !tile.label.trim() || tile.label.length > 50))) {
      throw new Error('Tile ' + (i + 1) + ' needs a file, normalized region, and a short label when labels are enabled.');
    }
    if (tile.monochrome !== undefined && typeof tile.monochrome !== 'boolean') {
      throw new Error('Tile ' + (i + 1) + ' monochrome must be a Boolean.');
    }
    if (tile.sampleGrid !== undefined && tile.sampleGrid !== false && !validSampleGrid(tile.sampleGrid)) {
      throw new Error('Tile ' + (i + 1) + ' sampleGrid must be false, 1, or an integer between 4 and 32.');
    }
    if (resolve(directory, tile.file) === destination) throw new Error('The board must use a new file path.');
  }
  const cellWidth = 460, cellHeight = 440, gutter = 14;
  const caption = labels ? 36 : 0;
  const rowHeight = cellHeight + caption + gutter;
  const width = (cellWidth + gutter) * columns + gutter;
  const height = Math.ceil(tiles.length / columns) * rowHeight + gutter;
  const layers = [];
  const captions = [];
  let previousPath;
  let source;
  for (const [i, tile] of tiles.entries()) {
    const path = resolve(directory, tile.file);
    if (path !== previousPath) {
      source = await rawImage(path);
      previousPath = path;
    }
    const left = gutter + (i % columns) * (cellWidth + gutter);
    const top = gutter + Math.floor(i / columns) * rowHeight;
    const region = pixelBox(tile.region, source.width, source.height);
    const grid = tile.sampleGrid ?? sampleGrid;
    const view = sharp(source.data, { raw: source }).extract(region);
    if (tile.monochrome) view.greyscale();
    let input;
    if (grid === 1) {
      const crop = await view.png().toBuffer();
      const { channels } = await sharp(crop).stats();
      const [red, green = red, blue = red] = channels.map(({ mean }) => mean);
      input = await sharp({ create: { width: cellWidth, height: cellHeight, channels: 3,
        background: hex([red, green, blue]) } }).png().toBuffer();
    } else {
      input = await view.resize(cellWidth, cellHeight, { fit: 'contain', background: '#ffffff' }).png().toBuffer();
      if (grid) {
        const samples = await sharp(input).resize(grid, grid, { fit: 'fill' }).png().toBuffer();
        input = await sharp(samples).resize(cellWidth, cellHeight, { fit: 'fill', kernel: 'cubic' }).png().toBuffer();
      }
    }
    layers.push({ input, left, top });
    if (labels) {
      const label = escapeXml((i + 1) + '  ' + tile.label.trim());
      captions.push('<text x="' + left + '" y="' + (top + cellHeight + 25) +
        '" font-family="sans-serif" font-size="20" fill="#171717">' + label + '</text>');
    }
  }
  if (labels) {
    const text = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + height + '">' + captions.join('') + '</svg>';
    layers.push({ input: Buffer.from(text), left: 0, top: 0 });
  }
  await sharp({ create: { width, height, channels: 3, background: '#eae8e6' } })
    .composite(layers).png().toFile(destination);
}

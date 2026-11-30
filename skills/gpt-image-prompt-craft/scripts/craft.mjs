#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { dirname, resolve } from 'node:path';
import { applyCorrection, compile, lint, supportsEditMarkup, validBox } from './core.mjs';
import { compileExperiment } from './experiment.mjs';
import { compareBlindReviews, evaluate, evaluateBatch } from './review.mjs';

const usage = `GPT Image Prompt Craft

  craft lint DRAFT
  craft compile DRAFT [--target chatgpt|codex|api] [--compact-edit] [--without-reference ID]... [--out FILE] [--model ID] [--quality high] [--fit-canvas] [--mask FILE.png | --markup FILE.png]
  craft experiment DRAFT MATRIX.json [--target chatgpt|codex|api] [--compact-edit] [--model ID] [--quality high] [--fit-canvas] [--out FILE.json]
  craft layout DRAFT --out FILE.png [--overlay REFERENCE]
  craft plate DRAFT --out FILE.png [--full-size] [--transparent]
  craft board BOARD.json --out FILE.png
  craft probe IMAGE [--region left,top,width,height] [--out FILE.json]
  craft frame DRAFT IMAGE [--tolerance PERCENT] [--check-bleed] [--out FILE.json]
  craft crop IMAGE --out DIRECTORY [--grid 3 | --region left,top,width,height] [--overlap .12]
  craft verify CANDIDATE REFERENCE... [--region left,top,width,height] [--ref-region left,top,width,height] [--sheet FILE.png] [--out FILE.json]
  craft regions CANDIDATE REFERENCE REGIONS.json [--sheet FILE.png] [--out FILE.json]
  craft blind REFERENCE CANDIDATE CANDIDATE... --out NEW_DIRECTORY [--regions REGIONS.json] [--packs COUNT]
  craft unblind PRIVATE-KEY.json SCORES.json [--out NEW_FILE.json]
  craft mask TARGET [--edit-region left,top,width,height]... [--edit-polygon FILE.json]... [--guide] --out FILE.png
  craft markup TARGET [--edit-region left,top,width,height]... [--edit-polygon FILE.json]... [--color HEX] --out FILE.png
  craft drift BEFORE AFTER [--edit-region left,top,width,height]... [--edit-polygon FILE.json]... [--protect-polygon FILE.json]... [--max-protected-change PERCENT] [--out FILE.json]
  craft edges BEFORE AFTER [--region left,top,width,height] [--out FILE.json]
  craft apply DRAFT CORRECTION --out NEW-DRAFT.json
  craft review REVIEW.json [--out FILE.json]
  craft paired GROUPS.json [--out FILE.json]
  craft gate BATCH.json [--out FILE.json]

Run with node scripts/craft.mjs from the skill folder. Lint errors, frame mismatches and review results below threshold exit 2.
`;

const options = {
  target: { type: 'string' },
  out: { type: 'string' },
  model: { type: 'string' },
  quality: { type: 'string' },
  'without-reference': { type: 'string', multiple: true },
  'compact-edit': { type: 'boolean' },
  'fit-canvas': { type: 'boolean' },
  'full-size': { type: 'boolean' },
  transparent: { type: 'boolean' },
  tolerance: { type: 'string' },
  'check-bleed': { type: 'boolean' },
  mask: { type: 'string' },
  markup: { type: 'string' },
  overlay: { type: 'string' },
  region: { type: 'string' },
  'ref-region': { type: 'string', multiple: true },
  'edit-region': { type: 'string', multiple: true },
  'edit-polygon': { type: 'string', multiple: true },
  'protect-polygon': { type: 'string', multiple: true },
  'max-protected-change': { type: 'string' },
  guide: { type: 'boolean' },
  color: { type: 'string' },
  regions: { type: 'string' },
  packs: { type: 'string' },
  sheet: { type: 'string' },
  grid: { type: 'string' },
  overlap: { type: 'string' },
  help: { type: 'boolean', short: 'h' },
};

const spec = {
  lint: { paths: 1, options: [] },
  compile: { paths: 1, options: ['target', 'out', 'model', 'quality', 'compact-edit', 'without-reference', 'fit-canvas', 'mask', 'markup'] },
  experiment: { paths: 2, options: ['target', 'out', 'model', 'quality', 'compact-edit', 'fit-canvas'] },
  layout: { paths: 1, options: ['out', 'overlay'], out: true },
  plate: { paths: 1, options: ['out', 'full-size', 'transparent'], out: true },
  board: { paths: 1, options: ['out'], out: true },
  probe: { paths: 1, options: ['region', 'out'] },
  frame: { paths: 2, options: ['tolerance', 'check-bleed', 'out'] },
  crop: { paths: 1, options: ['out', 'grid', 'overlap', 'region'], out: true },
  verify: { paths: 2, variadic: true, options: ['region', 'ref-region', 'out', 'sheet'] },
  regions: { paths: 3, options: ['out', 'sheet'] },
  blind: { paths: 3, variadic: true, options: ['out', 'regions', 'packs'], out: true },
  unblind: { paths: 2, options: ['out'] },
  mask: { paths: 1, options: ['edit-region', 'edit-polygon', 'guide', 'out'], out: true },
  markup: { paths: 1, options: ['edit-region', 'edit-polygon', 'color', 'out'], out: true },
  drift: { paths: 2, options: ['out', 'edit-region', 'edit-polygon', 'protect-polygon', 'max-protected-change'] },
  edges: { paths: 2, options: ['out', 'region'] },
  apply: { paths: 2, options: ['out'], out: true },
  review: { paths: 1, options: ['out'] },
  paired: { paths: 1, options: ['out'] },
  gate: { paths: 1, options: ['out'] },
};

async function load(path) {
  return JSON.parse((await readFile(path, 'utf8')).replace(/^\uFEFF/, ''));
}
async function emit(value, out, options) {
  const content = (typeof value === 'string' ? value : JSON.stringify(value, null, 2)) + '\n';
  if (out) await writeFile(out, content, options);
  else process.stdout.write(content);
}

function regionOf(value) {
  if (!value) return undefined;
  const parts = value.split(',');
  const numbers = parts.map(Number);
  if (parts.some((entry) => !entry.trim()) || !validBox(numbers)) {
    throw new Error('Region must be normalized left,top,width,height within the image.');
  }
  return numbers;
}

function compileSettings(values) {
  const target = values.target ?? 'chatgpt';
  if (!['chatgpt', 'codex', 'api'].includes(target)) throw new Error('Target must be chatgpt, codex or api.');
  if (values['fit-canvas'] && target !== 'api') throw new Error('Canvas fitting requires --target api.');
  return { target, settings: {
    model: values.model,
    quality: values.quality,
    fitCanvas: values['fit-canvas'],
    compactEdit: values['compact-edit'],
  } };
}

function formatCompilation(product, target, attachmentPaths, guide) {
  if (target === 'chatgpt') return product.prompt;
  if (target === 'codex') {
    return { prompt: product.prompt, ...(attachmentPaths.length ? { referenced_image_paths: attachmentPaths } : {}) };
  }
  const files = product.request.files.map((file, i) => ({ ...file, file: attachmentPaths[i] }));
  if (guide) files.push(guide);
  return { ...product.request, files };
}

async function main() {
  const { values, positionals } = parseArgs({ options, allowPositionals: true });
  const [command, ...paths] = positionals;
  if (values.help || !command) return emit(usage.trimEnd());
  const rule = Object.hasOwn(spec, command) ? spec[command] : null;
  if (!rule || paths.length < rule.paths || (!rule.variadic && paths.length !== rule.paths) ||
      Object.keys(values).some((key) => !rule.options.includes(key)) || (rule.out && !values.out)) {
    throw new Error('Invalid arguments. Use --help.');
  }
  const [first, second] = paths;
  switch (command) {
    case 'lint': {
      const issues = lint(await load(first));
      const valid = !issues.some(({ level }) => level === 'error');
      if (!valid) process.exitCode = 2;
      return emit({ valid, issues });
    }
    case 'compile': {
      const { target, settings } = compileSettings(values);
      const draft = await load(first);
      if (values.mask !== undefined && values.markup !== undefined) throw new Error('Use either --mask or --markup for an edit.');
      const field = values.mask !== undefined ? 'mask' : 'markup';
      const guideFile = values[field];
      if (guideFile !== undefined && (target !== 'api' || draft.mode !== 'edit')) {
        throw new Error('An edit ' + field + ' requires an edit draft and --target api.');
      }
      const product = compile(draft, {
        ...settings,
        withoutReference: values['without-reference'],
      });
      const base = dirname(resolve(first));
      const attachmentPaths = product.references.map(({ file }) => resolve(base, file));
      let guide;
      if (guideFile !== undefined) {
        if (field === 'markup' && !supportsEditMarkup(product.request.fields.model)) {
          throw new Error('Markup requires a GPT Image 2.5 or 2.6 Sunburst or Flare model.');
        }
        guide = { field, file: resolve(guideFile) };
        if (values.out && [guide.file, ...attachmentPaths].includes(resolve(values.out))) {
          throw new Error('Use a different path for the compiled manifest and its image files.');
        }
        const { checkEditMask, checkEditMarkup } = await import('./vision.mjs');
        const check = field === 'mask' ? checkEditMask : checkEditMarkup;
        await check(attachmentPaths[0], guide.file);
      }
      return emit(formatCompilation(product, target, attachmentPaths, guide), values.out);
    }
    case 'experiment': {
      const { target, settings } = compileSettings(values);
      const [draft, matrix] = await Promise.all([load(first), load(second)]);
      const resolveReference = (file) => resolve(dirname(resolve(first)), file);
      const experiment = compileExperiment(draft, matrix, settings, resolveReference);
      const inputPaths = [resolve(first), resolve(second), ...(draft.references ?? []).map(({ file }) => resolveReference(file))];
      const variants = experiment.variants.map(({ product, ...variant }) => {
        const files = product.references.map(({ file }) => file);
        inputPaths.push(...files);
        return { ...variant, references: product.references, payload: formatCompilation(product, target, files) };
      });
      if (values.out && inputPaths.includes(resolve(values.out))) {
        throw new Error('Use a separate path for the experiment manifest and its inputs.');
      }
      return emit({ target, baseline: experiment.baseline, variants }, values.out);
    }
    case 'apply': {
      const draft = applyCorrection(await load(first), await load(second));
      compile(draft);
      return emit(draft, values.out);
    }
    case 'gate':
    case 'review': {
      const result = (command === 'gate' ? evaluateBatch : evaluate)(await load(first));
      if (!result.passed) process.exitCode = 2;
      return emit(result, values.out);
    }
    case 'paired': {
      if (values.out && resolve(first) === resolve(values.out)) throw new Error('Use a different path for the paired review report.');
      return emit(compareBlindReviews(await load(first)), values.out);
    }
    case 'layout': {
      const draft = await load(first);
      compile(draft);
      const { layoutPreview } = await import('./vision.mjs');
      return layoutPreview(draft, values.out, values.overlay);
    }
    case 'plate': {
      const draft = await load(first);
      compile(draft);
      const { placementGuide } = await import('./vision.mjs');
      return placementGuide(draft, values.out, { fullSize: values['full-size'], transparent: values.transparent });
    }
    case 'board': {
      const { referenceBoard } = await import('./vision.mjs');
      return referenceBoard(await load(first), dirname(resolve(first)), values.out);
    }
    case 'probe': {
      const { inspect } = await import('./vision.mjs');
      return emit(await inspect(first, regionOf(values.region)), values.out);
    }
    case 'frame': {
      if (values.out && paths.some((path) => resolve(path) === resolve(values.out))) {
        throw new Error('Use a different path for the frame report.');
      }
      const tolerance = values.tolerance ?? '2';
      if (!tolerance.trim() || !Number.isFinite(Number(tolerance)) || Number(tolerance) < 0) {
        throw new Error('Frame tolerance must be a nonnegative percentage.');
      }
      const draft = await load(first);
      compile(draft);
      const { compareCanvas, detectEdgeBands } = await import('./vision.mjs');
      const report = await compareCanvas(draft.canvas, second, Number(tolerance));
      if (values['check-bleed']) report.edgeBands = await detectEdgeBands(second);
      if (!report.withinTolerance || report.edgeBands?.length) process.exitCode = 2;
      return emit(report, values.out);
    }
    case 'crop': {
      if (values.region && (values.grid !== undefined || values.overlap !== undefined)) {
        throw new Error('Choose a region or grid options.');
      }
      const { crop } = await import('./vision.mjs');
      return emit(await crop(first, values.out, {
        region: regionOf(values.region),
        grid: values.grid === undefined ? undefined : Number(values.grid),
        overlap: values.overlap === undefined ? undefined : Number(values.overlap),
      }));
    }
    case 'verify': {
      const { compare, compareSheet } = await import('./vision.mjs');
      const report = await compare(first, paths.slice(1), { region: regionOf(values.region), refRegions: values['ref-region']?.map(regionOf) });
      if (values.sheet) await compareSheet(report, values.sheet);
      return emit(report, values.out);
    }
    case 'regions': {
      const destinations = [values.sheet, values.out].filter(Boolean).map((path) => resolve(path));
      if (new Set(destinations).size !== destinations.length || paths.some((path) => destinations.includes(resolve(path)))) {
        throw new Error('Use distinct new paths for the output report and sheet.');
      }
      const { compareRegions } = await import('./vision.mjs');
      return emit(await compareRegions(first, second, await load(paths[2]), values.sheet), values.out);
    }
    case 'blind': {
      const { blindReviewPack } = await import('./vision.mjs');
      const detailSpec = values.regions === undefined ? undefined : await load(values.regions);
      const packs = values.packs === undefined ? 1 : Number(values.packs);
      return emit(await blindReviewPack(first, paths.slice(1), values.out, detailSpec, { packs }));
    }
    case 'unblind': {
      const { unblindReview } = await import('./unblind.mjs');
      const [key, scores] = await Promise.all([load(first), load(second)]);
      return emit(await unblindReview(key, scores), values.out, { flag: 'wx' });
    }
    case 'mask':
    case 'markup': {
      const { createEditMask, createEditMarkup } = await import('./vision.mjs');
      const regions = (values['edit-region'] ?? []).map(regionOf);
      if (regions.includes(undefined)) throw new Error('Give a normalized box for every edit region.');
      const polygonFiles = values['edit-polygon'] ?? [];
      if (polygonFiles.some((path) => resolve(path) === resolve(values.out))) {
        throw new Error('Use a different path for the ' + command + ' and polygon recipe.');
      }
      const polygons = await Promise.all(polygonFiles.map(load));
      const image = command === 'mask'
        ? await createEditMask(first, regions, values.out, { polygons, guide: values.guide })
        : await createEditMarkup(first, regions, values.out, { polygons, color: values.color });
      return emit(image);
    }
    case 'drift':
    case 'edges': {
      if (values.out && paths.some((path) => resolve(path) === resolve(values.out))) {
        throw new Error('Use a different path for the ' + command + ' report.');
      }
      if (command === 'edges') {
        const { compareEdgeOverlap } = await import('./vision.mjs');
        return emit(await compareEdgeOverlap(first, second, regionOf(values.region)), values.out);
      }
      const { compareEditDrift } = await import('./vision.mjs');
      const polygonFiles = values['edit-polygon'] ?? [];
      const protectedFiles = values['protect-polygon'] ?? [];
      if (values.out && [...polygonFiles, ...protectedFiles].some((path) => resolve(path) === resolve(values.out))) {
        throw new Error('Use a different path for the drift report and the polygon recipes.');
      }
      const limit = values['max-protected-change'];
      const maximum = Number(limit);
      if (limit !== undefined && (!limit.trim() || !Number.isFinite(maximum) || maximum < 0 || maximum > 100)) {
        throw new Error('Maximum protected change must be a percent from 0 to 100.');
      }
      const [polygons, protectedPolygons] = await Promise.all([
        Promise.all(polygonFiles.map(load)), Promise.all(protectedFiles.map(load)),
      ]);
      const report = await compareEditDrift(first, second, (values['edit-region'] ?? []).map(regionOf), { polygons, protectedPolygons });
      if (limit !== undefined) {
        const areas = [report.protected, ...(report.protectedPolygons ?? [])];
        const passed = areas.every(({ pixels, changedPixels }) => changedPixels * 100 <= pixels * maximum);
        report.guard = { maximumPercent: maximum, passed };
        if (!passed) process.exitCode = 2;
      }
      return emit(report, values.out);
    }
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});

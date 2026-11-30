export const slots = {
  moment: 'Moment and subject',
  values: 'Value structure',
  light: 'Light and falloff',
  space: 'Framing and depth',
  color: 'Color roles',
  material: 'Surface behavior',
  finish: 'Drawing and finish',
};

export const referenceRoles = Object.freeze(['style', 'layout', 'subject', 'finish', 'target', 'insert']);
const layerKinds = new Set(['subject', 'object', 'text', 'panel', 'background']);
const hasText = (value) => typeof value === 'string' && value.trim().length > 0;
const isList = (value) => Array.isArray(value);
const strings = (value) => isList(value) && value.every(hasText);
const byId = (values = []) => new Map(values.filter((entry) => entry?.id).map((entry) => [entry.id, entry]));
const idPattern = /^[a-z][a-z0-9-]*$/;
const hexPattern = /^#[0-9a-f]{6}$/i;
const round = (value) => Number(value.toFixed(4));

export function validBox(box) {
  return isList(box) && box.length === 4 && box.every(Number.isFinite) &&
    box[0] >= 0 && box[1] >= 0 && box[2] > 0 && box[3] > 0 &&
    box[0] + box[2] <= 1.000001 && box[1] + box[3] <= 1.000001;
}

function contains(parent, child) {
  const [x, y, w, h] = parent;
  const [left, top, width, height] = child;
  return left >= x - .000001 && top >= y - .000001 &&
    left + width <= x + w + .000001 && top + height <= y + h + .000001;
}

export function lint(draft) {
  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) {
    return [{ gate: 'intent', path: '$', level: 'error', message: 'Draft must be an object.' }];
  }
  const issues = [];
  const error = (gate, path, message) => issues.push({ gate, path, level: 'error', message });
  const warn = (gate, path, message) => issues.push({ gate, path, level: 'warning', message });

  // 1. Intended deliverable
  if (!['generate', 'edit'].includes(draft.mode)) error('intent', 'mode', 'Choose generate or edit.');
  if (!hasText(draft.brief)) error('intent', 'brief', 'Describe what the finished image should show.');

  // 2. Canvas (a design space, independent of provider output sizes)
  for (const key of ['width', 'height']) {
    const size = draft.canvas?.[key];
    if (!Number.isInteger(size) || size < 64 || size > 16384) {
      error('canvas', 'canvas.' + key, 'Use an integer between 64 and 16384.');
    }
  }

  // 3. Focal subject
  if (!hasText(draft.focal)) error('focal', 'focal', 'Name the first visual read and the feature that makes it distinct.');

  // 4. Seven visible decisions
  for (const key of Object.keys(slots)) {
    if (!hasText(draft.decisions?.[key])) error('decisions', 'decisions.' + key, 'Describe an observable choice for ' + slots[key].toLowerCase() + '.');
  }

  // 5. Reference order and scope
  const refs = isList(draft.references) ? draft.references : [];
  if (draft.references !== undefined && !isList(draft.references)) error('references', 'references', 'Use an ordered array.');
  const refIds = new Set();
  for (const [i, ref] of refs.entries()) {
    const prefix = 'references.' + i;
    if (!idPattern.test(ref?.id || '') || refIds.has(ref.id)) error('references', prefix + '.id', 'Use a distinct lowercase identifier.');
    else refIds.add(ref.id);
    if (!hasText(ref?.file)) error('references', prefix + '.file', 'Give the file path used at attachment time.');
    if (!referenceRoles.includes(ref?.role)) error('references', prefix + '.role', 'Choose style, layout, subject, finish, target or insert.');
    if (!hasText(ref?.use)) error('references', prefix + '.use', 'Describe which visible properties the image contributes.');
  }

  // 6. Edit contract
  const targets = refs.filter((ref) => ref?.role === 'target');
  const preserve = draft.preserve ?? [];
  const change = draft.change ?? [];
  if (!strings(preserve) || !strings(change)) error('edit', 'preserve/change', 'Give arrays of visible elements.');
  if (draft.mode === 'edit' && (targets.length !== 1 || refs[0]?.role !== 'target')) {
    error('edit', 'references', 'An edit needs exactly one target and it must be image 1.');
  }
  if (draft.mode === 'edit' && (!preserve.length || !change.length)) error('edit', 'preserve/change', 'Name at least one change and one invariant.');
  if (draft.mode === 'generate' && targets.length) error('edit', 'references', 'Use an edit target only in edit mode.');
  if (strings(preserve) && strings(change)) {
    const invariant = new Set(preserve.map((part) => part.trim().toLowerCase()));
    if (change.some((part) => invariant.has(part.trim().toLowerCase()))) {
      error('edit', 'preserve/change', 'A named element cannot be both preserved and changed.');
    }
  }

  // 7. Region geometry
  const layout = isList(draft.layout) ? draft.layout : [];
  if (draft.layout !== undefined && !isList(draft.layout)) error('layout', 'layout', 'Use an array of regions.');
  const layerIds = new Set();
  const layers = byId(layout);
  for (const [i, layer] of layout.entries()) {
    const prefix = 'layout.' + i;
    if (!idPattern.test(layer?.id || '') || layerIds.has(layer.id)) error('layout', prefix + '.id', 'Use a distinct lowercase identifier.');
    else layerIds.add(layer.id);
    if (!layerKinds.has(layer?.kind)) error('layout', prefix + '.kind', 'Choose subject, object, text, panel or background.');
    if (!validBox(layer?.box)) error('layout', prefix + '.box', 'Use normalized [left, top, width, height] within the page.');
    if (!hasText(layer?.description)) error('layout', prefix + '.description', 'Describe this region and its role.');
    if (!Number.isInteger(layer?.z)) error('layout', prefix + '.z', 'Use an integer drawing order.');
    if (layer?.guide !== undefined) {
      const guide = layer.guide;
      const shape = guide?.shape ?? 'rect';
      if (!guide || Array.isArray(guide) || typeof guide !== 'object' || typeof guide.fill !== 'string' || !hexPattern.test(guide.fill) ||
          !['rect', 'ellipse', 'polygon', 'polyline'].includes(shape) || (layer.kind === 'text' && shape !== 'rect')) {
        error('layout', prefix + '.guide', 'Give a six-digit color and a rect, ellipse, polygon or polyline for the placement guide.');
      } else if (shape === 'polygon' || shape === 'polyline') {
        const points = guide.points;
        const minimum = shape === 'polyline' ? 2 : 3;
        if (!Array.isArray(points) || points.length < minimum || points.length > 120 || points.some((point) =>
          !Array.isArray(point) || point.length !== 2 || !point.every((v) => Number.isFinite(v) && v >= 0 && v <= 1)
        )) {
          error('layout', prefix + '.guide.points', 'A ' + shape + ' needs ' + minimum + '–120 [x,y] points normalized within its own region.');
        }
      } else if (guide.points !== undefined) {
        error('layout', prefix + '.guide.points', 'Only a polygon or polyline can specify points.');
      }
      if (shape === 'polyline' && (!Number.isFinite(guide.strokeWidth) || guide.strokeWidth <= 0 || guide.strokeWidth > .3)) {
        error('layout', prefix + '.guide.strokeWidth', 'Set polyline width above 0 and at most 0.3 of the region’s shorter edge.');
      } else if (shape !== 'polyline' && guide?.strokeWidth !== undefined) {
        error('layout', prefix + '.guide.strokeWidth', 'Only a polyline can specify stroke width.');
      }
      const font = guide?.font;
      if (font !== undefined && (layer.kind !== 'text' || !['serif', 'sans-serif', 'monospace'].includes(font))) {
        error('layout', prefix + '.guide.font', 'Text guides can use serif, sans-serif, or monospace.');
      }
      if (guide?.bold !== undefined && (layer.kind !== 'text' || typeof guide.bold !== 'boolean')) {
        error('layout', prefix + '.guide.bold', 'Text guide bold must be a Boolean.');
      }
      for (const scale of ['widthScale', 'heightScale']) {
        const value = guide?.[scale];
        if (value !== undefined && (layer.kind !== 'text' || !Number.isFinite(value) || value < 0.5 || value > 4)) {
          error('layout', prefix + '.guide.' + scale, 'Text guide ' + scale + ' must be between 0.5 and 4.');
        }
      }
      const tracking = guide?.tracking;
      if (tracking !== undefined && (layer.kind !== 'text' || !Number.isFinite(tracking) || tracking < -.25 || tracking > .5)) {
        error('layout', prefix + '.guide.tracking', 'Text guide tracking must be between -0.25 and 0.5 em.');
      }
      const outline = guide?.outline;
      if (outline !== undefined && (layer.kind !== 'text' || !outline || typeof outline !== 'object' || isList(outline) ||
          typeof outline.color !== 'string' || !hexPattern.test(outline.color) ||
          !Number.isFinite(outline.width) || outline.width <= 0 || outline.width > .25)) {
        error('layout', prefix + '.guide.outline', 'A text outline needs a six-digit color and width above 0 and at most 0.25 em.');
      }
    }
  }

  // 8. Overlap, panel containment and ordering
  for (const [i, layer] of layout.entries()) {
    if (!layer?.within) continue;
    const parent = layers.get(layer.within);
    if (!parent || parent.kind !== 'panel' || layer.kind === 'panel') {
      error('relations', 'layout.' + i + '.within', 'Only a non-panel region can belong to an existing panel.');
    } else if (!validBox(parent.box) || !validBox(layer.box) || !contains(parent.box, layer.box) || layer.z <= parent.z) {
      error('relations', 'layout.' + i, 'A region must fit within its panel and draw above it.');
    }
  }

  // 9. Exact lettering
  for (const [i, layer] of layout.entries()) {
    if (layer?.kind === 'text' && !hasText(layer.text)) error('lettering', 'layout.' + i + '.text', 'Give the exact visible lettering.');
    if (layer?.kind !== 'text' && layer?.text !== undefined) error('lettering', 'layout.' + i + '.text', 'Literal lettering belongs in a text region.');
    if (layer?.align !== undefined && (layer.kind !== 'text' || !['left', 'center', 'right'].includes(layer.align))) {
      error('lettering', 'layout.' + i + '.align', 'Text regions can align left, center or right.');
    }
  }

  // 10. Palette evidence
  const palette = isList(draft.palette) ? draft.palette : [];
  if (draft.palette !== undefined && !isList(draft.palette)) error('palette', 'palette', 'Use an array of swatches.');
  for (const [i, swatch] of palette.entries()) {
    if (!hexPattern.test(swatch?.hex || '') || !hasText(swatch?.use)) {
      error('palette', 'palette.' + i, 'Give a six-digit hex swatch and its visible role.');
    }
  }

  // 11. Known failure vocabulary
  if (!strings(draft.exclude ?? [])) error('failure-modes', 'exclude', 'Use an array of concrete unwanted visible details.');
  else if ((draft.exclude ?? []).length > 7) warn('failure-modes', 'exclude', 'Keep exclusions focused on the most likely visible failures.');

  // 12. GPT Image prompt dialect
  for (const [key, value] of Object.entries({ brief: draft.brief, ...draft.decisions })) {
    if (typeof value === 'string' && /abs_centralized|bbox_coord_space|--(?:ar|stylize|chaos)\b|<lora:/i.test(value)) {
      error('dialect', key === 'brief' ? key : 'decisions.' + key, 'Translate model-specific syntax into prose or the layout fields.');
    }
  }

  // 13. Observability and room for revision
  if (Object.values(draft.decisions ?? {}).filter(hasText).some((value) => value.length > 1100)) {
    warn('diagnosability', 'decisions', 'Shorten long slots to a single dominant choice and its visible evidence.');
  }
  if ((draft.references ?? []).length > 5 && isList(draft.references)) {
    warn('diagnosability', 'references', 'Consider one authority per visual attribute. Extra references can encourage style drift.');
  }
  return issues;
}

const percent = (value) => (round(value * 100)) + '%';

export function apiSize({ width, height }) {
  const longest = Math.max(width, height);
  const shortest = Math.min(width, height);
  const area = width * height;
  if (width % 16 === 0 && height % 16 === 0 && longest <= 3840 && longest / shortest <= 3 &&
      area >= 655360 && area <= 8294400) return width + 'x' + height;
  return 'auto';
}

function fitApiCanvas(canvas) {
  if (apiSize(canvas) !== 'auto') return canvas;
  const nearby = (size) => [Math.floor(size / 16) * 16, Math.ceil(size / 16) * 16];
  const ratio = canvas.width / canvas.height;
  const options = nearby(canvas.width).flatMap((width) =>
    nearby(canvas.height).map((height) => ({
      width, height,
      error: (width / canvas.width - 1) ** 2 + (height / canvas.height - 1) ** 2,
    })));
  const best = options.filter((entry) => apiSize(entry) !== 'auto' &&
    Math.abs((entry.width / entry.height) / ratio - 1) <= .02)
    .sort((a, b) => a.error - b.error)[0];
  if (!best) throw new Error('No supported nearby API size preserves the canvas ratio within 2%. Choose a supported design canvas.');
  return best;
}

function trimInstruction({ width, height }) {
  let divisor = width;
  let remainder = height;
  while (remainder) {
    const next = divisor % remainder;
    divisor = remainder;
    remainder = next;
  }
  return `Return the entire image at ${width / divisor} parts wide by ${height / divisor} parts tall.`;
}

const isSunburstOrFlare = (model) => /^gpt-image-2\.[56]-(?:sunburst|flare)(?:-\d{4}-\d{2}-\d{2})?$/.test(model);

export function supportsEditMarkup(model) {
  return isSunburstOrFlare(model);
}

export function apiQualities(model = 'gpt-image-2') {
  return ['low', 'medium', 'high', ...(isSunburstOrFlare(model) ? ['xhigh', 'max'] : []), 'auto'];
}

export function compile(draft, { model = 'gpt-image-2', quality = 'high', withoutReference, fitCanvas = false, compactEdit = false } = {}) {
  const issues = lint(draft);
  if (issues.some(({ level }) => level === 'error')) {
    throw new Error(issues.filter(({ level }) => level === 'error').map(({ path, message }) => path + ': ' + message).join('\n'));
  }
  if (!hasText(model)) throw new Error('Specify a GPT Image model.');
  const qualities = apiQualities(model);
  if (!qualities.includes(quality)) throw new Error('Quality for ' + model + ' must be one of ' + qualities.join(', ') + '.');
  if (compactEdit && draft.mode !== 'edit') throw new Error('A compact edit prompt requires an edit draft.');
  const customCanvas = model.startsWith('gpt-image-2');
  if (fitCanvas && !customCanvas) throw new Error('Canvas fitting requires a GPT Image 2 model.');
  const canvas = fitCanvas ? fitApiCanvas(draft.canvas) : draft.canvas;
  const { width, height } = canvas;
  const inputs = draft.references ?? [];
  const omitIds = new Set(withoutReference === undefined ? [] : [withoutReference].flat());
  for (const id of omitIds) {
    const omitted = inputs.find((input) => input.id === id);
    if (!omitted) throw new Error('Unknown reference ID: ' + id);
    if (omitted.role === 'target') throw new Error('The edit target is required in every prompt variant.');
  }
  const refs = inputs.filter(({ id }) => !omitIds.has(id)).map((ref, i) => ({ ...ref, index: i + 1 }));
  const editInstructions = [];
  if (draft.change?.length) editInstructions.push('Change only these elements:\n' + draft.change.map((entry) => '- ' + entry).join('\n'));
  if (draft.preserve?.length) editInstructions.push('Preserve these elements:\n' + draft.preserve.map((entry) => '- ' + entry).join('\n'));
  const sections = compactEdit
    ? [trimInstruction(canvas), draft.brief.trim(), ...editInstructions]
    : [
        draft.brief.trim(),
        'Use a ' + width + ' × ' + height + ' design canvas (width × height).',
        'Focal read: ' + draft.focal.trim(),
        ...Object.entries(slots).map(([key, title]) => title + ': ' + draft.decisions[key].trim()),
      ];
  if (refs.length) sections.push('Image inputs in attachment order:\n' + refs.map(({ index, role, use }) =>
    'Image ' + index + ' (' + role + '): ' + use.trim()).join('\n'));
  if (draft.layout?.length) {
    const names = byId(draft.layout);
    const ordered = [...draft.layout].sort((a, b) => a.z - b.z);
    sections.push('Composition from back to front. Positions are approximate shares of the full canvas from its upper-left corner.\n' + ordered.map((layer) => {
      const [x, y, w, h] = layer.box;
      const parent = layer.within ? ' Inside ' + names.get(layer.within).id + '.' : '';
      const alignment = layer.align ? ' Use ' + layer.align + ' alignment within this region.' : '';
      const written = layer.kind === 'text' ? ' Render exactly ' + JSON.stringify(layer.text) + '.' + alignment : '';
      return layer.id + ' — left ' + percent(x) + ', top ' + percent(y) + ', width ' + percent(w) + ', height ' + percent(h) +
        '. ' + layer.description.trim() + written + parent;
    }).join('\n'));
  }
  if (draft.palette?.length) sections.push('Palette cues: ' + draft.palette.map(({ hex, use }) => hex.toUpperCase() + ' for ' + use).join(', ') + '.');
  if (!compactEdit) sections.push(...editInstructions);
  if (draft.exclude?.length) sections.push('Keep the image free of ' + draft.exclude.join(', ') + '.');
  const prompt = sections.join('\n\n');
  const size = customCanvas ? apiSize(canvas) : 'auto';
  return { prompt, references: refs, warnings: issues, request: {
    endpoint: refs.length ? '/v1/images/edits' : '/v1/images/generations',
    method: 'POST',
    encoding: refs.length ? 'multipart/form-data' : 'application/json',
    fields: { model, prompt, size, quality, output_format: 'png' },
    files: refs.map(({ file }) => ({ field: 'image[]', file })),
  } };
}

export function applyCorrection(draft, correction) {
  if (!Object.hasOwn(slots, correction?.slot ?? '') || !hasText(correction?.replacement) ||
      !hasText(correction?.evidence)) {
    throw new Error('A correction needs one valid decision slot, replacement prose and visible evidence.');
  }
  const updated = JSON.parse(JSON.stringify(draft));
  const before = updated.decisions?.[correction.slot];
  if (!hasText(before) || before.trim() === correction.replacement.trim()) {
    throw new Error('The chosen slot needs a visibly different replacement.');
  }
  updated.decisions[correction.slot] = correction.replacement.trim();
  updated.history = [...(updated.history ?? []), {
    slot: correction.slot, before, after: updated.decisions[correction.slot], evidence: correction.evidence,
  }];
  return updated;
}

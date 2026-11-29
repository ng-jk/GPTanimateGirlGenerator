import { compile } from './core.mjs';

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const hasText = (value) => typeof value === 'string' && Boolean(value.trim());

function checkFields(value, allowed, name) {
  if (!isObject(value) || Object.keys(value).some((field) => !allowed.includes(field))) {
    throw new Error(name + ' must be an object using only: ' + allowed.join(', ') + '.');
  }
}

function compileVariant(draft, variant, settings, resolveFile) {
  const name = 'Variant ' + variant.id;
  const without = variant.without ?? [];
  const files = variant.files ?? {};
  if (Object.hasOwn(variant, 'without') &&
      (!Array.isArray(variant.without) || !without.every(hasText) || new Set(without).size !== without.length)) {
    throw new Error(name + ' without must contain distinct reference IDs.');
  }
  if (Object.hasOwn(variant, 'files') &&
      (!isObject(variant.files) || !Object.values(files).every(hasText))) {
    throw new Error(name + ' files must map reference IDs to non-empty file paths.');
  }
  const hasChange = Object.hasOwn(variant, 'change');
  if (hasChange && draft.mode !== 'edit') {
    throw new Error(name + ' can only replace change instructions in an edit draft.');
  }
  if (hasChange && (!Array.isArray(variant.change) || !variant.change.length || !variant.change.every(hasText))) {
    throw new Error(name + ' change must be a non-empty list of edit instructions.');
  }

  const references = draft.references ?? [];
  const refsById = new Map(references.map((ref) => [ref.id, ref]));
  for (const id of Object.keys(files)) {
    if (!refsById.has(id)) throw new Error(name + ' uses unknown reference ID: ' + id);
    if (without.includes(id)) throw new Error(name + ' cannot omit and replace the same reference: ' + id);
  }
  let ordered = references;
  if (Object.hasOwn(variant, 'order')) {
    for (const id of without) {
      if (!refsById.has(id)) throw new Error('Unknown reference ID: ' + id);
      if (refsById.get(id).role === 'target') throw new Error('The edit target is required in every prompt variant.');
    }
    const retained = references.filter(({ id }) => !without.includes(id));
    const { order } = variant;
    if (!Array.isArray(order) || order.length !== retained.length || new Set(order).size !== order.length ||
        !order.every((id) => refsById.has(id) && !without.includes(id))) {
      throw new Error(name + ' order must list each retained reference ID exactly once.');
    }
    ordered = [...order.map((id) => refsById.get(id)), ...without.map((id) => refsById.get(id))];
  }
  const variantDraft = {
    ...draft,
    references: ordered.map((ref) => ({ ...ref, file: resolveFile(Object.hasOwn(files, ref.id) ? files[ref.id] : ref.file) })),
    ...(hasChange ? { change: variant.change } : {}),
  };
  return { product: compile(variantDraft, { ...settings, withoutReference: without }), change: variantDraft.change ?? [] };
}

function referenceChanges(baseline, variant) {
  const baseFiles = new Map(baseline.map(({ id, file }) => [id, file]));
  const variantFiles = new Map(variant.map(({ id, file }) => [id, file]));
  const changes = {
    added: variant.filter(({ id }) => !baseFiles.has(id)).map(({ id }) => id),
    removed: baseline.filter(({ id }) => !variantFiles.has(id)).map(({ id }) => id),
    replaced: variant.filter(({ id, file }) => baseFiles.has(id) && baseFiles.get(id) !== file).map(({ id }) => id),
  };
  const previousOrder = baseline.filter(({ id }) => variantFiles.has(id)).map(({ id }) => id);
  const nextOrder = variant.filter(({ id }) => baseFiles.has(id)).map(({ id }) => id);
  if (previousOrder.some((id, index) => id !== nextOrder[index])) {
    changes.order = { before: baseline.map(({ id }) => id), after: variant.map(({ id }) => id) };
  }
  return changes;
}

export function compileExperiment(draft, matrix, settings = {}, resolveFile = (file) => file) {
  checkFields(matrix, ['baseline', 'variants'], 'Experiment matrix');
  if (!hasText(matrix.baseline) || !Array.isArray(matrix.variants) || matrix.variants.length < 2) {
    throw new Error('Provide a baseline ID and at least two experiment variants.');
  }
  const ids = new Set();
  for (const variant of matrix.variants) {
    checkFields(variant, ['id', 'without', 'files', 'change', 'order'], 'Experiment variant');
    if (typeof variant.id !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(variant.id) || ids.has(variant.id)) {
      throw new Error('Variant IDs must be distinct and start with a letter, followed by letters, numbers or hyphens.');
    }
    ids.add(variant.id);
  }
  if (!ids.has(matrix.baseline)) throw new Error('The baseline ID must name one of the variants.');

  compile(draft, settings);
  const variants = matrix.variants.map((variant) => ({
    id: variant.id,
    ...compileVariant(draft, variant, settings, resolveFile),
  }));
  const baseline = variants.find(({ id }) => id === matrix.baseline);
  return {
    baseline: matrix.baseline,
    variants: variants.map(({ id, product, change }) => {
      const changes = referenceChanges(baseline.product.references, product.references);
      if (change.length !== baseline.change.length || change.some((line, index) => line !== baseline.change[index])) {
        changes.instructions = { before: [...baseline.change], after: [...change] };
      }
      return { id, changes, product };
    }),
  };
}

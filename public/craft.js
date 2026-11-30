import { apiQualities, applyCorrection, compile, referenceRoles, slots, supportsEditMarkup } from '/craft-compiler/core.mjs';
import { compileExperiment } from '/craft-compiler/experiment.mjs';

const $ = (id) => document.getElementById(id);
const form = $('draft-form');
const referenceList = $('reference-list');
const jsonFormat = (value) => JSON.stringify(value, null, 2) + '\n';
const labels = Object.entries(slots);
let draft = { mode: 'generate', canvas: { width: 1024, height: 1536 }, decisions: {} };
let compiledFormat;
let jsonEdited = false;
let experiment;
let renderConfig;
let renderInputs;
let guideTargetKey;
let rendering = false;
let renderUrl;

for (const [key, description] of labels) {
  const row = document.createElement('div');
  row.className = 'field';
  const label = document.createElement('label');
  label.htmlFor = 'decision-' + key;
  label.textContent = description;
  const input = document.createElement('textarea');
  input.id = label.htmlFor;
  input.name = key;
  input.rows = 2;
  row.append(label, input);
  $('decisions').append(row);
  $('correction-slot').append(new Option(description, key));
}

function announce(message, error = false) {
  $('craft-status').textContent = message;
  $('craft-status').toggleAttribute('data-error', error);
}

function currentDraft() {
  const fields = new FormData(form);
  return {
    ...draft,
    mode: fields.get('mode'),
    brief: fields.get('brief'),
    focal: fields.get('focal'),
    canvas: { ...draft.canvas, width: Number(fields.get('width')), height: Number(fields.get('height')) },
    decisions: { ...draft.decisions, ...Object.fromEntries(labels.map(([key]) => [key, fields.get(key)])) },
  };
}

function clearOutput() {
  $('compiled').value = '';
  $('copy').disabled = true;
  $('save-output').disabled = true;
  $('attachment-panel').hidden = true;
  $('warnings').hidden = true;
  $('render-mask-panel').hidden = true;
  renderInputs = undefined;
  updateRenderButton();
}

function useDraft(value, retainOmission = false) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Draft JSON must be an object.');
  draft = value;
  jsonEdited = false;
  $('mode').value = value.mode ?? '';
  $('compact-edit-options').hidden = value.mode !== 'edit';
  $('brief').value = value.brief ?? '';
  $('focal').value = value.focal ?? '';
  $('width').value = value.canvas?.width ?? '';
  $('height').value = value.canvas?.height ?? '';
  for (const [key] of labels) $('decision-' + key).value = value.decisions?.[key] ?? '';
  $('draft-json').value = jsonFormat(draft);
  renderReferences();
  refreshOmissions(retainOmission ? $('omit').value : '');
  showHistory(draft.history);
  $('correction-status').hidden = true;
  clearOutput();
  invalidateExperiment();
}

function attachments() {
  return Array.isArray(draft.references) ? draft.references : [];
}

function refreshOmissions(omission = $('omit').value) {
  const choices = [new Option('Keep all references', '')];
  for (const reference of attachments()) {
    if (typeof reference?.id === 'string' && reference.role !== 'target') {
      choices.push(new Option('Omit ' + reference.id, reference.id));
    }
  }
  $('omit').replaceChildren(...choices);
  $('omit').value = choices.some(({ value }) => value === omission) ? omission : '';
  $('omit-field').hidden = choices.length < 2;
  $('experiment-starter').disabled = choices.length < 2;
}

function renderReferences() {
  const references = attachments();
  $('reference-title').textContent = references.length ? 'Image attachments (' + references.length + ')' : 'Image attachments';
  referenceList.replaceChildren(...references.map((reference, index) => {
    const row = $('reference-template').content.firstElementChild.cloneNode(true);
    row.dataset.index = index;
    row.querySelector('legend').textContent = 'Image ' + (index + 1);
    const select = row.querySelector('select');
    const option = (role) => new Option(role[0].toUpperCase() + role.slice(1), role);
    select.append(new Option('Select a role', ''), ...referenceRoles.map(option));
    for (const field of row.querySelectorAll('[data-reference]')) {
      const value = reference?.[field.dataset.reference];
      if (typeof value === 'string') field.value = value;
    }
    if (!referenceRoles.includes(reference?.role)) select.value = '';
    row.querySelector('[data-action="up"]').disabled = index === 0;
    row.querySelector('[data-action="down"]').disabled = index === references.length - 1;
    return row;
  }));
  setReferenceEditingState();
}

function setReferenceEditingState() {
  $('reference-json-warning').hidden = !jsonEdited;
  for (const row of referenceList.children) row.disabled = jsonEdited;
  $('add-reference').disabled = jsonEdited;
}

function changeReferences(references) {
  draft = { ...draft, references };
  refreshOmissions();
  $('draft-json').value = jsonFormat(currentDraft());
  clearOutput();
  invalidateExperiment();
  announce('Attachments changed. Compile again to update the output.');
}

function showHistory(history) {
  const entries = Array.isArray(history) ? history.filter((entry) => Object.hasOwn(slots, entry?.slot)) : [];
  $('history-panel').hidden = entries.length === 0;
  $('history-title').textContent = 'Revision history (' + entries.length + ')';
  $('correction-history').replaceChildren(...entries.map(({ slot, evidence, before, after }) => {
    const row = item(slots[slot]);
    for (const [label, value] of [['Observation', evidence], ['Before', before], ['After', after]]) {
      const paragraph = document.createElement('p');
      const heading = document.createElement('strong');
      heading.textContent = label + ' ';
      paragraph.append(heading, String(value ?? ''));
      row.append(paragraph);
    }
    return row;
  }));
}

function correctDraft() {
  const status = $('correction-status');
  status.hidden = false;
  try {
    if (jsonEdited) throw new Error('Apply the edited draft JSON before revising a decision.');
    const correction = {
      slot: $('correction-slot').value,
      evidence: $('correction-evidence').value.trim(),
      replacement: $('correction-replacement').value.trim(),
    };
    const updated = applyCorrection(currentDraft(), correction);
    compile(updated);
    useDraft(updated, true);
    compileDraft();
    status.hidden = false;
    const message = 'Revised ' + slots[correction.slot].toLowerCase() + '.';
    status.textContent = !$('compact-edit-options').hidden && $('compact-edit').checked
      ? message + ' Add this direction to the brief or change list to include it in the compact output.'
      : message + ' The previous decision is in revision history.';
    status.removeAttribute('data-error');
  } catch (error) {
    status.textContent = error.message;
    status.setAttribute('data-error', '');
  }
}

function download(name, value, type) {
  const url = URL.createObjectURL(new Blob([value], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function compileSettings(input, target) {
  return {
    model: renderConfig?.imageModel,
    quality: $('quality').value,
    fitCanvas: target === 'api' && $('fit-canvas').checked,
    compactEdit: input.mode === 'edit' && $('compact-edit').checked,
  };
}

function compilationPayload(result, format) {
  if (format === 'chatgpt') return result.prompt;
  if (format === 'api') return result.request;
  const paths = result.references.map(({ file }) => file);
  return { prompt: result.prompt, ...(paths.length ? { referenced_image_paths: paths } : {}) };
}

function compileDraft() {
  clearOutput();
  if (jsonEdited) {
    announce('Apply the edited draft JSON before compiling.', true);
    return;
  }
  try {
    const format = $('target').value;
    const input = currentDraft();
    const result = compile(input, {
      ...compileSettings(input, format),
      withoutReference: $('omit').value || undefined,
    });
    const payload = compilationPayload(result, format);
    $('compiled').value = format === 'chatgpt' ? payload : jsonFormat(payload);
    compiledFormat = format;
    $('copy').disabled = false;
    $('save-output').disabled = false;
    $('attachment-panel').hidden = result.references.length === 0;
    $('attachments').replaceChildren(...result.references.map(({ role, file }) => item(role + ' · ' + file)));
    $('warnings').hidden = result.warnings.length === 0;
    $('warnings').replaceChildren(...result.warnings.map(({ path, message }) => item(path + ' · ' + message)));
    prepareRender(result.references);
    announce('Compiled. ' + (result.references.length ? 'Attach the listed images in order.' : 'No image attachments required.'));
  } catch (error) {
    announce(error.message, true);
  }
}

function updateRenderButton() {
  const missing = [...$('render-files').querySelectorAll('input')].some(input => !input.files.length);
  $('render-button').disabled = !renderConfig?.configured || !renderInputs || renderInputs.length > 16 ||
    missing || rendering;
}

function clearGuide() {
  $('render-mask').value = '';
  $('remove-mask').hidden = true;
}

function updateGuideType() {
  const canUseMarkup = supportsEditMarkup(renderConfig?.imageModel);
  $('render-guide-options').hidden = !canUseMarkup;
  if (!canUseMarkup) $('render-guide-kind').value = 'mask';
  const markup = $('render-guide-kind').value === 'markup';
  $('render-guide-label').textContent = markup ? 'Markup overlay (optional)' : 'Edit mask (optional)';
  $('render-mask-hint').textContent = markup
    ? 'Choose the target first. Upload a PNG up to 4 MiB with the same dimensions and visible marks on a transparent background.'
    : 'Choose the PNG target first. Use a PNG mask under 4 MB with the same dimensions. Fully transparent pixels mark the edit area.';
  $('remove-mask').textContent = markup ? 'Remove overlay' : 'Remove mask';
}

function prepareRender(references) {
  renderInputs = references;
  const container = $('render-files');
  const previous = new Map([...container.children].map(row => [row.dataset.key, row]));
  const target = references[0]?.role === 'target' ? references[0] : undefined;
  const targetKey = target && JSON.stringify([target.id, target.file]);
  if (targetKey !== guideTargetKey) clearGuide();
  guideTargetKey = targetKey;
  $('render-mask-panel').hidden = !target;
  updateGuideType();
  container.replaceChildren(...references.map(({ id, file, role }, index) => {
    const key = JSON.stringify([id, file]);
    const row = previous.get(key) ?? document.createElement('div');
    row.className = 'field';
    row.dataset.key = key;
    let input = row.querySelector('input');
    if (!input) {
      input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/png,image/jpeg,image/webp';
      row.append(document.createElement('label'), input);
    }
    input.id = 'render-input-' + (index + 1);
    const label = row.querySelector('label');
    label.htmlFor = input.id;
    label.textContent = 'Image ' + (index + 1) + ' · ' + role + ' · ' + file;
    return row;
  }));
  $('render-access').textContent = renderConfig?.configured
    ? renderConfig.imageModel + ' · One billable image per render. PNG, JPEG or WebP up to 4 MiB per file.'
    : 'Set OPENAI_API_KEY on the server to render drafts.';
  if (references.length > 16) $('render-access').textContent = 'Render supports up to 16 image attachments.';
  updateRenderButton();
}

function readUpload(file) {
  return new Promise((resolve, reject) => {
    if (!file || file.size > 4 * 1024 * 1024) {
      reject(new Error('Choose an image up to 4 MiB for each attachment.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read ' + file.name + '.'));
    reader.readAsDataURL(file);
  });
}

async function renderImage() {
  if ($('render-button').disabled) return;
  const input = currentDraft();
  const { quality, fitCanvas, compactEdit } = compileSettings(input, $('target').value);
  const withoutReference = $('omit').value || undefined;
  const files = [...$('render-files').querySelectorAll('input')].map(field => field.files[0]);
  const guideKind = $('render-guide-kind').value;
  const guideFile = guideTargetKey && $('render-mask').files[0];
  const status = $('render-status');
  status.removeAttribute('data-error');
  status.textContent = 'Rendering the submitted draft…';
  rendering = true;
  updateRenderButton();
  try {
    if (guideFile && (guideFile.type !== 'image/png' ||
        (guideKind === 'mask' ? guideFile.size >= 4_000_000 : guideFile.size > 4 * 1024 * 1024))) {
      throw new Error(guideKind === 'mask' ? 'Choose a PNG edit mask smaller than 4 MB.' : 'Choose a PNG markup overlay up to 4 MiB.');
    }
    const [uploads, guide] = await Promise.all([
      Promise.all(files.map(readUpload)),
      guideFile ? readUpload(guideFile) : undefined,
    ]);
    const response = await fetch('/api/craft/render', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ draft: input, quality, fitCanvas, compactEdit, withoutReference, uploads, [guideKind]: guide }),
    });
    if (!response.ok) {
      const failure = await response.json().catch(() => ({}));
      throw new Error(failure.error || 'The render could not be completed.');
    }
    const png = await response.blob();
    if (png.type !== 'image/png') throw new Error('The render did not return a PNG.');
    if (renderUrl) URL.revokeObjectURL(renderUrl);
    renderUrl = URL.createObjectURL(png);
    $('render-preview').src = renderUrl;
    $('render-preview').hidden = false;
    $('render-download').href = renderUrl;
    $('render-download').hidden = false;
    status.textContent = 'Image ready to download.';
  } catch (error) {
    status.textContent = error.message;
    status.setAttribute('data-error', '');
  } finally {
    rendering = false;
    updateRenderButton();
  }
}

async function loadRenderConfig() {
  try {
    const response = await fetch('/api/craft/config');
    if (!response.ok) throw new Error('Could not check render access.');
    renderConfig = await response.json();
    const quality = $('quality');
    const previous = quality.value;
    quality.replaceChildren(...apiQualities(renderConfig.imageModel).map(value => new Option(value, value)));
    quality.value = [...quality.options].some(option => option.value === previous) ? previous : 'high';
    if (renderInputs) compileDraft();
  } catch {
    $('render-access').textContent = 'Render access could not be checked. Reload the page to try again.';
  }
}

function experimentStatus(message, error = false) {
  $('experiment-status').textContent = message;
  $('experiment-status').toggleAttribute('data-error', error);
}

function invalidateExperiment() {
  if (experiment) experimentStatus('Inputs changed. Compile again to update the experiment.');
  experiment = undefined;
  $('experiment-results').hidden = true;
}

function showVariant() {
  const variant = experiment?.variants.find(({ id }) => id === $('experiment-variant').value);
  if (!variant) return;
  const { id, changes, product } = variant;
  const { references, warnings } = product;
  const deltas = [];
  for (const [property, label] of [['added', 'Added'], ['removed', 'Omitted'], ['replaced', 'Replaced']]) {
    if (changes[property].length) deltas.push(label + ' ' + changes[property].join(', '));
  }
  if (changes.order) deltas.push('Order changed from ' + changes.order.before.join(', ') + ' to ' + changes.order.after.join(', '));
  if (changes.instructions) deltas.push('Edit instructions changed.');
  const summary = id === experiment.baseline ? ['Baseline'] : deltas.length ? deltas : ['Same inputs as the baseline.'];
  $('experiment-delta').replaceChildren(...summary.map(item));
  const payload = compilationPayload(product, experiment.target);
  $('experiment-output').value = experiment.target === 'chatgpt' ? payload : jsonFormat(payload);
  $('experiment-attachment-panel').hidden = references.length === 0;
  $('experiment-attachments').replaceChildren(...references.map(({ role, file }) => item(role + ' · ' + file)));
  $('experiment-warnings').hidden = warnings.length === 0;
  $('experiment-warnings').replaceChildren(...warnings.map(({ path, message }) => item(path + ' · ' + message)));
}

function compileMatrix() {
  invalidateExperiment();
  try {
    if (jsonEdited) throw new Error('Apply the edited draft JSON before compiling the experiment.');
    const input = currentDraft();
    const target = $('target').value;
    const matrix = JSON.parse($('experiment-json').value);
    experiment = { target, ...compileExperiment(input, matrix, compileSettings(input, target)) };
    $('experiment-variant').replaceChildren(...experiment.variants.map(({ id }) =>
      new Option(id === experiment.baseline ? id + ' (baseline)' : id, id)));
    $('experiment-variant').value = experiment.baseline;
    showVariant();
    $('experiment-results').hidden = false;
    experimentStatus('Compiled ' + experiment.variants.length + ' variants.');
  } catch (error) {
    invalidateExperiment();
    experimentStatus(error.message, true);
  }
}

function item(text) {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
}

async function loadExample() {
  $('load-example').disabled = true;
  try {
    const response = await fetch('/craft-examples/' + $('example').value + '.json');
    if (!response.ok) throw new Error('The example could not be loaded.');
    useDraft(await response.json());
    compileDraft();
  } catch (error) {
    announce(error.message, true);
  } finally {
    $('load-example').disabled = false;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  compileDraft();
});
form.addEventListener('input', (event) => {
  if (!event.target.name) return;
  if (event.target.name === 'mode') $('compact-edit-options').hidden = event.target.value !== 'edit';
  if (!jsonEdited) $('draft-json').value = jsonFormat(currentDraft());
  clearOutput();
  invalidateExperiment();
  announce('Draft changed. Compile again to update the output.');
});
referenceList.addEventListener('input', ({ target }) => {
  const field = target.dataset.reference;
  if (!field || jsonEdited) return;
  const index = Number(target.closest('fieldset').dataset.index);
  const references = [...attachments()];
  const previous = references[index];
  references[index] = previous && typeof previous === 'object' && !Array.isArray(previous) ? { ...previous } : {};
  references[index][field] = target.value;
  changeReferences(references);
});
referenceList.addEventListener('click', ({ target }) => {
  const action = target.dataset.action;
  if (!action || jsonEdited) return;
  const index = Number(target.closest('fieldset').dataset.index);
  const references = [...attachments()];
  const [reference] = references.splice(index, 1);
  if (action !== 'remove') references.splice(index + (action === 'up' ? -1 : 1), 0, reference);
  changeReferences(references);
  renderReferences();
  const nextIndex = action === 'remove' ? Math.min(index, references.length - 1) : index + (action === 'up' ? -1 : 1);
  const nextRow = referenceList.children[nextIndex];
  const sameButton = nextRow?.querySelector('[data-action="' + action + '"]:enabled');
  (sameButton ?? nextRow?.querySelector('[data-reference]') ?? $('add-reference')).focus();
});
$('add-reference').addEventListener('click', () => {
  if (jsonEdited) return;
  const references = attachments();
  const ids = new Set(references.map((entry) => entry?.id));
  let number = 1;
  while (ids.has('image-' + number)) number++;
  const role = references.length === 0 && $('mode').value === 'edit' ? 'target' : 'style';
  changeReferences([...references, { id: 'image-' + number, file: '', role, use: '' }]);
  renderReferences();
  referenceList.lastElementChild.querySelector('[data-reference="file"]').focus();
});
$('advanced').addEventListener('toggle', () => {
  if ($('advanced').open && !jsonEdited) $('draft-json').value = jsonFormat(currentDraft());
});
$('draft-json').addEventListener('input', () => {
  jsonEdited = true;
  setReferenceEditingState();
  clearOutput();
  invalidateExperiment();
  announce('Apply the edited draft JSON to update the form.');
});
$('load-example').addEventListener('click', loadExample);
$('apply-correction').addEventListener('click', correctDraft);
$('load-draft').addEventListener('click', () => $('draft-file').click());
$('draft-file').addEventListener('change', async () => {
  const file = $('draft-file').files[0];
  if (!file) return;
  try {
    useDraft(JSON.parse(await file.text()));
    compileDraft();
  } catch (error) {
    announce('Could not open draft JSON. ' + error.message, true);
  } finally {
    $('draft-file').value = '';
  }
});
$('apply-draft').addEventListener('click', () => {
  try {
    useDraft(JSON.parse($('draft-json').value));
    compileDraft();
  } catch (error) {
    announce('Could not apply draft JSON. ' + error.message, true);
  }
});
$('save-draft').addEventListener('click', () => {
  if (jsonEdited) {
    announce('Apply the edited draft JSON before saving.', true);
    return;
  }
  download('prompt-craft-draft.json', jsonFormat(currentDraft()), 'application/json');
});
$('target').addEventListener('change', () => {
  $('api-options').hidden = $('target').value !== 'api';
  invalidateExperiment();
  compileDraft();
});
for (const id of ['quality', 'fit-canvas', 'compact-edit']) $(id).addEventListener('change', () => {
  invalidateExperiment();
  compileDraft();
});
$('omit').addEventListener('change', compileDraft);
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('compiled').value);
    announce('Copied to clipboard.');
  } catch {
    $('compiled').focus();
    $('compiled').select();
    announce('Output selected. Use your browser’s copy shortcut.');
  }
});
$('save-output').addEventListener('click', () => {
  const plain = compiledFormat === 'chatgpt';
  download(plain ? 'gpt-image-prompt.txt' : 'gpt-image-' + compiledFormat + '.json', $('compiled').value,
    plain ? 'text/plain' : 'application/json');
});
$('render-files').addEventListener('change', event => {
  if (guideTargetKey && event.target.id === 'render-input-1') clearGuide();
  updateRenderButton();
});
$('render-guide-kind').addEventListener('change', () => {
  clearGuide();
  updateGuideType();
});
$('render-mask').addEventListener('change', () => {
  $('remove-mask').hidden = !$('render-mask').files.length;
});
$('remove-mask').addEventListener('click', clearGuide);
$('render-button').addEventListener('click', renderImage);
$('render-jump').addEventListener('click', () => {
  const panel = $('render-panel');
  panel.open = true;
  panel.querySelector('summary').focus({ preventScroll: true });
});

$('experiment-jump').addEventListener('click', () => {
  const panel = $('experiment-panel');
  panel.open = true;
  panel.querySelector('summary').focus({ preventScroll: true });
});
$('experiment-starter').addEventListener('click', () => {
  const optional = [...$('omit').options].map(({ value }) => value).filter(Boolean);
  if (!optional.length) return;
  const without = $('omit').value || optional[0];
  $('experiment-json').value = jsonFormat({ baseline: 'all-inputs', variants: [
    { id: 'all-inputs' },
    { id: 'without-reference', without: [without] },
  ] });
  compileMatrix();
});
$('experiment-open').addEventListener('click', () => $('experiment-file').click());
$('experiment-file').addEventListener('change', async ({ target }) => {
  const file = target.files[0];
  if (!file) return;
  try {
    $('experiment-json').value = await file.text();
    compileMatrix();
  } catch (error) {
    invalidateExperiment();
    experimentStatus('Could not open matrix. ' + error.message, true);
  } finally {
    target.value = '';
  }
});
$('experiment-json').addEventListener('input', invalidateExperiment);
$('experiment-compile').addEventListener('click', compileMatrix);
$('experiment-variant').addEventListener('change', showVariant);
$('experiment-copy').addEventListener('click', async () => {
  if (!experiment) return;
  const output = $('experiment-output');
  try {
    await navigator.clipboard.writeText(output.value);
    experimentStatus('Variant copied.');
  } catch {
    output.focus();
    output.select();
    experimentStatus('Variant output selected. Use your browser’s copy shortcut.');
  }
});
$('experiment-download').addEventListener('click', () => {
  if (!experiment) return;
  const { target, baseline } = experiment;
  const variants = experiment.variants.map(({ id, changes, product }) => ({
    id, changes, references: product.references, payload: compilationPayload(product, target),
  }));
  download('gpt-image-experiment.json', jsonFormat({ target, baseline, variants }), 'application/json');
});

useDraft(draft);
loadExample();
loadRenderConfig();

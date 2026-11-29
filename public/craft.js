import { applyCorrection, compile, referenceRoles, slots } from '/craft-core.mjs';

const $ = (id) => document.getElementById(id);
const form = $('draft-form');
const referenceList = $('reference-list');
const jsonFormat = (value) => JSON.stringify(value, null, 2) + '\n';
const labels = Object.entries(slots);
let draft = { mode: 'generate', canvas: { width: 1024, height: 1536 }, decisions: {} };
let compiledFormat;
let jsonEdited = false;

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
      quality: $('quality').value,
      withoutReference: $('omit').value || undefined,
      fitCanvas: format === 'api' && $('fit-canvas').checked,
      compactEdit: input.mode === 'edit' && $('compact-edit').checked,
    });
    const paths = result.references.map(({ file }) => file);
    const encoded = {
      chatgpt: () => result.prompt,
      codex: () => jsonFormat({ prompt: result.prompt, ...(paths.length ? { referenced_image_paths: paths } : {}) }),
      api: () => jsonFormat(result.request),
    };
    $('compiled').value = encoded[format]();
    compiledFormat = format;
    $('copy').disabled = false;
    $('save-output').disabled = false;
    $('attachment-panel').hidden = paths.length === 0;
    $('attachments').replaceChildren(...result.references.map(({ role, file }) => item(role + ' · ' + file)));
    $('warnings').hidden = result.warnings.length === 0;
    $('warnings').replaceChildren(...result.warnings.map(({ path, message }) => item(path + ' · ' + message)));
    announce('Compiled. ' + (paths.length ? 'Attach the listed images in order.' : 'No image attachments required.'));
  } catch (error) {
    announce(error.message, true);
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
  compileDraft();
});
for (const id of ['quality', 'fit-canvas', 'omit', 'compact-edit']) $(id).addEventListener('change', compileDraft);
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

useDraft(draft);
loadExample();

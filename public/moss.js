const el = (id) => document.getElementById(id);
const form = el('draft-form');
const historyKey = 'moss-studio-recent-job';
const presetFields = ['draft', 'draft-type', 'reference', 'width', 'height', 'seed', 'strength', 'cfg', 'lora-timing', 'lora-start'];
const presetsKey = 'moss-studio-style-presets';
const reviewedCovers = new Map([
  ['kite-signal', { title: 'Kite Signal', seed: 809227 }],
  ['tidal-prism', { title: 'Tidal Prism', seed: 160721 }],
  ['latch', { title: 'Latch', seed: 348062, cfg: 1.9 }],
  ['lockkeeper', { title: 'Lockkeeper', seed: 528503 }],
  ['plumb', { title: 'Plumb', seed: 509148, cfg: 1.9 }],
  ['north-caliper', { title: 'North Caliper', seed: 348062 }],
]);
const reviewedAdapter = 'moss-lora-224-steps-196a0b8fe2bb4bc5a9730d2b17651203.safetensors';
let config;
let activeJob;
let requestKey;
let timer;
let pollGeneration = 0;
let exampleLoad;
let busy = false;
let running = false;

async function request(path, input) {
  const options = input === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  };
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'The studio could not complete the request.');
  return data;
}

function showError(error) {
  el('error').hidden = !error;
  el('error').textContent = error?.message || '';
}

function setButtons() {
  el('compile').disabled = busy || !config?.promptCraft;
  el('render').disabled = busy || running || !config?.comfy || !config?.promptCraft;
}

function showCompiled(result) {
  el('compiled').textContent = result.prompt;
  el('lint').textContent = result.lint;
  el('compiled-section').hidden = false;
  showReference(result.reference);
}

function showReference(reference) {
  const source = el('source-link');
  const url = reference && URL.canParse(reference) ? new URL(reference) : null;
  const safe = url?.protocol === 'https:' && ['civitai.com', 'www.civitai.com'].includes(url.host);
  source.hidden = !safe;
  if (safe) source.href = url.href;
  else source.removeAttribute('href');
}

function displayJob(job) {
  running = ['queued', 'running', 'canceling'].includes(job.status);
  setButtons();
  const progress = el('progress');
  progress.hidden = !running;
  if (typeof job.progress === 'number') progress.value = job.progress;
  else progress.removeAttribute('value');
  const status = {
    queued: job.queuePosition > 0 ? `Queued · position ${job.queuePosition}` : 'Queued',
    running: typeof job.progress === 'number' ? `Rendering · ${Math.round(job.progress * 100)}%` : 'Rendering',
    succeeded: job.image ? 'Render complete' : 'Comfy finished without an image output',
    failed: 'Render failed', canceling: 'Canceling', canceled: 'Canceled', expired: 'Job expired',
  };
  el('job-status').textContent = `${status[job.status] || job.status} · ${job.id}`;
  if (job.error) showError(new Error(job.error));
  if (job.status === 'succeeded' && job.image) {
    const path = `/api/moss/jobs/${job.id}/image`;
    el('image').src = path;
    el('image').hidden = false;
    el('image-link').href = path;
    el('image-link').hidden = false;
  }
}

async function poll(id) {
  const generation = ++pollGeneration;
  clearTimeout(timer);
  el('refresh').hidden = true;
  try {
    const job = await request(`/api/moss/jobs/${id}`);
    if (generation !== pollGeneration) return;
    showError();
    displayJob(job);
    if (running) timer = setTimeout(() => poll(id), 2500);
  } catch (error) {
    if (generation !== pollGeneration) return;
    showError(error);
    el('refresh').hidden = false;
    el('job-status').textContent = `Could not check job · ${id}`;
  }
}

el('refresh').addEventListener('click', () => activeJob && poll(activeJob));
el('image').addEventListener('error', () => {
  showError(new Error('The render finished, but the preview could not be loaded.'));
  el('refresh').hidden = false;
});

el('draft-type').addEventListener('change', () => {
  const layout = el('draft-type').value === 'layout';
  el('draft-label').textContent = layout ? 'Layout JSON' : 'Caption';
  el('draft-guide').textContent = layout ? 'Paste the draft with absolute xyxy boxes and its width and height.' :
    'Describe the framing, light, colors and paint or ink in the scene.';
});

form.addEventListener('input', () => {
  requestKey = undefined;
  cancelExampleLoad();
});

function presets() {
  try {
    const saved = JSON.parse(localStorage.getItem(presetsKey));
    return Array.isArray(saved) ? saved.filter((item) => typeof item?.name === 'string') : [];
  } catch {
    return [];
  }
}

function renderPresets(selected = '') {
  el('preset-list').replaceChildren(new Option('Select a style', ''));
  for (const { name } of presets()) el('preset-list').add(new Option(name, name));
  el('preset-list').value = selected;
}

function showLoraStart() {
  const scheduled = config?.lateLora && el('lora-timing').value === 'late';
  el('lora-start-field').hidden = !scheduled;
  el('lora-start').disabled = !scheduled;
}

el('lora-timing').addEventListener('change', showLoraStart);

function cancelExampleLoad() {
  if (!exampleLoad) return;
  exampleLoad = undefined;
  el('example-status').textContent = 'Choose a draft to load its layout and settings.';
}

el('example').addEventListener('change', async () => {
  const select = el('example');
  const key = select.value;
  const example = reviewedCovers.get(key);
  const status = el('example-status');
  if (!example) return;
  const load = Symbol();
  exampleLoad = load;
  select.value = '';
  status.textContent = `Loading ${example.title}…`;
  try {
    const draft = await request(`/moss-examples/${key}.json`);
    if (exampleLoad !== load) return;
    el('draft-type').value = 'layout';
    el('draft').value = JSON.stringify(draft, null, 2);
    el('width').value = draft.width;
    el('height').value = draft.height;
    el('seed').value = example.seed;
    el('cfg').value = example.cfg ?? 2.5;
    el('guidance-settings').open = example.cfg !== undefined;
    el('reference').value = '';
    const canReplay = config?.lateLora && config.adapter === reviewedAdapter;
    if (canReplay) {
      el('strength').value = '1.07';
      el('lora-timing').value = 'late';
      el('lora-start').value = '23';
    }
    requestKey = undefined;
    el('draft-type').dispatchEvent(new Event('change'));
    el('compiled-section').hidden = true;
    showReference('');
    showLoraStart();
    status.textContent = canReplay
      ? `${example.title} loaded with the reviewed settings.`
      : `${example.title} loaded. Exact replay uses MOSS SFT and the private 224-step adapter.`;
  } catch (error) {
    if (exampleLoad === load) status.textContent = error.message;
  } finally {
    if (exampleLoad === load) exampleLoad = undefined;
  }
});

el('save-preset').addEventListener('click', () => {
  const status = el('preset-status');
  const name = el('preset-name').value.trim();
  if (!name || !el('draft').value.trim() || !el('reference').reportValidity()) {
    status.textContent = 'Provide a name, draft and a valid reference URL if you include one.';
    return;
  }
  const next = { name, settings: Object.fromEntries(presetFields.map((id) => [id, el(id).value])) };
  const saved = presets().filter((item) => item.name !== name);
  if (saved.length >= 30) {
    status.textContent = 'The browser holds up to 30 styles. Use an existing name to replace a style.';
    return;
  }
  try {
    localStorage.setItem(presetsKey, JSON.stringify([...saved, next]));
    renderPresets(name);
    status.textContent = `Saved ${name} on this device.`;
  } catch {
    status.textContent = 'The browser could not save this style.';
  }
});

el('preset-list').addEventListener('change', () => {
  const saved = presets().find((item) => item.name === el('preset-list').value);
  if (!saved) return;
  cancelExampleLoad();
  el('lora-timing').value = 'full';
  el('lora-start').value = '55';
  el('cfg').value = '2.5';
  for (const id of presetFields) {
    if (typeof saved.settings?.[id] === 'string' && (!el(id).disabled || id === 'lora-start')) {
      el(id).value = saved.settings[id];
    }
  }
  if (!el('lora-timing').value) el('lora-timing').value = 'full';
  const start = el('lora-start').valueAsNumber;
  if (!Number.isInteger(start) || start < 1 || start > 99) el('lora-start').value = '55';
  const cfg = el('cfg');
  if (!cfg.validity.valid) cfg.value = '2.5';
  el('guidance-settings').open = cfg.valueAsNumber !== 2.5;
  showLoraStart();
  el('preset-name').value = saved.name;
  el('draft-type').dispatchEvent(new Event('change'));
  el('compiled-section').hidden = true;
  showReference(el('reference').value);
  requestKey = undefined;
  el('preset-status').textContent = `Loaded ${saved.name}.`;
});

el('cfg').addEventListener('invalid', () => { el('guidance-settings').open = true; });

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const render = event.submitter?.value === 'render';
  if (busy || (render && running)) return;
  busy = true;
  setButtons();
  showError();
  try {
    const raw = el('draft').value.trim();
    let draft;
    try {
      draft = el('draft-type').value === 'caption' ? { caption: raw } : JSON.parse(raw);
    } catch {
      throw new Error('Fix the Layout JSON before compiling.');
    }
    const reference = el('reference').value.trim();
    const input = { draft, reference };
    if (!render) {
      showCompiled(await request('/api/moss/compile', input));
      return;
    }
    requestKey ??= crypto.randomUUID();
    const job = await request('/api/moss/jobs', {
      ...input, idempotency: requestKey, width: el('width').valueAsNumber, height: el('height').valueAsNumber,
      seed: el('seed').valueAsNumber, strength: el('strength').valueAsNumber, cfg: el('cfg').valueAsNumber,
      loraTiming: el('lora-timing').disabled ? 'full' : el('lora-timing').value,
      loraStartPercent: el('lora-start').disabled ? undefined : el('lora-start').valueAsNumber,
    });
    showCompiled(job.compiled);
    requestKey = undefined;
    activeJob = job.id;
    try { localStorage.setItem(historyKey, JSON.stringify({ id: job.id, reference: job.compiled.reference })); } catch { /* storage can be disabled */ }
    el('image').hidden = true;
    el('image-link').hidden = true;
    el('image').removeAttribute('src');
    displayJob(job);
    if (running) void poll(job.id);
  } catch (error) {
    showError(error);
  } finally {
    busy = false;
    setButtons();
  }
});

async function start() {
  try {
    config = await request('/api/moss/config');
    const labels = [config.promptCraft ? 'Prompt Craft ready' : config.promptCraftSetup,
      config.comfy ? `${config.target} configured` : config.comfySetup];
    el('connection').textContent = labels.join(' · ');
    el('adapter').textContent = config.adapter ? `${config.model} · ${config.adapter}` : config.model;
    el('strength').disabled = !config.adapter;
    el('strength').value = config.adapter ? '0.8' : '0';
    el('lora-timing-field').hidden = !config.lateLora;
    el('lora-timing').disabled = !config.lateLora;
    showLoraStart();
    if (config.comfy) {
      try {
        const recent = JSON.parse(localStorage.getItem(historyKey));
        if (recent && /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(recent.id)) {
          activeJob = recent.id;
          running = true;
          showReference(recent.reference);
          void poll(activeJob);
        }
      } catch { /* a missing or invalid saved job does not block the editor */ }
    }
    setButtons();
  } catch (error) {
    el('connection').textContent = 'Studio settings could not be loaded.';
    showError(error);
  } finally {
    el('example').disabled = false;
  }
}

void start();
renderPresets();

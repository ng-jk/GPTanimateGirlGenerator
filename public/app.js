const $ = (id) => document.getElementById(id);
const state = { studio: null, busy: false, submitting: false, poll: null, selected: null };
const statuses = {
  running: 'In progress', complete: 'Complete', 'needs-review': 'Attempt budget used',
  failed: 'Run stopped', interrupted: 'Run interrupted',
};

function el(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

async function api(url, input) {
  const response = await fetch(url, input ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input),
  } : undefined);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'The request failed.');
  return data;
}

function scoreLabel(review) {
  return review ? 'Style ' + review.style + ' · Quality ' + review.quality + ' · Format ' + review.type : 'Awaiting review';
}

function preview({ name, url, file, review }) {
  $('preview-title').textContent = name;
  $('preview-image').src = url;
  $('preview-image').alt = name + ' illustrated manga cover';
  $('preview-scores').textContent = scoreLabel(review);
  $('preview-note').textContent = review?.notes || '';
  $('preview-download').href = url;
  $('preview-download').download = file;
  if (!$('preview').open) $('preview').showModal();
}

function card({ name, volume, url, thumb, file, review, status }) {
  const article = el('article', '', 'card');
  const button = el('button', '', 'cover');
  button.type = 'button';
  button.setAttribute('aria-label', 'View volume ' + volume + ' ' + name);
  const image = el('img');
  image.src = thumb || url;
  image.alt = name + ' illustrated cover';
  image.loading = 'lazy';
  button.append(image);
  button.addEventListener('click', () => preview({ name, url, file, review }));
  const caption = el('div', '', 'caption');
  caption.append(el('span', String(volume).padStart(2, '0')), el('h3', name));
  article.append(button, caption, el('p', scoreLabel(review), 'score'));
  if (status) article.append(el('p', status, 'score'));
  return article;
}

function showGallery(samples) {
  $('gallery-count').textContent = samples.covers.length + ' original covers · Independent visual review';
  for (const sample of samples.covers) {
    $('gallery-grid').append(card({
      ...sample, url: '/examples/' + sample.file, thumb: '/examples/' + sample.preview, review: sample.scores,
    }));
  }
  for (const volume of [2, 9, 4]) {
    const sample = samples.covers.find((cover) => cover.volume === volume);
    if (!sample) continue;
    const link = el('a');
    link.href = '/examples/' + sample.file;
    const image = el('img');
    image.src = '/examples/' + sample.preview;
    image.alt = sample.name + ', volume ' + volume;
    link.append(image);
    link.addEventListener('click', (event) => {
      event.preventDefault();
      preview({ ...sample, url: link.href, review: sample.scores });
    });
    $('hero-art').append(link);
  }
}

function updateControls() {
  $('start').disabled = !state.studio?.configured || state.submitting || state.busy;
  $('resume').disabled = $('start').disabled;
}

async function showHistory() {
  const history = await api('/api/runs');
  const select = $('history');
  select.replaceChildren(new Option('Select a run', ''));
  for (const run of history) {
    const title = new Date(run.createdAt).toLocaleString() + ' · ' + run.accepted + '/' + run.count + ' · ' + statuses[run.status];
    select.append(new Option(title, run.id));
  }
  state.busy = history.some((run) => run.status === 'running');
  select.value = state.selected || '';
  updateControls();
  return history;
}

function renderRun(run) {
  const approved = run.covers.filter((cover) => cover.accepted).length;
  let summary = statuses[run.status] + ' · ' + approved + ' of ' + run.covers.length + ' covers passed';
  if (run.activity) {
    const phase = run.activity.phase === 'reviewing' ? 'Reviewing' : 'Generating';
    summary += '\n' + phase + ' volume ' + run.activity.volume + ', attempt ' + run.activity.attempt;
  }
  if (run.error) summary += '\n' + run.error;
  if (run.status === 'needs-review') summary += '\nContinue the run to retry the remaining covers.';
  if ($('run-status').textContent !== summary) $('run-status').textContent = summary;
  $('run-actions').hidden = false;
  $('resume').hidden = ['running', 'complete'].includes(run.status);
  $('manifest').href = '/api/runs/' + run.id;
  $('manifest').download = run.id + '.json';

  const grid = $('run-results');
  const signature = run.id + JSON.stringify(run.covers.map(({ accepted, attempts }) => [accepted, attempts.at(-1)?.file, attempts.at(-1)?.review]));
  if (grid.dataset.signature === signature) return;
  grid.dataset.signature = signature;
  grid.replaceChildren();
  for (const cover of run.covers) {
    const attempt = cover.attempts.find((item) => item.file === cover.accepted) || cover.attempts.at(-1);
    if (!attempt) continue;
    grid.append(card({
      ...cover.scene, url: '/api/runs/' + run.id + '/' + attempt.file, file: attempt.file,
      review: attempt.review, status: cover.accepted ? 'Passed' : attempt.review ? 'Below threshold' : 'Review pending',
    }));
  }
}

async function showRun(id) {
  clearTimeout(state.poll);
  state.selected = id || null;
  if (!id) {
    $('run-actions').hidden = true;
    $('run-status').textContent = 'Run progress and cover scores will appear here.';
    $('run-results').replaceChildren();
    delete $('run-results').dataset.signature;
  }
  try {
    let active = false;
    if (id) {
      const run = await api('/api/runs/' + id);
      if (state.selected !== id) return;
      renderRun(run);
      active = run.status === 'running';
    }
    await showHistory();
    if ((state.busy || active) && state.selected === (id || null)) {
      state.poll = setTimeout(() => showRun(id), 2200);
    }
  } catch (error) {
    if (state.selected === (id || null)) {
      $('run-status').textContent = error.message;
      if (state.busy) state.poll = setTimeout(() => showRun(id), 4500);
    }
  }
}

function fileData(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read the reference image.'));
    reader.readAsDataURL(file);
  });
}

async function submit(path, makeInput) {
  state.submitting = true;
  updateControls();
  try {
    const run = await api(path, await makeInput());
    await showRun(run.id);
  } catch (error) {
    $('run-status').textContent = error.message;
  } finally {
    state.submitting = false;
    updateControls();
  }
}

$('mode').addEventListener('change', () => {
  const single = $('mode').value === 'single';
  $('single').hidden = !single;
  for (const id of ['cover-name', 'volume', 'description']) $(id).required = single;
});
$('history').addEventListener('change', () => showRun($('history').value));
$('generator').addEventListener('submit', (event) => {
  event.preventDefault();
  submit('/api/runs', async () => {
    const files = Array.from($('references').files);
    if (files.length > 3 || files.some((file) => file.size > 4 * 1024 * 1024)) {
      throw new Error('Choose up to three reference images, each no larger than 4 MiB.');
    }
    return {
      mode: $('mode').value, volume: $('volume').valueAsNumber, name: $('cover-name').value,
      description: $('description').value, attempts: $('attempts').valueAsNumber,
      conditioning: $('conditioning').checked, references: await Promise.all(files.map(fileData)),
    };
  });
});
$('resume').addEventListener('click', () => {
  if (state.selected && $('attempts').reportValidity()) {
    submit('/api/runs/' + state.selected + '/resume', () => ({ attempts: $('attempts').valueAsNumber }));
  }
});

try {
  state.studio = await api('/api/studio');
  $('connection').textContent = state.studio.configured
    ? state.studio.imageModel + ' · Pass at ' + state.studio.threshold + '/100 in every category'
    : 'Set OPENAI_API_KEY in .env and restart to generate.';
  showGallery(state.studio.samples);
  const history = await showHistory();
  if (history.length) await showRun((history.find((run) => run.status === 'running') || history[0]).id);
} catch (error) {
  $('connection').textContent = error.message;
}

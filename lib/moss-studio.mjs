import { execFile } from 'node:child_process';
import { access, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { InputError } from './jobs.mjs';
import { mossModels, mossRender } from './moss-workflows.mjs';

const exec = promisify(execFile);
const uuid = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;
const fileName = /^[\p{L}\p{N}_.() -]+\.safetensors$/u;
const maxImageBytes = 16 * 1024 * 1024;
const storageOrigin = 'https://storage.googleapis.com';
const renderCheckpoints = new Map([
  ['base', { model: mossModels.base, steps: 25 }],
  ['sft', { model: mossModels.sft, steps: 36 }],
]);
const checkpointSetup = 'Set MOSS_CHECKPOINT to base or sft';

export class MossError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}

function draftSettings(input) {
  const draft = input.draft;
  if (!draft || typeof draft !== 'object' || Array.isArray(draft) || JSON.stringify(draft).length > 24_000) {
    throw new InputError('Enter a Caption or Layout draft of up to 24,000 characters.');
  }
  return draft;
}

function civitaiReference(value) {
  if (value === '' || value === undefined) return '';
  const url = typeof value === 'string' && value.length <= 500 ? URL.parse(value) : null;
  if (url?.protocol !== 'https:' || !['civitai.com', 'www.civitai.com'].includes(url.host) ||
      url.username || url.password || !/^\/(?:models|images)\/\d+(?:\/[^/]+)?\/?$/.test(url.pathname)) {
    throw new InputError('Use a Civitai model or image page URL.');
  }
  const version = url.searchParams.get('modelVersionId');
  url.search = '';
  if (/^\d+$/.test(version ?? '')) url.searchParams.set('modelVersionId', version);
  url.hash = '';
  return url.href;
}

function jobSummary(job) {
  return {
    id: job.id,
    status: job.status,
    progress: job.progress?.value ?? null,
    queuePosition: job.queue_position,
    error: job.error?.message?.slice(0, 700),
    image: job.outputs?.some((item) => item.type === 'image' && uuid.test(item.id)),
  };
}

export function makeMossStudio({ env = process.env, fetcher = fetch } = {}) {
  const scripts = env.PROMPT_CRAFT_DIR ? resolve(env.PROMPT_CRAFT_DIR, 'scripts') : null;
  const python = env.PROMPT_CRAFT_PYTHON || 'python';
  const apiKey = env.COMFY_API_KEY || env.COMFY_CLOUD_API_KEY;
  const cloud = URL.parse(env.COMFY_BASE_URL || 'https://cloud.comfy.org');
  const cloudAllowed = cloud?.protocol === 'https:' && !cloud.username && !cloud.password && !cloud.port &&
    cloud.pathname === '/' && !cloud.search && !cloud.hash &&
    (cloud.hostname === 'cloud.comfy.org' || /^dep-[a-z\d-]+\.run\.comfy\.app$/.test(cloud.hostname));
  const checkpoint = renderCheckpoints.get(env.MOSS_CHECKPOINT?.trim().toLowerCase() || 'base');
  const adapter = env.MOSS_LORA_NAME || '';
  const safeAdapter = checkpoint && adapter.length <= 200 && fileName.test(adapter) ? adapter : '';
  const customBuild = cloudAllowed && cloud.hostname !== 'cloud.comfy.org';
  const lateLora = Boolean(customBuild && checkpoint?.model === mossModels.sft && safeAdapter);
  let compilerCheck;

  async function configuration() {
    const promptCraft = scripts ? await Promise.all(['lint.py', 'compile_prompt.py'].map(
      (name) => access(join(scripts, name)).then(() => true, () => false),
    )).then((available) => available.every(Boolean)) : false;
    if (promptCraft) {
      compilerCheck ??= exec(python, ['-c', 'import numpy, PIL'], { timeout: 8000, windowsHide: true }).then(() => true, () => false);
    }
    const compilerReady = promptCraft && await compilerCheck;
    const promptCraftSetup = promptCraft ? 'Check Python, NumPy and Pillow for Prompt Craft' : 'Set PROMPT_CRAFT_DIR';
    const connectionSetup = cloudAllowed ? 'Set COMFY_API_KEY for cloud renders' : 'Check COMFY_BASE_URL';
    return { promptCraft: compilerReady, promptCraftSetup, comfy: Boolean(apiKey && cloudAllowed && checkpoint),
      comfySetup: checkpoint ? connectionSetup : checkpointSetup,
      target: customBuild ? 'Custom Build' : 'Comfy Cloud',
      model: checkpoint?.model || '', adapter: safeAdapter, lateLora };
  }

  async function compile(input) {
    const draft = draftSettings(input);
    const reference = civitaiReference(input.reference);
    const config = await configuration();
    if (!config.promptCraft) throw new MossError(`${config.promptCraftSetup}. See the MOSS studio setup guide.`, 503);
    const folder = await mkdtemp(join(tmpdir(), 'moss-prompt-'));
    const draftPath = join(folder, 'draft.json');
    const run = (script) => exec(python, [join(scripts, script), draftPath], { timeout: 12_000, maxBuffer: 256_000, windowsHide: true });
    try {
      await writeFile(draftPath, JSON.stringify(draft), 'utf8');
      let prompt;
      let lint;
      try {
        prompt = (await run('compile_prompt.py')).stdout.trim();
        lint = (await run('lint.py')).stdout.trim();
      } catch (error) {
        const diagnostic = error.stdout?.trim() || error.stderr?.trim();
        if (typeof error.code === 'number' && diagnostic && !/Traceback \(most recent call last\)/.test(diagnostic)) {
          throw new InputError(diagnostic.slice(0, 10_000));
        }
        throw new MossError('Prompt Craft failed to run. Check PROMPT_CRAFT_PYTHON and the NumPy and Pillow install.', 503);
      }
      return { prompt, lint, reference };
    } finally {
      await rm(folder, { recursive: true, force: true });
    }
  }

  async function comfy(path, settings = {}) {
    if (!apiKey || !cloudAllowed) throw new MossError('Set COMFY_API_KEY in the server’s .env to enable renders.', 503);
    const url = new URL(path, cloud.origin);
    if (url.origin !== cloud.origin || url.username || url.password) throw new MossError('Comfy returned an invalid asset endpoint.');
    const response = await fetcher(url, { ...settings, redirect: 'manual', signal: AbortSignal.timeout(25_000),
      headers: { ...settings.headers, Authorization: `Bearer ${apiKey}` } }).catch(() => {
      throw new MossError('Comfy did not respond. Check job history before repeating a render submission.');
    });
    if (response.ok || (response.status === 302 && settings.asset)) return response;
    const detail = await response.json().catch(() => null);
    const message = detail?.error?.message || detail?.message;
    throw new MossError(message || `Comfy returned HTTP ${response.status}.`, response.status === 404 ? 404 : 502);
  }

  async function submit(input) {
    if (!checkpoint) throw new MossError(`${checkpointSetup}.`, 503);
    if (typeof input.idempotency !== 'string' || !uuid.test(input.idempotency)) throw new InputError('Invalid render request ID.');
    const { width, height, seed, strength, cfg = 2.5, loraTiming = 'full', loraStartPercent = 55 } = input;
    if (![width, height].every((size) => Number.isInteger(size) && size >= 256 && size <= 1536 && size % 16 === 0) ||
        width * height > 1_600_000) throw new InputError('Use dimensions from 256 to 1536 in multiples of 16, up to 1.6 megapixels.');
    if (!Number.isSafeInteger(seed) || seed < 0) throw new InputError('Use a nonnegative integer seed.');
    if (!Number.isFinite(cfg) || cfg < 0 || cfg > 100) throw new InputError('Guidance must be a number from 0 to 100.');
    if (typeof strength !== 'number' || !Number.isFinite(strength) || strength < 0 || strength > 1.5) {
      throw new InputError('Adapter strength must be between 0 and 1.5.');
    }
    if (!['full', 'late'].includes(loraTiming)) throw new InputError('Choose full or late LoRA timing.');
    if (loraTiming === 'late' && (!Number.isInteger(loraStartPercent) || loraStartPercent < 1 || loraStartPercent > 99)) {
      throw new InputError('Set the LoRA start to a whole percent from 1 to 99.');
    }
    if (loraTiming === 'late' && strength > 0 && !lateLora) {
      throw new InputError('Late LoRA timing requires MOSS SFT and a style adapter on the Custom Build.');
    }
    const draft = draftSettings(input);
    if (!Object.hasOwn(draft, 'caption') && (draft.width !== width || draft.height !== height)) {
      throw new InputError('Match the render dimensions to the Layout draft.');
    }
    if (strength > 0 && !safeAdapter) throw new InputError('Set MOSS_LORA_NAME to an adapter trained for the selected checkpoint, or set strength to 0.');
    const compiled = await compile(input);
    const workflow = mossRender({ prompt: compiled.prompt, width, height, seed, adapter: safeAdapter, strength, cfg, loraTiming,
      loraStart: loraTiming === 'late' ? loraStartPercent / 100 : undefined,
      checkpoint: checkpoint.model, steps: checkpoint.steps });
    const response = await comfy('/api/v2/jobs', { method: 'POST', headers: {
      'Content-Type': 'application/json', 'Idempotency-Key': input.idempotency,
    }, body: JSON.stringify({ workflow }) });
    return { ...jobSummary(await response.json()), compiled };
  }

  async function job(id) {
    if (!uuid.test(id)) throw new InputError('Invalid Comfy job ID.');
    return (await comfy(`/api/v2/jobs/${id}`)).json();
  }

  async function image(id) {
    const result = await job(id);
    const asset = result.outputs?.find((item) => item.type === 'image' && uuid.test(item.id));
    if (!asset) throw new MossError('This job has no image output yet.', 404);
    if (asset.size_bytes > maxImageBytes) throw new MossError('The Comfy image exceeds this studio’s 16 MB preview limit.');
    const contentPath = `/api/v2/assets/${asset.id}/content`;
    const assetUrl = typeof asset.url === 'string' ? URL.parse(asset.url, cloud.origin) : null;
    const signedStorage = assetUrl?.origin === storageOrigin && Boolean(assetUrl.search) &&
      !assetUrl.username && !assetUrl.password && !assetUrl.hash;
    const contentEndpoint = assetUrl?.origin === cloud.origin && assetUrl.pathname === contentPath &&
      !assetUrl.search && !assetUrl.hash && !assetUrl.username && !assetUrl.password;
    if (!signedStorage && !contentEndpoint) {
      throw new MossError('Comfy returned an invalid asset endpoint.');
    }
    const download = (location) => fetcher(location, { redirect: 'error', signal: AbortSignal.timeout(40_000) }).catch(() => {
      throw new MossError('Could not download the image from Comfy storage.');
    });
    let response = signedStorage ? await download(assetUrl) : await comfy(assetUrl, { asset: true });
    if (signedStorage && [401, 403].includes(response.status)) {
      response = await comfy(contentPath, { asset: true });
    }
    if (response.status === 302) {
      const location = URL.parse(response.headers.get('Location') || '', cloud.origin);
      if (!location || ![cloud.origin, storageOrigin].includes(location.origin) || location.username || location.password) {
        throw new MossError('Comfy returned a download URL outside its configured storage.');
      }
      response = await download(location);
    }
    const type = response.headers.get('Content-Type')?.split(';')[0];
    if (!response.ok || !['image/png', 'image/jpeg', 'image/webp', 'application/octet-stream'].includes(type) || !response.body) {
      throw new MossError('Comfy did not return a supported image.');
    }
    const chunks = [];
    let size = 0;
    for await (const chunk of response.body) {
      size += chunk.byteLength;
      if (size > maxImageBytes) throw new MossError('The Comfy image exceeds this studio’s 16 MB preview limit.');
      chunks.push(chunk);
    }
    const imageType = type === 'application/octet-stream' ? asset.content_type : type;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(imageType)) throw new MossError('Comfy returned an unsupported image format.');
    return { type: imageType, bytes: Buffer.concat(chunks) };
  }

  return { configuration, compile, submit, status: async (id) => jobSummary(await job(id)), image };
}

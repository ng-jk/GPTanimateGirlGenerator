import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { bestAttempt, coverPrompt, passes, threshold } from './quality.mjs';

const maxReferenceBytes = 4 * 1024 * 1024;
const defaultAttempts = 3;
const maxAttemptsPerPass = 6;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const imageName = /^v(?:0[1-9]|[1-9][0-9])-a[0-9]{2,5}\.png$/;

export class InputError extends Error {}

function mimeOf(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return 'image/jpeg';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
}

export function parseReferences(uploads = [], maximum = 3) {
  if (!Array.isArray(uploads) || uploads.length > maximum) {
    throw new InputError(maximum === 3 ? 'Choose up to three reference images.' : 'Choose up to ' + maximum + ' reference images.');
  }
  return uploads.map((value, i) => {
    const match = typeof value === 'string' && /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
    if (!match) throw new InputError('Each reference must be a PNG, JPEG or WebP image.');
    const bytes = Buffer.from(match[2], 'base64');
    if (bytes.length > maxReferenceBytes || mimeOf(bytes) !== match[1]) {
      throw new InputError('Each reference must be a valid image up to 4 MiB.');
    }
    const extension = match[1].split('/')[1].replace('jpeg', 'jpg');
    return { bytes, mime: match[1], name: 'reference-' + (i + 1) + '.' + extension };
  });
}

function parseAttempts(value = defaultAttempts) {
  if (!Number.isInteger(value) || value < 1 || value > maxAttemptsPerPass) {
    throw new InputError('Attempts per cover must be between 1 and 6.');
  }
  return value;
}

function textValue(value, label, max) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new InputError(label + ' must have between 1 and ' + max + ' characters.');
  }
  return value.trim();
}

function requestedScenes(input, profile) {
  if (input.mode === 'series') return profile.scenes;
  if (input.mode !== 'single') throw new InputError('Choose a series or a single cover.');
  const volume = input.volume;
  if (!Number.isInteger(volume) || volume < 1 || volume > 99) throw new InputError('Volume must be between 1 and 99.');
  return [{ volume, name: textValue(input.name, 'Cover name', 80), description: textValue(input.description, 'Character brief', 2400) }];
}

const pad = (value) => String(value).padStart(2, '0');
const manifest = (directory) => join(directory, 'manifest.json');
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');

async function save(directory, job) {
  job.updatedAt = new Date().toISOString();
  const temporary = join(directory, 'manifest.tmp');
  await writeFile(temporary, JSON.stringify(job, null, 2) + '\n');
  await rename(temporary, manifest(directory));
}

export function makeJobs({ root, profile, provider, defaultReferences = [] }) {
  let activeId;
  let running;
  const directory = (id) => join(root, id);
  const apiReady = () => {
    if (!provider.ready) throw new InputError('Set OPENAI_API_KEY on the server to generate images.');
    if (activeId) throw new InputError('A generation run is already in progress.');
  };

  async function get(id) {
    if (!uuid.test(id)) return null;
    let job;
    try {
      job = JSON.parse(await readFile(manifest(directory(id)), 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') return null;
      throw error;
    }
    if (job.status === 'running' && id !== activeId) {
      job.status = 'interrupted';
      job.activity = null;
    }
    return job;
  }

  async function list() {
    await mkdir(root, { recursive: true });
    const entries = await readdir(root, { withFileTypes: true });
    const jobs = await Promise.all(entries.filter((entry) => entry.isDirectory()).map((entry) => get(entry.name)));
    return jobs.filter(Boolean).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map(({ id, status, createdAt, covers }) => ({
        id, status, createdAt, accepted: covers.filter((cover) => cover.accepted).length, count: covers.length,
      }));
  }

  async function run(job, references, allowance) {
    const dir = directory(job.id);
    try {
      for (const cover of job.covers) {
        if (cover.accepted) continue;
        let newImages = 0;
        while (!cover.accepted) {
          let attempt = cover.attempts.at(-1);
          if (!attempt || attempt.review) {
            if (newImages === allowance) break;
            const index = cover.attempts.length + 1;
            const file = 'v' + pad(cover.scene.volume) + '-a' + pad(index) + '.png';
            const revision = bestAttempt(cover.attempts)?.review.revision;
            const prompt = coverPrompt(job.style, cover.scene, revision);
            job.activity = { volume: cover.scene.volume, attempt: index, phase: 'generating' };
            await save(dir, job);
            const bytes = await provider.generate(prompt, job.conditioning ? references : []);
            await writeFile(join(dir, file), bytes);
            attempt = { index, file, prompt, sha256: sha256(bytes), review: null };
            cover.attempts.push(attempt);
            newImages += 1;
          }
          job.activity = { volume: cover.scene.volume, attempt: attempt.index, phase: 'reviewing' };
          await save(dir, job);
          const bytes = await readFile(join(dir, attempt.file));
          attempt.review = await provider.review(bytes, references, job.style, cover.scene);
          if (passes(attempt.review)) cover.accepted = attempt.file;
          await save(dir, job);
        }
      }
      job.status = job.covers.every((cover) => cover.accepted) ? 'complete' : 'needs-review';
    } catch (error) {
      job.status = 'failed';
      job.error = error.message;
    } finally {
      job.activity = null;
      await save(dir, job);
    }
  }

  function startRunner(job, references, allowance) {
    running = run(job, references, allowance).catch((error) => {
      console.error('Could not save run progress:', error.message);
    }).finally(() => { activeId = undefined; });
  }

  async function create(input) {
    apiReady();
    const allowance = parseAttempts(input.attempts);
    const scenes = requestedScenes(input, profile);
    const uploads = parseReferences(input.references);
    const references = uploads.length ? uploads : defaultReferences;
    const conditioning = input.conditioning === true && references.length > 0;
    const id = randomUUID();
    const dir = directory(id);
    activeId = id;
    try {
      await mkdir(dir, { recursive: true });
      for (const ref of references) await writeFile(join(dir, ref.name), ref.bytes);
      const job = {
        id, status: 'running', createdAt: new Date().toISOString(), activity: null,
        imageModel: provider.imageModel, reviewModel: provider.reviewModel, threshold,
        style: profile.style,
        referenceSource: uploads.length ? 'uploaded' : references.length ? 'sample gallery' : 'art direction only',
        references: references.map(({ name, mime, bytes }) => ({ name, mime, sha256: sha256(bytes) })),
        conditioning,
        covers: scenes.map((scene) => ({ scene, attempts: [], accepted: null })),
      };
      await save(dir, job);
      startRunner(job, references, allowance);
      return job;
    } catch (error) {
      activeId = undefined;
      throw error;
    }
  }

  async function resume(id, input) {
    apiReady();
    const allowance = parseAttempts(input.attempts);
    activeId = id;
    try {
      const job = await get(id);
      if (!job || job.status === 'complete') throw new InputError('This run has no remaining covers.');
      if (job.imageModel !== provider.imageModel || job.reviewModel !== provider.reviewModel) {
        throw new InputError('Restore the original image and review models before continuing this run.');
      }
      const dir = directory(id);
      const references = await Promise.all(job.references.map(async (ref) => ({
        ...ref, bytes: await readFile(join(dir, ref.name)),
      })));
      job.status = 'running';
      delete job.error;
      await save(dir, job);
      startRunner(job, references, allowance);
      return job;
    } catch (error) {
      activeId = undefined;
      throw error;
    }
  }

  async function asset(id, file) {
    const job = await get(id);
    if (!job || !imageName.test(file) || !job.covers.some((cover) =>
      cover.attempts.some((attempt) => attempt.file === file)
    )) return null;
    return join(directory(id), file);
  }

  return { get, list, create, resume, asset, wait: () => running };
}

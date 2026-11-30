import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeJobs } from '../lib/jobs.mjs';
import { makeOpenAI } from '../lib/openai.mjs';
import { renderCraft } from '../lib/craft-render.mjs';

const png = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const passing = { style: 90, quality: 90, type: 90, notes: 'Close match', revision: '' };
const below = { ...passing, style: 89, quality: 98, type: 98, notes: 'Hard shadows', revision: 'Soften the shadow transitions.' };
const scene = { volume: 1, name: 'Courier', description: 'An original courier.' };
const models = { ready: true, imageModel: 'gpt-image-2', reviewModel: 'gpt-5.4-mini' };

async function fixture(t, provider) {
  const root = await mkdtemp(join(tmpdir(), 'cover-studio-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const profile = { style: 'Bright, clean manga art.', scenes: [scene] };
  return { root, profile, jobs: makeJobs({ root, profile, provider }) };
}

test('a strong average cannot pass and a resumed run uses the review correction', async (t) => {
  const prompts = [];
  const provider = {
    ...models,
    generate: async (prompt) => { prompts.push(prompt); return png; },
    review: async () => prompts.length === 1 ? below : passing,
  };
  const { jobs } = await fixture(t, provider);
  const { id } = await jobs.create({ mode: 'series', attempts: 1 });
  await jobs.wait();
  const first = await jobs.get(id);
  assert.equal(first.status, 'needs-review');
  assert.equal(first.covers[0].accepted, null);
  assert.equal(first.covers[0].attempts[0].review.style, 89);
  assert.deepEqual(await readFile(await jobs.asset(id, 'v01-a01.png')), png);
  assert.equal(await jobs.asset(id, '../manifest.json'), null);

  await jobs.resume(id, { attempts: 1 });
  await jobs.wait();
  const finished = await jobs.get(id);
  assert.equal(finished.status, 'complete');
  assert.equal(finished.covers[0].accepted, 'v01-a02.png');
  assert.match(prompts[1], /Soften the shadow transitions/);
  assert.equal(finished.covers[0].attempts[1].sha256.length, 64);
});

test('retrying a failed review reuses its saved candidate', async (t) => {
  let generationCalls = 0;
  let reviewCalls = 0;
  const provider = {
    ...models,
    generate: async () => { generationCalls++; return png; },
    review: async () => {
      reviewCalls++;
      if (reviewCalls === 1) throw new Error('Temporary review failure');
      return passing;
    },
  };
  const { jobs, root, profile } = await fixture(t, provider);
  const { id } = await jobs.create({ mode: 'series' });
  await jobs.wait();
  assert.equal((await jobs.get(id)).status, 'failed');

  const restarted = makeJobs({ root, profile, provider });
  await restarted.resume(id, { attempts: 1 });
  await restarted.wait();
  const recovered = await restarted.get(id);
  assert.equal(recovered.status, 'complete');
  assert.equal(recovered.covers[0].accepted, 'v01-a01.png');
  assert.equal(generationCalls, 1);
  assert.equal(reviewCalls, 2);
});

test('the server sends image and review API payloads with separate fresh requests', async () => {
  const calls = [];
  const provider = makeOpenAI({
    apiKey: 'fixture',
    imageModel: 'gpt-image-2',
    reviewModel: 'gpt-5.4-mini',
    async fetcher(url, options) {
      calls.push({ url, options });
      const body = url.endsWith('/responses')
        ? { status: 'completed', output: [{ content: [{ type: 'output_text', text: JSON.stringify(passing) }] }] }
        : { data: [{ b64_json: png.toString('base64') }] };
      return new Response(JSON.stringify(body));
    },
  });
  const ref = { bytes: png, name: 'reference.png', mime: 'image/png' };
  assert.deepEqual(await provider.generate('A brief'), png);
  assert.equal(calls[0].url, 'https://api.openai.com/v1/images/generations');
  assert.equal(JSON.parse(calls[0].options.body).size, '1008x1792');
  await provider.generate('A brief', [ref]);
  assert.equal(calls[1].url, 'https://api.openai.com/v1/images/edits');
  assert.equal(calls[1].options.body.get('image[]').name, ref.name);
  assert.match(calls[1].options.body.get('prompt'), /style references only/);
  assert.deepEqual(await provider.review(png, [ref], 'Style direction', scene), passing);
  assert.equal(calls[2].url, 'https://api.openai.com/v1/responses');
  const request = JSON.parse(calls[2].options.body);
  assert.equal(request.store, false);
  assert.equal(request.text.format.strict, true);
  assert.equal(request.input[0].content.filter(({ type }) => type === 'input_image').length, 2);
});

test('Prompt Craft renders compiled edit roles in upload order and sends the fitted canvas', async () => {
  const calls = [];
  const provider = makeOpenAI({
    apiKey: 'fixture',
    imageModel: 'gpt-image-2',
    async fetcher(url, options) {
      calls.push({ url, options });
      return new Response(JSON.stringify({ data: [{ b64_json: png.toString('base64') }] }));
    },
  });
  const example = new URL('../skills/gpt-image-prompt-craft/examples/local-cover-edit.json', import.meta.url);
  const draft = JSON.parse(await readFile(example, 'utf8'));
  draft.canvas = { width: 954, height: 1648 };
  const attachment = (number) => 'data:image/png;base64,' + Buffer.concat([png, Buffer.from([number])]).toString('base64');
  const options = { draft, quality: 'medium', fitCanvas: true, compactEdit: true };
  const omitted = draft.references[1].id;
  const missing = renderCraft({ ...options, uploads: [attachment(1)] }, provider);
  await assert.rejects(missing, /Choose one file for each included attachment/);
  await assert.rejects(renderCraft({ ...options, withoutReference: draft.references[0].id }, provider), /edit target is required/);
  assert.equal(calls.length, 0);

  assert.deepEqual(await renderCraft({ ...options, uploads: [attachment(1), attachment(2)] }, provider), png);
  const { url, options: request } = calls[0];
  assert.equal(url, 'https://api.openai.com/v1/images/edits');
  assert.equal(request.body.get('size'), '960x1648');
  assert.equal(request.body.get('quality'), 'medium');
  assert.match(request.body.get('prompt'), /Image 1 \(target\):/);
  assert.match(request.body.get('prompt'), /Image 2 \(insert\):/);
  assert.doesNotMatch(request.body.get('prompt'), /style references only/);
  const files = request.body.getAll('image[]');
  assert.deepEqual(await Promise.all(files.map(async file => new Uint8Array(await file.arrayBuffer()).at(-1))), [1, 2]);

  await renderCraft({ ...options, withoutReference: omitted, uploads: [attachment(1)] }, provider);
  assert.equal(calls[1].options.body.getAll('image[]').length, 1);
  assert.doesNotMatch(calls[1].options.body.get('prompt'), /Image 2/);

  const story = new URL('../skills/gpt-image-prompt-craft/examples/two-panel.json', import.meta.url);
  const generation = JSON.parse(await readFile(story, 'utf8'));
  assert.deepEqual(await renderCraft({ draft: generation, quality: 'low' }, provider), png);
  assert.equal(calls[2].url, 'https://api.openai.com/v1/images/generations');
  assert.equal(JSON.parse(calls[2].options.body).quality, 'low');
  assert.equal(calls.length, 3);
});

test('Prompt Craft validates browser edit guides before sending them with the target', async (t) => {
  const skill = new URL('../skills/gpt-image-prompt-craft/', import.meta.url);
  const require = createRequire(new URL('package.json', skill));
  let sharp;
  try {
    sharp = require('sharp');
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    return t.skip('Install the optional Prompt Craft raster tools to exercise edit guides.');
  }
  const fixture = (width, alpha) => sharp({
    create: { width, height: 2, channels: 4, background: { r: 0, g: 0, b: 0, alpha } },
  });
  const [target, mask, smallMask, jpegTarget] = await Promise.all([
    fixture(2, 1).png().toBuffer(), fixture(2, 0).png().toBuffer(),
    fixture(1, 0).png().toBuffer(), fixture(2, 1).jpeg().toBuffer(),
  ]);
  const upload = (bytes, type = 'png') => 'data:image/' + type + ';base64,' + bytes.toString('base64');
  const draft = JSON.parse(await readFile(new URL('examples/local-cover-edit.json', skill), 'utf8'));
  const generation = JSON.parse(await readFile(new URL('examples/two-panel.json', skill), 'utf8'));
  const calls = [];
  const provider = makeOpenAI({
    apiKey: 'fixture',
    imageModel: 'gpt-image-2.6-sunburst',
    async fetcher(url, { body }) {
      calls.push({ url, body });
      return new Response(JSON.stringify({ data: [{ b64_json: target.toString('base64') }] }));
    },
  });
  const options = { draft, quality: 'max', uploads: [upload(target), upload(jpegTarget, 'jpeg')] };
  await assert.rejects(renderCraft({ draft: generation, mask: upload(mask) }, provider), /requires an edit draft/);
  await assert.rejects(renderCraft({ ...options, mask: upload(smallMask) }, provider), /oriented pixel dimensions/);
  await assert.rejects(renderCraft({ ...options, mask: upload(target) }, provider), /fully transparent pixels/);
  await assert.rejects(renderCraft({ ...options, mask: upload(jpegTarget, 'jpeg') }, provider), /Choose a PNG edit mask/);
  await assert.rejects(renderCraft({ ...options, uploads: [upload(jpegTarget, 'jpeg'), upload(target)], mask: upload(mask) }, provider), /needs a PNG target/);
  assert.equal(calls.length, 0);

  assert.deepEqual(await renderCraft({ ...options, mask: upload(mask) }, provider), target);
  assert.equal(calls.length, 1);
  const { url, body } = calls[0];
  assert.equal(url, 'https://api.openai.com/v1/images/edits');
  assert.equal(body.get('quality'), 'max');
  assert.equal(body.get('model'), 'gpt-image-2.6-sunburst');
  assert.deepEqual(body.getAll('image[]').map(file => file.type), ['image/png', 'image/jpeg']);
  const file = body.get('mask');
  assert.equal(file.name, 'mask.png');
  assert.equal(file.type, 'image/png');
  assert.deepEqual(Buffer.from(await file.arrayBuffer()), mask);

  const pixels = Buffer.alloc(16);
  pixels.set([230, 20, 50, 255]);
  const overlay = await sharp(pixels, { raw: { width: 2, height: 2, channels: 4 } }).png().toBuffer();
  const markup = upload(overlay);
  const markedOptions = { ...options, uploads: [upload(jpegTarget, 'jpeg'), upload(target)] };
  await assert.rejects(renderCraft({ ...options, mask: upload(mask), markup }, provider), /either an edit mask or a markup overlay/);
  await assert.rejects(renderCraft({ draft: generation, markup }, provider), /requires an edit draft/);
  await assert.rejects(renderCraft({ ...markedOptions, quality: 'high', markup }, { ...provider, imageModel: 'gpt-image-2' }), /Markup requires/);
  await assert.rejects(renderCraft({ ...markedOptions, markup: upload(smallMask) }, provider), /dimensions/);
  await assert.rejects(renderCraft({ ...markedOptions, markup: upload(mask) }, provider), /Include visible markup/);
  await assert.rejects(renderCraft({ ...markedOptions, markup: upload(target) }, provider), /Include visible markup/);
  assert.equal(calls.length, 1);

  assert.deepEqual(await renderCraft({ ...markedOptions, markup }, provider), target);
  assert.equal(calls.length, 2);
  const marked = calls[1];
  assert.equal(marked.url, 'https://api.openai.com/v1/images/edits');
  assert.deepEqual(marked.body.getAll('image[]').map(file => file.type), ['image/jpeg', 'image/png']);
  assert.equal(marked.body.has('mask'), false);
  const annotation = marked.body.get('markup');
  assert.equal(annotation.name, 'markup.png');
  assert.equal(annotation.type, 'image/png');
  assert.deepEqual(Buffer.from(await annotation.arrayBuffer()), overlay);
});

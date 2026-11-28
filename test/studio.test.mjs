import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { makeJobs } from '../lib/jobs.mjs';
import { makeOpenAI } from '../lib/openai.mjs';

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
  assert.deepEqual(await provider.review(png, [ref], 'Style direction', scene), passing);
  assert.equal(calls[2].url, 'https://api.openai.com/v1/responses');
  const request = JSON.parse(calls[2].options.body);
  assert.equal(request.store, false);
  assert.equal(request.text.format.strict, true);
  assert.equal(request.input[0].content.filter(({ type }) => type === 'input_image').length, 2);
});

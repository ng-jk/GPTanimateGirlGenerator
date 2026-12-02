import assert from 'node:assert/strict';
import test from 'node:test';
import { makeMossStudio } from '../lib/moss-studio.mjs';
import { mossMaskedRepaint, mossModels, mossPilotTraining, mossRender, syntheticMossTraining } from '../lib/moss-workflows.mjs';

const jobId = 'a386b441-7bba-4af0-8e0a-00a45bb7d06d';
const assetId = '7d7c8b69-bef9-4ab0-b24b-2cfa9d757d77';

test('the synthetic smoke trains on a generated image and reloads on the same Base checkpoint', () => {
  const training = syntheticMossTraining();
  assert.equal(training['4'].class_type, 'EmptyImage');
  assert.equal(training['7'].class_type, 'MossTrainLoRA');
  assert.equal(training['7'].inputs.steps, 4);
  assert.equal(training['7'].inputs.rank, 4);
  assert.deepEqual(training['8'].inputs, { lora: ['7', 0], steps: ['7', 2] });
  const settings = { prompt: 'A painted cup.', width: 256, height: 256, seed: 73521, adapter: 'moss-smoke.safetensors' };
  const baseline = mossRender({ ...settings, strength: 0 });
  const reload = mossRender({ ...settings, strength: 1 });
  assert.equal(baseline['4'], undefined);
  assert.deepEqual(baseline['11'].inputs.model, ['1', 0]);
  assert.deepEqual(reload['11'].inputs.model, ['4', 0]);
  assert.equal(reload['4'].inputs.lora_name, settings.adapter);
  assert.deepEqual(reload['8'].inputs, baseline['8'].inputs);
  assert.equal(reload['1'].inputs.unet_name, mossModels.base);
  assert.deepEqual(reload['1'], training['1']);
});

test('the pilot sends paired ordered image and caption lists within the core list node limits', () => {
  const dataset = Array.from({ length: 16 }, (_, index) => ({ image: `image-${index}.png`, caption: `Caption ${index}` }));
  const graph = mossPilotTraining(dataset);
  assert.deepEqual(graph['4'].inputs, { 'inputs.input0': ['60', 0], 'inputs.input1': ['61', 0] });
  assert.deepEqual(graph['5'].inputs, { 'inputs.input0': ['62', 0], 'inputs.input1': ['63', 0] });
  assert.deepEqual(graph['61'].inputs['inputs.input7'], ['35', 0]);
  assert.deepEqual(graph['63'].inputs['inputs.input7'], ['55', 0]);
  assert.equal(graph['35'].inputs.image, dataset[15].image);
  assert.equal(graph['55'].inputs.value, dataset[15].caption);
  assert.equal(graph['7'].inputs.steps, 96);
  assert.equal(graph['7'].inputs.rank, 8);
  assert.throws(() => mossPilotTraining([dataset[0], dataset[0]]), /unique/);
});

test('32 training crops preserve the image and caption order with SFT training parameters', () => {
  const dataset = Array.from({ length: 32 }, (_, index) => ({ image: `crop-${index}.png`, caption: `Caption ${index}` }));
  const graph = mossPilotTraining(dataset, { checkpoint: mossModels.sft, steps: 192, rank: 16,
    learningRate: 0.00008, seed: 412302 });
  const leaves = (id) => graph[id].class_type === 'CreateList'
    ? Object.values(graph[id].inputs).flatMap(([child]) => leaves(child))
    : [graph[id]];
  assert.deepEqual(leaves('4').map(({ inputs }) => inputs.image), dataset.map(({ image }) => image));
  assert.deepEqual(leaves('5').map(({ inputs }) => inputs.value), dataset.map(({ caption }) => caption));
  assert.equal(graph['1'].inputs.unet_name, mossModels.sft);
  assert.deepEqual(['steps', 'rank', 'learning_rate', 'seed'].map((name) => graph['7'].inputs[name]), [192, 16, 0.00008, 412302]);
  assert.throws(() => mossPilotTraining([...dataset, { image: 'extra.png', caption: 'Extra' }]), /2–32/);
  assert.throws(() => mossPilotTraining(dataset, { rank: -1 }), /valid training/);
});

test('Studio shows the configured checkpoint and rejects unsupported checkpoint names', async () => {
  const baseEnv = { COMFY_API_KEY: 'test-only', MOSS_LORA_NAME: 'style.safetensors' };
  const base = await makeMossStudio({ env: baseEnv }).configuration();
  const sft = await makeMossStudio({ env: { ...baseEnv, MOSS_CHECKPOINT: 'sft' } }).configuration();
  const invalidStudio = makeMossStudio({ env: { ...baseEnv, MOSS_CHECKPOINT: 'other' } });
  const invalid = await invalidStudio.configuration();
  assert.equal(base.model, mossModels.base);
  assert.equal(sft.model, mossModels.sft);
  assert.equal(sft.adapter, 'style.safetensors');
  assert.equal(sft.comfy, true);
  assert.equal(invalid.comfy, false);
  assert.equal(invalid.adapter, '');
  await assert.rejects(invalidStudio.submit({}), /MOSS_CHECKPOINT/);

  const graph = mossRender({ prompt: 'A painted cup.', width: 256, height: 256, seed: 73521,
    checkpoint: sft.model, adapter: sft.adapter, steps: 36 });
  assert.equal(graph['1'].inputs.unet_name, sft.model);
  assert.equal(graph['4'].inputs.lora_name, sft.adapter);
  assert.equal(graph['8'].inputs.steps, 36);
  assert.equal(graph['8'].inputs.cfg, 2.5);
  assert.equal(mossRender({ prompt: 'A painted cup.', width: 256, height: 256, seed: 1, cfg: 1.9 })['8'].inputs.cfg, 1.9);
});

test('late LoRA timing uses a conditioning hook and preserves the zero-strength baseline', async () => {
  const env = { COMFY_API_KEY: 'test-only', MOSS_LORA_NAME: 'style.safetensors', MOSS_CHECKPOINT: 'sft' };
  const managed = makeMossStudio({ env });
  const custom = makeMossStudio({ env: { ...env, COMFY_BASE_URL: 'https://dep-example.run.comfy.app' } });
  assert.equal((await managed.configuration()).lateLora, false);
  assert.equal((await custom.configuration()).lateLora, true);
  const settings = { prompt: 'A painted cup.', width: 256, height: 256, seed: 73521,
    checkpoint: mossModels.sft, adapter: env.MOSS_LORA_NAME, steps: 36, strength: 1.07 };
  await assert.rejects(managed.submit({ ...settings, idempotency: jobId, loraTiming: 'late' }), /requires MOSS SFT/);
  await assert.rejects(custom.submit({ ...settings, idempotency: jobId, loraTiming: 'invalid' }), /full or late/);
  for (const cfg of [-1, 101, '1.9', null]) {
    await assert.rejects(custom.submit({ ...settings, idempotency: jobId, cfg }), /Guidance must be/);
  }
  for (const percentage of [0, 100, 12.5, '23', null]) {
    await assert.rejects(custom.submit({ ...settings, idempotency: jobId, loraTiming: 'late', loraStartPercent: percentage }), /whole percent/);
  }

  const late = mossRender({ ...settings, loraTiming: 'late' });
  assert.equal(late['4'], undefined);
  assert.deepEqual(late['8'].inputs.positive, ['16', 0]);
  assert.deepEqual(late['8'].inputs.negative, ['16', 1]);
  assert.deepEqual(late['11'].inputs.model, ['1', 0]);
  assert.deepEqual(late['12'].inputs, { lora_name: env.MOSS_LORA_NAME, strength_model: 1.07 });
  assert.deepEqual(late['13'].inputs, { strength_mult: 0, start_percent: 0 });
  assert.deepEqual(late['14'].inputs, { strength_mult: 1, start_percent: .55, prev_hook_kf: ['13', 0] });
  assert.deepEqual(mossRender({ ...settings, loraTiming: 'late', loraStart: .23 })['14'].inputs,
    { strength_mult: 1, start_percent: .23, prev_hook_kf: ['13', 0] });
  assert.deepEqual(late['15'].inputs, { hooks: ['12', 0], hook_kf: ['14', 0] });
  assert.deepEqual(late['16'].inputs, { positive_NEW: ['5', 0], negative_NEW: ['6', 0], strength: 1,
    set_cond_area: 'default', hooks: ['15', 0] });
  assert.deepEqual(mossRender({ ...settings, strength: 0, loraTiming: 'late' }), mossRender({ ...settings, strength: 0 }));
});

test('a masked repaint restores original pixels after denoising and uses the optional reference in both encoders', () => {
  const spec = { image: 'cover.png', mask: 'material-mask.png', prompt: 'Repaint two folds.', seed: 610572 };
  const plain = mossMaskedRepaint(spec);
  const reference = mossMaskedRepaint({ ...spec, paintReference: 'paint.png' });
  assert.equal(plain['1'].inputs.unet_name, mossModels.sft);
  assert.deepEqual(plain['9'].inputs, { samples: ['8', 0], mask: ['7', 0] });
  assert.deepEqual(plain['13'].inputs.latent_image, ['9', 0]);
  assert.deepEqual(plain['15'].inputs, { destination: ['5', 0], source: ['14', 0], mask: ['7', 0],
    x: 0, y: 0, resize_source: false });
  assert.deepEqual(plain['18'].inputs.images, ['15', 0]);
  assert.equal(plain['10'].inputs['images.image_1'], undefined);
  assert.equal(plain['16'], undefined);
  for (const encoder of ['10', '11']) assert.deepEqual(reference[encoder].inputs['images.image_1'], ['17', 0]);
  assert.equal(reference['16'].inputs.image, 'paint.png');
  assert.throws(() => mossMaskedRepaint({ ...spec, mask: 'mask.jpg' }), /PNG mask/);
  assert.throws(() => mossMaskedRepaint({ ...spec, image: '../cover.png' }), /filename/);
  assert.throws(() => mossMaskedRepaint({ ...spec, denoise: 1.1 }), /denoising strength/);
});

test('a guided repaint uses the guide for sampling and the original for protected pixels', () => {
  const spec = { image: 'cover.png', mask: 'mask.png', guideImage: 'guide.png', prompt: 'Correct the grip.', seed: 605213 };
  const graph = mossMaskedRepaint({ ...spec, imageStrength: 0.6 });
  assert.equal(graph['5'].inputs.image, 'cover.png');
  assert.equal(graph['19'].inputs.image, 'guide.png');
  assert.deepEqual(graph['8'].inputs.pixels, ['19', 0]);
  for (const id of ['10', '11']) {
    assert.deepEqual(graph[id].inputs['images.image_0'], ['19', 0]);
    assert.equal(graph[id].inputs.image_strength, 0.6);
  }
  assert.deepEqual(graph['15'].inputs.destination, ['5', 0]);
  assert.equal(mossMaskedRepaint(spec)['10'].inputs.image_strength, 0.9);
  assert.throws(() => mossMaskedRepaint({ ...spec, guideImage: '../guide.png' }), /filename/);
  assert.throws(() => mossMaskedRepaint({ ...spec, imageStrength: -0.1 }), /image strength/);
});

test('render output fetches private Comfy assets without sharing an API key with storage', async () => {
  const calls = [];
  const storage = 'https://storage.googleapis.com/comfy-test/image.png?X-Goog-Signature=example';
  const url = `/api/v2/assets/${assetId}/content`;
  const providerJob = { id: jobId, status: 'succeeded', progress: { value: 1 }, outputs: [
    { id: assetId, type: 'image', url, content_type: 'image/png', size_bytes: 4 },
  ] };
  const studio = makeMossStudio({ env: { COMFY_API_KEY: 'test-only' }, fetcher: async (target, options) => {
    calls.push([target.href, options.headers?.Authorization, options.redirect]);
    if (target.pathname === `/api/v2/jobs/${jobId}`) return Response.json(providerJob);
    if (target.pathname === url) return new Response(null, { status: 302, headers: { Location: storage } });
    return new Response(Uint8Array.from([137, 80, 78, 71]), { headers: { 'Content-Type': 'image/png' } });
  } });
  const status = await studio.status(jobId);
  assert.equal(status.status, 'succeeded');
  assert.equal(status.image, true);
  assert.equal((await studio.image(jobId)).bytes.length, 4);
  assert.deepEqual(calls.slice(-2), [
    [`https://cloud.comfy.org${url}`, 'Bearer test-only', 'manual'], [storage, undefined, 'error'],
  ]);
  providerJob.outputs[0].url = storage;
  assert.equal((await studio.image(jobId)).bytes.length, 4);
  assert.deepEqual(calls.at(-1), [storage, undefined, 'error']);
  providerJob.outputs[0].url = `https://example.org${url}`;
  await assert.rejects(studio.image(jobId), /invalid asset endpoint/);
  assert.ok(calls.every(([target]) => !target.includes('example.org')));
});

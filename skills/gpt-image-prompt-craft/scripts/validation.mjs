import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import sharp from 'sharp';
import { apiSize, applyCorrection, compile, lint } from './core.mjs';
import { compileExperiment } from './experiment.mjs';
import { axes, compareBlindReviews, evaluate, evaluateBatch } from './review.mjs';
import { compare, compareSheet, crop, inspect, layoutPreview } from './vision.mjs';

const example = (name) => new URL('../examples/' + name + '.json', import.meta.url);
const load = async (url) => JSON.parse(await readFile(url, 'utf8'));
const main = fileURLToPath(new URL('./craft.mjs', import.meta.url));

async function directory(t) {
  const folder = await mkdtemp(join(tmpdir(), 'gpt-craft-'));
  t.after(() => rm(folder, { force: true, recursive: true }));
  return folder;
}
const cli = (...args) => spawnSync(process.execPath, [main, ...args], { encoding: 'utf8' });

test('an experiment from one edit draft compiles comparable native and API payloads', async (t) => {
  const draft = await load(example('local-cover-edit'));
  const matrix = await load(example('reference-experiment'));
  const folder = await directory(t);
  const draftFile = join(folder, 'draft.json');
  const matrixFile = join(folder, 'matrix.json');
  await Promise.all([writeFile(draftFile, JSON.stringify(draft)), writeFile(matrixFile, JSON.stringify(matrix))]);

  const native = cli('experiment', draftFile, matrixFile, '--target', 'codex', '--compact-edit');
  assert.equal(native.status, 0, native.stderr);
  const { baseline, variants } = JSON.parse(native.stdout);
  assert.equal(baseline, 'prepared');
  const [control, prepared, alternate] = variants;
  const compileAlone = cli('compile', draftFile, '--target', 'codex', '--compact-edit');
  assert.deepEqual(prepared.payload, JSON.parse(compileAlone.stdout));
  assert.deepEqual(control.changes, { added: [], removed: ['sleeve-detail'], replaced: [] });
  assert.deepEqual(alternate.changes, { added: [], removed: [], replaced: ['sleeve-detail'] });
  assert.equal(alternate.payload.prompt, prepared.payload.prompt);
  assert.equal(alternate.payload.referenced_image_paths[1], join(folder, 'alternate-sleeve.png'));
  assert.equal(control.payload.prompt, prepared.payload.prompt.replace(/\nImage 2 \(insert\):[^\n]+/, ''));
  assert.deepEqual(control.references.map(({ id, index }) => [id, index]), [['target', 1]]);

  const api = cli('experiment', draftFile, matrixFile, '--target', 'api', '--quality', 'medium', '--fit-canvas');
  assert.equal(api.status, 0, api.stderr);
  const apiVariants = JSON.parse(api.stdout).variants;
  assert.ok(apiVariants.every(({ payload }) => payload.fields.quality === 'medium' && payload.fields.size !== 'auto'));
  assert.deepEqual(apiVariants[2].payload.files, alternate.payload.referenced_image_paths.map((file) => ({ field: 'image[]', file })));
  const overwrites = cli('experiment', draftFile, matrixFile, '--out', matrixFile);
  assert.equal(overwrites.status, 1);
  assert.match(overwrites.stderr, /separate path/);
  assert.deepEqual(await load(matrixFile), matrix);
});

test('experiment validation rejects ambiguous treatments and preserves the source draft', async () => {
  const draft = await load(example('local-cover-edit'));
  const original = structuredClone(draft);
  const matrix = (variant) => ({ baseline: 'baseline', variants: [{ id: 'baseline' }, variant] });
  assert.throws(() => compileExperiment(draft, matrix({ id: 'test', without: ['target'] })), /edit target is required/);
  assert.throws(() => compileExperiment(draft, matrix({ id: 'test', files: { typo: 'other.png' } })), /unknown reference ID/);
  assert.throws(() => compileExperiment(draft, matrix({ id: 'test', without: ['sleeve-detail'], files: { 'sleeve-detail': 'other.png' } })), /omit and replace/);
  assert.throws(() => compileExperiment(draft, matrix({ id: 'baseline' })), /distinct/);
  assert.throws(() => compileExperiment(draft, { ...matrix({ id: 'test' }), baseline: 'missing' }), /baseline ID/);
  const compareTargets = { baseline: 'unedited', variants: [
    { id: 'unedited', without: ['sleeve-detail'] },
    { id: 'reframed', files: { target: 'reframed.png' } },
  ] };
  const result = compileExperiment(draft, compareTargets);
  assert.deepEqual(result.variants[1].changes, { added: ['sleeve-detail'], removed: [], replaced: ['target'] });
  assert.deepEqual(draft, original);
});

test('an edit wording experiment keeps attachments and reports the exact instructions relative to its baseline', async (t) => {
  const draft = await load(example('local-cover-edit'));
  const original = structuredClone(draft);
  const change = ['Place one short cyan reflection where the lower sleeve folds.'];
  const matrix = { baseline: 'narrow', variants: [
    { id: 'draft' }, { id: 'narrow', change }, { id: 'same', change: [...change] },
  ] };
  const folder = await directory(t);
  const draftFile = join(folder, 'draft.json');
  const matrixFile = join(folder, 'matrix.json');
  await Promise.all([writeFile(draftFile, JSON.stringify(draft)), writeFile(matrixFile, JSON.stringify(matrix))]);
  const native = cli('experiment', draftFile, matrixFile, '--compact-edit', '--target', 'codex');
  assert.equal(native.status, 0, native.stderr);
  const [baseDraft, narrow, same] = JSON.parse(native.stdout).variants;
  assert.deepEqual(baseDraft.payload.referenced_image_paths, narrow.payload.referenced_image_paths);
  assert.deepEqual(baseDraft.changes, {
    added: [], removed: [], replaced: [], instructions: { before: change, after: draft.change },
  });
  assert.deepEqual(narrow.changes, { added: [], removed: [], replaced: [] });
  assert.deepEqual(same.changes, narrow.changes);
  assert.equal(narrow.payload.prompt, baseDraft.payload.prompt.replace(
    draft.change.map((line) => '- ' + line).join('\n'),
    '- ' + change[0],
  ));
  assert.notEqual(narrow.payload.prompt, baseDraft.payload.prompt);
  assert.throws(() => compileExperiment(draft, { ...matrix, variants: [{ id: 'draft' }, { id: 'narrow', change: [] }] }), /non-empty list/);
  const generation = await load(example('manga-cover'));
  assert.throws(() => compileExperiment(generation, matrix), /only replace change instructions in an edit draft/);
  assert.deepEqual(draft, original);
});

test('reference order experiments renumber attachments and preserve the required edit target', async (t) => {
  const draft = await load(example('local-cover-edit'));
  draft.references.push({ id: 'paint', role: 'finish', file: 'paint.png', use: 'Use its short irregular highlights.' });
  const original = structuredClone(draft);
  const before = ['target', 'sleeve-detail', 'paint'];
  const after = ['target', 'paint', 'sleeve-detail'];
  const matrix = { baseline: 'original', variants: [
    { id: 'original' }, { id: 'swapped', order: after },
    { id: 'omit', without: ['sleeve-detail'], order: ['target', 'paint'] },
  ] };
  const folder = await directory(t);
  const draftFile = join(folder, 'draft.json');
  const matrixFile = join(folder, 'matrix.json');
  await Promise.all([writeFile(draftFile, JSON.stringify(draft)), writeFile(matrixFile, JSON.stringify(matrix))]);
  const result = cli('experiment', draftFile, matrixFile, '--target', 'codex', '--compact-edit');
  assert.equal(result.status, 0, result.stderr);
  const [baseline, swapped, omit] = JSON.parse(result.stdout).variants;
  const [target, sleeve, paint] = baseline.payload.referenced_image_paths;
  assert.deepEqual(swapped.payload.referenced_image_paths, [target, paint, sleeve]);
  assert.deepEqual(swapped.references.map(({ id, index }) => [id, index]), after.map((id, i) => [id, i + 1]));
  assert.match(swapped.payload.prompt, /Image 2 \(finish\): Use its short irregular highlights\./);
  assert.match(swapped.payload.prompt, /Image 3 \(insert\):/);
  assert.deepEqual(swapped.changes, { added: [], removed: [], replaced: [], order: { before, after } });
  assert.deepEqual(omit.changes, { added: [], removed: ['sleeve-detail'], replaced: [] });
  const order = (ids) => ({ ...matrix, variants: [{ id: 'original' }, { id: 'ordered', order: ids }] });
  assert.throws(() => compileExperiment(draft, order(['target', 'paint'])), /each retained reference ID/);
  assert.throws(() => compileExperiment(draft, order(['target', 'paint', 'paint'])), /each retained reference ID/);
  assert.throws(() => compileExperiment(draft, order(['paint', 'target', 'sleeve-detail'])), /must be image 1/);
  assert.deepEqual(draft, original);
});

test('a layout compiles to exact lettering, front-to-back guidance and an ordered edit request', async () => {
  const draft = await load(example('manga-cover'));
  assert.deepEqual(lint(draft), []);
  const result = compile(draft);
  assert.equal(result.request.endpoint, '/v1/images/edits');
  assert.deepEqual(result.request.files, [{ file: 'reference-cover.png', field: 'image[]' }]);
  assert.equal(result.request.fields.size, '1056x1824');
  assert.match(result.prompt, /STORY & ART\\nGATEWARD STUDIO/);
  assert.ok(result.prompt.indexOf('masthead —') < result.prompt.indexOf('heroine —'));
  assert.equal(apiSize({ width: 1053, height: 1494 }), 'auto');

  const cliCodex = cli('compile', fileURLToPath(example('manga-cover')), '--target', 'codex');
  assert.equal(cliCodex.status, 0, cliCodex.stderr);
  assert.deepEqual(JSON.parse(cliCodex.stdout).referenced_image_paths, [
    fileURLToPath(new URL('../examples/reference-cover.png', import.meta.url)),
  ]);
});

test('panel containment, literal lettering and edit invariants reject malformed drafts', async () => {
  const draft = await load(example('two-panel'));
  const product = compile(draft);
  assert.equal(product.request.endpoint, '/v1/images/generations');
  assert.ok(!('referenced_image_paths' in JSON.parse(cli('compile', fileURLToPath(example('two-panel')), '--target', 'codex').stdout)));
  draft.mode = 'edit';
  draft.change = ['face'];
  draft.preserve = ['Face'];
  draft.layout[2].box = [.25,.44,.36,.24];
  draft.layout[3].text = 'Mislabeled';
  draft.decisions.space = 'bbox_coord_space';
  const gates = new Set(lint(draft).map(({ gate }) => gate));
  for (const gate of ['edit', 'relations', 'lettering', 'dialect']) assert.ok(gates.has(gate), gate);
  assert.throws(() => compile(draft), /exactly one target/);
});

test('matched compile variants remove only the optional attachment and its prompt line', async (t) => {
  const draft = await load(example('manga-cover'));
  draft.mode = 'edit';
  draft.change = ['Use a narrower highlight on the outer fold.'];
  draft.preserve = ['Preserve the lettering and silhouette.'];
  draft.references[0].role = 'target';
  const editTarget = draft.references[0].id;
  draft.references.push(
    { id: 'paint', file: 'paint.png', role: 'finish', use: 'Use the broken highlights.' },
    { id: 'face', file: 'face.png', role: 'subject', use: 'Use the same facial proportions.' },
  );
  const folder = await directory(t);
  const file = join(folder, 'pose.json');
  await writeFile(file, JSON.stringify(draft));

  const fullRun = cli('compile', file, '--target', 'codex');
  const controlRun = cli('compile', file, '--target', 'codex', '--without-reference', 'paint');
  assert.equal(fullRun.status, 0, fullRun.stderr);
  assert.equal(controlRun.status, 0, controlRun.stderr);
  const full = JSON.parse(fullRun.stdout);
  const control = JSON.parse(controlRun.stdout);
  assert.deepEqual(control.referenced_image_paths, [full.referenced_image_paths[0], full.referenced_image_paths[2]]);
  assert.equal(control.prompt, full.prompt
    .replace('Image 2 (finish): Use the broken highlights.\n', '')
    .replace('Image 3 (subject)', 'Image 2 (subject)'));
  const targetOnlyRun = cli('compile', file, '--target', 'codex', '--without-reference', 'face', '--without-reference', 'paint');
  assert.equal(targetOnlyRun.status, 0, targetOnlyRun.stderr);
  const targetOnly = JSON.parse(targetOnlyRun.stdout);
  assert.deepEqual(targetOnly.referenced_image_paths, [full.referenced_image_paths[0]]);
  assert.deepEqual(compile(draft, { withoutReference: ['face', 'paint'] }).references.map(({ id }) => id), [editTarget]);
  assert.equal(targetOnly.prompt, control.prompt.replace('\nImage 2 (subject): Use the same facial proportions.', ''));
  assert.equal(draft.references.length, 3);
  const missingTarget = cli('compile', file, '--without-reference', editTarget);
  assert.equal(missingTarget.status, 1);
  assert.match(missingTarget.stderr, /edit target is required/);
  const unknownReference = cli('compile', file, '--without-reference', 'absent');
  assert.equal(unknownReference.status, 1);
  assert.match(unknownReference.stderr, /Unknown reference ID/);

  const generation = await load(example('two-panel'));
  generation.references = [draft.references[1]];
  const generated = compile(generation, { withoutReference: 'paint' });
  assert.equal(generated.request.endpoint, '/v1/images/generations');
  assert.deepEqual(generated.request.files, []);
  assert.doesNotMatch(generated.prompt, /Image inputs in attachment order/);
});

test('API canvas fitting requests nearby supported dimensions and keeps prompt framing consistent', async (t) => {
  const draft = await load(example('manga-cover'));
  draft.canvas = { width: 954, height: 1648 };
  const folder = await directory(t);
  const path = join(folder, 'blade.json');
  await writeFile(path, JSON.stringify(draft));

  const automatic = cli('compile', path, '--target', 'api');
  const fitted = cli('compile', path, '--target', 'api', '--fit-canvas');
  assert.equal(automatic.status, 0, automatic.stderr);
  assert.equal(fitted.status, 0, fitted.stderr);
  const oldRequest = JSON.parse(automatic.stdout);
  const newRequest = JSON.parse(fitted.stdout);
  assert.equal(oldRequest.fields.size, 'auto');
  assert.equal(newRequest.fields.size, '960x1648');
  assert.equal(newRequest.fields.prompt, oldRequest.fields.prompt.replace('954 × 1648', '960 × 1648'));
  assert.deepEqual(newRequest.files, oldRequest.files);

  draft.canvas = { width: 940, height: 1674 };
  assert.equal(compile(draft, { fitCanvas: true, model: 'gpt-image-2.6-flare' }).request.fields.size, '944x1680');
  draft.canvas = { width: 1056, height: 1824 };
  assert.equal(compile(draft, { fitCanvas: true }).request.fields.size, '1056x1824');
  draft.canvas = { width: 1024, height: 256 };
  assert.throws(() => compile(draft, { fitCanvas: true }), /No supported nearby API size/);
  assert.throws(() => compile(draft, { fitCanvas: true, model: 'gpt-image-1.5' }), /requires a GPT Image 2 model/);
  assert.match(cli('compile', path, '--target', 'codex', '--fit-canvas').stderr, /requires --target api/);
});

test('compact editing prioritizes trim and change while retaining attachments and exact print fields', async () => {
  const draftFile = fileURLToPath(example('local-cover-edit'));
  const draft = await load(example('local-cover-edit'));
  const full = compile(draft);
  const compact = compile(draft, { compactEdit: true });
  assert.match(full.prompt, /^Retouch.*\n\nUse a 1060 × 1830 design canvas/);
  assert.match(compact.prompt, /^Return the entire image at 106 parts wide by 183 parts tall\./);
  assert.ok(compact.prompt.length < full.prompt.length);
  assert.doesNotMatch(compact.prompt, /Focal read|Drawing and finish|design canvas/);
  assert.match(compact.prompt, /Paint one short cool slate-blue highlight/);
  assert.match(compact.prompt, /Keep the masthead, volume mark, credits, imprint, and every page-edge contact/);
  assert.match(compact.prompt, /Image 2 \(insert\): Transfer only the short blue reflection/);
  assert.deepEqual(compact.request.files, full.request.files);

  const control = cli('compile', draftFile, '--target', 'codex', '--compact-edit', '--without-reference', 'sleeve-detail');
  assert.equal(control.status, 0, control.stderr);
  const payload = JSON.parse(control.stdout);
  assert.equal(payload.referenced_image_paths.length, 1);
  assert.match(payload.referenced_image_paths[0], /generated-cover\.png$/);
  assert.equal(payload.prompt, compact.prompt.replace('\nImage 2 (insert): ' + draft.references[1].use, ''));

  const layout = [{ id: 'imprint', kind: 'text', z: 1, box: [0, .9, .2, .1], description: 'Keep the imprint.', text: 'GATEWARD' }];
  const fitted = compile({ ...draft, layout }, { fitCanvas: true, compactEdit: true });
  assert.equal(fitted.request.fields.size, '1056x1824');
  assert.match(fitted.prompt, /^Return the entire image at 11 parts wide by 19 parts tall\./);
  assert.match(fitted.prompt, /Render exactly "GATEWARD"/);
  const generation = await load(example('two-panel'));
  assert.throws(() => compile(generation, { compactEdit: true }), /requires an edit draft/);
});

test('the CLI allows higher quality only on supported GPT Image models', () => {
  const draft = fileURLToPath(example('local-cover-edit'));
  for (const [model, quality] of [['gpt-image-2.5-flare', 'xhigh'], ['gpt-image-2.6-sunburst', 'max']]) {
    const result = cli('compile', draft, '--target', 'api', '--model', model, '--quality', quality);
    assert.equal(result.status, 0, result.stderr);
    const { fields } = JSON.parse(result.stdout);
    assert.equal(fields.model, model);
    assert.equal(fields.quality, quality);
  }
  const result = cli('compile', draft, '--target', 'api', '--model', 'gpt-image-2', '--quality', 'max');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Quality for gpt-image-2 must be one of low, medium, high, auto/);
});

test('edit masks keep the target dimensions and mark exact edit boxes in the API manifest', async (t) => {
  const folder = await directory(t);
  const draftPath = join(folder, 'draft.json');
  const target = join(folder, 'base.png');
  const mask = join(folder, 'mask.png');
  await sharp({ create: { width: 16, height: 32, channels: 3, background: '#193045' } }).png().toFile(target);
  const original = await readFile(target);
  const draft = await load(example('manga-cover'));
  draft.mode = 'edit';
  draft.change = ['Repaint the sleeve.'];
  draft.preserve = ['Keep the face and title.'];
  draft.references[0] = { ...draft.references[0], role: 'target', file: 'base.png' };
  draft.references.push({ id: 'paint', role: 'finish', file: 'paint.png', use: 'Read the edge of the reflection.' });
  await writeFile(draftPath, JSON.stringify(draft));

  const created = cli('mask', target, '--edit-region', '0,0,0.25,0.25', '--edit-region', '0.5,0.5,0.5,0.5', '--out', mask);
  assert.equal(created.status, 0, created.stderr);
  const { data, info } = await sharp(mask).raw().toBuffer({ resolveWithObject: true });
  assert.deepEqual([info.width, info.height, info.channels], [16, 32, 4]);
  const alpha = (x, y) => data[(y * info.width + x) * info.channels + 3];
  assert.deepEqual([alpha(0, 0), alpha(3, 7), alpha(4, 7), alpha(8, 16), alpha(15, 31), alpha(7, 31)], [0, 0, 255, 0, 0, 255]);
  const compiled = cli('compile', draftPath, '--target', 'api', '--mask', mask);
  assert.equal(compiled.status, 0, compiled.stderr);
  const product = JSON.parse(compiled.stdout);
  assert.equal(product.endpoint, '/v1/images/edits');
  assert.deepEqual(product.files, [
    { field: 'image[]', file: target },
    { field: 'image[]', file: join(folder, 'paint.png') },
    { field: 'mask', file: mask },
  ]);
  const without = cli('compile', draftPath, '--target', 'api', '--mask', mask, '--without-reference', 'paint');
  assert.deepEqual(JSON.parse(without.stdout).files, [product.files[0], product.files[2]]);
  assert.match(cli('compile', draftPath, '--target', 'codex', '--mask', mask).stderr, /edit draft and --target api/);
  assert.match(cli('compile', draftPath, '--target', 'api', '--mask', mask, '--out', mask).stderr, /different path/);
  assert.match(cli('mask', target, '--edit-region', '0,0,.25,.25', '--out', target).stderr, /different path/);
  assert.deepEqual(await readFile(target), original);

  const invalid = join(folder, 'invalid.png');
  await sharp({ create: { width: 4, height: 8, channels: 4, background: '#00000000' } }).png().toFile(invalid);
  assert.match(cli('compile', draftPath, '--target', 'api', '--mask', invalid).stderr, /oriented pixel dimensions/);
  await sharp({ create: { width: 16, height: 32, channels: 4, background: '#000000ff' } }).png().toFile(invalid);
  assert.match(cli('compile', draftPath, '--target', 'api', '--mask', invalid).stderr, /fully transparent pixels/);
});

test('API manifests retain a separate markup overlay and validate its oriented dimensions', async (t) => {
  const folder = await directory(t);
  const draftPath = join(folder, 'draft.json');
  const target = join(folder, 'target.jpg');
  const markup = join(folder, 'overlay.png');
  const draft = await load(example('local-cover-edit'));
  draft.references[0].file = 'target.jpg';
  await writeFile(draftPath, JSON.stringify(draft));
  await sharp({ create: { width: 4, height: 8, channels: 3, background: '#193045' } })
    .withMetadata({ orientation: 6 }).jpeg().toFile(target);
  const pixels = Buffer.alloc(8 * 4 * 4);
  pixels.set([220, 20, 100, 180]);
  await sharp(pixels, { raw: { width: 8, height: 4, channels: 4 } }).png().toFile(markup);
  const options = ['compile', draftPath, '--target', 'api', '--model', 'gpt-image-2.5-flare-2026-09-08', '--markup', markup];
  const built = cli(...options);
  assert.equal(built.status, 0, built.stderr);
  const { endpoint, files } = JSON.parse(built.stdout);
  assert.equal(endpoint, '/v1/images/edits');
  assert.deepEqual(files, [
    { field: 'image[]', file: target },
    { field: 'image[]', file: join(folder, draft.references[1].file) },
    { field: 'markup', file: markup },
  ]);
  assert.match(cli(...options, '--mask', markup).stderr, /either --mask or --markup/);
  assert.match(cli('compile', draftPath, '--target', 'api', '--markup', markup).stderr, /Markup requires/);
  await sharp({ create: { width: 4, height: 8, channels: 4, background: '#00000000' } }).png().toFile(markup);
  assert.match(cli(...options).stderr, /oriented pixel dimensions/);
  await sharp({ create: { width: 8, height: 4, channels: 4, background: '#00000000' } }).png().toFile(markup);
  assert.match(cli(...options).stderr, /Include visible markup/);
});

test('markup traces outlines over a transparent oriented canvas and compiles into API requests', async (t) => {
  const folder = await directory(t);
  const target = join(folder, 'target.jpg');
  const polygon = join(folder, 'crease.json');
  const markup = join(folder, 'overlay.png');
  const draftPath = join(folder, 'draft.json');
  const draft = await load(example('local-cover-edit'));
  draft.references[0].file = 'target.jpg';
  await writeFile(draftPath, JSON.stringify(draft));
  await sharp({ create: { width: 80, height: 120, channels: 3, background: '#193045' } })
    .withMetadata({ orientation: 6 }).jpeg().toFile(target);
  const points = [[.65, .25], [.9, .25], [.8, .75]];
  await writeFile(polygon, JSON.stringify(points));
  const options = ['markup', target, '--edit-region', '.1,.25,.3,.5', '--edit-polygon', polygon, '--out', markup];
  const outlined = cli(...options, '--color', '#ffaa00');
  assert.equal(outlined.status, 0, outlined.stderr);
  assert.deepEqual(JSON.parse(outlined.stdout), {
    width: 120, height: 80, regions: [[.1, .25, .3, .5]], polygons: [points], color: '#ffaa00',
  });
  const { data, info } = await sharp(markup).raw().toBuffer({ resolveWithObject: true });
  assert.deepEqual([info.width, info.height, info.channels], [120, 80, 4]);
  const pixel = (x, y) => [...data.subarray((y * info.width + x) * 4, (y * info.width + x + 1) * 4)];
  assert.deepEqual(pixel(22, 20), [255, 170, 0, 255]);
  assert.deepEqual(pixel(90, 20), [255, 170, 0, 255]);
  assert.equal(pixel(22, 34)[3], 0);
  assert.equal(pixel(92, 32)[3], 0);
  assert.equal(pixel(0, 0)[3], 0);
  const compiled = cli('compile', draftPath, '--target', 'api', '--model', 'gpt-image-2.6-flare', '--markup', markup);
  assert.equal(compiled.status, 0, compiled.stderr);
  assert.deepEqual(JSON.parse(compiled.stdout).files.at(-1), { field: 'markup', file: markup });
  assert.match(cli(...options, '--color', 'orange').stderr, /six-digit hex color/);
});

test('polygon guides and alpha masks preserve the requested shape at target resolution', async (t) => {
  const folder = await directory(t);
  const target = join(folder, 'base.png');
  const polygon = join(folder, 'sleeve.json');
  const mask = join(folder, 'mask.png');
  const guide = join(folder, 'guide.png');
  const draftPath = join(folder, 'draft.json');
  await sharp({ create: { width: 64, height: 96, channels: 3, background: '#193045' } }).png().toFile(target);
  const points = [[.1, .15], [.9, .2], [.4, .8]];
  await writeFile(polygon, JSON.stringify(points));
  const draft = await load(example('manga-cover'));
  draft.mode = 'edit';
  draft.change = ['Repaint the sleeve reflection.'];
  draft.preserve = ['Keep the face and title.'];
  draft.references[0] = { ...draft.references[0], role: 'target', file: 'base.png' };
  await writeFile(draftPath, JSON.stringify(draft));

  const forApi = cli('mask', target, '--edit-polygon', polygon, '--out', mask);
  const forCodex = cli('mask', target, '--edit-polygon', polygon, '--guide', '--out', guide);
  assert.equal(forApi.status, 0, forApi.stderr);
  assert.equal(forCodex.status, 0, forCodex.stderr);
  assert.deepEqual(JSON.parse(forApi.stdout).polygons, [points]);
  assert.equal(JSON.parse(forCodex.stdout).guide, true);
  const alphaMask = await sharp(mask).raw().toBuffer({ resolveWithObject: true });
  const opaqueMap = await sharp(guide).raw().toBuffer({ resolveWithObject: true });
  assert.deepEqual([alphaMask.info.width, alphaMask.info.height, alphaMask.info.channels], [64, 96, 4]);
  assert.deepEqual([opaqueMap.info.width, opaqueMap.info.height, opaqueMap.info.channels], [64, 96, 3]);
  const readPixel = ({ data, info }, x, y, channel) => data[(y * info.width + x) * info.channels + channel];
  assert.equal(readPixel(alphaMask, 28, 40, 3), 0);
  assert.equal(readPixel(alphaMask, 46, 65, 3), 255);
  assert.equal(readPixel(opaqueMap, 28, 40, 0), 255);
  assert.equal(readPixel(opaqueMap, 46, 65, 0), 0);
  const compiled = cli('compile', draftPath, '--target', 'api', '--mask', mask);
  assert.equal(compiled.status, 0, compiled.stderr);
  assert.deepEqual(JSON.parse(compiled.stdout).files.at(-1), { field: 'mask', file: mask });
  assert.match(cli('compile', draftPath, '--target', 'api', '--mask', guide).stderr, /alpha channel/);
  assert.match(cli('mask', target, '--edit-polygon', polygon, '--out', polygon).stderr, /different path/);
  await writeFile(polygon, JSON.stringify([[.1, .1], [.5, .5], [.9, .9]]));
  assert.match(cli('mask', target, '--edit-polygon', polygon, '--out', mask).stderr, /nonzero interior/);
});

test('a correction updates one decision and leaves the prior draft intact', async () => {
  const draft = await load(example('manga-cover'));
  const correction = await load(example('correction'));
  const result = applyCorrection(draft, correction);
  assert.notEqual(result.decisions.material, draft.decisions.material);
  for (const slot of Object.keys(draft.decisions).filter((slot) => slot !== correction.slot)) {
    assert.equal(result.decisions[slot], draft.decisions[slot]);
  }
  assert.deepEqual(result.layout, draft.layout);
  assert.equal(result.history[0].evidence, correction.evidence);
  assert.throws(() => applyCorrection(draft, { ...correction, slot: 'anything' }), /one valid decision/);
});

test('the strict benchmark never rounds 99 up or accepts missing view evidence', async (t) => {
  const review = {
    candidate: 'test candidate',
    references: ['reference'],
    reviewer: 'Independent reviewer',
    method: 'independent-visual',
    scales: { thumbnail: true, detail: true },
    axes: Object.fromEntries(Object.keys(axes).map((axis) => [axis, { score: 20, evidence: 'Compared visually.' }])),
    quality: { score: 92, evidence: 'Legible.' },
    type: { score: 98, evidence: 'Cover.' },
  };
  assert.equal(evaluate(review).passed, true);
  assert.equal(evaluateBatch({ requested: 2, reviews: [review] }).passed, false);
  assert.throws(() => evaluateBatch({ requested: 2, reviews: [review, review] }), /distinct candidate/);
  const policy = { requested: 1, originPolicy: 'new-artwork' };
  const retainedSource = evaluateBatch({ ...policy, reviews: [{ ...review, origin: 'source-retouch' }] });
  assert.equal(retainedSource.results[0].passed, true);
  assert.equal(retainedSource.results[0].eligible, false);
  assert.equal(retainedSource.accepted, 0);
  assert.equal(evaluateBatch({ ...policy, reviews: [review] }).passed, false);
  assert.equal(evaluateBatch({ ...policy, reviews: [{ ...review, origin: 'generated-retouch' }] }).passed, true);
  const clone = { ...review, candidate: 'second candidate' };
  assert.equal(evaluateBatch({ requested: 2, reviews: [review, clone] }).passed, true);
  review.axes.drawing.score = 19;
  review.nextCorrection = 'Reduce the upper contour width.';
  assert.equal(evaluate(review).score.style, 99);
  assert.equal(evaluate(review).passed, false);
  const folder = await directory(t);
  const file = join(folder, 'check.json');
  await writeFile(file, JSON.stringify(review));
  const result = cli('review', file);
  assert.equal(result.status, 2);
  assert.equal(JSON.parse(result.stdout).score.style, 99);
  review.scales.detail = false;
  assert.throws(() => evaluate(review), /detail views/);
});

test('paired style comparisons preserve reviewer-specific differences and enforce matched records', async (t) => {
  const review = (reviewer, candidate, drawing) => ({
    candidate,
    reviewer,
    references: ['same cover'],
    method: 'independent-visual',
    scales: { thumbnail: true, detail: true },
    axes: Object.fromEntries(Object.keys(axes).map((axis) => [axis, {
      score: axis === 'drawing' ? drawing : 20,
      evidence: 'Compared the graphic treatment at both scales.',
    }])),
    quality: { score: 93, evidence: 'Coherent illustration throughout.' },
    type: { score: 95, evidence: 'Readable cover hierarchy.' },
    nextCorrection: 'Shorten the upper-sleeve reflection.',
  });
  const record = { anchor: 'incumbent', groups: [
    [review('A', 'incumbent', 16), review('A', 'variant', 18), review('A', 'other', 16)],
    [review('B', 'variant', 19), review('B', 'incumbent', 20)],
  ] };
  const result = compareBlindReviews(record);
  const [variant, other] = result.comparisons;
  assert.deepEqual([variant.reviewed, variant.wins, variant.ties, variant.losses], [2, 1, 0, 1]);
  assert.deepEqual(variant.style, { minimum: 98, median: 98.5, maximum: 99 });
  assert.deepEqual(variant.pairedStyleDifference, { minimum: -1, median: .5, maximum: 2 });
  assert.deepEqual(other.pairedStyleDifference, { minimum: 0, median: 0, maximum: 0 });
  assert.equal(other.ties, 1);
  assert.ok(!('passed' in result));
  assert.throws(() => compareBlindReviews({ ...record, groups: [record.groups[0], record.groups[0]] }), /distinct reviewer/);
  assert.throws(() => compareBlindReviews({ ...record, groups: [record.groups[0].slice(1)] }), /named anchor/);
  const [anchor, candidate] = record.groups[0];
  assert.throws(() => compareBlindReviews({ ...record, groups: [[anchor, anchor]] }), /at most once/);
  assert.throws(() => compareBlindReviews({ ...record, groups: [[anchor, { ...candidate, references: ['another cover'] }]] }), /same reference list/);
  assert.throws(() => compareBlindReviews({ ...record, groups: [[
    { ...anchor, referenceSha256: 'a'.repeat(64) }, { ...candidate, referenceSha256: 'b'.repeat(64) },
  ]] }), /reference bytes differ/);
  const [secondCandidate, secondAnchor] = record.groups[1];
  assert.throws(() => compareBlindReviews({ ...record, groups: [
    [{ ...anchor, sha256: 'a'.repeat(64) }, candidate], [secondCandidate, { ...secondAnchor, sha256: 'b'.repeat(64) }],
  ] }), /image bytes differ for incumbent/);

  const folder = await directory(t);
  const file = join(folder, 'paired.json');
  await writeFile(file, JSON.stringify(record));
  const run = cli('paired', file);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(JSON.parse(run.stdout), result);
  assert.match(cli('paired', file, '--out', file).stderr, /different path/);
  assert.deepEqual(await load(file), record);
});

test('image evidence detects value shifts, provides crops and renders overlays', async (t) => {
  const folder = await directory(t);
  const white = join(folder, 'white.png');
  const black = join(folder, 'black.png');
  const patch = join(folder, 'crop');
  const sheet = join(folder, 'sheet.png');
  const preview = join(folder, 'layout.png');
  for (const [file, background] of [[white, '#ffffff'], [black, '#000000']]) {
    await sharp({ create: { width: 60, height: 90, channels: 3, background } }).png().toFile(file);
  }
  const source = await inspect(white, [.25,.25,.5,.5]);
  assert.equal(source.measures.nearWhiteShare, 1);
  assert.equal(source.lumaGrid[0][0], 1);
  const comparison = await compare(black, [white]);
  assert.equal(comparison.features.meanLuma.outside, -1);
  assert.equal(comparison.lumaDeltaGrid[1][1], -1);
  const inspection = await compare(black, [white], { region: [.2,.2,.5,.5], refRegions: [[.25,.25,.4,.4]] });
  assert.deepEqual(inspection.references[0].region, [.25,.25,.4,.4]);
  assert.deepEqual(inspection.candidate.region, [.2,.2,.5,.5]);
  assert.ok(comparison.hints.some(({ slot }) => slot === 'values'));
  await compareSheet(comparison, sheet);
  assert.equal((await sharp(sheet).metadata()).width, 900);
  const crops = await crop(white, patch, { grid: 2 });
  assert.equal(crops.length, 4);
  assert.equal((await sharp(crops[0].path).metadata()).height, 1000);
  await layoutPreview(await load(example('two-panel')), preview, white);
  assert.equal((await sharp(preview).metadata()).height, 1400);
});


test('reference board keeps selected crop colors and row-major order', async (t) => {
  const folder = await directory(t);
  const source = join(folder, 'two-colors.png');
  const output = join(folder, 'board.png');
  const wide = Buffer.alloc(12);
  wide.set([255, 0, 0, 255, 0, 0, 0, 0, 255, 0, 0, 255]);
  await sharp(wide, { raw: { width: 4, height: 1, channels: 3 } }).png().toFile(source);
  const spec = {
    columns: 2,
    labels: false,
    tiles: [
      { file: 'two-colors.png', region: [0, 0, .5, 1] },
      { file: 'two-colors.png', region: [.5, 0, .5, 1] },
    ],
  };
  const specPath = join(folder, 'board.json');
  await writeFile(specPath, JSON.stringify(spec));
  const result = cli('board', specPath, '--out', output);
  assert.equal(result.status, 0, result.stderr);
  const left = await sharp(output).extract({ left: 240, top: 224, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  const right = await sharp(output).extract({ left: 720, top: 224, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  assert.deepEqual([...left], [255, 0, 0]);
  assert.deepEqual([...right], [0, 0, 255]);
  const same = cli('board', specPath, '--out', source);
  assert.equal(same.status, 1);
  assert.match(same.stderr, /new file path/);
  const mixed = join(folder, 'mixed.png');
  await writeFile(specPath, JSON.stringify({ ...spec, tiles: [{ ...spec.tiles[0], monochrome: true }, spec.tiles[1]] }));
  const toneResult = cli('board', specPath, '--out', mixed);
  assert.equal(toneResult.status, 0, toneResult.stderr);
  const gray = await sharp(mixed).extract({ left: 240, top: 224, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  const blue = await sharp(mixed).extract({ left: 720, top: 224, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  assert.ok(gray[0] > 0 && gray[0] < 255);
  assert.deepEqual([...gray], [gray[0], gray[0], gray[0]]);
  assert.deepEqual([...blue], [0, 0, 255]);
  await writeFile(specPath, JSON.stringify({ ...spec, tiles: [{ ...spec.tiles[0], monochrome: 'yes' }, spec.tiles[1]] }));
  const toneError = cli('board', specPath, '--out', mixed);
  assert.equal(toneError.status, 1);
  assert.match(toneError.stderr, /monochrome must be a Boolean/);
  await writeFile(specPath, JSON.stringify({ ...spec, tiles: [{ file: 'two-colors.png', region: [0, 0, 1.1, 1] }, spec.tiles[1]] }));
  const malformed = cli('board', specPath, '--out', output);
  assert.equal(malformed.status, 1);
  assert.match(malformed.stderr, /normalized region/);
});

test('a solid swatch uses only the crop average and fills the tile without paper padding', async (t) => {
  const folder = await directory(t);
  const pixels = Buffer.from([255, 0, 0, 255, 0, 0, 0, 0, 255, 0, 0, 255]);
  await sharp(pixels, { raw: { width: 4, height: 1, channels: 3 } }).png().toFile(join(folder, 'source.png'));
  const spec = join(folder, 'swatches.json');
  const output = join(folder, 'swatches.png');
  await writeFile(spec, JSON.stringify({ columns: 2, labels: false, sampleGrid: 1, tiles: [
    { file: 'source.png', region: [0, 0, 1, 1] },
    { file: 'source.png', region: [.5, 0, .5, 1], sampleGrid: false },
  ] }));
  const result = cli('board', spec, '--out', output);
  assert.equal(result.status, 0, result.stderr);
  const sample = async (left, top) => [...await sharp(output).extract({ left, top, width: 1, height: 1 }).removeAlpha().raw().toBuffer()];
  assert.deepEqual(await sample(24, 24), [128, 0, 128]);
  assert.deepEqual(await sample(456, 446), [128, 0, 128]);
  assert.deepEqual(await sample(720, 224), [0, 0, 255]);
  assert.deepEqual(await sample(500, 24), [255, 255, 255]);
});

test('a sampled reference board smooths fine lines while retaining broad color differences', async (t) => {
  const folder = await directory(t);
  const source = join(folder, 'stripes.png');
  const spec = join(folder, 'board.json');
  const full = join(folder, 'full.png');
  const sampled = join(folder, 'sampled.png');
  const mixed = join(folder, 'mixed.png');
  const pixels = Buffer.alloc(128 * 128 * 3);
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      const brightness = x % 2 === 0 ? 15 : 125;
      const offset = (y * 128 + x) * 3;
      pixels.set(y < 64 ? [brightness + 100, brightness, brightness] : [brightness, brightness, brightness + 100], offset);
    }
  }
  await sharp(pixels, { raw: { width: 128, height: 128, channels: 3 } }).png().toFile(source);
  const recipe = { labels: false, tiles: [{ file: 'stripes.png', region: [0, 0, 1, 1] }, { file: 'stripes.png', region: [0, 0, 1, 1] }] };
  await writeFile(spec, JSON.stringify(recipe));
  const fullRun = cli('board', spec, '--out', full);
  assert.equal(fullRun.status, 0, fullRun.stderr);
  await writeFile(spec, JSON.stringify({ ...recipe, sampleGrid: 8 }));
  const sampledRun = cli('board', spec, '--out', sampled);
  assert.equal(sampledRun.status, 0, sampledRun.stderr);
  const upper = { left: 90, top: 85, width: 300, height: 58 };
  const lower = { ...upper, top: 318 };
  const readStats = async (file, region) => sharp(await sharp(file).extract(region).png().toBuffer()).stats();
  const croppedFull = await readStats(full, upper);
  const croppedSampled = await readStats(sampled, upper);
  const croppedLower = await readStats(sampled, lower);
  assert.ok(croppedSampled.channels[0].stdev < croppedFull.channels[0].stdev / 4);
  assert.ok(croppedSampled.channels[0].mean - croppedSampled.channels[2].mean > 90);
  assert.ok(croppedLower.channels[2].mean - croppedLower.channels[0].mean > 90);

  await writeFile(spec, JSON.stringify({
    ...recipe,
    sampleGrid: 8,
    tiles: [{ ...recipe.tiles[0], sampleGrid: false }, { ...recipe.tiles[1], sampleGrid: 12 }],
  }));
  const mixedRun = cli('board', spec, '--out', mixed);
  assert.equal(mixedRun.status, 0, mixedRun.stderr);
  const detailedTile = await readStats(mixed, upper);
  const sampledTile = await readStats(mixed, { ...upper, left: upper.left + 474 });
  assert.equal(detailedTile.channels[0].stdev, croppedFull.channels[0].stdev);
  assert.ok(sampledTile.channels[0].stdev < croppedFull.channels[0].stdev / 4);
  await writeFile(spec, JSON.stringify({ ...recipe, tiles: [{ ...recipe.tiles[0], sampleGrid: 3 }, recipe.tiles[1]] }));
  const invalidTile = cli('board', spec, '--out', mixed);
  assert.equal(invalidTile.status, 1);
  assert.match(invalidTile.stderr, /Tile 1 sampleGrid must be false, 1, or an integer between 4 and 32/);

  await writeFile(spec, JSON.stringify({ ...recipe, sampleGrid: 0 }));
  const invalid = cli('board', spec, '--out', sampled);
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /sampleGrid of 1 for a solid color swatch, or 4–32/);
});

test('matched details compare different positions and produce one reference-render row per pair', async (t) => {
  const folder = await directory(t);
  const candidate = join(folder, 'render.png');
  const reference = join(folder, 'source.png');
  const spec = join(folder, 'regions.json');
  const sheet = join(folder, 'details.png');
  const blocks = Buffer.from([0, 0, 0, 0, 0, 0, 255, 255, 255, 255, 255, 255]);
  for (const file of [candidate, reference]) {
    await sharp(blocks, { raw: { width: 4, height: 1, channels: 3 } }).png().toFile(file);
  }
  const regions = [
    { label: 'Sleeve', candidate: [0, 0, .5, 1], reference: [.5, 0, .5, 1] },
    { label: 'Collar', candidate: [.5, 0, .5, 1], reference: [0, 0, .5, 1] },
  ];
  await writeFile(spec, JSON.stringify({ regions }));
  const result = cli('regions', candidate, reference, spec, '--sheet', sheet);
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.deepEqual(report.regions.map((region) => region.label), ['Sleeve', 'Collar']);
  assert.deepEqual(report.regions.map((region) => region.features.meanLuma.delta), [-1, 1]);
  assert.equal((await sharp(sheet).metadata()).height, 994);
  const colorBlocks = Buffer.from([255, 0, 0, 255, 0, 0, 0, 0, 255, 0, 0, 255]);
  await sharp(colorBlocks, { raw: { width: 4, height: 1, channels: 3 } }).png().toFile(candidate);
  const colorResult = cli('regions', candidate, reference, spec);
  assert.equal(colorResult.status, 0, colorResult.stderr);
  const colorReport = JSON.parse(colorResult.stdout);
  assert.deepEqual(colorReport.regions.map((region) => region.features.meanBlueMinusRed.delta), [-1, 1]);
  assert.ok(colorReport.regions.every((region) => region.hints.some(({ metric, slot }) =>
    metric === 'meanBlueMinusRed' && slot === 'color')));
  const collision = cli('regions', candidate, reference, spec, '--out', reference);
  assert.equal(collision.status, 1);
  assert.match(collision.stderr, /distinct new paths/);
  await writeFile(spec, JSON.stringify({ regions: [...regions, regions[0]] }));
  const invalid = cli('regions', candidate, reference, spec);
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /unique label/);
});

test('matched polygons measure paint without counting surrounding paper or mask edges', async (t) => {
  const folder = await directory(t);
  const candidate = join(folder, 'render.png');
  const reference = join(folder, 'source.png');
  const spec = join(folder, 'regions.json');
  const width = 160, height = 100;
  const coat = await sharp({ create: { width: 80, height, channels: 3, background: '#204080' } }).png().toBuffer();
  await sharp({ create: { width, height, channels: 3, background: '#ffffff' } })
    .composite([{ input: coat, top: 0, left: 0 }]).png().toFile(candidate);
  await sharp({ create: { width, height, channels: 3, background: '#000000' } })
    .composite([{ input: coat, top: 0, left: 80 }]).png().toFile(reference);
  const region = {
    label: 'Blue fold',
    candidate: [0, .25, .75, .5],
    reference: [.25, .25, .75, .5],
    candidatePolygon: [[.06, .12], [.55, .27], [.24, .86]],
    referencePolygon: [[.4, .16], [.93, .31], [.67, .85]],
  };
  const save = (entry) => writeFile(spec, JSON.stringify({ regions: [entry] }));
  await save(region);
  const result = cli('regions', candidate, reference, spec);
  assert.equal(result.status, 0, result.stderr);
  const [pair] = JSON.parse(result.stdout).regions;
  assert.deepEqual(pair.candidatePolygon, region.candidatePolygon);
  assert.equal(pair.features.meanLuma.delta, 0);
  assert.equal(pair.features.nearWhiteShare.observed, 0);
  assert.equal(pair.features.strongEdgeShare.observed, 0);
  assert.equal(pair.features.quietEdgeShare.observed, 1);
  for (const { pixels, width: w, height: h, edgePairs } of Object.values(pair.samples)) {
    assert.ok(pixels > 0 && pixels < w * h);
    assert.ok(edgePairs > pixels);
  }

  await save({ ...region, candidatePolygon: undefined });
  assert.match(cli('regions', candidate, reference, spec).stderr, /Supply both referencePolygon and candidatePolygon/);
  await save({ ...region, candidatePolygon: [[.1, .1], [.2, .2], [.3, .3]] });
  assert.match(cli('regions', candidate, reference, spec).stderr, /A candidate polygon needs a nonzero interior/);
});

test('blind review packs preserve opaque pixels, strip metadata and keep input filenames in a separate key', async (t) => {
  const folder = await directory(t);
  const reference = join(folder, 'reference.png');
  const candidates = [join(folder, 'previous.png'), join(folder, 'proposed.png')];
  const colors = ['#101010', '#002255', '#802200'];
  for (const [index, path] of [reference, ...candidates].entries()) {
    await sharp({ create: { width: 24, height: 40, channels: 3, background: colors[index] } })
      .png().withExif({ IFD0: { Copyright: 'Prior description' } }).toFile(path);
  }
  const regions = join(folder, 'regions.json');
  await writeFile(regions, JSON.stringify({ regions: [{ label: 'Shoulder', reference: [0, 0, .5, .5], candidate: [.5, .5, .5, .5] }] }));
  const out = join(folder, 'pack');
  const run = cli('blind', reference, ...candidates, '--out', out, '--regions', regions);
  assert.equal(run.status, 0, run.stderr);
  const { review, key } = JSON.parse(run.stdout);
  assert.equal(key, join(out, 'private-key.json'));
  assert.deepEqual((await readdir(review)).sort(), ['A.png', 'B.png', 'Detail-1.png', 'Overview.png', 'Source.png', 'views.json']);
  const { images } = await load(key);
  assert.deepEqual(images.map(({ id }) => id), ['Source', 'A', 'B']);
  assert.equal(images[0].original, await realpath(reference));
  const originals = await Promise.all(candidates.map((file) => realpath(file)));
  assert.deepEqual(images.slice(1).map(({ original }) => original).sort(), originals.sort());
  for (const { id, original, sha256 } of images) {
    const labeled = join(review, id + '.png');
    assert.equal(sha256, createHash('sha256').update(await readFile(original)).digest('hex'));
    assert.ok((await sharp(original).metadata()).exif);
    assert.equal((await sharp(labeled).metadata()).exif, undefined);
    assert.deepEqual(await sharp(labeled).raw().toBuffer(), await sharp(original).raw().toBuffer());
  }
  assert.deepEqual(await load(join(review, 'views.json')), {
    overview: 'Overview.png', details: [{ file: 'Detail-1.png', label: 'Shoulder' }],
  });
  assert.equal(cli('blind', reference, ...candidates, '--out', out).status, 1);
  assert.equal(cli('blind', reference, reference, candidates[0], '--out', join(folder, 'duplicate')).status, 1);

  const assessment = join(folder, 'scores.json');
  const scores = (drawing) => ({
    axes: Object.fromEntries(Object.keys(axes).map(axis => [axis, { score: axis === 'drawing' ? drawing : 20, evidence: 'Compared at both scales.' }])),
    quality: { score: 93, evidence: 'Clean finish.' }, type: { score: 94, evidence: 'Clear cover hierarchy.' },
    nextCorrection: 'Taper the crease.', origin: 'generated-retouch',
  });
  const ratings = { reviewer: 'Blind reviewer', reference: 'ref-01', scales: { thumbnail: true, detail: true }, scores: { B: scores(17), A: scores(16) } };
  await writeFile(assessment, JSON.stringify(ratings));
  const restored = cli('unblind', key, assessment);
  assert.equal(restored.status, 0, restored.stderr);
  const reviews = JSON.parse(restored.stdout);
  assert.deepEqual(reviews.map(item => item.candidate), images.slice(1).map(({ original }) => basename(original)));
  assert.deepEqual(reviews.map(item => item.sha256), images.slice(1).map(({ sha256 }) => sha256));
  assert.deepEqual(reviews.map(item => item.axes.drawing.score), [16, 17]);
  assert.ok(reviews.every(item => item.referenceSha256 === images[0].sha256 && item.origin === 'generated-retouch'));
  assert.match(cli('unblind', key, assessment, '--out', key).stderr, /EEXIST/);
  await writeFile(assessment, JSON.stringify({ ...ratings, scores: { A: scores(16) } }));
  assert.match(cli('unblind', key, assessment).stderr, /each candidate letter/);
  await writeFile(assessment, JSON.stringify(ratings));
  await writeFile(images[1].original, await readFile(images[2].original));
  assert.match(cli('unblind', key, assessment).stderr, /original for A changed/);
});

test('blind review keeps distinct crop positions with their images after shuffling', async (t) => {
  const folder = await directory(t);
  const reference = join(folder, 'reference.png');
  const inputs = ['lower-left.png', 'upper-right.png', 'center.png', 'lower-right.png'].map((name) => join(folder, name));
  const swatches = [
    { left: 0, top: 24, color: '#aa141e' },
    { left: 24, top: 0, color: '#14501e' },
    { left: 12, top: 12, color: '#1428c8' },
    { left: 24, top: 24, color: '#a05519' },
  ];
  const canvas = (width, height, background) => ({ create: { width, height, channels: 3, background } });
  await sharp(canvas(48, 48, '#121212')).png().toFile(reference);
  for (const [index, { left, top, color }] of swatches.entries()) {
    const mark = await sharp(canvas(24, 24, color)).png().toBuffer();
    await sharp(canvas(48, 48, '#ffffff')).composite([{ input: mark, left, top }]).png().toFile(inputs[index]);
  }
  const regions = join(folder, 'regions.json');
  const spec = {
    regions: [{
      label: 'Paint swatch',
      reference: [0, 0, .5, .5],
      candidates: swatches.map(({ left, top }) => [left / 48, top / 48, .5, .5]),
    }],
  };
  await writeFile(regions, JSON.stringify(spec));
  const result = cli('blind', reference, ...inputs, '--out', join(folder, 'blind-pack'), '--regions', regions);
  assert.equal(result.status, 0, result.stderr);
  const { review, key } = JSON.parse(result.stdout);
  const { images } = await load(key);
  assert.deepEqual(images.map(({ id }) => id), ['Source', 'A', 'B', 'C', 'D']);
  const inputPaths = await Promise.all(inputs.map((file) => realpath(file)));
  const { data, info } = await sharp(join(review, 'Detail-1.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (const [column, { original }] of images.entries()) {
    const inputIndex = inputPaths.indexOf(original);
    const color = inputIndex === -1 ? '#121212' : swatches[inputIndex].color;
    const center = 14 + column * 474 + 230;
    const pixel = (234 * info.width + center) * info.channels;
    assert.deepEqual(data.subarray(pixel, pixel + 3), Buffer.from(color.slice(1), 'hex'));
  }
  assert.deepEqual(await load(join(review, 'views.json')), {
    overview: 'Overview.png', details: [{ file: 'Detail-1.png', label: 'Paint swatch' }],
  });
  const single = cli('regions', inputs[0], reference, regions);
  assert.equal(single.status, 1);
  assert.match(single.stderr, /For blind review/);
  spec.regions[0].candidates.pop();
  await writeFile(regions, JSON.stringify(spec));
  const missing = cli('blind', reference, ...inputs, '--out', join(folder, 'missing'), '--regions', regions);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /one normalized box per input candidate/);
});

test('multiple blind packs rotate every candidate through the labels and reuse identical image snapshots', async (t) => {
  const folder = await directory(t);
  const names = ['reference.png', 'warm.png', 'green.png', 'blue.png'];
  const colors = ['#121212', '#aa141e', '#14501e', '#1428c8'];
  const files = names.map((name) => join(folder, name));
  for (const [index, file] of files.entries()) {
    await sharp({ create: { width: 32, height: 48, channels: 3, background: colors[index] } }).png().toFile(file);
  }
  const output = join(folder, 'cohort');
  const result = cli('blind', ...files, '--out', output, '--packs', '4');
  assert.equal(result.status, 0, result.stderr);
  const { packs } = JSON.parse(result.stdout);
  assert.equal(packs.length, 4);
  const positionsSeen = new Map(names.slice(1).map(name => [name, []]));
  const normalized = new Map();
  for (const [index, { review, key }] of packs.entries()) {
    assert.equal(review, join(output, 'reviewer-' + (index + 1), 'review'));
    assert.equal(key, join(output, 'reviewer-' + (index + 1), 'private-key.json'));
    const { images } = await load(key);
    assert.deepEqual(images.map(({ id }) => id), ['Source', 'A', 'B', 'C']);
    assert.equal(basename(images[0].original), names[0]);
    assert.deepEqual((await readdir(review)).sort(), ['A.png', 'B.png', 'C.png', 'Overview.png', 'Source.png', 'views.json']);
    for (const { original, id, sha256 } of images) {
      const name = basename(original);
      const bytes = await readFile(join(review, id + '.png'));
      assert.equal(sha256, createHash('sha256').update(await readFile(original)).digest('hex'));
      if (normalized.has(name)) assert.deepEqual(bytes, normalized.get(name));
      normalized.set(name, bytes);
      positionsSeen.get(name)?.push(id);
    }
  }
  for (const positions of positionsSeen.values()) {
    assert.deepEqual(positions.slice(0, 3).sort(), ['A', 'B', 'C']);
    assert.equal(positions[3], positions[0]);
  }
  const invalid = cli('blind', ...files, '--out', join(folder, 'invalid'), '--packs', '2.5');
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /positive integer/);
});

test('edit drift reports changed pixels separately inside and outside the intended regions', async (t) => {
  const folder = await directory(t);
  const before = join(folder, 'before.png');
  const after = join(folder, 'after.png');
  const shape = (width, height, background) => ({ create: { width, height, channels: 3, background } });
  await sharp(shape(640, 640, '#000000')).png().toFile(before);
  const intended = await sharp(shape(320, 320, '#ffffff')).png().toBuffer();
  const unrelated = await sharp(shape(160, 160, '#ffffff')).png().toBuffer();
  await sharp(before).composite([{ input: intended, left: 0, top: 0 }, { input: unrelated, left: 480, top: 480 }]).png().toFile(after);
  const result = cli('drift', before, after, '--edit-region', '0,0,0.5,0.5');
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.equal(report.edit.changedShare, 1);
  assert.equal(report.protected.changedShare, .0833);
  assert.equal(report.protectedGrid[0][0].pixels, 0);
  assert.equal(report.protectedGrid[0][0].changedShare, null);
  assert.equal(report.protectedGrid[5][5].changedShare, 1);
  const combined = cli('drift', before, after, '--edit-region', '0,0,0.5,0.5', '--edit-region', '0.75,0.75,0.25,0.25');
  assert.equal(combined.status, 0, combined.stderr);
  assert.equal(JSON.parse(combined.stdout).protected.changedShare, 0);
  const missing = cli('drift', before, after);
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /at least one normalized edit region/);
});

test('polygon drift reports a protected detail inside an edit and gates on exact sample counts', async (t) => {
  const folder = await directory(t);
  const before = join(folder, 'before.png');
  const after = join(folder, 'after.png');
  const edit = join(folder, 'edit.json');
  const detail = join(folder, 'detail.json');
  const tiny = join(folder, 'pixel.json');
  await Promise.all([
    writeFile(edit, JSON.stringify([[0, 0], [1, 0], [0, 1]])),
    writeFile(detail, JSON.stringify([[.09, .09], [.12, .09], [.12, .12], [.09, .12]])),
    writeFile(tiny, JSON.stringify([[.1, .1], [.102, .1], [.102, .102], [.1, .102]])),
  ]);
  const black = { create: { width: 640, height: 640, channels: 3, background: '#000000' } };
  const pixel = await sharp({ create: { width: 1, height: 1, channels: 3, background: '#ffffff' } }).png().toBuffer();
  await sharp(black).png().toFile(before);
  await sharp(before).composite([{ input: pixel, left: 64, top: 64 }]).png().toFile(after);
  const result = cli('drift', before, after, '--edit-polygon', edit, '--protect-polygon', detail,
    '--protect-polygon', tiny, '--max-protected-change', '0');
  assert.equal(result.status, 2, result.stderr);
  const report = JSON.parse(result.stdout);
  assert.ok(report.edit.pixels > 200_000 && report.edit.pixels < 210_000);
  assert.equal(report.edit.changedPixels, 1);
  assert.equal(report.protected.changedPixels, 0);
  assert.equal(report.protectedPolygons[0].changedPixels, 1);
  assert.equal(report.protectedPolygons[1].changedShare, 1);
  assert.deepEqual(report.guard, { maximumPercent: 0, passed: false });
  const roundedAway = cli('drift', before, after, '--edit-region', '0.5,0.5,0.5,0.5', '--max-protected-change', '0');
  assert.equal(roundedAway.status, 2, roundedAway.stderr);
  assert.equal(JSON.parse(roundedAway.stdout).protected.changedShare, 0);
  const passes = cli('drift', before, after, '--edit-polygon', edit, '--max-protected-change', '0');
  assert.equal(passes.status, 0, passes.stderr);
  assert.deepEqual(JSON.parse(passes.stdout).guard, { maximumPercent: 0, passed: true });
});


test('aligned edges separate a changed paint color from a moved boundary', async (t) => {
  const folder = await directory(t);
  const ink = join(folder, 'ink.png');
  const colored = join(folder, 'colored.png');
  const shifted = join(folder, 'shifted.png');
  const fill = (width, color) => ({ create: { width, height: 320, channels: 3, background: color } });
  const draw = async (file, boundary, left, right) => {
    const pane = await sharp(fill(640 - boundary, right)).png().toBuffer();
    await sharp(fill(640, left)).composite([{ input: pane, left: boundary, top: 0 }]).png().toFile(file);
  };
  await Promise.all([
    draw(ink, 320, '#222222', '#cccccc'),
    draw(colored, 321, '#173668', '#f2be9b'),
    draw(shifted, 340, '#173668', '#f2be9b'),
  ]);
  const compare = (...args) => {
    const result = cli('edges', ink, ...args);
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  };
  const same = compare(colored);
  assert.equal(same.beforeEdges.matchShare, 1);
  assert.equal(same.afterEdges.matchShare, 1);
  const moved = compare(shifted);
  assert.equal(moved.beforeEdges.matchShare, 0);
  assert.equal(moved.afterEdges.matchShare, 0);
  assert.equal(compare(colored, '--region', '0,0,.3,1').beforeEdges.matchShare, null);
  assert.equal(cli('edges', ink, colored, '--out', ink).status, 1);
});

test('placement guide follows authored silhouettes and z order', async (t) => {
  const folder = await directory(t);
  const source = join(folder, 'draft.json');
  const output = join(folder, 'placement.png');
  const draft = await load(example('placement-cover'));
  assert.deepEqual(lint(draft), []);
  draft.canvas = { width: 200, height: 300 };
  draft.layout = [
    { id: 'triangle', kind: 'subject', box: [0, 0, 1, 1], z: 2, description: 'blue triangular foreground',
      guide: { shape: 'polygon', fill: '#0000ff', points: [[0,0],[1,0],[0,1]] } },
    { id: 'backdrop', kind: 'background', box: [0, 0, 1, 1], z: 1, description: 'red field',
      guide: { fill: '#ff0000' } },
    { id: 'path', kind: 'object', box: [0, 0, 1, 1], z: 3, description: 'yellow open path',
      guide: { shape: 'polyline', fill: '#ffff00', strokeWidth: .04, points: [[.1,.6],[.75,.6],[.75,.85]] } },
  ];
  await writeFile(source, JSON.stringify(draft));
  const result = cli('plate', source, '--out', output);
  assert.equal(result.status, 0, result.stderr);
  const a = await sharp(output).extract({ left: 25, top: 25, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  const b = await sharp(output).extract({ left: 175, top: 275, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  const line = await sharp(output).extract({ left: 100, top: 180, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  const open = await sharp(output).extract({ left: 80, top: 215, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
  assert.deepEqual([...a], [0, 0, 255]);
  assert.deepEqual([...b], [255, 0, 0]);
  assert.deepEqual([...line], [255, 255, 0]);
  assert.deepEqual([...open], [255, 0, 0]);
  draft.layout[0].guide.points[0] = [-.1, 0];
  draft.layout[2].guide.strokeWidth = 0;
  draft.layout[2].guide.points = [[.1, .6]];
  assert.ok(lint(draft).some(({ path }) => path === 'layout.0.guide.points'));
  assert.ok(lint(draft).some(({ path }) => path === 'layout.2.guide.strokeWidth'));
  assert.ok(lint(draft).some(({ path }) => path === 'layout.2.guide.points'));
});

test('transparent placement proofs preserve the canvas and leave unmarked pixels clear', async (t) => {
  const folder = await directory(t);
  const path = join(folder, 'draft.json');
  const output = join(folder, 'proof.png');
  const opaque = join(folder, 'paper.png');
  const draft = await load(example('placement-cover'));
  draft.canvas = { width: 120, height: 200 };
  draft.layout = [{ id: 'field', kind: 'object', box: [.25, .25, .5, .5], z: 0,
    description: 'Dark blue placement placeholder.', guide: { fill: '#101E50' } }];
  await writeFile(path, JSON.stringify(draft));

  const result = cli('plate', path, '--out', output, '--full-size', '--transparent');
  assert.equal(result.status, 0, result.stderr);
  const regular = cli('plate', path, '--out', opaque, '--full-size');
  assert.equal(regular.status, 0, regular.stderr);
  const { data, info } = await sharp(output).raw().toBuffer({ resolveWithObject: true });
  assert.deepEqual([info.width, info.height, info.channels], [120, 200, 4]);
  assert.equal(data[3], 0);
  const center = (100 * info.width + 60) * 4;
  assert.deepEqual([...data.subarray(center, center + 4)], [16, 30, 80, 255]);
  assert.deepEqual(await sharp(output).flatten({ background: '#ffffff' }).raw().toBuffer(),
    await sharp(opaque).flatten({ background: '#ffffff' }).raw().toBuffer());
});

test('full-size placement and frame checks use the draft canvas and oriented image dimensions', async (t) => {
  const folder = await directory(t);
  const draft = await load(example('placement-cover'));
  draft.canvas = { width: 1000, height: 1700 };
  const input = join(folder, 'draft.json');
  const preview = join(folder, 'preview.png');
  const plate = join(folder, 'full.png');
  const rotated = join(folder, 'rotated.jpg');
  await writeFile(input, JSON.stringify(draft));
  const small = cli('plate', input, '--out', preview);
  const full = cli('plate', input, '--out', plate, '--full-size');
  assert.equal(small.status, 0, small.stderr);
  assert.equal(full.status, 0, full.stderr);
  assert.equal((await sharp(preview).metadata()).height, 1400);
  const exact = cli('frame', input, plate, '--tolerance', '0');
  assert.equal(exact.status, 0, exact.stderr);
  assert.deepEqual(JSON.parse(exact.stdout), {
    design: draft.canvas, actual: draft.canvas, exactPixels: true,
    aspectChangePercent: 0, tolerancePercent: 0, withinTolerance: true,
  });

  await sharp({ create: { width: 1700, height: 1020, channels: 3, background: '#ffffff' } })
    .jpeg().withMetadata({ orientation: 6 }).toFile(rotated);
  const borderline = cli('frame', input, rotated);
  assert.equal(borderline.status, 0, borderline.stderr);
  assert.deepEqual(JSON.parse(borderline.stdout).actual, { width: 1020, height: 1700 });
  const narrower = cli('frame', input, rotated, '--tolerance', '1.5');
  assert.equal(narrower.status, 2, narrower.stderr);
  assert.equal(JSON.parse(narrower.stdout).aspectChangePercent, 2);
  assert.equal(JSON.parse(narrower.stdout).exactPixels, false);
  assert.equal(cli('frame', input, plate, '--tolerance', '-1').status, 1);
  assert.equal(cli('frame', input, plate, '--out', plate).status, 1);
});

test('an exact frame can flag straight white or black edge bands without flagging open paper', async (t) => {
  const folder = await directory(t);
  const draft = await load(example('placement-cover'));
  draft.canvas = { width: 512, height: 896 };
  const input = join(folder, 'draft.json');
  const padded = join(folder, 'padded.png');
  const openPaper = join(folder, 'open-paper.png');
  await writeFile(input, JSON.stringify(draft));

  const { width, height } = draft.canvas;
  await sharp({
    create: { width: width - 52, height, channels: 3, background: '#667399' },
  }).extend({
    left: 24, right: 0, top: 0, bottom: 0, background: '#000000',
  }).toFile(join(folder, 'left-band.png'));
  await sharp(join(folder, 'left-band.png')).extend({
    left: 0, right: 28, top: 0, bottom: 0, background: '#ffffff',
  }).toFile(padded);

  const ordinary = cli('frame', input, padded);
  assert.equal(ordinary.status, 0, ordinary.stderr);
  assert.equal(Object.hasOwn(JSON.parse(ordinary.stdout), 'edgeBands'), false);
  const checked = cli('frame', input, padded, '--check-bleed');
  assert.equal(checked.status, 2, checked.stderr);
  const report = JSON.parse(checked.stdout);
  assert.equal(report.exactPixels, true);
  assert.deepEqual(report.edgeBands.map(({ side, tone, pixels }) => [side, tone, pixels]), [
    ['right', 'white', 28], ['left', 'black', 24],
  ]);

  const inkPatch = await sharp({
    create: { width: 320, height: 600, channels: 3, background: '#667399' },
  }).png().toBuffer();
  await sharp({ create: { width, height, channels: 3, background: '#ffffff' } })
    .composite([{ input: inkPatch, top: 150, left: 192 }]).png().toFile(openPaper);
  const clear = cli('frame', input, openPaper, '--check-bleed');
  assert.equal(clear.status, 0, clear.stderr);
  assert.deepEqual(JSON.parse(clear.stdout).edgeBands, []);
});

test('lettering guides expand around the alignment anchor and clip at the region', async (t) => {
  const folder = await directory(t);
  const path = join(folder, 'cover.json');
  const draft = await load(example('placement-cover'));
  draft.canvas = { width: 360, height: 420 };
  const masthead = {
    id: 'masthead', kind: 'text', text: 'MMMM', z: 1,
    box: [.2, .2, .6, .4], description: 'A heavy wordmark at the top.',
    guide: { fill: '#000000', font: 'serif', bold: true },
  };
  draft.layout = [masthead];
  const draw = async (name) => {
    const output = join(folder, name);
    await writeFile(path, JSON.stringify(draft));
    const result = cli('plate', path, '--out', output);
    assert.equal(result.status, 0, result.stderr);
    const { data, info: { width, height, channels } } = await sharp(output).raw().toBuffer({ resolveWithObject: true });
    let left = width, right = 0, top = height, bottom = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * channels] > 30) continue;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
    return { left, right, top, bottom };
  };
  const normal = await draw('normal.png');
  Object.assign(masthead.guide, { widthScale: 1.85, heightScale: 1.4 });
  const expanded = await draw('expanded.png');
  assert.ok(expanded.right - expanded.left > normal.right - normal.left);
  assert.ok(expanded.top < normal.top);
  assert.ok(Math.abs(expanded.bottom - normal.bottom) <= 2);
  assert.ok(expanded.left >= 72 && expanded.right < 288 && expanded.top >= 84);
  Object.assign(masthead.guide, { widthScale: 5, heightScale: 'wide', font: 'unknown', bold: 'yes' });
  const errors = lint(draft).map(({ path }) => path);
  for (const field of ['widthScale', 'heightScale', 'font', 'bold']) {
    assert.ok(errors.includes('layout.0.guide.' + field));
  }
});

test('placement proof shows measured letter spacing and a readable outline', async (t) => {
  const folder = await directory(t);
  const path = join(folder, 'ink.json');
  const draft = await load(example('placement-cover'));
  draft.canvas = { width: 480, height: 400 };
  const print = {
    id: 'imprint', kind: 'text', text: 'EDIT', z: 1,
    box: [.1, .3, .8, .16], description: 'Publisher imprint.',
    guide: { fill: '#121212', font: 'sans-serif', bold: true },
  };
  draft.layout = [print];

  const render = async (name) => {
    const output = join(folder, name);
    await writeFile(path, JSON.stringify(draft));
    const result = cli('plate', path, '--out', output);
    assert.equal(result.status, 0, result.stderr);
    const { data, info: { width, height, channels } } = await sharp(output).raw().toBuffer({ resolveWithObject: true });
    let left = width;
    let right = -1;
    let outlinePixels = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * channels;
        const [r, g, b] = data.subarray(offset, offset + 3);
        if (r < 42 && g < 42 && b < 42) {
          left = Math.min(left, x);
          right = Math.max(right, x);
        }
        if (g >= 112 && g > r + 55 && g > b + 55) outlinePixels++;
      }
    }
    return { width: right - left, midpoint: (left + right) / 2, outlinePixels };
  };

  const normal = await render('normal.png');
  print.guide.tracking = .18;
  const tracked = await render('tracked.png');
  assert.ok(tracked.width > normal.width + 10);
  assert.ok(Math.abs(tracked.midpoint - normal.midpoint) <= 4);
  print.guide.outline = { color: '#23B34E', width: .12 };
  const outlined = await render('outlined.png');
  assert.ok(outlined.outlinePixels > 50);
  assert.ok(Math.abs(outlined.width - tracked.width) <= 2);
  assert.equal(normal.outlinePixels, 0);

  print.guide.tracking = .8;
  print.guide.outline = { color: 'white', width: 0 };
  assert.deepEqual(lint(draft).map(({ path }) => path), ['layout.0.guide.tracking', 'layout.0.guide.outline']);
});

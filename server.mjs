import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCraft } from './lib/craft-render.mjs';
import { InputError, makeJobs } from './lib/jobs.mjs';
import { makeOpenAI } from './lib/openai.mjs';
import { makeMossStudio, MossError } from './lib/moss-studio.mjs';
import { threshold } from './lib/quality.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 4077);
const host = '127.0.0.1';
const provider = makeOpenAI();
const moss = makeMossStudio();
const profile = JSON.parse(await readFile(join(root, 'profiles', 'gateward.json'), 'utf8'));
const samples = JSON.parse(await readFile(join(root, 'examples', 'reviews.json'), 'utf8'));
const defaultReferences = await Promise.all(samples.covers.filter((cover) => cover.reference).map(async (cover) => ({
  bytes: await readFile(join(root, 'examples', cover.preview)),
  mime: 'image/jpeg',
  name: cover.preview,
})));
const jobs = makeJobs({ root: join(root, 'runs'), profile, provider, defaultReferences });
const examples = new Set(samples.covers.flatMap((cover) => [cover.file, cover.preview]));
const staticFiles = {
  '/': ['public/index.html', 'text/html; charset=utf-8'],
  '/app.js': ['public/app.js', 'text/javascript; charset=utf-8'],
  '/style.css': ['public/style.css', 'text/css; charset=utf-8'],
  '/craft': ['public/craft.html', 'text/html; charset=utf-8'],
  '/craft.js': ['public/craft.js', 'text/javascript; charset=utf-8'],
  '/craft.css': ['public/craft.css', 'text/css; charset=utf-8'],
  '/moss': ['public/moss.html', 'text/html; charset=utf-8'],
  '/moss.js': ['public/moss.js', 'text/javascript; charset=utf-8'],
  '/moss.css': ['public/moss.css', 'text/css; charset=utf-8'],
  '/moss-examples/kite-signal.json': ['examples/moss/kite-signal.json', 'application/json; charset=utf-8'],
  '/moss-examples/tidal-prism.json': ['examples/moss/tidal-prism.json', 'application/json; charset=utf-8'],
  '/moss-examples/latch.json': ['examples/moss/latch.json', 'application/json; charset=utf-8'],
  '/moss-examples/lockkeeper.json': ['examples/moss/lockkeeper.json', 'application/json; charset=utf-8'],
  '/moss-examples/plumb.json': ['examples/moss/plumb.json', 'application/json; charset=utf-8'],
  '/moss-examples/north-caliper.json': ['examples/moss/north-caliper.json', 'application/json; charset=utf-8'],
  '/craft-core.mjs': ['skills/gpt-image-prompt-craft/scripts/core.mjs', 'text/javascript; charset=utf-8'],
  '/craft-compiler/core.mjs': ['skills/gpt-image-prompt-craft/scripts/core.mjs', 'text/javascript; charset=utf-8'],
  '/craft-compiler/experiment.mjs': ['skills/gpt-image-prompt-craft/scripts/experiment.mjs', 'text/javascript; charset=utf-8'],
  '/craft-examples/story.json': ['skills/gpt-image-prompt-craft/examples/two-panel.json', 'application/json; charset=utf-8'],
  '/craft-examples/cover.json': ['skills/gpt-image-prompt-craft/examples/paint-pass.json', 'application/json; charset=utf-8'],
  '/craft-examples/cobalt.json': ['benchmarks/cover-fidelity/drafts/reach-soft-cobalt-edit.json', 'application/json; charset=utf-8'],
  '/craft-examples/profile.json': ['benchmarks/cover-fidelity/drafts/profile-broken-teal-planes.json', 'application/json; charset=utf-8'],
  '/craft-examples/local-edit.json': ['skills/gpt-image-prompt-craft/examples/local-cover-edit.json', 'application/json; charset=utf-8'],
};
const maxBody = 17 * 1024 * 1024;

function send(response, status, type, body) {
  response.writeHead(status, {
    'Content-Type': type,
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'self'; img-src 'self' blob:; style-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'",
  });
  response.end(body);
}

const json = (response, status, value) => send(response, status, 'application/json; charset=utf-8', JSON.stringify(value));

async function body(request) {
  if (request.headers['content-type']?.split(';')[0] !== 'application/json') {
    throw new InputError('Send the run settings as JSON.');
  }
  if (Number(request.headers['content-length']) > maxBody) throw new InputError('Reference upload is too large.');
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBody) throw new InputError('Reference upload is too large.');
    chunks.push(chunk);
  }
  let parsed;
  try {
    parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new InputError('The run settings are invalid JSON.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new InputError('Invalid run settings.');
  return parsed;
}

const localHosts = new Set([host + ':' + port, 'localhost:' + port]);

const server = createServer(async (request, response) => {
  try {
    const authority = request.headers.host;
    const origin = request.headers.origin;
    if (!localHosts.has(authority) || (origin && origin !== 'http://' + authority)) {
      return json(response, 403, { error: 'Open the app from its loopback address.' });
    }
    const path = new URL(request.url, 'http://' + authority).pathname;
    if (request.method === 'GET') {
      if (Object.hasOwn(staticFiles, path)) {
        const [file, type] = staticFiles[path];
        return send(response, 200, type, await readFile(join(root, file)));
      }
      if (path === '/api/studio') return json(response, 200, {
        configured: provider.ready, profile: profile.name, threshold, samples, imageModel: provider.imageModel, reviewModel: provider.reviewModel,
      });
      if (path === '/api/craft/config') return json(response, 200, { configured: provider.ready, imageModel: provider.imageModel });
      if (path === '/api/moss/config') return json(response, 200, await moss.configuration());
      const mossJob = /^\/api\/moss\/jobs\/([a-f\d-]+)(\/image)?$/i.exec(path);
      if (mossJob?.[2]) {
        const image = await moss.image(mossJob[1]);
        return send(response, 200, image.type, image.bytes);
      }
      if (mossJob) return json(response, 200, await moss.status(mossJob[1]));
      if (path === '/api/runs') return json(response, 200, await jobs.list());
      const [empty, first, second, third, fourth, ...extra] = path.split('/');
      if (empty === '' && first === 'examples' && !third && examples.has(second)) {
        const type = second.endsWith('.png') ? 'image/png' : 'image/jpeg';
        return send(response, 200, type, await readFile(join(root, 'examples', second)));
      }
      if (first === 'api' && second === 'runs' && third && !extra.length) {
        if (!fourth) {
          const run = await jobs.get(third);
          if (run) return json(response, 200, run);
        } else {
          const file = await jobs.asset(third, fourth);
          if (file) return send(response, 200, 'image/png', await readFile(file));
        }
      }
    }
    if (request.method === 'POST') {
      if (path === '/api/moss/compile') return json(response, 200, await moss.compile(await body(request)));
      if (path === '/api/moss/jobs') return json(response, 202, await moss.submit(await body(request)));
      if (path === '/api/craft/render') {
        const input = await body(request);
        try {
          return send(response, 200, 'image/png', await renderCraft(input, provider));
        } catch (error) {
          if (error instanceof InputError) throw error;
          return json(response, 502, { error: error.message });
        }
      }
      if (path === '/api/runs') return json(response, 202, await jobs.create(await body(request)));
      const match = /^\/api\/runs\/([a-f0-9-]+)\/resume$/.exec(path);
      if (match) return json(response, 202, await jobs.resume(match[1], await body(request)));
    }
    return json(response, 404, { error: 'Page or image not found.' });
  } catch (error) {
    if (error instanceof InputError) return json(response, 400, { error: error.message });
    if (error instanceof MossError) return json(response, error.status, { error: error.message });
    console.error(error);
    if (!response.headersSent && !response.destroyed) return json(response, 500, { error: 'The studio could not complete that request.' });
  }
});

server.on('error', (error) => {
  console.error('Studio could not start:', error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log('Cover Studio is open at http://' + host + ':' + port));

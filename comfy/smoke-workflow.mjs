import { syntheticMossTraining, mossRender } from '../lib/moss-workflows.mjs';

const [mode, adapter] = process.argv.slice(2);
const reload = adapter && /^[\p{L}\p{N}_.() -]+\.safetensors$/u.test(adapter);
const render = (name) => mossRender({
  prompt: 'A warm orange ceramic cup on a matte teal table in simple painted shapes.',
  width: 256, height: 256, seed: 73521, steps: 8, adapter: name, strength: name ? 1 : 0,
});

if (mode === 'train' && !adapter) {
  console.log(JSON.stringify(syntheticMossTraining(), null, 2));
} else if (mode === 'baseline' && !adapter) {
  console.log(JSON.stringify(render(), null, 2));
} else if (mode === 'reload' && reload) {
  console.log(JSON.stringify(render(adapter), null, 2));
} else {
  console.error('Usage: node comfy/smoke-workflow.mjs train | baseline | reload ADAPTER.safetensors');
  process.exitCode = 1;
}

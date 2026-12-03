import { readFile } from 'node:fs/promises';

import { makeMossStudio } from '../lib/moss-studio.mjs';
import { mossModels, mossRender } from '../lib/moss-workflows.mjs';

function makeGraph(recipe, prompt, baseline) {
  const { checkpoint, adapters, triggerPrefix, width, height, seed, steps, cfg, filenamePrefix } = recipe;
  if (!['base', 'sft'].includes(checkpoint) || ![width, height].every(
    (size) => Number.isSafeInteger(size) && size > 0 && size % 16 === 0,
  )) {
    throw new Error('Use a Base or SFT checkpoint and positive dimensions divisible by 16.');
  }
  if (Array.isArray(recipe.draft.items) && (recipe.draft.width !== width || recipe.draft.height !== height)) {
    throw new Error('Match the Prompt Craft Layout dimensions to the render canvas.');
  }
  if (!Number.isSafeInteger(seed) || seed < 0 || !Number.isSafeInteger(steps) || steps < 1 ||
      !Number.isFinite(cfg) || cfg <= 0) {
    throw new Error('Use a nonnegative integer seed, positive step count, and positive CFG.');
  }
  if (typeof filenamePrefix !== 'string' || !/^[a-z\d][a-z\d_-]*$/i.test(filenamePrefix) ||
      (triggerPrefix !== undefined && typeof triggerPrefix !== 'string')) {
    throw new Error('Use a simple filename prefix and an optional text trigger prefix.');
  }
  if (!Array.isArray(adapters) || !adapters.every((adapter) => adapter &&
      typeof adapter.name === 'string' && typeof adapter.file === 'string' &&
      /^[a-z\d][a-z\d_.-]*\.safetensors$/i.test(adapter.file) && Number.isFinite(adapter.strength))) {
    throw new Error('List each adapter with a name, a deployment .safetensors filename, and a finite strength.');
  }

  const graph = mossRender({
    prompt: [triggerPrefix?.trim(), prompt].filter(Boolean).join(' '),
    checkpoint: mossModels[checkpoint], width, height, seed, steps, cfg,
  });
  graph['8'].inputs.sampler_name = 'euler';
  graph['10'].inputs.filename_prefix = baseline ? `${filenamePrefix}-no-lora` : filenamePrefix;

  let model = ['1', 0];
  const activeAdapters = baseline ? [] : adapters.filter(({ strength }) => strength !== 0);
  for (const [index, adapter] of activeAdapters.entries()) {
    const id = String(20 + index);
    graph[id] = {
      class_type: 'LoraLoaderModelOnly',
      inputs: { model, lora_name: adapter.file, strength_model: adapter.strength },
      _meta: { title: adapter.name },
    };
    model = [id, 0];
  }
  graph['11'].inputs.model = model;
  return graph;
}

try {
  const [recipePath, flag, extra] = process.argv.slice(2);
  if (!recipePath || (flag !== undefined && flag !== '--baseline') || extra !== undefined) {
    throw new Error('Usage: node comfy/moss-stack-workflow.mjs RECIPE.json [--baseline]');
  }
  const recipe = JSON.parse(await readFile(recipePath, 'utf8'));
  const { prompt, lint } = await makeMossStudio().compile({ draft: recipe.draft });
  if (!/\b0 项 FAIL\b/.test(lint)) throw new Error(lint || 'Prompt Craft lint did not pass.');
  console.error(lint);
  console.log(JSON.stringify(makeGraph(recipe, prompt, flag === '--baseline'), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

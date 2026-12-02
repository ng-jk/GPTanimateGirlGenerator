import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { mossModels, mossPilotTraining } from '../lib/moss-workflows.mjs';

try {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    checkpoint: { type: 'string', default: 'base' }, steps: { type: 'string' }, rank: { type: 'string' },
    'learning-rate': { type: 'string' }, seed: { type: 'string' },
  } });
  if (positionals.length !== 1) {
    throw new Error('Usage: node comfy/pilot-workflow.mjs TRAINING_MANIFEST.json [--checkpoint base|sft] [--steps N] [--rank N] [--learning-rate N] [--seed N]');
  }
  if (!['base', 'sft'].includes(values.checkpoint)) throw new Error('Set --checkpoint to base or sft.');
  const numeric = (name) => values[name] === undefined ? undefined : Number(values[name]);
  const dataset = JSON.parse(await readFile(positionals[0], 'utf8'));
  const workflow = mossPilotTraining(dataset, { checkpoint: mossModels[values.checkpoint], steps: numeric('steps'),
    rank: numeric('rank'), learningRate: numeric('learning-rate'), seed: numeric('seed') });
  console.log(JSON.stringify(workflow, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

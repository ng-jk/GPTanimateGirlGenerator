import { readFile } from 'node:fs/promises';
import { mossPilotTraining } from '../lib/moss-workflows.mjs';

const [manifest] = process.argv.slice(2);
if (!manifest) {
  console.error('Usage: node comfy/pilot-workflow.mjs TRAINING_MANIFEST.json');
  process.exitCode = 1;
} else {
  try {
    const dataset = JSON.parse(await readFile(manifest, 'utf8'));
    console.log(JSON.stringify(mossPilotTraining(dataset), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

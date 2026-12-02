import { readFile } from 'node:fs/promises';
import { mossMaskedRepaint } from '../lib/moss-workflows.mjs';

try {
  if (process.argv.length !== 3) {
    throw new Error('Usage: node comfy/masked-repaint-workflow.mjs REPAINT_SPEC.json');
  }
  const spec = JSON.parse(await readFile(process.argv[2], 'utf8'));
  console.log(JSON.stringify(mossMaskedRepaint(spec), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

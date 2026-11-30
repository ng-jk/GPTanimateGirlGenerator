import { InputError, parseReferences } from './jobs.mjs';
import { compile } from '../skills/gpt-image-prompt-craft/scripts/core.mjs';

async function parseEditMask(upload, target) {
  if (target?.mime !== 'image/png') throw new InputError('An edit mask needs a PNG target.');
  let mask;
  try {
    [mask] = parseReferences([upload], 1);
  } catch {
    throw new InputError('Choose a valid PNG edit mask smaller than 4 MB.');
  }
  if (mask.mime !== 'image/png') throw new InputError('Choose a PNG edit mask.');
  const { checkEditMask } = await import('../skills/gpt-image-prompt-craft/scripts/vision.mjs').catch(error => {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
    throw new InputError('Install the Prompt Craft raster tools with npm --prefix skills/gpt-image-prompt-craft ci to use edit masks.');
  });
  try {
    await checkEditMask(target.bytes, mask.bytes);
  } catch (error) {
    throw new InputError(error.message);
  }
  return mask;
}

export async function renderCraft(input, provider) {
  if (!provider.ready) throw new InputError('Set OPENAI_API_KEY on the server to render drafts.');
  const { draft, quality, withoutReference, fitCanvas = false, compactEdit = false, uploads, mask } = input;
  if (typeof fitCanvas !== 'boolean' || typeof compactEdit !== 'boolean' ||
      (withoutReference !== undefined && typeof withoutReference !== 'string')) {
    throw new InputError('The render options are invalid.');
  }
  let compiled;
  try {
    compiled = compile(draft, {
      model: provider.imageModel, quality, withoutReference, fitCanvas, compactEdit,
    });
  } catch (error) {
    throw new InputError(error.message);
  }
  const references = parseReferences(uploads, 16);
  if (references.length !== compiled.references.length) {
    throw new InputError('Choose one file for each included attachment in the listed order.');
  }
  if (mask === undefined) return provider.render(compiled.request.fields, references);
  if (compiled.references[0]?.role !== 'target') throw new InputError('An edit mask requires an edit draft with a target.');
  return provider.render(compiled.request.fields, references, await parseEditMask(mask, references[0]));
}

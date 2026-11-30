import { InputError, parseReferences } from './jobs.mjs';
import { compile, supportsEditMarkup } from '../skills/gpt-image-prompt-craft/scripts/core.mjs';

async function parseEditGuide(field, upload, target) {
  const masked = field === 'mask';
  const label = masked ? 'edit mask' : 'markup overlay';
  if (masked && target?.mime !== 'image/png') throw new InputError('An edit mask needs a PNG target.');
  let guide;
  try {
    [guide] = parseReferences([upload], 1);
  } catch {
    throw new InputError('Choose a valid PNG ' + label + (masked ? ' smaller than 4 MB.' : ' up to 4 MiB.'));
  }
  if (guide.mime !== 'image/png') throw new InputError('Choose a PNG ' + label + '.');
  const { checkEditMask, checkEditMarkup } = await import('../skills/gpt-image-prompt-craft/scripts/vision.mjs').catch(error => {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
    throw new InputError('Install the Prompt Craft raster tools with npm --prefix skills/gpt-image-prompt-craft ci to use an edit guide.');
  });
  try {
    const check = masked ? checkEditMask : checkEditMarkup;
    await check(target.bytes, guide.bytes);
  } catch (error) {
    throw new InputError(error.message);
  }
  return { field, bytes: guide.bytes };
}

export async function renderCraft(input, provider) {
  if (!provider.ready) throw new InputError('Set OPENAI_API_KEY on the server to render drafts.');
  const { draft, quality, withoutReference, fitCanvas = false, compactEdit = false, uploads, mask, markup } = input;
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
  if (mask === undefined && markup === undefined) return provider.render(compiled.request.fields, references);
  if (mask !== undefined && markup !== undefined) throw new InputError('Use either an edit mask or a markup overlay.');
  const field = mask !== undefined ? 'mask' : 'markup';
  if (compiled.references[0]?.role !== 'target') throw new InputError('An edit ' + field + ' requires an edit draft with a target.');
  if (field === 'markup' && !supportsEditMarkup(compiled.request.fields.model)) {
    throw new InputError('Markup requires a GPT Image 2.5 or 2.6 Sunburst or Flare model.');
  }
  return provider.render(compiled.request.fields, references, await parseEditGuide(field, input[field], references[0]));
}

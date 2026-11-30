import { InputError, parseReferences } from './jobs.mjs';
import { compile } from '../skills/gpt-image-prompt-craft/scripts/core.mjs';

export async function renderCraft(input, provider) {
  if (!provider.ready) throw new InputError('Set OPENAI_API_KEY on the server to render drafts.');
  const { draft, quality, withoutReference, fitCanvas = false, compactEdit = false, uploads } = input;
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
  return provider.render(compiled.request.fields, references);
}

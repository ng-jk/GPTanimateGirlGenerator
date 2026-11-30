import { rubric, reviewSchema, validateReview } from './quality.mjs';

const endpoint = 'https://api.openai.com/v1';
const pngMagic = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

export function makeOpenAI({
  apiKey = process.env.OPENAI_API_KEY,
  imageModel = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2',
  reviewModel = process.env.OPENAI_REVIEW_MODEL || 'gpt-5.4-mini',
  fetcher = fetch,
} = {}) {
  async function request(route, payload) {
    const isForm = payload instanceof FormData;
    const headers = { Authorization: 'Bearer ' + apiKey };
    if (!isForm) headers['Content-Type'] = 'application/json';
    let response;
    try {
      response = await fetcher(endpoint + route, {
        method: 'POST',
        headers,
        body: isForm ? payload : JSON.stringify(payload),
        signal: AbortSignal.timeout(540_000),
      });
    } catch (error) {
      throw new Error('OpenAI request failed (' + error.name + '). Check the connection and try again.');
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const code = data.error?.code ? ' (' + data.error.code + ')' : '';
      const hints = {
        401: 'Check the API key configured on the server.',
        403: 'Check project access to the selected model.',
        429: 'Check project quota or rate limits before retrying.',
      };
      throw new Error('OpenAI returned HTTP ' + response.status + code + '. ' + (hints[response.status] || 'Check model access and inputs, then retry.'));
    }
    return data;
  }

  async function render(fields, references = [], guide) {
    const guideField = guide?.field === 'markup' ? 'markup' : 'mask';
    if (guide && !references.length) throw new Error('An edit ' + guideField + ' needs a target image.');
    let data;
    if (references.length) {
      const form = new FormData();
      for (const [key, value] of Object.entries(fields)) form.append(key, value);
      for (const ref of references) {
        form.append('image[]', new Blob([ref.bytes], { type: ref.mime }), ref.name);
      }
      if (guide) form.append(guideField, new Blob([guide.bytes], { type: 'image/png' }), guideField + '.png');
      data = await request('/images/edits', form);
    } else {
      data = await request('/images/generations', fields);
    }
    const bytes = Buffer.from(data.data?.[0]?.b64_json || '', 'base64');
    if (!bytes.subarray(0, 8).equals(pngMagic)) throw new Error('The image endpoint returned no valid PNG.');
    return bytes;
  }

  return {
    ready: Boolean(apiKey?.trim()),
    imageModel,
    reviewModel,
    render,
    generate(prompt, references = []) {
      const instruction = 'Use the supplied images as style references only. Make a distinct original cover from the brief below.';
      return render({
        model: imageModel,
        prompt: references.length ? instruction + '\n\n' + prompt : prompt,
        size: imageModel.startsWith('gpt-image-2') ? '1008x1792' : '1024x1536',
        quality: 'high',
        output_format: 'png',
      }, references);
    },
    async review(bytes, references, style, scene) {
      const inputImage = (data, mime) => ({
        type: 'input_image', detail: 'high', image_url: 'data:' + mime + ';base64,' + data.toString('base64'),
      });
      const data = await request('/responses', {
        model: reviewModel,
        store: false,
        instructions: rubric,
        input: [{
          role: 'user',
          content: [
            { type: 'input_text', text: 'Target art direction:\n' + style + '\nVolume ' + scene.volume + ' • ' + scene.name + '. ' + scene.description },
            ...references.flatMap((ref, i) => [
              { type: 'input_text', text: 'Reference ' + (i + 1) },
              inputImage(ref.bytes, ref.mime),
            ]),
            { type: 'input_text', text: 'Candidate to score' },
            inputImage(bytes, 'image/png'),
          ],
        }],
        text: { format: { type: 'json_schema', name: 'cover_review', strict: true, schema: reviewSchema } },
      });
      const output = data.output?.flatMap((item) => item.content || []);
      const answer = output?.find((item) => item.type === 'output_text');
      if (!answer || data.status === 'incomplete') throw new Error('The reviewer did not return a complete score.');
      return validateReview(JSON.parse(answer.text));
    },
  };
}

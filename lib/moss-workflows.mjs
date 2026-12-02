export const mossModels = Object.freeze({
  base: 'moss_image_base_bf16.safetensors',
  sft: 'moss_image_sft_bf16.safetensors',
  textEncoder: 'qwen3.5_9b_w4a8_gptq.safetensors',
  vae: 'flux2-vae_small.safetensors',
});

const node = (class_type, inputs, title = class_type) => ({ class_type, inputs, _meta: { title } });
const output = (id, index = 0) => [id, index];

function loaders(checkpoint = mossModels.base) {
  return {
    '1': node('UNETLoader', { unet_name: checkpoint, weight_dtype: 'default' }),
    '2': node('CLIPLoader', { clip_name: mossModels.textEncoder, type: 'moss_image', device: 'default' }),
    '3': node('VAELoader', { vae_name: mossModels.vae }),
  };
}

export function mossRender({ prompt, width, height, seed, steps = 25, adapter, strength = 0.8, checkpoint,
  cfg = 2.5, loraTiming = 'full', loraStart = 0.55 }) {
  const graph = loaders(checkpoint);
  const lateAdapter = adapter && strength !== 0 && loraTiming === 'late';
  const staticAdapter = adapter && strength !== 0 && !lateAdapter;
  if (staticAdapter) {
    graph['4'] = node('LoraLoaderModelOnly', { model: output('1'), lora_name: adapter, strength_model: strength });
  }
  Object.assign(graph, {
    '5': node('CLIPTextEncode', { clip: output('2'), text: prompt }),
    '6': node('CLIPTextEncode', { clip: output('2'), text: 'nsfw, worst quality, bad anatomy, watermark, jpeg artifact' }, 'Encode negative prompt'),
    '7': node('EmptyFlux2LatentImage', { width, height, batch_size: 1 }),
    '8': node('KSampler', {
      model: output('11'), positive: output('5'), negative: output('6'), latent_image: output('7'),
      seed, steps, cfg, sampler_name: 'er_sde', scheduler: 'simple', denoise: 1,
    }),
    '9': node('VAEDecode', { samples: output('8'), vae: output('3') }),
    '10': node('SaveImage', { images: output('9'), filename_prefix: 'moss-studio' }),
    '11': node('SkipLayerGuidanceDiTSimple', {
      model: output(staticAdapter ? '4' : '1'), double_layers: '', single_layers: '22', start_percent: 0, end_percent: 0.5,
    }),
  });
  if (lateAdapter) {
    graph['12'] = node('CreateHookLoraModelOnly', { lora_name: adapter, strength_model: strength }, 'Load style adapter');
    graph['13'] = node('CreateHookKeyframe', { strength_mult: 0, start_percent: 0 }, 'Start with the unadapted model');
    graph['14'] = node('CreateHookKeyframe', { strength_mult: 1, start_percent: loraStart, prev_hook_kf: output('13') }, 'Enable style at the selected point');
    graph['15'] = node('SetHookKeyframes', { hooks: output('12'), hook_kf: output('14') }, 'Schedule the adapter');
    graph['16'] = node('PairConditioningSetProperties', { positive_NEW: output('5'), negative_NEW: output('6'), strength: 1,
      set_cond_area: 'default', hooks: output('15') }, 'Share the schedule across conditioning');
    Object.assign(graph['8'].inputs, { positive: output('16'), negative: output('16', 1) });
  }
  return graph;
}

export function mossMaskedRepaint({ image, mask, paintReference, guideImage, prompt, seed,
  steps = 40, cfg = 3.88, denoise = 0.54, imageStrength = 0.9, filenamePrefix = 'moss-masked-repaint',
  negativePrompt = 'nsfw, worst quality, bad anatomy, watermark, jpeg artifact, extra lettering, coarse grain' }) {
  const imageName = (value) => typeof value === 'string' && value.trim() === value &&
    /^[^\\/:*?"<>|\u0000-\u001f]+\.(png|jpe?g|webp)$/i.test(value);
  if (!imageName(image) || !imageName(mask) || !/\.png$/i.test(mask) ||
      (paintReference !== undefined && !imageName(paintReference)) ||
      (guideImage !== undefined && !imageName(guideImage))) {
    throw new Error('Provide an image filename, a lossless PNG mask filename, and valid filenames for any paint reference or guide.');
  }
  if (typeof prompt !== 'string' || !prompt.trim() || typeof negativePrompt !== 'string') {
    throw new Error('Provide a nonempty repaint prompt and, optionally, a negative prompt.');
  }
  if (!Number.isSafeInteger(seed) || seed < 0 || !Number.isSafeInteger(steps) || steps < 1 ||
      !Number.isFinite(cfg) || cfg <= 0 || !Number.isFinite(denoise) || denoise <= 0 || denoise > 1) {
    throw new Error('Provide a nonnegative integer seed, positive steps and CFG, and denoising strength above 0 through 1.');
  }
  if (!Number.isFinite(imageStrength) || imageStrength < 0 || imageStrength > 1) {
    throw new Error('Provide an image strength from 0 through 1.');
  }
  if (typeof filenamePrefix !== 'string' || !/^[a-z\d_-]+$/i.test(filenamePrefix)) {
    throw new Error('Use a simple image filename prefix.');
  }

  const graph = loaders(mossModels.sft);
  const initialImage = output(guideImage === undefined ? '5' : '19');
  const conditioning = { clip: output('2'), vae: output('3'), edit_format: 'Moss-Image-Edit',
    image_strength: imageStrength, 'images.image_0': initialImage };
  if (guideImage !== undefined) {
    graph['19'] = node('LoadImage', { image: guideImage }, 'Load the guide for the selected region');
  }
  if (paintReference !== undefined) {
    graph['16'] = node('LoadImage', { image: paintReference }, 'Load the painting reference');
    graph['17'] = node('ImageScaleToMaxDimension', { image: output('16'), upscale_method: 'area', largest_size: 640 });
    conditioning['images.image_1'] = output('17');
  }
  return {
    ...graph,
    '4': node('LoraLoaderModelOnly', { model: output('1'), lora_name: 'moss_image_edit_lora_rank_64_bf16.safetensors',
      strength_model: 0.94 }, 'Load the MOSS edit adapter'),
    '5': node('LoadImage', { image }, 'Load the cover to repaint'),
    '6': node('LoadImage', { image: mask }, 'Load the repaint mask'),
    '7': node('ImageToMask', { image: output('6'), channel: 'red' }, 'Read the mask intensity'),
    '8': node('VAEEncode', { pixels: initialImage, vae: output('3') }),
    '9': node('SetLatentNoiseMask', { samples: output('8'), mask: output('7') }, 'Limit denoising to the selected area'),
    '10': node('TextEncodeMOSSImageEdit', { ...conditioning, prompt: prompt.trim() }, 'Encode the repaint instruction'),
    '11': node('TextEncodeMOSSImageEdit', { ...conditioning, prompt: negativePrompt }, 'Encode the negative prompt'),
    '12': node('SkipLayerGuidanceDiTSimple', { model: output('4'), double_layers: '', single_layers: '22',
      start_percent: 0, end_percent: 0.6 }),
    '13': node('KSampler', { model: output('12'), positive: output('10'), negative: output('11'),
      latent_image: output('9'), seed, steps, cfg, denoise, sampler_name: 'euler', scheduler: 'normal' }),
    '14': node('VAEDecode', { samples: output('13'), vae: output('3') }),
    '15': node('ImageCompositeMasked', { destination: output('5'), source: output('14'), mask: output('7'),
      x: 0, y: 0, resize_source: false }, 'Restore the original cover outside the mask'),
    '18': node('SaveImage', { images: output('15'), filename_prefix: filenamePrefix }),
  };
}

export function syntheticMossTraining() {
  return {
    ...loaders(),
    '4': node('EmptyImage', { width: 256, height: 256, batch_size: 1, color: 13647946 }),
    '5': node('VAEEncode', { pixels: output('4'), vae: output('3') }),
    '6': node('CLIPTextEncode', { clip: output('2'), text: 'A flat warm orange color field.' }),
    '7': node('MossTrainLoRA', {
      model: output('1'), latents: output('5'), positive: output('6'),
      batch_size: 1, grad_accumulation_steps: 1, steps: 4, learning_rate: 0.0001, rank: 4,
      optimizer: 'AdamW', loss_function: 'MSE', seed: 73521, training_dtype: 'bf16', lora_dtype: 'bf16',
      quantized_backward: false, algorithm: 'LoRA', gradient_checkpointing: true, checkpoint_depth: 1,
      offloading: false, existing_lora: '[None]', bucket_mode: false, bypass_mode: false,
    }),
    '8': node('MossSaveLoRAArtifact', { lora: output('7'), steps: output('7', 2) }, 'Export MOSS LoRA artifact'),
  };
}

export function mossPilotTraining(dataset, { checkpoint = mossModels.base, steps = 96, rank = 8,
  learningRate = 0.0001, seed = 73522 } = {}) {
  if (!Array.isArray(dataset) || dataset.length < 2 || dataset.length > 32 ||
      dataset.some((row) => typeof row?.image !== 'string' || !/^[a-z\d_.-]+\.(?:png|jpe?g|webp)$/i.test(row.image) ||
        typeof row?.caption !== 'string' || !row.caption.trim() || row.caption.length > 1600)) {
    throw new Error('Provide an array of 2–32 image filenames with individual captions.');
  }
  if (new Set(dataset.map(({ image }) => image.toLowerCase())).size !== dataset.length) {
    throw new Error('Each pilot image filename must be unique.');
  }

  if (![mossModels.base, mossModels.sft].includes(checkpoint)) throw new Error('Choose the MOSS Base or SFT checkpoint.');
  if (!Number.isInteger(steps) || steps < 1 || steps > 100_000 || !Number.isInteger(rank) || rank < 1 || rank > 128 ||
      !Number.isFinite(learningRate) || learningRate < 0.0000001 || learningRate > 1 ||
      !Number.isSafeInteger(seed) || seed < 0) {
    throw new Error('Provide valid training steps, rank, learning rate and seed.');
  }

  const graph = loaders(checkpoint);
  const { '7': training, '8': artifact } = syntheticMossTraining();
  const imageGroups = {};
  const captionGroups = {};
  for (let start = 0; start < dataset.length; start += 8) {
    const group = start / 8;
    // Keep the node IDs used by pilot graphs with up to 16 samples.
    const idOffset = group < 2 ? 0 : 100;
    const groupInBlock = group % 2;
    const images = {};
    const captions = {};
    for (const [offset, { image, caption }] of dataset.slice(start, start + 8).entries()) {
      const index = start + offset;
      const imageId = String(20 + idOffset + index % 16);
      const captionId = String(40 + idOffset + index % 16);
      const slot = `inputs.input${offset}`;
      graph[imageId] = node('LoadImage', { image }, `Load training crop ${index + 1}`);
      graph[captionId] = node('PrimitiveString', { value: caption.trim() }, `Caption for training crop ${index + 1}`);
      images[slot] = output(imageId);
      captions[slot] = output(captionId);
    }
    const imageGroupId = String(60 + idOffset + groupInBlock);
    const captionGroupId = String(62 + idOffset + groupInBlock);
    graph[imageGroupId] = node('CreateList', images, `Training images ${group + 1}`);
    graph[captionGroupId] = node('CreateList', captions, `Training captions ${group + 1}`);
    imageGroups[`inputs.input${group}`] = output(imageGroupId);
    captionGroups[`inputs.input${group}`] = output(captionGroupId);
  }
  graph['4'] = node('CreateList', imageGroups, 'Ordered training images');
  graph['5'] = node('CreateList', captionGroups, 'Ordered training captions');
  graph['6'] = node('MakeTrainingDataset', {
    images: output('4'), texts: output('5'), vae: output('3'), clip: output('2'),
  }, 'Encode image and caption pairs');
  graph['7'] = { ...training, inputs: { ...training.inputs, latents: output('6'), positive: output('6', 1),
    steps, rank, learning_rate: learningRate, offloading: true, checkpoint_depth: 2, seed } };
  graph['8'] = artifact;
  return graph;
}

export const mossModels = Object.freeze({
  base: 'moss_image_base_bf16.safetensors',
  textEncoder: 'qwen3.5_9b_w4a8_gptq.safetensors',
  vae: 'flux2-vae_small.safetensors',
});

const node = (class_type, inputs, title = class_type) => ({ class_type, inputs, _meta: { title } });
const output = (id, index = 0) => [id, index];

function loaders() {
  return {
    '1': node('UNETLoader', { unet_name: mossModels.base, weight_dtype: 'default' }),
    '2': node('CLIPLoader', { clip_name: mossModels.textEncoder, type: 'moss_image', device: 'default' }),
    '3': node('VAELoader', { vae_name: mossModels.vae }),
  };
}

export function mossRender({ prompt, width, height, seed, steps = 25, adapter, strength = 0.8 }) {
  const graph = loaders();
  const useAdapter = adapter && strength !== 0;
  if (useAdapter) {
    graph['4'] = node('LoraLoaderModelOnly', { model: output('1'), lora_name: adapter, strength_model: strength });
  }
  return {
    ...graph,
    '5': node('CLIPTextEncode', { clip: output('2'), text: prompt }),
    '6': node('CLIPTextEncode', { clip: output('2'), text: 'nsfw, worst quality, bad anatomy, watermark, jpeg artifact' }, 'Encode negative prompt'),
    '7': node('EmptyFlux2LatentImage', { width, height, batch_size: 1 }),
    '8': node('KSampler', {
      model: output('11'), positive: output('5'), negative: output('6'), latent_image: output('7'),
      seed, steps, cfg: 2.5, sampler_name: 'er_sde', scheduler: 'simple', denoise: 1,
    }),
    '9': node('VAEDecode', { samples: output('8'), vae: output('3') }),
    '10': node('SaveImage', { images: output('9'), filename_prefix: 'moss-studio' }),
    '11': node('SkipLayerGuidanceDiTSimple', {
      model: output(useAdapter ? '4' : '1'), double_layers: '', single_layers: '22', start_percent: 0, end_percent: 0.5,
    }),
  };
}

export function syntheticMossTraining() {
  return {
    ...loaders(),
    '4': node('EmptyImage', { width: 256, height: 256, batch_size: 1, color: 13647946 }),
    '5': node('VAEEncode', { pixels: output('4'), vae: output('3') }),
    '6': node('CLIPTextEncode', { clip: output('2'), text: 'A flat warm orange color field.' }),
    '7': node('TrainLoraNode', {
      model: output('1'), latents: output('5'), positive: output('6'),
      batch_size: 1, grad_accumulation_steps: 1, steps: 4, learning_rate: 0.0001, rank: 4,
      optimizer: 'AdamW', loss_function: 'MSE', seed: 73521, training_dtype: 'bf16', lora_dtype: 'bf16',
      quantized_backward: false, algorithm: 'LoRA', gradient_checkpointing: true, checkpoint_depth: 1,
      offloading: false, existing_lora: '[None]', bucket_mode: false, bypass_mode: false,
    }),
    '8': node('MossSaveLoRAArtifact', { lora: output('7'), steps: output('7', 2) }, 'Export MOSS LoRA artifact'),
  };
}

# MOSS style training with Comfy Cloud

Use Luxvanyu's Prompt Craft for the visual brief, Comfy Cloud for rendering, and a MOSS-compatible trainer to create a style LoRA. Use Civitai to find visual examples for a new preset. A visual reference can inform the brief for any model. To load weights, select a checkpoint and workflow that support the exact LoRA version.

## Verify the cloud connection

Register and authorize the Comfy Cloud MCP server in Codex. On a host where it is already registered, check the existing connection.

```sh
codex mcp add comfy-cloud --url https://cloud.comfy.org/mcp
codex mcp login comfy-cloud
```

The add command may start the OAuth flow itself. In that case, complete the browser flow once and use the live MCP `get_server_info` tool to check the result. The web app can later use server-side credentials for Comfy API v2. [Comfy MCP setup](https://docs.comfy.org/agent-tools/mcp) · [API v2](https://docs.comfy.org/api-reference/v2/overview)

## Use MOSS Studio

1. Clone [Luxvanyu Prompt Craft](https://github.com/Luxvanyu/prompt-craft) into a sibling directory or choose an existing checkout. This integration was checked against revision `9573c8012b87673c932d32c3ebcc566244843c05`.
2. Install `numpy` and `Pillow` in your Python environment. Copy `.env.example` to `.env`, set `PROMPT_CRAFT_DIR` to the checkout path and set `PROMPT_CRAFT_PYTHON` if `python` is unavailable or points to a different environment.
3. Run `npm start` and open [MOSS Studio](http://127.0.0.1:4077/moss). Paste a Caption or Layout draft and select **Compile prompt**. Read the upstream lint results before rendering. Use the Civitai URL field and **Saved styles** to keep a local collection of reference links and drafts.
4. For rendering, set `COMFY_API_KEY` in `.env` and restart. Use the managed Cloud default or set `COMFY_BASE_URL` to your Custom Build’s `https://dep-<id>.run.comfy.app` URL. Studio defaults to MOSS Base at 25 steps. Set `MOSS_CHECKPOINT=sft` for the 36-step SFT workflow if the runtime has `moss_image_sft_bf16.safetensors`. Set `MOSS_LORA_NAME` to the exact filename of an adapter trained for the selected checkpoint. Set strength to zero with the same checkpoint and seed to generate a matched baseline. The browser keeps the last job ID so a refresh can resume polling. Download any image you want to keep.

MCP OAuth in Codex, the web session at `platform.comfy.org`, and the Comfy API key used by the app are separate access paths. Studio renders send the compiled prompt to Comfy. A Civitai link supplies a reference for composing a prompt. [Comfy API setup](https://docs.comfy.org/development/deploy/cloud) · [Provider job and output retention](https://docs.comfy.org/api-reference/v2/overview)

With MOSS SFT and a configured adapter on a Custom Build, **LoRA timing** can apply the adapter throughout sampling or switch it on at a chosen point. Select **Start during sampling** and enter a whole percentage from 1 to 99. The default is 55%. Save a style to retain its timing and start point with the prompt, size and seed. Compare timings with the same prompt, seed and strength when composition drifts or highlights look overstated. Set strength to zero for an unadapted baseline.

Open **Sampling guidance** to change classifier-free guidance (CFG). Studio starts at 2.5 and saves guidance with each style. Use a fixed seed and prompt when comparing guidance settings. [ComfyUI KSampler input](https://github.com/Comfy-Org/ComfyUI/blob/master/nodes.py#L1453)

## Generate an image with the five-LoRA stack

The [greenhouse recipe](../examples/moss/five-lora-greenhouse.json) records the exact prompt draft, seed, filenames, Civitai version links and SHA-256 hashes from the successful Comfy Cloud render. It loads one **MOSS Base BF16** checkpoint, applies the five adapters to its model in sequence and runs one sampler. For a new subject, copy the recipe under `moss-data/` and edit the Prompt Craft `draft.caption`. Use a Prompt Craft Layout draft when the placement of parts or text needs to be explicit. [Luxvanyu Prompt Craft](https://github.com/Luxvanyu/prompt-craft) · [ComfyUI MOSS-Image](https://docs.comfy.org/tutorials/image/moss-image/moss-image)

| Load order | MOSS adapter | Strength |
| --- | --- | ---: |
| 1 | [Moss Detail Tweaker, Base](https://civitai.com/models/3007815?modelVersionId=3412961) | 0.60 |
| 2 | [Moss Quality Enhance Textslider, Base](https://civitai.com/models/3008688?modelVersionId=3414043) | 0.40 |
| 3 | [梦幻柔光（NAI5 其五）, MOSS](https://civitai.com/models/3006622?modelVersionId=3444130) | 0.20 |
| 4 | [油画湿润厚涂二次元（NAI5 其三）, MOSS](https://civitai.com/models/3001542?modelVersionId=3437536) | 0.20 |
| 5 | [LzzyHale style, MOSS v1.1](https://civitai.com/models/3045511?modelVersionId=3470288) | 0.90 |

1. **Set up the compiler.** Follow the first two [Studio setup steps](#use-moss-studio) for Node 22+, Python and the pinned Prompt Craft checkout. The graph generator uses `PROMPT_CRAFT_DIR` and, if needed, `PROMPT_CRAFT_PYTHON` from the project’s local `.env`.
2. **Register the weights privately.** Download the exact MOSS versions and verify SHA-256 against the recipe. Rename the files to the recipe’s `file` values, then add them to your Custom Build deployment in the `loras` model folder. An already registered file marked **Ready** can be reused. The deployment needs `moss_image_base_bf16.safetensors`, `qwen3.5_9b_w4a8_gptq.safetensors` and `flux2-vae_small.safetensors`. On local ComfyUI, put the adapter files in `ComfyUI/models/loras/`. [Comfy deployment model upload](https://docs.comfy.org/development/serverless/overview#add-a-model-to-a-running-deployment)
3. **Compile the prompt and create an API workflow.** From the repository root, run the first two commands below. The generator sends Prompt Craft lint diagnostics to stderr and the graph JSON to stdout. The sample preserves the trigger phrases `@softglow_anime` and `@painterly cine`, the 896 × 1152 canvas, seed 757823143, 50 Euler steps, Simple scheduler and CFG 3.
4. **Run and verify.** Install the official `comfy-cli` and authenticate with `comfy cloud login` if needed. Run the third command with your private deployment ID. Wait for `succeeded`, then open the returned PNG. Record the recipe, graph, seed and job ID to hand off the result. [Comfy CLI](https://github.com/Comfy-Org/comfy-cli)

```sh
mkdir -p moss-data
node --env-file-if-exists=.env comfy/moss-stack-workflow.mjs examples/moss/five-lora-greenhouse.json > moss-data/greenhouse-api.json
comfy deploy run --deployment YOUR_DEPLOYMENT_ID --workflow moss-data/greenhouse-api.json --output-dir moss-data/greenhouse --no-upload
```

Replace `YOUR_DEPLOYMENT_ID` with the ID of your private deployment. In PowerShell 7, use `New-Item -ItemType Directory -Path moss-data -Force` for the first command. The generated JSON is in ComfyUI API format. To build the equivalent graph in the canvas, add the five **Load LoRA** nodes (`LoraLoaderModelOnly`) in recipe order between the diffusion model loader and Skip Layer Guidance, then feed the guided model into KSampler. Use single layer `22` and guidance from `0` to `0.5`. [Model-only LoRA loader](https://docs.comfy.org/built-in-nodes/LoraLoaderModelOnly)

Add `--baseline` after the recipe path to compile the same prompt, seed and sampler with zero LoRA nodes. Use a different output file and directory for the baseline. The original matched Comfy jobs produced different poses and rendering styles with all five adapters on versus off, so evaluate the same-seed pair before attributing changes to one adapter.

### Replay a reviewed cover

In Studio, choose **Reviewed cover draft** to load the layout, size and seed. With MOSS SFT and the privately trained 224-step adapter configured on the Custom Build, Studio also fills in strength 1.07 and a 23% start during sampling. Set `MOSS_LORA_NAME` to the adapter’s exact filename in the deployment. A different adapter can change the render. Select **Compile prompt** to preview it or **Queue render** when the settings are ready.

| Layout draft | Seed | CFG | One blind review, full size / thumbnail |
| --- | ---: | ---: | ---: |
| [Kite Signal](../examples/moss/kite-signal.json) | 809227 | 2.5 | 90 / 90 |
| [Tidal Prism](../examples/moss/tidal-prism.json) | 160721 | 2.5 | 91 / 92 |
| [Latch](../examples/moss/latch.json) | 348062 | 1.9 | 90 / 92 |
| [Lockkeeper](../examples/moss/lockkeeper.json) | 528503 | 2.5 | 91 / 93 |
| [Plumb](../examples/moss/plumb.json) | 509148 | 1.9 | 90 / 91 |
| [North Caliper](../examples/moss/north-caliper.json) | 348062 | 2.5 | 90 / 90 |

Studio replayed *Kite Signal*, *Latch* and *Lockkeeper* with every decoded RGB pixel identical on the same deployment. The *North Caliper* preset was checked against the execution graph from the reviewed cloud render. [See the full-size covers and their paired reviews](../examples/moss-reviewed/README.md).

## Repaint materials while preserving the cover layout

Use a MOSS SFT deployment that includes `moss_image_edit_lora_rank_64_bf16.safetensors`. Put the existing cover and a lossless grayscale PNG of the same dimensions in an isolated asset folder. White mask pixels request a repaint, black restores the original pixel, and gray blends the two. Draw the mask inside the garment, hair, or glove if the edge, typography and background should stay fixed. You can add a paint-reference image cropped to the materials you want the output to resemble.

Save a job spec as an ignored local JSON file. The filenames refer to files in the asset folder.

```json
{
  "image": "cover.png",
  "mask": "material-mask.png",
  "paintReference": "paint-sample.png",
  "prompt": "Repaint two selected sleeve folds with cool blue-gray midtones and short reflected highlights. Keep the original hand, uniform and layout.",
  "seed": 610572,
  "denoise": 0.54
}
```

```sh
node comfy/masked-repaint-workflow.mjs moss-data/repaint-spec.json > moss-data/repaint-workflow.json
comfy deploy run --deployment <deployment-id> --workflow moss-data/repaint-workflow.json --asset-root moss-data/repaint-inputs --output-dir moss-data/repaint-output
```

The generator uses the SFT checkpoint and the stock edit LoRA. The graph masks denoising, decodes the result and copies the original cover back wherever the mask is black. In four live comparison renders, the decoded pixels outside the mask matched the input exactly. Compare the finished cover with its input at full size and as a thumbnail. The same fix can improve one cover and reduce the score of another.

For a local shape correction, make a copy of the original and block in the intended rounded form on that copy. Save it as a same-size PNG and set `"guideImage": "guide.png"` in the repaint spec. Keep the original filename in `image`. The guide supplies the sampling input, and the compositor restores the original wherever the mask is black. A hand-repaint study used `"imageStrength": 0.6` and `"denoise": 0.86` on an enlarged crop. Start with a small mask around the shape and include enough space for the proposed outline. After placing a crop back on the full cover, compare the decoded pixels outside the full-resolution mask.

## Choose how to train

A stock reference edit through MOSS-Image SFT verifies that Comfy can run a workflow that loads an existing LoRA. Custom style training also needs a way to prepare captioned images, run optimization, export reusable weights, and retrieve them for a fresh workflow.

A check on 2 December 2026 in a managed Standard workspace found `TrainLoraNode` and `MakeTrainingDataset` in the live catalog. A no-spend dry run with a synthetic image failed at `SaveLoRA`, which was absent from that workspace's node catalog. This leaves managed Standard training and export unverified. Recheck the runtime before relying on it. [Train LoRA node](https://github.com/Comfy-Org/embedded-docs/blob/main/comfyui_embedded_docs/docs/TrainLoraNode/en.md) · [SaveLoRA node](https://github.com/Comfy-Org/docs/blob/main/built-in-nodes/SaveLoRA.mdx)

1. **Check a Comfy Cloud Custom Build first.** Standard supports Custom Builds. Confirm that the chosen training graph can run, export a compatible `.safetensors` file and make it available to a fresh render. Custom Builds use metered GPU time and model storage. Direct library import from Civitai or Hugging Face is a separate Creator-or-higher feature. [Custom Builds](https://support.comfy.org/articles/2990334646-custom-builds-run-your-own-custom-nodes-and-models-on-comfy-cloud) · [Cloud model import](https://docs.comfy.org/cloud/import-models)
2. **Use a supported local or hosted training GPU if the Custom Build lacks an end-to-end export path.** Start with MOSS-Image Base and captioned examples using a MOSS-compatible trainer such as KohakuMossTrainer. Keep the text encoder fixed and export in its ComfyUI-compatible format. [OpenMOSS training notes](https://github.com/OpenMOSS/MOSS-Image/blob/main/USERGUIDE.md) · [KohakuMossTrainer](https://github.com/KohakuBlueleaf/KohakuMossTrainer)
3. **Validate the adapter in a new render.** Start from the same checkpoint used to train the adapter. Run the same prompts, seeds and sampler with the LoRA enabled and disabled. Include new subjects and layouts. Check linework and paint style as well as subject fidelity, finish and unwanted lettering.

## Custom Build smoke test

The repository includes a [version-pinned build definition](../comfy/comfy-build.yaml), [training and export nodes](../comfy/custom_nodes/moss_lora_artifact/__init__.py), and a [workflow generator](../comfy/smoke-workflow.mjs). The train graph creates a 256 × 256 synthetic color field and trains rank 4 for four steps against MOSS Base BF16. An initial Cloud run failed in Comfy’s AIMDO memory compiler. The project’s `MossTrainLoRA` runs the core trainer with that optimization disabled for the duration of the training node. The corrected Build on Standard ran all four steps on a 48 GB worker, exported an 18.6 MB `.safetensors` asset, and loaded the private deployment LoRA in a separate render. The render reported 201 applied MOSS patches and produced a different image at the same prompt and seed.

1. Sign in to the [Developer Platform](https://platform.comfy.org/) or run `comfy cloud login`. Run the Build and deployment commands with authorized workspace access. Copy the `comfy` folder into an ignored working directory before `comfy build push` so remote Build IDs stay outside Git.
2. Validate the Build, push it, cut a Linux/NVIDIA release and deploy to a GPU with enough VRAM for training. Use zero always-warm workers. These commands work from the repository root with Node 22 and the official Comfy CLI installed.

   ```sh
   mkdir -p moss-data/smoke
   cp -R comfy/. moss-data/smoke/
   comfy build validate moss-data/smoke/comfy-build.yaml
   comfy build push moss-data/smoke/comfy-build.yaml
   comfy build release create moss-data/smoke/comfy-build.yaml --target linux/nvidia --watch
   node comfy/smoke-workflow.mjs train > moss-data/smoke/train.json
   ```

3. Run `comfy deploy run --deployment <deployment-id> --workflow moss-data/smoke/train.json --output-dir moss-data/smoke/train-output --no-upload`. Verify the job succeeded, download the actual `.safetensors`, and record its byte length and SHA-256. Open the tensor file with `safetensors` and verify it contains LoRA weights.
4. Add the downloaded file privately to the deployment with `comfy deploy models add <deployment-id> <file> --type loras` if enabled for the workspace. Otherwise, attach it as a private local model to the Build and deploy that release. Run `node comfy/smoke-workflow.mjs reload <exact-filename>` to generate the reload graph. Run a separate job with that graph and compare it to the graph produced with `baseline`. Keep the seed and checkpoint fixed. A successful job with no LoRA key mismatches and a changed image verifies that the adapter had an effect.
5. Start a ZIP pilot only after the synthetic test passes all three stages. Keep the resulting adapter private. On a dedicated test deployment, scale to zero between jobs and review storage billing when the work is finished. [Custom Builds](https://docs.comfy.org/development/deploy/cloud-custom-builds) · [Deployment guide](https://docs.comfy.org/development/deploy/cloud) · [Comfy CLI](https://github.com/Comfy-Org/comfy-cli)

### Resume an exported adapter

The core trainer reads the completed step count from the filename supplied to `MossTrainLoRA` as `existing_lora`. Make a byte-identical copy of an export such as `moss-lora-224-steps-<id>.safetensors` named `moss_224_steps_<id>.safetensors`. Compare the SHA-256 of both files, register the copy privately with `comfy deploy models add`, and pass that exact name as `existing_lora`. Keep the checkpoint and rank from the original training run. Set `steps` to the number of additional steps. A verified continuation from 224 with 96 additional steps exported weights with `training_steps=320`.

## Prepare the dataset locally

Keep source archives, prepared images, captions and weights under a local folder such as `moss-data/`. Inspect the archive before extracting any training input. Remove irrelevant images and crop device or player UI. Favor clean artwork with fewer recurring logos and text overlays. Keep every crop from the same original in the same split. Reserve some full covers for evaluation before making crops or augmentations.

As one pilot size, 20 curated cover images can be split into 16 training examples and 4 held-out references. This is a starting point for testing style transfer. More varied, clean illustrations are especially valuable if early results repeat the same masthead, subject or framing.

Run the local auditor from the repository root. It uses Python and Pillow and takes a curated image **folder**, with holdouts named explicitly.

```sh
python skills/moss-comfy-workflow/scripts/audit_dataset.py moss-data/covers --holdout ref-05.png --holdout ref-09.png --holdout ref-15.png --holdout ref-19.png
```

The audit lists each file's decoded dimensions, byte fingerprint and split. Exact decoded duplicates, unreadable files and a missing split cause the command to fail. Inspect visual near-duplicates, captions and embedded typography separately. Write stdout to a private JSON file if you want to keep the audit.

After the synthetic test passes, create a private JSON array with 2 to 32 training pairs. Give each entry an `image` filename and a `caption` that describes that crop. Keep the image names unique and put the images used by the manifest in a dedicated asset folder. Keep holdout covers outside that folder. Preserve the source aspect ratios and use dimensions divisible by 16. The [pilot graph generator](../comfy/pilot-workflow.mjs) keeps image and caption order. It defaults to MOSS Base at rank 8 for 96 steps. The first Standard pilot used 16 individually captioned 576 × 992 crops and exported a verified 36.4 MB adapter.

```sh
node comfy/pilot-workflow.mjs moss-data/train-manifest.json > moss-data/pilot-train.json
comfy deploy run --deployment <deployment-id> --workflow moss-data/pilot-train.json --asset-root moss-data/train-inputs --output-dir moss-data/pilot-output
```

For joint training on both full covers and detail crops, include each crop as its own pair. The graph encodes each image at its supplied size. The 192-step SFT workflow was verified on Standard with 16 full covers at 704 × 1,216 and 16 details at 640 × 896. Use a Custom Build containing the SFT checkpoint to run this workflow.

```sh
node comfy/pilot-workflow.mjs moss-data/train-manifest.json --checkpoint sft --steps 192 --rank 16 --learning-rate 0.00008 --seed 412302 > moss-data/pilot-train.json
```

Download and check the pilot adapter, add it privately to the deployment, and compare original scenes against same-seed renders on the training checkpoint. Keep the prompt, dimensions, sampler and seed fixed across each pair.

## Prepare prompts and render

Copy the [MOSS workflow skill](../skills/moss-comfy-workflow/) as a folder into your Codex skills directory and invoke `$moss-comfy-workflow`. Give it the reference, intended job and, when applicable, the checkpoint and adapter names. The workflow calls Luxvanyu's original lint and compiler scripts from a local checkout of Prompt Craft. [Upstream Prompt Craft](https://github.com/Luxvanyu/prompt-craft)

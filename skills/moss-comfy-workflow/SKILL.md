---
name: moss-comfy-workflow
description: Prepare Luxvanyu Prompt Craft prompts for MOSS-Image and run or review Comfy Cloud renders with an exact checkpoint, a single LoRA, or the verified five-LoRA stack. Use for MOSS image generation, style switching and training dataset preparation in GPTanimateGirlGenerator.
---

# MOSS and Comfy Cloud

## Prepare the visual brief

Use a local checkout of [Luxvanyu Prompt Craft](https://github.com/Luxvanyu/prompt-craft) or the installed upstream `prompt-craft` skill. Read its MOSS guidance. Inspect the reference for recurring linework, light, colors, material transitions and visual hierarchy. Describe intended content and character details separately from that style.

Put the approved scene in a Caption draft for general image generation. For explicit placed typography, objects or panels, use a Layout draft and keep its canvas dimensions in the run settings. Run the upstream `scripts/lint.py` and `scripts/compile_prompt.py` against the draft. For a saved style, keep the reference URL, the checkpoint and exact adapter version alongside the visual brief. A Civitai weight file needs a compatible base family to be loaded.

## Render or diagnose a connection

For the verified public five-LoRA look, copy `examples/moss/five-lora-greenhouse.json` and edit its Prompt Craft `draft` for the requested scene. Use `node --env-file-if-exists=.env comfy/moss-stack-workflow.mjs <recipe.json>` to compile the draft and export an API graph for the private Custom Build. Append `--baseline` for the zero-LoRA comparison. The recipe supplies the Civitai versions, checksums, checkpoint, adapter order, trigger text, weights and sampling settings. Follow the [image generation handoff](../../docs/moss-comfy-training.md#generate-an-image-with-the-five-lora-stack) for model registration and submission.

If the project is running locally, open `/moss` to compile Caption or Layout drafts using Luxvanyu’s Python scripts, save a Civitai reference and draft as a style, and submit jobs through the app server. The project `.env` supplies the Comfy API key. Set `MOSS_CHECKPOINT` to `base` or `sft` and use the exact deployed filename in `MOSS_LORA_NAME` for an adapter trained on that checkpoint. Studio defaults to Base. Keep the checkpoint, prompt, canvas and seed fixed and set LoRA strength to zero for a baseline. The project guide lists checkpoint availability and startup steps. [MOSS Studio setup](https://github.com/ng-jk/GPTanimateGirlGenerator/blob/moss-comfy-training/docs/moss-comfy-training.md#use-moss-studio)

For an SFT style adapter on a Custom Build, compare **Throughout sampling** and **Start during sampling** at the same strength if the adapter changes composition or surface finish too much. The scheduled start defaults to 55% denoising progress. Record the start percentage with the other render settings so another session can rerun the comparison.

Record the sampler’s CFG value with the seed. Studio’s **Sampling guidance** starts at 2.5 and persists with saved styles. Select **Latch** from **Reviewed cover draft** to load the 1.9 CFG example. Compare guidance values at the same seed and prompt when testing their effect.

Use the configured Comfy Cloud MCP server with OAuth or the configured server credential. Check `get_server_info` when connection status is unknown. Find a suitable MOSS template and inspect its editable inputs. Choose text-to-image for a style LoRA. Choose the reference-conditioned edit workflow when the supplied image is meant to directly influence the output.

Verify that the active graph loads the intended LoRA and base weights. Use actual job status and output retrieval to report completion. Record the prompt, seed, canvas size, model, adapter strength, output and any visual differences. To measure style transfer, compare the same prompts and seeds with the trained LoRA enabled and disabled.

For a two-size review, compare the exact PNG against the same held-out references at native size and as a thumbnail. Blind reviewers get the reference files and anonymous candidates. Keep both scores from each reviewer together. Count one distinct cover per composition, and report how many reviews reached the requested threshold at both sizes. The project’s published cover set records each paired score and the decoded pixel checksum. [Reviewed covers and scores](https://github.com/ng-jk/GPTanimateGirlGenerator/tree/moss-comfy-training/examples/moss-reviewed)

For a local change to the paint inside an existing cover, generate an edit graph with `node comfy/masked-repaint-workflow.mjs <spec.json>` from the project root. Use a same-size PNG mask with white on the editable material and black on the original lettering and silhouette. After rendering, compare decoded pixels outside the mask and judge the edited cover at native and thumbnail size. [Masked repaint settings](https://github.com/ng-jk/GPTanimateGirlGenerator/blob/moss-comfy-training/docs/moss-comfy-training.md#repaint-materials-while-preserving-the-cover-layout)

For a silhouette correction inside a small area, paint the intended form on a same-size copy and pass it as `guideImage`. Keep the untouched original in `image`. The model samples from the guide and composites onto the original through the mask. Include the new edge in the mask and judge the repair on the assembled cover.

## Prepare or train a style LoRA

Start from a manually curated folder of permitted images. Use the bundled `scripts/audit_dataset.py` to verify dimensions, splits and exact duplicates. Keep unrelated files and device UI outside the training folder. Inspect recurring mastheads and subjects for possible overfitting. The project guide covers managed Cloud and Custom Build options. [MOSS training guide](https://github.com/ng-jk/GPTanimateGirlGenerator/blob/moss-comfy-training/docs/moss-comfy-training.md)

A managed Cloud runtime may expose a training node while lacking an export node. Check the live catalog. From the project root, generate a dataset-free smoke graph with `node comfy/smoke-workflow.mjs train`. Use the project’s pinned `comfy/comfy-build.yaml` and private exporter if a Custom Build is needed. Confirm the job completed, download and record the `.safetensors` checksum, then verify that an independent render on MOSS Base loads the file and changes the image versus a same-seed baseline. Keep real training data local until this test passes. If a separate training host is required, agree on the hosting path before moving any crop.

Once the synthetic test passes, create an ignored JSON manifest of cropped training image filenames and captions. Generate the pilot graph with `node comfy/pilot-workflow.mjs <manifest>`. Pass the separate training-only asset directory to the deployment, and verify the reported input count. Export and reload the resulting pilot adapter before judging its style. Use holdout covers as visual references during evaluation.

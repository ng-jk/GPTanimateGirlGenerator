# MOSS style training with Comfy Cloud

Use Luxvanyu's Prompt Craft for the visual brief, Comfy Cloud for rendering, and a MOSS-compatible trainer to create a style LoRA. Use Civitai to find visual examples for a new preset. A visual reference can inform the brief for any model. To load weights, select a checkpoint and workflow that support the exact LoRA version.

## Verify the cloud connection

Register and authorize the Comfy Cloud MCP server in Codex. On a host where it is already registered, check the existing connection.

```sh
codex mcp add comfy-cloud --url https://cloud.comfy.org/mcp
codex mcp login comfy-cloud
```

The add command may start the OAuth flow itself. In that case, complete the browser flow once and use the live MCP `get_server_info` tool to check the result. The web app can later use server-side credentials for Comfy API v2. [Comfy MCP setup](https://docs.comfy.org/agent-tools/mcp) · [API v2](https://docs.comfy.org/api-reference/v2/overview)

## Choose how to train

A stock reference edit through MOSS-Image SFT verifies that Comfy can run a workflow that loads an existing LoRA. Custom style training also needs a way to prepare captioned images, run optimization, export reusable weights, and retrieve them for a fresh workflow.

A check on 2 December 2026 in a managed Standard workspace found `TrainLoraNode` and `MakeTrainingDataset` in the live catalog. A no-spend dry run with a synthetic image failed at `SaveLoRA`, which was absent from that workspace's node catalog. This leaves managed Standard training and export unverified. Recheck the runtime before relying on it. [Train LoRA node](https://github.com/Comfy-Org/embedded-docs/blob/main/comfyui_embedded_docs/docs/TrainLoraNode/en.md) · [SaveLoRA node](https://github.com/Comfy-Org/docs/blob/main/built-in-nodes/SaveLoRA.mdx)

1. **Check a Comfy Cloud Custom Build first.** Standard supports Custom Builds. Confirm that the chosen training graph can run, export a compatible `.safetensors` file and make it available to a fresh render. Custom Builds use metered GPU time and model storage. Direct library import from Civitai or Hugging Face is a separate Creator-or-higher feature. [Custom Builds](https://support.comfy.org/articles/2990334646-custom-builds-run-your-own-custom-nodes-and-models-on-comfy-cloud) · [Cloud model import](https://docs.comfy.org/cloud/import-models)
2. **Use a supported local or hosted training GPU if the Custom Build lacks an end-to-end export path.** Start with MOSS-Image Base and captioned examples using a MOSS-compatible trainer such as KohakuMossTrainer. Keep the text encoder fixed and export in its ComfyUI-compatible format. [OpenMOSS training notes](https://github.com/OpenMOSS/MOSS-Image/blob/main/USERGUIDE.md) · [KohakuMossTrainer](https://github.com/KohakuBlueleaf/KohakuMossTrainer)
3. **Validate the adapter in a new render.** Start from the same checkpoint used to train the adapter. Run the same prompts, seeds and sampler with the LoRA enabled and disabled. Include new subjects and layouts. Check linework and paint style as well as subject fidelity, finish and unwanted lettering.

## Prepare the dataset locally

Keep source archives, prepared images, captions and weights under a local folder such as `moss-data/`. Inspect the archive before extracting any training input. Remove irrelevant images and crop device or player UI. Favor clean artwork with fewer recurring logos and text overlays. Keep every crop from the same original in the same split. Reserve some full covers for evaluation before making crops or augmentations.

As one pilot size, 20 curated cover images can be split into 16 training examples and 4 held-out references. This is a starting point for testing style transfer. More varied, clean illustrations are especially valuable if early results repeat the same masthead, subject or framing.

Run the local auditor from the repository root. It uses Python and Pillow and takes a curated image **folder**, with holdouts named explicitly.

```sh
python skills/moss-comfy-workflow/scripts/audit_dataset.py moss-data/covers --holdout ref-05.png --holdout ref-09.png --holdout ref-15.png --holdout ref-19.png
```

The audit lists each file's decoded dimensions, byte fingerprint and split. Exact decoded duplicates, unreadable files and a missing split cause the command to fail. Inspect visual near-duplicates, captions and embedded typography separately. Write stdout to a private JSON file if you want to keep the audit.

## Prepare prompts and render

Copy the [MOSS workflow skill](../skills/moss-comfy-workflow/) as a folder into your Codex skills directory and invoke `$moss-comfy-workflow`. Give it the reference, intended job and, when applicable, the checkpoint and adapter names. The workflow calls Luxvanyu's original lint and compiler scripts from a local checkout of Prompt Craft. [Upstream Prompt Craft](https://github.com/Luxvanyu/prompt-craft)

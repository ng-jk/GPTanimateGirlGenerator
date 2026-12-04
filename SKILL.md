---
name: moss-image-reference-library
description: Build a visual reference library, write prompts for MOSS-Image, and correct observable drawing errors with GPT Image.
---

# Build and search the reference library

Keep permitted images in a folder and index them in Markdown, CSV, or JSON. Give each entry a stable ID, image path or source URL, credit or license, searchable tags, and notes on visible features. Tag subject, composition, palette, lighting, linework, materials, and typography separately. Link detail crops to their originals. For Civitai examples, record the model version when known. For LoRAs, record checkpoint compatibility, trigger words, and tested strength.

Start with the requested subject, action, format, and exact text. Pick complementary references and assign each a role, such as framing, palette, or paint finish. Inspect the images. Resolve disagreements using the brief. Write one visual caption covering camera angle, framing, foreground, background, lighting, color, and surface treatment. Quote lettering exactly and specify placement. Return the prompt and contributing reference IDs.

## Generate with MOSS-Image

Open the MOSS-Image template in ComfyUI or Comfy Cloud. Use SFT for general composition and lettering, or Base when the adapter requires it. Enter the caption as the positive prompt and set dimensions and seed. Check the enhanced caption if enhancement is enabled. Use layout boxes for precise placement and disable enhancement in that workflow. Use a compatible image-conditioned workflow when the reference needs to enter the graph directly. Queue, retrieve the output, and record checkpoint, seed, size, sampler, steps, guidance, and adapter settings. [ComfyUI guide](https://docs.comfy.org/tutorials/image/moss-image/moss-image)

## Correct drawing errors with GPT Image

Use the existing render, illustration, or photo as the edit target. Inspect the full image and the affected area. Identify the visible inconsistency and the evidence for it. Account for stylization, foreshortening, occlusion, unusual poses, and multiple light sources. If the evidence is ambiguous, flag the issue and leave it alone.

For anatomy, trace visible joints, limb connections, and overlaps. Check where weight rests and how hands contact objects. For perspective, compare edges that share a direction, locate the horizon where supported, and check scale and contact with the ground. For lighting, infer light direction from several surfaces and shadows. Check cast shadow direction, contact shadows, and whether lit planes agree with the established lighting.

Open the original in GPT Image edit mode. Handle one defect per edit, or group linked changes that share the same underlying cause. Mark the smallest region covering the defect and necessary transitions when selection is available. Describe where the error sits, what geometry or lighting should change, and what surrounding features to preserve. For example, “Align the left boot sole with the stair tread and add a tight contact shadow beneath it. Preserve the leg pose, railing, and existing dawn light.”

Compare the edit with the original at full size and as a thumbnail. Verify the stated correction against the same evidence. Inspect nearby edges, identity, crop, text, and shadows for unintended changes. If the repair introduces another error, retry from the original with a narrower instruction. Save a separate corrected copy.

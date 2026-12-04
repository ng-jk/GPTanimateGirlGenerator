---
name: moss-image-reference-library
description: Build and search a visual reference library, turn selected examples into MOSS-Image prompts, and generate images in ComfyUI or Comfy Cloud.
---

# MOSS-Image from a reference library

## Build the library

Keep a folder of images you own or have permission to use and an index in Markdown, CSV, or JSON. Give each entry a stable ID, image path or source URL, credit or license, searchable tags, and a short visual description. Keep the originals and add detail crops only when they reveal something useful, such as brushwork, letterforms, or fabric highlights. Link crops to the original entry and remove duplicates from the index.

Tag subject, composition, lighting, palette, linework, materials, and typography separately. Describe what you can see. “Warm rim light along the jaw” is easier to reuse than “cinematic.” For Civitai examples, record the page and model version when known. If an entry includes a LoRA, record its exact version, compatible checkpoint, trigger words, and any tested strength. Keep this information with the entry so another session can reuse it.

## Retrieve references and write the prompt

Start with the user's subject, action, format, and exact text. Search the index for images that support the requested look. Pick a few complementary references and assign each a job. One might guide the crop, another the palette, and another the way metal reflects light. Inspect the actual files where available. If references conflict, follow the brief and prioritize the one assigned to that decision.

Write one cohesive visual caption. Lead with the subject and action, then describe camera angle, framing, foreground and background, lighting and color, linework, and material finish. Carry over the selected visual traits while using the requested subject and wording. Quote visible text exactly and state its placement. Keep reference IDs and source URLs beside the prompt for traceability. For precise text or object placement, put individual captions and text into the layout workflow's boxes.

For example, combine a low viewpoint from one reference and broken brass highlights from another into this caption. “A courier climbs a rooftop stair, seen from below. Pale dawn light catches the rail in short, uneven brass highlights.”

## Generate with MOSS-Image

In ComfyUI or Comfy Cloud, open the MOSS-Image text-to-image template. Use SFT for general composition and lettering, or select Base when the chosen LoRA requires it. Confirm the runtime has the template's required models. Paste the caption into the positive prompt, set the canvas and seed, and queue. When the prompt enhancer is active, check the caption it actually sends. Keep it disabled for layout boxes. Use a compatible reference-conditioned workflow if the image itself needs to guide generation. [ComfyUI guide](https://docs.comfy.org/tutorials/image/moss-image/moss-image)

Through Comfy Cloud MCP, find the MOSS template, inspect its editable inputs, and submit the workflow. Wait for successful completion, then retrieve the image from the job.

Return the prompt and reference IDs for prompt requests. For renders, also return the finished image and record exact checkpoint, seed, dimensions, sampler, steps, guidance, and any LoRA settings. Compare against the brief at thumbnail size and full size. When revising, hold the seed and settings steady and change the prompt phrase tied to the visible mismatch.

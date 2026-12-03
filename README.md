# GPT Image Prompt Craft

For Luxvanyu Prompt Craft and MOSS-Image on Comfy Cloud, use [MOSS Studio](http://127.0.0.1:4077/moss). The [MOSS setup guide](docs/moss-comfy-training.md) covers the upstream compiler, Civitai references, the Comfy API key and the Custom Build smoke test.

A reusable prompt-writing skill and local toolkit for GPT Image. Start with a visual idea or reference, make seven observable art decisions, compile a prompt, then diagnose what changed in the render. It supports concept art, typography and panel layouts, reference-led illustration, and controlled image edits.

The workflow adapts the seven-decision, layout, validation and reference-comparison method from [Luxvanyu's Prompt Craft](https://github.com/Luxvanyu/prompt-craft). The compiler emits GPT Image prose and ordered attachments. [Upstream MIT license](skills/gpt-image-prompt-craft/UPSTREAM-LICENSE.txt)

## MOSS and Comfy Cloud

To recreate the Prompt Craft → MOSS image workflow with the five public LoRAs, follow the [image generation handoff](docs/moss-comfy-training.md#generate-an-image-with-the-five-lora-stack). It includes a replayable recipe and a matched zero-LoRA comparison.

MOSS Studio uses Luxvanyu's original Prompt Craft compiler and the Comfy Cloud API key in the project’s `.env`. The Codex skill can also use a separately authenticated Comfy Cloud MCP connection. The [MOSS training guide](docs/moss-comfy-training.md) covers dataset auditing and the train, export and reload test verified on Standard with a Custom Build. [MOSS workflow skill](skills/moss-comfy-workflow)

The [reviewed MOSS covers](examples/moss-reviewed/README.md) include full-resolution PNGs and the paired blind scores for each image.

## Use as a skill

Copy the [gpt-image-prompt-craft folder](skills/gpt-image-prompt-craft) into your agent's skills directory and invoke `$gpt-image-prompt-craft`. For raster tools, run `npm ci` within that folder. Prompt compilation, linting and review only need Node.js 22 or later. The skill can use Codex's built-in image generation tool without an API key.

## Compile a draft

### Browser workspace

Run `npm start` and open the Prompt Craft workspace. Edit the seven visual decisions, open or save a draft JSON, and compile to a ChatGPT prompt, Codex imagegen payload, or Image API manifest. Each is compiled in your browser with the same validation as the CLI. In **Image attachments**, set the file order, role, and visible contribution of each input image. Omit an optional attachment to compare prompt variants. Use the JSON editor for layout, exact text, and edit instructions. For a focused correction, select **Compact edit prompt** in the output panel. After reviewing a render, use **Revise from a visual review** to replace one decision and retain the observation and before-and-after wording in the downloaded draft. Browser exports keep the attachment paths you entered. Compilation needs no API key and sends no generation request. [Open Prompt Craft](http://127.0.0.1:4077/craft)

In **Matched experiments**, paste or open a matrix JSON for the current draft. **Use optional attachments** starts a test with and without an optional image. Compile the experiment, then select a variant to inspect its changes, attachment order, and output. Download the full manifest to keep the baseline and all variant payloads together. The workspace uses the same matrix format as the CLI. [Example matrix](skills/gpt-image-prompt-craft/examples/reference-experiment.json)

To render the current draft in the workspace, set `OPENAI_API_KEY` on the local server and open **Render with GPT Image**. Pick a local PNG, JPEG or WebP for each included reference, following the displayed order. Edit mode sends the target first. Choose **Image API manifest** to set quality or fit the canvas, then render and download the PNG. Each render makes one billable Image API request. [OpenAI Image API guide](https://developers.openai.com/api/docs/guides/image-generation)

For masked edits, install the raster tools with `npm --prefix skills/gpt-image-prompt-craft ci`, then select the PNG target followed by an optional PNG mask under 4 MB. The mask must match the target's dimensions. Fully transparent pixels mark the area for GPT Image to edit. Restart the server with a supported Sunburst or Flare model in `OPENAI_IMAGE_MODEL` to select `xhigh` or `max` quality. [Edit masks](https://developers.openai.com/api/docs/guides/image-generation#edit-an-image-using-a-mask) · [Model quality options](https://developers.openai.com/api/docs/guides/image-generation#size-and-quality-options)

On GPT Image 2.5 and 2.6 Sunburst or Flare, choose **Markup overlay** in the render panel to point out a contour, fold, or placement. Upload a transparent PNG up to 4 MiB with visible marks and the same oriented dimensions as the target. The render sends the overlay in the Image API's `markup` field. Use one guide per edit. [Markup-guided edits](https://developers.openai.com/api/docs/guides/image-generation#guide-an-edit-with-markup)

Generate a transparent outline with `node scripts/craft.mjs markup artwork.png --edit-region .2,.3,.4,.14 --out sleeve-overlay.png` from `skills/gpt-image-prompt-craft`. Upload the PNG in the render panel or pass it to `compile --target api --markup`. [Create and attach a markup overlay](skills/gpt-image-prompt-craft/references/draft.md#guide-a-local-api-edit-with-markup)

### Command line

Run these from the skill folder.

```shell
npm ci
node scripts/craft.mjs lint examples/two-panel.json
node scripts/craft.mjs compile examples/two-panel.json --target chatgpt
node scripts/craft.mjs experiment examples/local-cover-edit.json examples/reference-experiment.json --target codex --compact-edit
node scripts/craft.mjs layout examples/two-panel.json --out layout.png
node scripts/craft.mjs --help
```

Use `experiment` to compile matched variants from one draft. A matrix can test different edit instructions, attachment order, or reference files. Its output records the instruction changes and the references added, omitted, replaced or reordered. [Experiment workflow](skills/gpt-image-prompt-craft/references/draft.md#compile-a-reference-experiment)

Use a board with `sampleGrid: 1` to turn each selected source crop into a solid color swatch. This gives a color-only comparison against the same board with full texture and edges. [Reference boards](skills/gpt-image-prompt-craft/references/boards.md)

Use crop-local polygons in `regions` to measure curved or angled paint surfaces while excluding surrounding paper and neighboring materials. The contact sheet retains the whole crop for visual review. [Matched region measurements](skills/gpt-image-prompt-craft/references/review.md#measure-matched-regions)

For new artwork, start with a generation draft or use separate ink and color passes. For a local edit, set your target and optional detail attachment in the local edit draft. Compile with `--compact-edit` to lead with the trim ratio, requested changes, and preserved artwork. Use `probe` and `crop` to inspect a reference, `board` for close-up paint or broad color samples, and `plate` for a flat guide to subject shapes and overlaps. Use `verify` for the whole page, `regions` for matching close-ups, and `drift` to locate changes outside a planned edit. Use `blind` to assemble randomized comparisons, `review` to record the assessment, and `apply` to revise one decision. The compiler supports ChatGPT text, a Codex imagegen payload, and an Image API request manifest. [Local cover edit draft](skills/gpt-image-prompt-craft/examples/local-cover-edit.json) · [Draft contract](skills/gpt-image-prompt-craft/references/draft.md) · [Ink and color passes](skills/gpt-image-prompt-craft/references/ink-and-color.md) · [Visual review](skills/gpt-image-prompt-craft/references/review.md) · [OpenAI Image API guide](https://developers.openai.com/api/docs/guides/image-generation)

## Manga cover benchmark

The strict benchmark uses five visual axes and both thumbnail and detail views. It requires **100/100 style**, at least **90/100 illustration quality**, and at least **90/100 cover type**. The area and edge measurements support diagnosis. The final rating comes from independent visual review. Use `craft unblind` to attach letter scores to verified original images and `craft paired` to compare candidates across reviews that share the same starting cover. [Review protocol](skills/gpt-image-prompt-craft/references/review.md) · [Cover benchmark](benchmarks/cover-fidelity)

For multiple independent reviewers, use `craft blind ... --packs 3` to rotate candidate positions across three private review folders. [Prepare a blind comparison](skills/gpt-image-prompt-craft/references/review.md#prepare-a-blind-comparison)

For local edits through the Image API, the CLI can create rectangle and polygon PNG masks and compile a validated multipart manifest. It can also export the same region as an opaque diagram to inspect beside the target. [Masked edit usage](skills/gpt-image-prompt-craft/references/draft.md#guide-a-local-api-edit-with-a-mask)

For a local paint edit near an important seam, title or contact, reuse the paint polygon with `drift --edit-polygon` and trace the detail separately with `--protect-polygon`. An optional change threshold makes the check usable in a scripted review. [Protected detail measurements](skills/gpt-image-prompt-craft/references/review.md#check-what-a-local-edit-preserved)

For exact trim studies, export `plate --full-size` and run `frame DRAFT RENDER` on the result to compare its aspect ratio with the draft. Add `--transparent` to export a clear PNG layer of the proof marks. Use `--check-bleed` to flag suspected white or black edge strips on a full-bleed cover. [Placement and trim checks](skills/gpt-image-prompt-craft/references/placement.md#check-the-paper-shape)

To create an alternate design on a supplied painted cover, keep it as the first edit target and describe local lettering and character changes. The workflow captures where the existing editorial layers meet the trim, and checks whether existing paint moves outside the requested areas. [Cover-edit workflow](skills/gpt-image-prompt-craft/references/source-cover-edit.md)

## Earlier browser app

The previous Cover Studio browser app and ten illustrations are retained in this repository. Its gallery used an earlier rubric and threshold of 90. To run the app, copy `.env.example` to `.env`, set `OPENAI_API_KEY` for billable generation and review, and run `npm start`. The gallery works without a key. [Open Cover Studio](http://127.0.0.1:4077)

## Test

`npm --prefix skills/gpt-image-prompt-craft test` checks the toolkit. `npm test` checks the Prompt Craft render request, the Cover Studio API contract and retry behavior.

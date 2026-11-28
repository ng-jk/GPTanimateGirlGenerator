---
name: gpt-image-prompt-craft
description: Analyze a reference image, write or repair a structured prompt, and verify a GPT Image render. Use for style matching, controlled edits, or layouts whose framing, text, and overlaps need to be diagnosed. Produces prompts for ChatGPT, Codex imagegen, or the OpenAI Image API.
---

# GPT Image Prompt Craft

Read [the draft contract](references/draft.md) when writing or changing a draft. Read [the review protocol](references/review.md) when comparing a generated result to a target. [Scene techniques](references/scene-techniques.md) covers specialized briefs. Read [placement guides](references/placement.md) for flat layout attachments, [reference boards](references/boards.md) for close-up finish guidance, and [ink and color passes](references/ink-and-color.md) for using an original drawing during repaint. [Case notes](references/case-notes.md) records results from GPT Image trials.

## Choose the job

- **New image.** Write its moment and seven decisions. Use a plain caption for flexible spatial relationships. Add a layout when lettering, multiple panels, placement or overlaps need numbers.
- **Reference-led.** Identify which image controls which visible attribute. Inspect each whole image and enlarge the few detail patches that distinguish the style. Separate recurring technique from subject, identity, pose, and artifacts in a screenshot. Use one authority per attribute. In a series, determine which decisions vary by cover.
- **Edit.** Make the current image attachment 1. List what changes and what is preserved. Describe the smallest affected region and explain how it should join the surrounding image.
- **Draw and color separately.** Generate original ink art first, then use it as the edit target and a narrowly scoped material board as the paint reference.

## Work in one loop

1. Use the local commands for image evidence where helpful. Run `probe` for value, palette and edge distribution, `crop` for detail, `board` for tile contact sheets, and `layout` to inspect approximate regions. Use `plate` for a flat positioning attachment when a pose or overlap matters. Pixel measurements put visual judgment in context.
2. Fill the seven decisions in a JSON draft. Give the focal read, directions of motion, relationships, and observable surfaces. Record any evidence that matters before converting it to instructions. Assign exact strings to text regions.
3. Run `lint`, then `compile --target chatgpt|codex|api`. The compiler expresses bounds and depth as ordinary prose. GPT Image can treat coordinates as guidance, so recheck the render.
4. In Codex, use the available built-in GPT Image tool with the compiled prompt and the listed attachments. Inspect local images before editing. In ChatGPT, attach references in order and paste the compiled text. For an existing API integration, use the compiled request fields and attach local files as specified.
5. Compare at thumbnail and detail scale. Use `verify` for the full page, `regions` for named pairs of details, and `drift` to locate changes outside an intended edit. When a clean review is requested, withhold prompts and earlier scores from the reviewer until the comparison is recorded. Preserve versioned results and measure one deliberate correction at a time. Match the requested acceptance criterion. For the strict 100/100 protocol, use `review` and retain its evidence and actual scores.

Commands are in `scripts/craft.mjs`. Draft linting, compiling, correction, and review run on Node.js 22+. Install the pinned dependencies with `npm ci` in this skill folder for raster analysis and layout previews. This skill is adapted from [Luxvanyu's Prompt Craft](https://github.com/Luxvanyu/prompt-craft). See [upstream license](UPSTREAM-LICENSE.txt).

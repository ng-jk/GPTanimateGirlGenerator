# Separate drawing and color passes

Use this approach when GPT Image changes the figure or copies small source details while trying to match paint. Finish the new pose, contour and type in a monochrome pass. Use that drawing as Image 1 in a color edit. A material board can show how highlights and shadows behave in Image 2. Both calls use GPT Image.

1. Compile [the ink draft](../examples/ink-pass.json) and generate a single portrait page. Inspect the hands, face, trim, occlusion and exact wording. Keep pale local planes open for color and resolve missing geometry here.
2. Copy the rendered ink image next to the [color draft](../examples/paint-pass.json) as `sword-ink.png`, or set the target's file path. Create `paint-board.png` with `board` and `sampleGrid` when a close-up has more drawing detail than the edit needs. Label each sample's role in the draft.
3. Compile the color edit and attach the ink image first, then the material board. Keep pose, contours and lettering in `preserve`. Describe where color and light stop in `change` and the seven decisions. For an issue mark, say which letters, positions and colors the edit should carry through.
4. Compare the finished color cover to the ink stage at thumbnail and detail scale. Then compare it independently to the style reference. If an edit weakens a hand, face or exact wording, return to the sound ink stage and repair the relevant instructions. Keep the earlier stage and each color result as separate images.

From the skill folder:

```shell
node scripts/craft.mjs compile examples/ink-pass.json --target codex
node scripts/craft.mjs compile examples/paint-pass.json --target codex
```

Use `--target chatgpt` for copyable prompt text. Attach the files in the order given in the compiled prompt. The ink pass can use authored framing or no reference attachments. A full-page source image can pull forms away from the new figure during coloring, so choose small swatches when the drawing already works.

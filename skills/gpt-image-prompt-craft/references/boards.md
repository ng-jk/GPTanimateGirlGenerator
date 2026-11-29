# Reference boards

A board is a contact sheet of close-up crops. Use it to show how a reference handles eyelids, highlights, cloth, metal, or other small details. A full reference can establish composition and a second board can establish paint behavior.

Create a JSON file with `columns` (1–4, default 2), `labels` (default true), and `tiles` (2–8). Each tile has a `file`, a normalized `region: [left, top, width, height]`, and a short `label` for human-facing boards. Paths resolve from the board JSON. Tiles fill rows from left to right. Colors and proportions remain visible within each tile.

```shell
node scripts/craft.mjs board examples/style-board.json --out study-board.png
```

Set the example's reference filename to your local image. Inspect the board before evaluating or generating. Keep a tile centered on one visual decision. For generation, turn labels off and describe the role of each informative tile. Give layout and silhouette their own authority when design depends on them. A terse instruction might ask GPT Image to use the complete cover for page hierarchy, and the upper-left tile for eyelid marks and the upper-right tile for broad fabric paint.

Set `"sampleGrid": 8` at the top level to retain broad color and light shapes with less fine drawing detail. The command samples each completed tile onto an 8-by-8 grid and enlarges it back to the board's regular tile size. The allowed range is 4–32. Smaller grids merge nearby tones more strongly. Use this option for broad material light or a [color pass](ink-and-color.md). Fine ink and narrow reflections need a full-detail crop or a precise written cue. Check the resulting board for any recognizable source detail before using it.

Set `"sampleGrid": 1` for a solid swatch. It fills the tile with the crop's average RGB color before layout padding, with no lines or paint texture from the reference. Sample the light, midtone, shadow and colored reflection in separate small regions within a material. Use the labels or name the swatches by position in the prompt. Keep shape and lighting directions in the draft so GPT Image can model the form from the existing cover.

Set `sampleGrid` on a tile to override the board default. Use `1` for a solid swatch, an integer from 4 to 32 for sampled shapes, or `false` to keep the crop detail. When comparing detail levels, use the same crop rectangles and tile positions and vary only the sampling. [Reference experiments](draft.md#compile-a-reference-experiment)

Set `"monochrome": true` on an individual tile to show its contours and values in grayscale. Keep a face crop to the eye or crease that matters. A crop of a hand can show which fingertips overlap and which joints take stronger ink. Describe that role separately from the existing image's identity, palette and pose. Leave neighboring tiles in color when they need to demonstrate hue or reflected light.

Compare a full-reference attempt with a board-assisted attempt using the same brief. Have a reviewer examine both without knowing which approach produced them. Color statistics can help investigate results. Visual evidence at page and detail scale decides the comparison.

If a retouch combines line and paint corrections, give each board a separate reference ID. A grayscale mark can show stroke placement while a sampled color board shows the relative weight of lights and shadows. Compile the same draft with each board removed in turn and with both removed. Inspect which treatment changed, including any areas the target should have preserved. [Optional reference comparisons](draft.md#testing-optional-references)

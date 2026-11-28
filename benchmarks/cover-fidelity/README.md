# Manga cover fidelity benchmark

The target is ten newly generated covers that each reach **100 style, 90 illustration quality and 90 cover type** in independent review. The target remains open. These images are development studies.

The 20 reference covers were cropped from screenshots. Reference numbers identify their positions in the sorted source index. The archive and source artwork stay local. Reviewers compared thumbnails, enlarged details, and relevant covers in the series. They assessed the visual treatments and allowed original identities and wording.

| Trial | Reference | Style | Quality | Type |
| --- | --- | ---: | ---: | ---: |
| Single primary reference | 08 | 76 | 90 | 96 |
| Two primary references | 08, 03 | 71 | 89 | 95 |
| Structural prompt | 13 | 58 | 85 | 85 |
| Compiled action composition | 08 | 77 | 92 | 97 |
| Compiled seated composition | 14 | 71 | 91 | 95 |
| Compiled profile composition | 15 | 67 | 91 | 95 |
| Source-preserving action edit | 08 | 85 | 90 | 97 |
| Source-preserving seated edit | 14 | 87 | 92 | 97 |
| Source-preserving profile edit | 15 | 86 | 91 | 96 |

The source-preserving edits reused source staging and geometry. Their scores measure style retention within an edit. The compiled compositions tested new subject drawings.

The earlier gallery repeated near-camera faces, a similar chain pattern and a shallow title region. Separate drafts yielded more camera diversity. The new visual review still finds gaps in face placement, line shapes, fabric highlights and typographic density. The source uses quiet surfaces and pronounced localized highlights in different scenes. Match specific regions, light conditions and materials.

The single-reference action pilot measured 0.519 mean luma and 0.163 dark share against 0.590 and 0.104 in its closest reference. The visual check traced the excessive dark area to the jacket and lower silhouette.

## Current ten-cover selection

The selected new artwork scores **65–88/100** for style. The strongest independent rating was 88 for the sword cover with the blue hair-shadow repaint. The origin-aware gate reviews ten eligible covers and accepts zero at the 100/100 threshold. [Selected reviews](reviews.json) · [All 31 trial reviews and control rechecks](trials.json)

## Close-up reference board experiments

| Condition | Scope | Style /100 |
| --- | --- | ---: |
| Sword study with a full reference | Substantial redraw | 81 |
| Same sword brief with a full reference and detail board | Substantial redraw | 85 |
| Sword study with a localized hair repaint | Retouch of the generated artwork | 88 |
| Profile layout with a detail board alone | New render | 82 |
| Seated layout with a detail board alone | New render | 81 |
| Tide study with a full reference and detail board | Source-preserving edit | 94 |

The blind comparison identified the two Tide trials based on short prompts as source-preserving edits. Their lighting patches, glove, folds and chains register with the supplied art. Their scores remain separate from the new-artwork selection. The selection's gate sets `originPolicy` to `new-artwork`.

The material board helped the sword study in the paired sample. In a subsequent blind review, broadening the violet torso reflection received 86 against the same reviewer's 84 for the hair repaint alone. Another reviewer gave that hair repaint 88. Record within-review comparisons and absolute scores separately.

Board-only profile and seated studies still have lower faces and different lower crops than their references. Adding diagonal chair structure improved the seated study's paired style score from 77 to 82. Its independent illustration quality was 89, so the selected seated study remains the version with a quality score of 91. [Exact trial prompts](board-experiments.json) · [Reference board recipes](boards)

## Run the benchmark

1. Crop out phone and player elements. The reusable study drafts look for numbered crops in the local `reference-inputs/` folder beside `drafts/`.
2. Adapt the [study drafts](drafts) or the [general cover example](../../skills/gpt-image-prompt-craft/examples/manga-cover.json). Compile and render with GPT Image.
3. Use `board` to assemble source crops and `verify` to locate differences and have an independent reviewer compare the render using the [review protocol](../../skills/gpt-image-prompt-craft/references/review.md).
4. Record each review and make one targeted correction. Supply a batch with `requested: 10`, `originPolicy: "new-artwork"` and one review per selected image to check the set against the acceptance gate.

From the repository root:

```shell
node skills/gpt-image-prompt-craft/scripts/craft.mjs gate benchmarks/cover-fidelity/reviews.json
```

The current registry exits 2 because the target remains unmet. [Per-axis evidence](reviews.json) · [Image measurements](measurements.json)

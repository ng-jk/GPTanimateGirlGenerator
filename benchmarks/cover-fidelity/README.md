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

Independent visual review scored the ten original compositions **65–84/100 for style**. The best original new composition was Épée at 84. The best separately tracked source-preserving edit was the seated study at 87. The 100/100 gate currently accepts zero covers.

Preserving the reference’s major value groups raised the two original studies from 76 to 84 and 65 to 81 in independent reviews. Local material retouches then scored 80 and 78. The reviewers still distinguish the contours, surface treatment and some page placement. [Selected reviews](reviews.json) · [All 21 trial reviews](trials.json)

## Run the benchmark

1. Crop out phone and player elements. The reusable study drafts look for numbered crops in the local `reference-inputs/` folder beside `drafts/`.
2. Adapt the [study drafts](drafts) or the [general cover example](../../skills/gpt-image-prompt-craft/examples/manga-cover.json). Compile and render with GPT Image.
3. Use `verify` to locate differences and have an independent reviewer compare the render using the [review protocol](../../skills/gpt-image-prompt-craft/references/review.md).
4. Record each review and make one targeted correction. Supply a batch with `requested: 10` and one review per selected image to check the set against the acceptance gate.

From the repository root:

```shell
node skills/gpt-image-prompt-craft/scripts/craft.mjs gate benchmarks/cover-fidelity/reviews.json
```

The current registry exits 2 because the target remains unmet. [Per-axis evidence](reviews.json) · [Image measurements](measurements.json)

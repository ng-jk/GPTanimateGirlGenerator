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

## Run the benchmark

1. Prepare a local folder of cropped references with phone and player elements removed.
2. Adapt the [cover draft](../../skills/gpt-image-prompt-craft/examples/manga-cover.json), compile it and render the prompt.
3. Use `verify` to locate differences and have an independent reviewer compare the render using the [review protocol](../../skills/gpt-image-prompt-craft/references/review.md).
4. Record each review and make one targeted correction. Supply a batch with `requested: 10` and one review per selected image to check the set against the acceptance gate.

From the repository root:

```shell
node skills/gpt-image-prompt-craft/scripts/craft.mjs gate benchmarks/cover-fidelity/reviews.json
```

The current registry exits 2 because the target remains unmet. [Per-axis evidence](reviews.json) · [Image measurements](measurements.json)

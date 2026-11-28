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

The ten selected new-artwork studies average **84.3/100** for style, with a range of **79–90/100**. The highest recorded score is 90 for the sword study after separate eye and blade refinements. The selected records report illustration quality from 90 to 94 and manga-cover type from 90 to 97. Rechecks include lower quality and type ratings for the throne redraw. The strict style gate reviews ten origin-eligible covers and accepts zero at 100/100. [Selected reviews](reviews.json)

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

## Placement guides and local finish comparisons

Placement guides encode silhouette, overlapping forms, cropping, and major value masses. Material boards provide independent evidence about the painting. All of the guides here were assembled from draft geometry.

| Blind pair or group | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Action figure | 76 | Draft placement guide plus paint board | 82 |
| Raised-arm leap | 77 | Placement plate plus paint board | 87 |
| Two-character interior | 79 | Placement plate plus paint board | 84 |
| Outstretched hand | 80 | Draft placement guide plus paint board | 84 |
| Blade crossover | 80 | Draft placement guide plus paint board | 84 |
| Floating compass | 72 | Paint board only | 86 |
| Floating compass | 72 | Placement plate plus paint board | 85 |
| Sword cover, face and steel | 88 | Quieter steel and smaller guard with the rounded eye paint retained | 90 |

The placement cue restored the pointing arm in the leap study and the gold chair and pale foreground diagonal in the two-person study. The compass study worked best with the board alone. An extra placement image can pull the result away from an already effective pose.

Local changes can also improve a specific dimension without becoming the chosen cover. In the matched review, adding the chain network to the action study raised the layout score by three points, with both illustration quality ratings at 88. Enlarging the blade study’s masthead raised its paired typography score from 12 to 18. The selected blade study retained the higher separately recorded overall result. A finer contour repaint scored 83 against the same reviewer’s 88 for the quieter sword control. [Placement and edit recipes](placement-experiments.json)

Control scores can vary across reviewers on the same PNG. Compare conditions within a blind group for the effect of a particular change. [56 trials and 29 blind rechecks](trials.json)

## Local paint and source-shape comparisons

| Blind comparison | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Sword crown | 85 | Hard indigo sleeve shadow across the hair | 88 |
| Sword crown and coat | 85 | Broad matte repaint | 81 |
| Sword lower prop | 84 | Deep-blue sheath and compact gold mount | 86 |
| Tide uniform | 78 | Rounded cobalt-to-cyan paint | 83 |
| Independently redrawn profile | 77 | Broader dark blue and turquoise coat tones | 84 |
| Independently redrawn throne | 76 | Large Latin serif masthead | 81 |

On the registered crown crop, the shadow edit moved the absolute mean-luma difference from 0.1089 to 0.0082 on a 0–1 scale. The reviewer still saw more uniform shadow edges and cleaner facial ink. These measurements explain what changed in the crop. The visual rating reflects the entire cover. [Crop recipe](regions/epee-paint.json) · [Measured deltas](region-measurements.json)

Multiple reviewers saw matching sequences of marks in the same-cover sword swatch trial, including the crown notch, yellow fringe chips and eyelid ink. They also flagged a distinctive book flourish and bookmark in the profile study and a hooked paint patch across the throne study's knee. This visual comparison supports possible source-specific adaptation. Exact pixel ancestry remains unverified. The profile and throne studies were redrawn using cross-cover material swatches and new forms. The Latin title improved the throne style comparison by five points and earned 89 for illustration. The selected throne version uses the earlier independently drawn variant, which earned 92 illustration and 92 cover type in one review and 89 and 87 in a recheck. [Exact prompts and attachment roles](regional-experiments.json)

## Run the benchmark

1. Crop out phone and player elements. The reusable study drafts look for numbered crops in the local `reference-inputs/` folder beside `drafts/`.
2. Adapt the [study drafts](drafts) or the [general cover example](../../skills/gpt-image-prompt-craft/examples/manga-cover.json). Compile and render with GPT Image.
3. Use `board` to assemble source crops, `plate` to make a placement attachment, and `verify` or `regions` to locate differences. Have an independent reviewer compare the render using the [review protocol](../../skills/gpt-image-prompt-craft/references/review.md).
4. Record each review and make one targeted correction. Supply a batch with `requested: 10`, `originPolicy: "new-artwork"` and one review per selected image to check the set against the acceptance gate.

From the repository root:

```shell
node skills/gpt-image-prompt-craft/scripts/craft.mjs gate benchmarks/cover-fidelity/reviews.json
```

The current registry exits 2 because the target remains unmet. [Per-axis evidence](reviews.json) · [Image measurements](measurements.json)

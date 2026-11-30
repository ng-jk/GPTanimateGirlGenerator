# Visual review and revision

Use this protocol when a user requests a numerical visual match, especially a strict 100/100 threshold. Record the comparison before looking at prompt versions or earlier scores. A clean visual reviewer gets the references, candidate and rubric. Provide the intended differences, such as new lettering and original characters.

## Prepare a blind comparison

```shell
node scripts/craft.mjs blind reference.png baseline.png variant.png --out review-round --regions examples/matched-regions.json
```

Use a new directory and two to four candidate images. A four-candidate pack can show an incumbent and three alternatives together. The command randomly assigns candidate letters and prepares an overview and full-size labeled PNGs with the source metadata removed. Give the reviewer only the `review` folder and the rubric below. Keep `private-key.json` and the generated prompts with the person recording the experiment. Open the key after the reviewer returns all scores and corrections. When using an agent, start it without the earlier creative discussion or results.

For several reviewers, add `--packs 3` to create three numbered folders under the output directory. The command starts with one random order and rotates the letters between folders. With three candidates, each candidate appears once in each of the three slots. Additional folders repeat the rotation, and the image bytes and region definitions stay consistent across folders. Give each reviewer only their assigned `reviewer-N/review` folder. Use the corresponding key when resolving that review.

The optional `--regions` file accepts the same `reference` and `candidate` boxes as `regions`. A single `candidate` box applies to every variant. For `blind`, when framing or pose changes, replace that field with a `candidates` array containing one normalized box for each candidate in command-line order. The boxes follow the images when the letters are randomized. The reviewer sees only the resulting crops and neutral letters.

```json
{
  "regions": [
    {
      "label": "Eye and cheek drawing",
      "reference": [0.40, 0.33, 0.28, 0.14],
      "candidates": [[0.38, 0.35, 0.27, 0.15], [0.46, 0.29, 0.25, 0.14]]
    }
  ]
}
```

## Compare twice

- At roughly 180–240 px width, compare framing, silhouette, negative space, major value grouping, overlapping text and figure scale. For a series, compare across the composition families in the source collection.
- At equal scale in rendered detail, compare at least face or anatomy, one material, and how highlights and edges were drawn. Inspect an area of text or graphic layout when it matters. Controls captured by a source screenshot sit outside the artwork.
- Use a measurement sheet to locate likely differences. Comparing a crop with another crop from a different position can produce a useful finding only when both show the same material, gesture, or design problem. Run the visual check before deciding which phrase to repair.

## Score five evidence-backed axes

Rate each axis from 0 to 20. Use 20 only when no distinguishing style difference remains on that axis at either inspection scale. Use 17–19 for close but visible differences, 13–16 for material differences, and lower scores for clearly different treatment.

| Axis | What to compare |
| --- | --- |
| layout | Camera and crop, silhouette, proportions, visual hierarchy, depth, and white or quiet space |
| values | Locations of light and dark, amount of midtone and chroma, distribution of reflected color |
| drawing | Line economy, outline thickness and taper, shapes for faces, eyes, hands and other anatomy |
| material | Hard and soft boundaries, breadth and character of paint strokes, distribution of sheen and ornament |
| typography | Scale, visual mass and positioning of type and repeated graphic elements. For a wordless subject, compare equivalent meaningful graphic shapes and hierarchy. |

Quality covers visible technical execution. Type covers whether it is the requested medium and deliverable. Record both out of 100 with visual justification. They cannot rescue the style score. The strict gate requires 100 style, 90 quality, and 90 type. In the JSON use `method: "independent-visual"`, a named reviewer, candidate ID, a reference ID list, `scales: {thumbnail:true, detail:true}`, the five `axes` entries with `score` and `evidence`, and separate `quality` and `type` entries in the same format. A failed style score also needs `nextCorrection`.

## Resolve blind scores to verified originals

Complete the letter scores before opening the key. Set `reviewer` to the reviewer ID, `reference` to the reference ID, and `scales` to the two views they inspected. Put one object in `scores` per candidate letter. Each uses the five `axes`, `quality`, `type`, and `nextCorrection` fields above. Add `origin` and `variant` from your run records after scoring when you need them for the gate or ledger.

```shell
node scripts/craft.mjs unblind review-round/private-key.json examples/blind-scores.json --out review-group.json
```

`unblind` checks the SHA-256 digests of the source and each original used to prepare the pack. It substitutes the filename for each letter and produces one review array for `paired`. It requires a key written by a version of `blind` that records digests. Keep the original files where the key recorded them until the scores are resolved.

## Compare independent scores against the same cover

When reviewers use different parts of the scoring range, include the current candidate in each pack. After unblinding, save its candidate ID under `anchor` in a JSON object. Set `groups` to an array of review arrays, one per fresh reviewer. Each review uses the format above. All reviews within a group have the same reviewer name, and each group uses the same reference list and includes the anchor.

```shell
node scripts/craft.mjs paired blind-groups.json --out comparison.json
```

For each contender, the report counts style wins, ties and losses among packs that included it. It also summarizes its absolute scores and the style difference against the anchor from the same reviewer. When the records carry digests, `paired` checks that repeat appearances use the same image bytes. Use the differences to decide which revision to retest. Keep the actual review records for acceptance. The strict `gate` still uses an individual eligible review per selected image.

## Track the origin of a render

When a batch requires new art, use `"originPolicy": "new-artwork"` in the gate file. Have the independent reviewer classify the result as `new-render`, `generated-retouch`, or `source-retouch` in each review's `origin` field. A retouch of a generated illustration can count. A result that holds the source artwork's contours, folds, lighting shapes and incidental detail with small swaps belongs in the source-retouch group. Its numerical rating remains useful evidence about edit fidelity. The batch gate reports scope eligibility separately from score.

## Make one repair and rerun

Name the defect, the smallest area that demonstrates it, and which decision caused it. Amend one text slot via `apply` or specify a local target in edit mode. Keep comparison conditions stable. For a whole-composition mismatch, compare a separately tracked layout revision. For a series, test distinct composition families before spending attempts on the full batch. Repeat with fresh assessment as necessary. If a test falls short, retain its actual score and next correction.

`probe` and `verify` sample oriented images in sRGB at 640 pixels on the long side. Alpha is viewed over white. Values are approximate displayed-image luma. Dark and midtone cutoffs are 0.15 and 0.75. Near-white tests both luma and chroma, and edge counts use adjacent samples. The 6×6 map visualizes position-wise brightness differences against the median across supplied references. Use `--region` for the candidate and repeat `--ref-region` once per reference when the matching detail lies elsewhere in the frame. These are diagnostics and cannot certify a style score.

### Measure matched regions

Use `regions` to repeat up to four named detail comparisons in one run. Give each pair separate normalized `[left, top, width, height]` boxes so the crops show comparable forms or materials. The optional sheet places the source on the left and the render on the right. Read shifts in luma, saturation and edge counts alongside the actual paint. A higher edge count can come from finer drawing, new ornament, or a crop whose margins cut through another detail.

```shell
node scripts/craft.mjs regions render.png reference.png examples/matched-regions.json --sheet details.png --out details.json
```

Replace the boxes in the [matched region example](../examples/matched-regions.json) before using it. Reuse a candidate box across revisions only while the underlying drawing remains registered.

For a curved or angled material, add both `referencePolygon` and `candidatePolygon` to the detail pair. Each is a list of at least three normalized `[x, y]` points within its own crop. The points `[[0.12,0.18],[0.81,0.24],[0.66,0.75],[0.29,0.88]]` trace a slanted panel. Inset the points from the material boundary to keep paper and neighboring shapes out of the sample. The report shows the selected pixel and edge counts. The contact sheet and blind pack keep the full rectangular crops so the reviewer can see the surrounding art.

For a paint edit that changes warm rose to a cooler blue while keeping the geometry in place, inspect `meanBlueMinusRed` alongside luma. It averages the blue channel minus the red channel on a scale from −1 to 1. A positive value means more blue than red on average in that crop. Pale neutral areas dilute the reading. Compare the same material plane at a similar scale and confirm the shape of the reflection visually.

## Check what a local edit preserved

Compare the original generated image and the edited image at the same framing. Repeat `--edit-region` for rectangular paint areas and `--edit-polygon` for angled or curved areas. The command combines them into one edit area. A polygon file is a JSON array of at least three normalized `[x,y]` points on the full image, using the same format as `markup`. Add `--protect-polygon` for each detail to inspect on its own, such as a dark joint, a hand contact, or a small imprint. The separate reading includes even the parts of that detail inside the edit area.

```shell
node scripts/craft.mjs drift original.png repaint.png --edit-region 0.7,0.7,0.3,0.29 --out drift.json
node scripts/craft.mjs drift original.png repaint.png --edit-polygon paint.json --protect-polygon seam.json --out drift.json
```

The command compares sRGB samples at 640 pixels on the long side and requires the input aspect ratios to agree within 2%. It reports the mean absolute RGB channel change on a 0–1 scale and counts samples where any channel moved by at least 24 out of 255. The 6×6 outside grid helps identify which areas to inspect at full size. Use `--max-protected-change PERCENT` to exit 2 when the overall outside area or any explicitly protected detail exceeds the supplied percentage. The report is still written and includes the guard result. Inspect the full-size images to judge drawing, finish, and style.

For an ink-to-color pass, `edges` measures how often a strong horizontal or vertical luminance transition has a same-direction neighbor within two sampled pixels in the other image. It measures from before to after and from after to before. An area with no strong edges reports a null share. Use `--region` to keep large text or white fields outside a cloth or anatomy check. Edge matches measure approximate positions, including borders between paint planes. Use a visual comparison to determine what produced a change.

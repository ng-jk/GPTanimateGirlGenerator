# Placement guides

Use a guide when a model changes the camera, moves a hand to the wrong side, crowds the faces, or drops a large shadow mass. It gives the image model the intended overlap and crop at a glance. A material board can describe how to draw the surfaces inside that composition.

1. Give the relevant draft layout regions a `guide` object with `fill` as six-digit hex. A rectangle is the default. Set `shape: "ellipse"` for an oval or `shape: "polygon"` and `points` for a closed silhouette. Polygon points are local normalized `[x,y]` coordinates within the layer's box. Keep each box close to the shape so the compiled prompt gives useful bounds. Mark several regions to show body and prop masses or strong negative space. The `z` order controls occlusion.
2. A text region with a guide fill draws its exact text in the same place with a schematic font. Spell out final typography in the draft. For example, its real graphic weight may be much broader than the placeholder.
3. Run `plate` and inspect the result at thumbnail size. Keep outlines sparse. The model reads a painted illustration most clearly when each attachment has one job. Include the guide as a `layout` reference and the selected crop board as a separate `finish` reference when useful.
4. Describe the guide as primitive color blocks and the requested result as one complete illustrated image. Check each important overlap, shape and margin after rendering. If a guide reshapes a correct pose or makes highlights too geometric, compare a board-only render from the same brief.

## Guides for local repainting

When one overlap or plane is difficult to place in words, draw only those shapes on the guide. Use the same orientation and canvas proportions as the edit target so the marks can be read at the intended position. Attach the original generated artwork first and the guide second. State which marks set position and which original features to preserve. Tell GPT Image to leave the target artwork alone where the guide is white.

Run a prose-only edit on the same target before adding a guide to a soft-material correction. A flat guide can place a highlight accurately and leave polygon edges visible in the result. For a softly painted fold, name the direction and extent of the light, where a crease holds its edge, and where the light blends into the fabric. For layered hair, a short gap that shows the background is a clearer depth cue than a dark stroke painted across a single mass.

Compare the full result to the original after either edit. Use `drift` with the planned region or union of regions, then inspect the protected area and the changed details. A tightly localized edit can still weaken the painted finish.

## Open paths for gesture and depth

Use a `polyline` guide for a cuff direction, drape edge, chain route or other open gesture. Use two or more local normalized points. For this shape `fill` supplies the stroke color and `strokeWidth` is a fraction of the shorter edge of the region. For example, `{"shape":"polyline","fill":"#778CA6","strokeWidth":0.025,"points":[[0,0.3],[0.36,0.7],[0.72,0.9],[1,0.55]]}` leaves the areas on both sides of the line clear. Place one path behind the figure and another in front with `z` when their overlaps differ. Describe what the corresponding thin lines should become in the final image.

## Hands at the trim

Use a few separate polygons for the wrist, palm, leading fingers and any curled fingers that overlap them. Show shapes in their actual positions on the full canvas and leave blank areas around them. For a foreshortened hand, vary finger length and bend, and give each visible nail plane its own angle. State those same geometric constraints in the edit draft so the prose control still has the full request.

Compile the control with `--without-reference` and compare both outputs. A guide helped the two-direction glove by showing which tips protrude and which knuckles overlap. Prose gave a more natural oblique palm and unequal finger bends in other tests. Check the returned aspect ratio first. If it changed materially, assess the cover framing visually before trying a pixel comparison.

## Portrait and hair overlap with display type

For a close portrait, mark the new crown, face and visible neck with three flat shapes. Draw the neck behind the jaw. For wind-swept hair, mark just the two outer masses and extend each one where it crosses the trim. Use a transparent full-size plate so the rest of the cover stays available from the edit target.

In `change`, name which shape appears in front of the type, where it crosses a letter edge, and how the jaw remains connected to the original collar. Keep the same directions in the text-only control. Check the overlap in the full cover as well as the head crop. In matched trials the guide improved the crown-to-title overlap and the direction of cropped tails. The tail redraw still needed a finish review because the new shapes could carry polished highlights.

## Two bent limbs at the page edge

Describe each complete route from hip to knee to heel in `change`. Give each knee a distinct height and direction. State which parts cross the trim, where the returning shin reappears, and where a narrow strip of background separates the forms. When retouching a printed cover, add the face, upper pose, type, and existing overlaps to `preserve`.

Use two open paths to show the routes through the joints. Use filled shapes when the model needs the width of a boot or the overlap order of a hem and thigh. Keep the complete pose instructions in the text-only control. In a matched airborne-cover test, all three approaches restored both legs. The text-only version had the most consistent illustration finish, while the filled guide placed a pale returning heel closer to its intended location. Check whether each bend can be traced at thumbnail size, then inspect the heel, knee crease and hem contact at full size.

## Placement proofs for cover type

Use a proof when oversized type needs to crop or interleave with a subject, or when credits must move onto a painted surface. Put the text in two or three distinct regions and show just the nearby art shape that controls occlusion. Use `z` to place type behind hair or in front of cloth. Give the exact wording, desired font weight and where the foreground interrupts the letters in the edit draft. The proof font is a placeholder.

For a single word that intentionally runs through the page trim, give its text region the full page width and set `guide.widthScale` above 1. The preview stretches the line horizontally around its alignment anchor. Use `guide.heightScale` to change glyph height around the baseline. The region clips any overhang. Inspect the crop and describe the amount of bleed in the prompt. Set `guide.font` to `sans-serif` for a publisher imprint or use the default serif for a masthead. Set `guide.bold` for heavier ink.

Set `guide.tracking` in em to show a tighter or more open letter spacing, from −0.25 to 0.5. Use `guide.outline` with a six-digit `color` and `width` in em, greater than zero and at most 0.25, to show a light keyline around dark text over artwork. Add the same visual instruction to the draft's text region description when generating the cover. These settings control the local proof. GPT Image reads the proof as an attachment.

Inspect the entire cover after moving the text. For on-art credits, check that the original copy was removed, each rule groups the right lines, and any pale halo is thin enough to reveal the fabric under it. Use the prose control to check whether the proof pushed the model toward its placeholder font or excessive backing.

```shell
node scripts/craft.mjs plate examples/placement-cover.json --out placement.png
```

Use `layout` for labeled boundaries and `plate` for an uncluttered attachment. Guides originate in the draft's geometry.

Add `--transparent` to export the authored marks on a clear PNG layer. The layer keeps the canvas size and any explicit guide fills, including white marks. This is useful when placing a proof over artwork in a graphics editor. For testing a transparent proof as a GPT Image attachment, compare it with a white-ground proof and a text-only control.

When a volume badge sits below an oversized masthead, specify the bottom of the nearest letter, the top of the badge, and the strip of paper between them. Check the gap at thumbnail size, where two dark shapes can merge visually. If the enlarged title touches the badge, use that render as the target for a local edit to the badge and nearby letter tip. Compare the follow-up with the original enlargement for overall finish and lettering.

```shell
node scripts/craft.mjs plate examples/placement-cover.json --full-size --transparent --out placement-overlay.png
```

## Check the paper shape

Add `--full-size` to `plate` to export a positioning attachment at the draft's exact pixel dimensions. The default plate has a long edge of at most 1400 pixels. Both commands draw the same authored shapes.

```shell
node scripts/craft.mjs plate examples/placement-cover.json --full-size --out paper.png
node scripts/craft.mjs frame examples/placement-cover.json render.png --tolerance 2
```

`frame` reports the oriented render size, signed change in width-to-height ratio, and whether the ratio is within the requested percentage. The default tolerance is 2%. Use 0 for an exact ratio. Read `exactPixels` when the output must also match the design resolution. A ratio mismatch exits 2 so a local workflow can send the render back for another attempt. Review the page and subject proportions visually after checking the ratio.

For full-bleed artwork, add `--check-bleed`. Look at `edgeBands` for straight near-white or near-black strips that run the length of a side and end at a visible change into the art. Each finding includes the side, thickness in pixels, and percentage of that dimension. A finding exits 2 even if the paper ratio matches. Inspect each flagged edge before revising the prompt. The check covers near-neutral strips and can also flag intentional borders.

## Refit an existing portrait

Use the wider or narrower render as the edit target and set the intended canvas in the draft. State the exact width-to-height ratio in the requested edit as well. Say which dimension or content you want to keep fixed, where printed elements must fit, and which drawings must continue to the trim. An optional second image with the right proportions can guide the margins. Give that attachment the `layout` role and limit its authority to the paper shape. Test the same edit without it when it could shift the subject or lettering.

Copy the [portrait refit example](../examples/portrait-refit.json) and replace the image paths and ratio with those for your cover.

```shell
node scripts/craft.mjs compile examples/portrait-refit.json --target codex --compact-edit
node scripts/craft.mjs compile examples/portrait-refit.json --target codex --compact-edit --without-reference format
node scripts/craft.mjs frame examples/portrait-refit.json refitted.png --check-bleed
```

A refit can recover the paper shape while changing a reflection or moving print near the trim. Inspect the image at cover size and check every edge contact and small wordmark. When the input and output have different aspect ratios, use matched detail regions in each image for visual comparison.

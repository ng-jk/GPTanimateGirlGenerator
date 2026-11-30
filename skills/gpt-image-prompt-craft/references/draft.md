# Draft contract

| Field | What to write |
| --- | --- |
| `mode`, `brief`, `focal` | Choose `generate` or `edit`. Describe the output and name the first visual read. |
| `canvas.width`, `canvas.height` | Integer design dimensions. Keep a single aspect ratio during an experiment. |
| `decisions.moment` | An observable instant with a gesture, bearing and expression, or the defining stillness. |
| `decisions.values` | The main light, middle and dark masses and how much space they occupy. |
| `decisions.light` | Source direction, selected points of contact and where the light stops. |
| `decisions.space` | Camera, crop, subject size, foreground, far plane and occlusions. |
| `decisions.color` | Dominant hue, secondary field, accent, and where each belongs. |
| `decisions.material` | What happens at the surface, including how hard a reflected edge or shadow is. |
| `decisions.finish` | Ink, paint, grain, retouching and the details that stay recessive. |
| `references` | Ordered list of `{id,file,role,use}`. Role is `style`, `layout`, `subject`, `finish`, `target`, or `insert`. Scope each attachment to observable properties. Paths can be absolute or relative to the draft. |
| `layout` | Optional `{id,kind,box,z,description,text?,align?,within?,guide?}` entries. Kinds are `subject`, `object`, `text`, `panel`, and `background`. |
| `palette` | Optional `{hex,use}` samples. Assign each swatch to a shape or material. |
| `change`, `preserve`, `exclude` | Arrays of concrete visible properties. In an edit both change and preserve are required and the sole `target` must be the first input. |

## Layout and model dialect

Coordinates are normalized `[left, top, width, height]` measured from the top left. z increases toward the viewer. Tie values represent the same approximate depth. A non-panel region can use `within` to name its panel and must fit inside it. Put the exact spelling, line breaks, and punctuation in `text` on lettering entries. Set `align` to `left`, `center` or `right` to express alignment. The preview centers text by default and shows scale and placement using a generic serif. Describe desired coverage or layering in prose too. A rectangle shows an extent, while the brief explains the silhouette. Optional `guide` fields draw flat color regions for the [placement attachment](placement.md).

Run `layout` and inspect the preview. The optional source overlay should share the same aspect ratio as the draft. Cross-check each text region and visible intersection. In the compiled prompt, GPT Image receives natural-language descriptions and percentages. Providers can return dimensions that differ from the design canvas. The API compiler requests an exact GPT Image 2 size when supported and uses automatic sizing otherwise. MOSS centered coordinates, its 16px placement grid, model-specific flags and tag rules are outside this contract.

For API edits starting from an existing raster with uneven dimensions, use `compile draft.json --target api --fit-canvas`. This selects a neighboring GPT Image 2 size on the API's 16-pixel grid and sets it in both the request and prompt. The ratio can change by up to 2%. If no nearby supported size meets that limit, choose a supported design canvas. Check both returned dimensions before running `drift`. [GPT Image sizing rules](https://developers.openai.com/api/docs/guides/image-generation#size-and-quality-options)

## Guide a local API edit with a mask

Use `mask` to mark edit areas on the first input image. The command writes a PNG with transparent edit areas and opaque surroundings, at the target's oriented pixel dimensions. `compile --target api --mask` checks the PNG and includes it under the `mask` multipart field. The target image stays first and optional references follow it.

```shell
node scripts/craft.mjs mask artwork.png --edit-region 0.2,0.3,0.4,0.14 --out sleeve-mask.png
node scripts/craft.mjs compile edit-draft.json --target api --mask sleeve-mask.png --out sleeve-request.json
```

For an irregular edit area, save an array of normalized `[x,y]` points in a JSON file. Start at the top left of the image with `[0,0]` and use `[1,1]` for the opposite corner. The points `[[0.34,0.54],[0.5,0.56],[0.49,0.62],[0.37,0.61]]` describe a four-sided paint patch. Repeat `--edit-polygon` or `--edit-region` to combine shapes.

```shell
node scripts/craft.mjs mask artwork.png --edit-polygon highlight.json --out highlight-mask.png
node scripts/craft.mjs mask artwork.png --edit-polygon highlight.json --guide --out highlight-guide.png
```

The optional `--guide` output is opaque, with white over the requested edit area and black elsewhere. Inspect it beside the target. You can also attach it as a visual aid in Codex or ChatGPT and describe its limited role. Use the transparent output for the API `mask` argument. Compare both trim and protected art after generation.

Use the manifest in your Image API client and send each listed file as multipart data. GPT Image uses the mask as editing guidance. Compare the result with the target to verify preserved artwork. If you also fit the output canvas, the mask dimensions still follow the input image. [OpenAI Image API edit reference](https://developers.openai.com/api/reference/resources/images/methods/edit)

## Guide a local API edit with markup

Use markup when a circle, line, or sketch can locate a change more precisely than prose. Keep the original image as the first attachment. Draw the annotations on a separate transparent PNG with the same dimensions as that image after orientation. State what each mark locates and describe the surrounding details the model should preserve. Use GPT Image 2.5 or 2.6 Sunburst or Flare and send one edit guide per request. [OpenAI markup guide](https://developers.openai.com/api/docs/guides/image-generation#guide-an-edit-with-markup)

The `markup` command traces an outline from normalized coordinates and leaves its interior transparent. Pass repeatable `--edit-region` or `--edit-polygon` arguments and optionally set `--color` to a six-digit hex value. You can also draw the overlay yourself.

```shell
node scripts/craft.mjs markup artwork.png --edit-region .2,.3,.4,.14 --out sleeve-overlay.png
node scripts/craft.mjs compile edit-draft.json --target api --model gpt-image-2.6-flare --markup sleeve-overlay.png --out sleeve-request.json
```

The manifest adds the overlay under `markup`. The first image and any subsequent reference images retain their attachment order. The CLI checks the overlay's alpha channel, image dimensions, and file size before writing the manifest.

## Reference-led reverse engineering

1. Identify actual artwork bounds before measuring. Exclude status bars, watermarks, player controls and unrelated attachments from references. Keep an intact private source copy if needed.
2. Use a small representative sample and label which property each image controls. Read the silhouette and placement at thumbnail size. Inspect two details at full size, such as face and textile. Label uncertain visual observations as uncertain.
3. Use `probe` on the full crop and meaningful patches. Quantify white space, midtone area, dominant swatches, and edge concentration where these matter. Recheck which shapes produce the values. A similar histogram can come from a different layout or different art.
4. Translate facts into directions. For example, keep the title roughly one quarter of page height, leave the lower-left area open for a two-tier credit, put the bright band only on the outside fold, or reserve glossy gold for a single foreground accent. Keep sample-specific numbers local to that study.
5. Use `verify` on a render. If the gap is widespread, inspect camera and value structure first. When the structure holds, make one correction with the affected region, slot and evidence.

## Testing optional references

Compile an edit draft twice to see what a finish attachment contributes. Put the full edit target first, set the additional image's role to `finish`, and give it an ID such as `paint`. Put image-specific instructions in each reference's `use` field so they follow the attachment when the compiler renumbers the list. Keep camera, paint and preservation directions the same across both runs.

```shell
node scripts/craft.mjs compile draft.json --target codex --out with-paint.json
node scripts/craft.mjs compile draft.json --target codex --without-reference paint --out control.json
```

The control omits the reference and its instruction, and keeps the remaining attachments in order. Run both prompts and send the outputs in a shuffled order for visual comparison. Compare the result against the generated target as well as the style reference, especially where a full-page attachment contains its own face, lettering or composition.

Repeat `--without-reference` to remove several optional inputs from the same draft. With an ink board and a paint board, compile four conditions with both boards, each alone, and neither. Keep the common brief and change list identical. Run the variants against the same target so each comparison can trace which visible changes accompanied each attachment. Keep the edit target in every condition.

```shell
node scripts/craft.mjs compile draft.json --target codex --without-reference ink --without-reference paint --out target-only.json
```

## Compile a reference experiment

Use one draft and a matrix to compare several reference treatments. In each variant, `without` removes optional references by ID. `files` replaces the file for an existing reference ID while retaining its role, instruction and position. Set `baseline` to the variant you want as the comparison point. All file paths resolve from the draft directory, including replacements named in the matrix. [Example matrix](../examples/reference-experiment.json)

```shell
node scripts/craft.mjs experiment examples/local-cover-edit.json examples/reference-experiment.json --target codex --compact-edit --out comparison.json
```

The output gives each variant its normal `compile` payload, the resolved attachment order, and the reference IDs added, removed, or assigned a different file path relative to the baseline. Set the image paths in the example before rendering. A file replacement preserves the prompt exactly when the included IDs stay the same. An omission also removes its reference instruction and renumbers the remaining attachments. Render each condition separately and compare the images in blind review using the same source and one shared comparison cover. [Blind review](review.md)

For an edit draft, a variant may provide a non-empty `change` list to replace the draft's edit instructions. Omit `files` and `without` to hold the inputs fixed while testing wording. The report adds `changes.instructions` with `before` and `after` lists when the instructions differ from the named baseline. The brief, preservation directions and other draft fields carry through. [Edit wording matrix](../examples/edit-wording-experiment.json)

Use `order` to list all retained reference IDs in the sequence you want to test. An edit still requires the target first. The compiler renumbers attachments and their prompt instructions together. It adds `changes.order` when references present in both versions move relative to each other. Each reference keeps its existing role and usage text. Use reference roles or visual descriptions in your own prose so that its meaning stays the same after reordering.

## Compact prompts for local edits

Use `--compact-edit` with an edit draft when the current image already has the pose, composition and typography you want. The short prompt leads with the width-to-height ratio and includes the brief, `change`, `preserve`, ordered references, and any layout, palette and exclusions. Use a full compile to include the focal read and all seven decisions. Carry any visual direction essential to the compact prompt into `change` or `preserve`. For a prepared insert, describe its position and name the details it should supply in the reference's `use` field.

```shell
node scripts/craft.mjs compile examples/local-cover-edit.json --target codex --compact-edit
node scripts/craft.mjs compile examples/local-cover-edit.json --target codex --compact-edit --without-reference sleeve-detail
```

Set the example's image paths before running GPT Image. If size is the main concern, run `frame` after rendering and measure drift against the target when the proportions agree. When compiling for the Image API with `--fit-canvas`, the prompt uses the fitted ratio and the request carries the fitted pixel size. [Local edit draft](../examples/local-cover-edit.json) · [Trim checks](placement.md#check-the-paper-shape)

For an API comparison at a higher quality setting, compile with a supported Sunburst or Flare model. The manifest records both the model and quality. [Model quality options](https://developers.openai.com/api/docs/guides/image-generation#size-and-quality-options)

```shell
node scripts/craft.mjs compile examples/local-cover-edit.json --target api --model gpt-image-2.6-sunburst --quality max --fit-canvas
```

## Keeping a face through a pose edit

Start with the full generated artwork as the first image and sole `target`. State the new face location, scale, gaze and relationship to nearby shapes in `change`. Put the distinguishing facial features that should carry through in `preserve`.

If the face keeps changing, use `crop` on that same generated artwork. Frame the eyes, face contour and a little hair. Attach the crop as a second image with role `subject`. In its `use`, limit it to the face details and say that the full target and written position still determine page framing, size and overlap. Trim neighboring faces and unrelated props out of that crop wherever possible.

```shell
node scripts/craft.mjs crop original-cover.png --region 0.29,0.075,0.39,0.225 --out detail
```

These region coordinates describe one cover. Measure them for each new target. Try the same edit once with the full target alone and once with the crop. Check both face continuity and the requested pose, since a closer face can come with a less successful silhouette or gesture.

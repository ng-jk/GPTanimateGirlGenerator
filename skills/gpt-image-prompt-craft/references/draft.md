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

## Reference-led reverse engineering

1. Identify actual artwork bounds before measuring. Exclude status bars, watermarks, player controls and unrelated attachments from references. Keep an intact private source copy if needed.
2. Use a small representative sample and label which property each image controls. Read the silhouette and placement at thumbnail size. Inspect two details at full size, such as face and textile. Label uncertain visual observations as uncertain.
3. Use `probe` on the full crop and meaningful patches. Quantify white space, midtone area, dominant swatches, and edge concentration where these matter. Recheck which shapes produce the values. A similar histogram can come from a different layout or different art.
4. Translate facts into directions. For example, keep the title roughly one quarter of page height, leave the lower-left area open for a two-tier credit, put the bright band only on the outside fold, or reserve glossy gold for a single foreground accent. Keep sample-specific numbers local to that study.
5. Use `verify` on a render. If the gap is widespread, inspect camera and value structure first. When the structure holds, make one correction with the affected region, slot and evidence.

## Keeping a face through a pose edit

Start with the full generated artwork as the first image and sole `target`. State the new face location, scale, gaze and relationship to nearby shapes in `change`. Put the distinguishing facial features that should carry through in `preserve`.

If the face keeps changing, use `crop` on that same generated artwork. Frame the eyes, face contour and a little hair. Attach the crop as a second image with role `subject`. In its `use`, limit it to the face details and say that the full target and written position still determine page framing, size and overlap. Trim neighboring faces and unrelated props out of that crop wherever possible.

```shell
node scripts/craft.mjs crop original-cover.png --region 0.29,0.075,0.39,0.225 --out detail
```

These region coordinates describe one cover. Measure them for each new target. Try the same edit once with the full target alone and once with the crop. Check both face continuity and the requested pose, since a closer face can come with a less successful silhouette or gesture.

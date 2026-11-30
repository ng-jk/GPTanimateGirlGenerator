# Edit a finished cover in place

Use this workflow when the desired output is an alternate design that retains the supplied cover’s illustration, page proportions and editorial layout. Enter the first image as `target` in an edit draft. For a separately drawn cover, use a generation draft with the supplied cover in the `style` role.

At full size, mark the title and portrait intersections, printed disc, credit stack and imprint. Count the visible characters in each line and measure where each line touches the trim. Record lettering from the source as visual content. Follow the user’s requested wording in the new draft.

In `change`, give the literal replacement lines, case, relative type size, colors and character spacing. Describe the contour of the big type as well as its font family. For example, set a high-contrast lowercase display serif with tall ascenders touching the top trim, broad rounded counters, a cropped first letter and hair passing in front of the middle letters. Describe the red line’s brush edges, and keep the centered role labels and short rules of the lower credits.

If two wordmarks share letters, specify the shapes that can stay in place. Describe the remaining letter’s weight, height, crop and overlap. Try one prompt that resets the full wordmark and one that retains shared glyphs. Keep the character and trim directions identical. Check the visible replacement characters and volume number on the returned cover before comparing its style.

When the lettering is already correct, try an edit limited to the print treatment. Keep the same glyphs, counters, baselines, and occlusion by the illustration. Name the letter interiors that need a solid ink fill and the existing colored marks that need more weight. Describe a small mark’s size relative to a neighboring letter. Use one close crop for the headline, one for the imprint, and one for any related overlap with the figure. Review finish on the whole cover, since a clearer print hierarchy can still leave the illustration below its finish target. [Print ink example](../examples/print-ink-edit.json)

If the character changes, name the individual paint shapes or features to adjust. Keep the nearby contour weight, highlight pattern and material continuity in `preserve`. A change to a small fringe or accessory gives the model fewer painted intersections to redraw than replacing the full head. If the intended change reaches the silhouette, write where the new edge meets the trim and the visible shapes behind it.

For a prop variation with the same print design, retain the existing lettering, crop, pose and surrounding artwork. Give the new prop a shape, scale and point of contact. Describe how the adjoining light and ink carry onto it. Keep the number and publisher mark if they belong on the requested version. Review the prop close up and compare the outer paint and all four edges before selecting the result.

When a follow-up correction changes paint that was already close, try the same correction from the supplied cover and from the last edit. Compare each result with its own immediate target and with the supplied artwork. This reveals whether small changes are accumulating between passes. Include the previous version in each blind comparison.

To match a material already in the cover, name one nearby surface and the observable behavior to carry over, such as the length of its bronze reflection or how its edge fades into leather. If an edit is meant to retain an outline, inspect the new mark and the whole silhouette separately.

For a color alternative, name the existing paint area and the hue to substitute. State which dark and light shapes, brush edges, lines and directional reflections stay in place. Compare the resulting values and contours with the original at full size. A matching outline can still contain a flatter or brighter paint treatment.

Treat interface marks from a source capture as their own edit. Specify the underlying paper, ink or color that continues through the mark. Inspect the cleaned area and recheck full-cover framing and paint before adopting the result.

Run the draft and check the entire trim, then inspect the targeted details and one painted area outside the planned changes. On a full-bleed cover, `frame --check-bleed` can flag neutral strips introduced by an edit. `drift` compares aligned differences inside and outside the supplied rectangles. `edges` can show whether protected boundaries moved. Skip aligned measurements when the returned aspect ratio differs by more than 2%. For API editing, an optional mask can mark the permitted regions. [Mask usage](draft.md#guide-a-local-api-edit-with-a-mask)

Record work generated from the supplied illustration as `source-retouch` in visual reviews. Give every version a fresh blind comparison against the reference. Check the lettering and image finish at the same time, because matching old paint closely can leave a mismatched face or new type that breaks the original overlap. [Review protocol](review.md)

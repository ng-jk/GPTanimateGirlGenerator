# Placement guides

Use a guide when a model changes the camera, moves a hand to the wrong side, crowds the faces, or drops a large shadow mass. It gives the image model the intended overlap and crop at a glance. A material board can describe how to draw the surfaces inside that composition.

1. Give the relevant draft layout regions a `guide` object with `fill` as six-digit hex. A rectangle is the default. Set `shape: "ellipse"` for an oval or `shape: "polygon"` and `points` for a closed silhouette. Polygon points are local normalized `[x,y]` coordinates within the layer's box. Mark several regions to show body and prop masses or strong negative space. The `z` order controls occlusion.
2. A text region with a guide fill draws its exact text in the same place with a schematic font. Spell out final typography in the draft. For example, its real graphic weight may be much broader than the placeholder.
3. Run `plate` and inspect the result at thumbnail size. Keep outlines sparse. The model reads a painted illustration most clearly when each attachment has one job. Include the guide as a `layout` reference and the selected crop board as a separate `finish` reference when useful.
4. Describe the guide as primitive color blocks and the requested result as one complete illustrated image. Check each important overlap, shape and margin after rendering. If a guide reshapes a correct pose or makes highlights too geometric, compare a board-only render from the same brief.

```shell
node scripts/craft.mjs plate examples/placement-cover.json --out placement.png
```

Use `layout` for labeled boundaries and `plate` for an uncluttered attachment. Guides originate in the draft's geometry.

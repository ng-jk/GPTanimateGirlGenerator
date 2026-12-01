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

The ten selected new-artwork studies average **84.2/100** for style, with a range of **79–86/100** in their recorded selection reviews. Those reviews put illustration at 90–94 and manga-cover type at 94–98. All ten renders are within 0.13% of their reference aspect ratios. The strict style gate reviews ten origin-eligible covers and accepts zero at 100/100. [Selected reviews](reviews.json) · [Trial ledger](trials.json)

## Edge contacts and silhouette

Six new GPT Image trials tested right-edge book bleed for Profile Runner and two silhouette changes for Action. Both initial cover edits compared the same compact prompt with and without a full-size transparent placement plate. The plate marked the local contour and its contact with the paper edge. The existing generated cover supplied the art and type.

| Cover and selected change | Previous cover in paired reviews | Revision in the same reviews | Selected style /100 |
| --- | --- | --- | ---: |
| Profile Runner, book crosses the right trim with a connected glove | 75, 77, 78, 77 | 77, 79, 80, 78 | 78 |
| Action, open hand at left and a thigh wedge below the raised hem | 74, 71 | 78, 76 | 76 |

The Profile Runner plate revision won all four comparisons with the previous cover. Its book crossed the trim, and its cuff and grasp held the arm together. The broader coat repaint kept the crop but used large triangular folds across the hip. Both reviewers gave it 87 for finish, below the required 90. Test the sleeve crease treatment on its own, leaving the hip volume intact.

For Action, reviewers preferred the plate-assisted hand to the text-only hand in both blind groups. The transparent plate also restored the source aspect ratio to within 0.1%, while the text-only edit stayed about 3% narrower and received 89 for finish in one review. Both reviewers preferred the subsequent raised-hem edit to the hand-only plate result. The revealed thigh and bent boot improve the silhouette, with stiff navy folds and a subdued badge still reducing similarity.

The earlier shortlist averaged 83.7 on its recorded reviews. Both new selections won every direct comparison with the files they replaced. This set of reviewers also scored those previous files lower. The shortlist uses the lower middle style score for new selections. [Compiled prompts and attachments](trim-silhouette-edits-experiments.json) · [Crop and drift measurements](trim-silhouette-edits-measurements.json) · [Independent comparisons](trim-silhouette-edits-paired.json)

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

Board-only profile and seated studies still have lower faces and different lower crops than their references. Adding diagonal chair structure improved the seated study's paired style score from 77 to 82 and earned an illustration score of 89. Later trials revisit the throne with a new drawing. [Exact trial prompts](board-experiments.json) · [Reference board recipes](boards)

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

Control scores can vary across reviewers on the same PNG. Compare conditions within a blind group for the effect of a particular change. [Trial and recheck ledger](trials.json)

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

Multiple reviewers saw matching sequences of marks in the same-cover sword swatch trial, including the crown notch, yellow fringe chips and eyelid ink. They also flagged a distinctive book flourish and bookmark in the profile study and a hooked paint patch across the throne study's knee. This visual comparison supports possible source-specific adaptation. Exact pixel ancestry remains unverified. The profile and throne studies were redrawn using cross-cover material swatches and new forms. The Latin title improved the throne style comparison by five points and earned 89 for illustration. That round selected the earlier independently drawn throne, which earned 92 illustration and 92 cover type in one review and 89 and 87 in a recheck. [Exact prompts and attachment roles](regional-experiments.json)

## Separate drawing and color passes

Three monochrome covers established independent poses, line work and editorial graphics before coloring. The color pass used the ink art as the edit target and a material board as the finish reference. The sword study with full-detail swatches scored 74, and the same ink and prompt with sampled color shapes scored 72. Both held a tilted face, right-shifted sword and larger knee that differed from the reference. Changing the drawing would address those gaps before repainting.

| Blind comparison | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Staged throne | 81 | Bounded lilac knee paint | 83 |
| Staged tide | 69 | Moved the issue badge below the title | 72 |
| Existing tide | 82 | Local cyan and gold bounce | 78 |
| Existing sword | 91 | Three separated lower-right hair locks | 87 |
| Existing sword | 91 | Hair locks, redraw of links, and a simpler footer | 83 |
| Compiled color example | 71 | Hair-only shadow and white paper behind credits | 70 |

The throne knee edit earned 91 illustration and 96 cover type. A different reviewer gave the earlier staged throne 85 style and 88 illustration. The existing tide cover received 82 and 89 in two rechecks, alongside its selected score of 83. For the selected sword, one reviewer flagged close chain and imprint placement. A second compared the curls, glints, hilt, link overlaps and cloth folds at native scale and found distinct drawn shapes. The compiled color example produced the requested dark knee, lit eyes and white credits. Its typography axis rose from 15 to 17 in the final pair, while lighter color separation and smoother paint reduced the overall score by one. [Prompts, attachment roles and source-board recipes](staged-experiments.json)

## Local edit drift

| Blind comparison | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Sword lower hair | 89 | Two low diagonal paint planes | 87 |
| Sword lower hair | 89 | Same instructions with a placement diagram | 85 |
| Courier skirt | 80 | Broader blue skirt paint | 78 |
| Floating compass | 78 | Higher compass and larger pink glow | 76 |
| Duet chair | 78 | Broader brushed brass planes | 73 |
| Duet arrangement | 72 | Lower reclining head and more white separation | 73 |
| Sword upper light | 81 | Cyan glove bounce | 83 |
| Sword upper light | 81 | Cyan glove bounce and directional crown accents | 85 |
| Sword crown with cyan glove | 87 | Continuous blue-violet cast shadow | 88 |

For the sword hair trial, 2.0% of the sampled pixels outside the intended rectangle changed by at least 24 of 255 in a color channel. The result with the same prompt plus the plate attachment reached 6.6%. The courier skirt changed 10.5% outside its edit rectangle. The final crown shadow changed 1.4% outside its rectangle and earned 92 for illustration and 97 for cover type. The blind style ratings consider the whole cover. [Exact prompts and regions](localized-edit-experiments.json) · [Numerical measurements](edit-drift-measurements.json) · [78 trials and 46 blind rechecks](trials.json)

## Figure placement and silhouette

The new two-character plate marks each face separately and places three large lower forms: the pale bent leg, dark cloth, and gold armrest. A blind reviewer scored the selected redraw 87 against 71 for the existing control in the same comparison. The repositioned version of the existing figure scored 75. The new compass plate also kept two separate knees, but its smaller face and wider white margins lowered the style match.

| Blind comparison | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Action figure lower shape | 78 | Shorter dark diagonal and small chain | 81 |
| Action edge and chain | 74 | Bent boot, wider coat flap, and heavier links | 82 |
| Courier folds and page trim | 76 | Extended the compact lower skirt to the trim | 80 |
| Compass figure | 82 | New compact figure from placement plate | 72 |
| Compass guide redraw | 80 | Added chains and simplified waist | 83 |
| Two-character guide redraw | 85 | Simplified the standing coat | 84 |

The updated action reached 87 for illustration. Repositioning both heads in the existing two-character image changed 12.8% of the sampled pixels outside its planned edit area. [Exact prompts and attachment recipes](composition-anchor-experiments.json) · [Edit measurements](composition-drift-measurements.json) · [88 trials and 57 blind rechecks](trials.json)

## Action and profile pose studies

The action placement draft makes the extended arm, pale waist opening, broad dark skirt and bent boot separate shapes. Two independent outputs used the same compiled prompt and placement plate. The full-detail board yielded 89 for style, 92 for illustration and 95 for cover type. The sampled board yielded 79 for style, 94 for illustration and 94 for cover type. The reviewer found smoother modeled cloth and polished chain in the full-detail result. A different blind reviewer scored the same result 84 and its later palm edit 86. This comparison sampled each input once.

| Blind comparison | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Action board | 79 | Full-detail paint board in place of its sampled version | 89 |
| Action arm | 84 | Visible palm at the left crop | 86 |
| Action chain depth | 80 | Larger foreground links crossing the coat | 82 |
| Profile pose | 75 | Lifted chin and moved the ledger to the hip | 80 |
| Profile sleeve | 77 | Teal light and red cuff on the direct pose edit | 81 |
| Profile masthead | 81 | Enlarged the title and filled the teal seal | 85 |
| Profile sleeve after type edit | 85 | Continuous pale blue and wider coral cuff | 86 |

The profile placement draft separates the high face, windblown hair, diagonal sleeve, low ledger and open left paper. A reviewer scored the plate-guided redraw 79 in a comparison where the earlier selected profile scored 66. The selected typography edit earned 90 for illustration and 95 for cover type. The continuous sleeve stripe raised style to 86 and received 88 for illustration, below the required 90. The type edit changed 0.4% of sampled pixels outside its planned rectangles. [Exact prompts and attachment recipes](pose-and-paint-experiments.json) · [Edit measurements](pose-and-paint-drift.json) · [98 trials and 69 blind rechecks](trials.json)

## Throne framing and tide finish

The throne placement draft uses a rectangular frame and a larger, higher face and keeps the gloves and crossed knees in separate positions. Its material crop board provides opaque red folds, blue-steel armrest reflections and dark textile highlights. A reviewer scored the redraw 84 for style and 89 for illustration. A separate blind comparison scored it 82 for style and 88 for illustration. In that group, the localized fringe correction raised drawing fidelity by two points and met the illustration cutoff at 90. It also scored 91 for manga-cover type. The change outside its planned rectangle was 1.1%.

| Blind comparison | Control style /100 | Change | Style /100 |
| --- | ---: | --- | ---: |
| Throne existing cover | 77 | Cool chair, glove and knee reflections | 81 |
| Throne composition | 68 | Redraw with a high face and rectangular chair | 84 |
| Throne fringe | 82 | Revealed the farther eye | 84 |
| Tide lower silhouette | 87 | Broader leg extending through the right trim | 85 |
| Tide glove on the selected cover | 81 | Curled joints at fabric contact | 82 |
| Tide gaze on the new redraw | 78 | Lifted the eyes and opened the lids | 80 |

The selected tide cover scored higher than the edge redraw in two paired reviews. The new tide workflow kept the side crop; its louder blue highlights and smaller white break around the head changed the reference's hierarchy. Raising its gaze earned 91 for illustration and 94 for type, with 80 for style. [Exact prompts and attachment recipes](throne-and-tide-experiments.json) · [Edit measurements](throne-and-tide-drift.json) · [108 trials and 78 blind rechecks](trials.json)

## Reaching hand and crossed blades

Ten trials separated pose and object placement from local paint and typography changes. Two new renders used authored placement guides with separate material boards. Eight retouches isolated a pose, blade, highlight or title change. The material boards use small crops of hair, cloth, skin and metal for paint reference.

The cartographer's raised head and overlap with the title earned 85 for style, 91 for illustration and 95 for cover type in the placement review. Other reviewers gave it 79 and 82 for style. In a paired finish review, curling the fingertips lifted style from 82 to 84 and illustration from 87 to 89. The new pose render's larger open palm was farther from the reference's hooked fingers.

The crossed-blades redraw clarified the foreground fist and separated the two edges but changed the face angle and lighting. It received 77 and 81 for style in two reviews. The continuous dark-spine edit restored the intended value break. Its broad, even gradient reduced the appearance of brushed steel, and it earned 77 for style and 83 for illustration. The reworked title reached 81 for style in its strongest review. The existing crossed-blades cover remains selected at 84 for style and 94 for illustration. [Exact prompts and attachment recipes](reach-and-blade-experiments.json) · [Edit measurements](reach-and-blade-drift.json) · [118 trials and 88 blind rechecks](trials.json)

## Local paint shapes and edges

Ten further retouches tested lower-right hair locks, a billowing skirt and reflected light on cobalt fabric. Three matched comparisons used the same generated edit target and paint brief, with a sparse schematic guide added to one variant in each pair. Reviewers observed hard polygon edges in the guided paint. On the sword, the guide also increased the changed share outside the marked region from 2.44% to 7.47%. On the tide cover, the guide reduced it from 4.38% to 3.40% while the cloth finish score fell one point.

Opening a narrow white slit between the sword cover's locks exposed the chain behind them. One reviewer gave the revised cover 90 for style and 93 for illustration, one style point ahead of the selected sword in the same comparison. Another gave it 85 for style and preferred the selected sword's broader cobalt and cyan planes. The selected sword remains in the set. For the leap, three paired reviews favored the prose repaint's quieter cobalt folds. It scored 79, 88 and 77 for style, with illustration scores of 88, 91 and 90. Its fold bands remained longer and more uniform than the reference, and the selected leap cover remains in the set.

The wider blue reflection on the tide cover scored 87 for style and 92 for illustration in one comparison. A second reviewer gave it 78 for style and saw the broad oval highlight as a loss of fabric structure. The crease revision introduced a short tapering fold with 0.42% of sampled pixels changing outside the planned edits. It scored 84 in two independent reviews. The direct comparison favored the selected tide cover at 87 for style because the elbow and thigh showed clearer value breaks. The ten-cover selection remains at 86.1 on average. [Exact prompts and guide recipes](material-guide-experiments.json) · [Edit measurements](material-guide-drift.json) · [128 trials and 107 blind rechecks](trials.json)

## Pose edits with an identity crop

Three comparisons used the same pose instructions with and without a close-up of the character from the generated edit target. The cropped version of the duet scored 80 for style against 77 for prose alone, and its rear shoulder and torso formed a more continuous gesture. The profile moved from 72 to 73 with the crop. Both retouches lost the original's hair overlap with the masthead, and the original scored 75 in that comparison.

The higher-compass edit made with prose scored 87 and 86 for style against 86 and 85 for the earlier cover in two paired reviews. Reviewers preferred the relationship among the tilted face, higher compass and cupped hand, and scored illustration quality at 91 and 92. Both reviewers scored the identity-crop edit lower for style, seeing a more centered arm arch. The simplified pink lens lost the dial detail and scored 83 for style.

The action edit restored the hand at the trim and rose from 85 to 87 in its paired style review, with illustration at 89. The lower hair repaint and dark bronze chair changed the intended local regions, yet the profile lost selective pale highlights and the chair lost the reference's broad yellow-gold light. These ten edits bring the benchmark to 138 trials and 118 blind rechecks. [Exact prompts and crop recipes](pose-identity-experiments.json) · [Edit measurements](pose-identity-drift.json) · [Full trial ledger](trials.json)

## Different series covers as paint references

Three matched repaint pairs tested whether a full image from another scene could guide finish. The optional attachment increased changes outside the planned regions in every pair.

| Cover | Style with prose /100 | Style with added image /100 | Changed outside edit with prose | Changed outside edit with added image |
| --- | ---: | ---: | ---: | ---: |
| Sword | 90 | 89 | 7.00% | 16.59% |
| Throne | 79 | 80 | 8.72% | 10.03% |
| Tide | 76 | 78 | 0.62% | 10.24% |

For the sword, prose opened the lower hair silhouette. A subsequent crown repaint added the clearest blue-violet shadow and earned 94 for illustration, while the same reviewer preferred the selected sword for style, 86 to 85. The throne and tide retained more reference-like fabric in the selected controls. The full redraws shifted fabric and silhouette despite maintaining the title system. A later tide repaint blended the hard sleeve band back into the fabric and scored 79 for style and 90 for illustration. Reviewers found no identifiable exact irregular marks shared with either source at the scales they compared.

That round left the ten-cover selection at **86.2 for style**. The compiler can produce a control from the same draft with `--without-reference paint`. The example shows how to set up that comparison. Exact generation prompts for these trials are recorded separately. [Example paired draft](drafts/cross-cover-paint-pair.json) · [Exact generation prompts](cross-cover-paint-experiments.json) · [Edit measurements](cross-cover-paint-drift.json) · [148 trials and 127 blind rechecks](trials.json)

## Hand silhouettes and overlaps

Three matched pairs used one compiled draft each. The guide variant added a schematic of the wrist, palm and individual fingertips, while the control omitted that one attachment and its role instruction. The guide and the target started at the same aspect ratio. The guided reach render returned an aspect ratio 8.92% wider than its target, so its matched pixel measurement is unavailable.

| Cover | Style with prose /100 | Style with guide /100 | Visual result |
| --- | ---: | ---: | --- |
| Oblique wrist at the left trim | 86 | 84 | Prose gave a clearer diagonal. The guide held the hand pose close to its edit rectangle, with 1.55% of pixels changing outside it versus 5.79% for prose. |
| Foreshortened reach | 83 | 79 | Prose separated the two bends and nail angles. The guide produced near-symmetric hooks. |
| Two-direction leap glove | 81 | 82 | The guide recovered the compact stack of curled fingers and two separate leading tips. |

The leap guide also scored 82 in a second blind review. In those two comparisons its predecessor scored 77 and 80. The guided glove earned 91 and 90 for illustration and 95 and 93 for cover type, so it replaced the earlier leap. The darker skirt repaint preserved the glove but lost fold relief. On the action cover, changing the issue disc from white to red improved the graphic hierarchy in the follow-up comparison. It earned 88 for illustration. [Exact prompts](hand-gesture-experiments.json) · [Edit measurements and aspect ratios](hand-gesture-drift.json) · [158 trials and 138 blind rechecks](trials.json)

## Editorial placement proofs

Three matched pairs tested type and graphic changes with and without an authored proof. The original artwork stayed the edit target. The proof showed the scale and placement of the requested print elements.

| Cover | Prose style /100 | Proof style /100 | Visual result |
| --- | ---: | ---: | --- |
| Blade masthead | 88 | 90 | Full-width wine-black type sat behind more pink locks with the proof. Illustration scored 87 in that comparison. |
| Tide badge and publisher | 88 | 85 | Prose gave a stronger serif numeral and left-side imprint. Its aspect ratio widened 8.92%, and the matched pixel comparison was unavailable. |
| Leap credits | 77 | 79 | The proof integrated the stack into the skirt with softer backing. The block still sat well below the reference credits. |

On the blade, the motion-through-title repaint scored 88 for style and 90 for illustration. A separate review gave it 84 and 87. Both saw stronger title overlap, with the broad lower armor and faint rear blade still reducing fidelity. On the tide cover, restoring a serif numeral and low-left imprint changed 0.28% of pixels outside the planned edits. The tall version received illustration scores of 90 and 88. The softer leap credit treatment improved the local typography in its follow-up comparison, with illustration at 88 and cover type at 86. The shortlist remains at 85.7 for style. [Exact prompts](editorial-proof-experiments.json) · [Edit measurements](editorial-proof-drift.json) · [168 trials and 154 blind rechecks](trials.json)

## Depth and reflections in metal

The steel guide clarified the far-blade silhouette and the joints between the shield plates. In its matched review it scored 83 for style and 87 for illustration. The prose edit scored 80 and 84 in that comparison and 84 and 86 in a recheck. A further repaint reduced the armor to broader planes and made the lower overlap less distinct. The original still has the better broad cutting plane.

The chair guide tended toward a bronze satin finish. Prose added a localized blue edge but softened the hard reflections and fingertip shadows. Moving the credits onto the rail and filling the volume disc improved the type system. That chair scored 85 for style, 86 for illustration and 91 for type. No new cover entered the shortlist.

Both guided renders widened despite the source-sized guides, by 7.38% for steel and 8.92% for the chair. The API compiler now has a separate `--fit-canvas` option. Locally verified API manifests requested 960 × 1648 for steel and 944 × 1680 for the chair, each within 1% of the source's aspect ratio. The six images here were generated with the built-in tool. [Exact prompts](metal-layering-experiments.json) · [Edit measurements](metal-layering-drift.json) · [174 trials and 162 blind rechecks](trials.json)

## Pale underlayer and reflected glove light

The action edit restored a small cool pale sleeve and waist shape against the deep-blue jacket. The version with a visible hand and red badge won the direct comparisons at 82 and 83 for style, with illustration at 89 and 88. A broader connected white patch read as a stiff triangular flap in the refinement and lost two style points in its matched review.

The sword edit combined a cyan shadow on the raised glove with a broad violet-blue band beneath the warm crown light. It won both direct blind comparisons at 87 and 89 for style against the outgoing cover's 83 and 86. Independent illustration scores were 90 and 93. The later steel edit made the blade glints too repetitive, scoring 85 for style and 91 for illustration. The crown and glove version entered the shortlist. [Exact prompts](glove-and-underlayer-experiments.json) · [Edit measurements](glove-and-underlayer-drift.json) · [Matched detail measurements](glove-and-underlayer-regions.json) · [181 trials and 172 blind rechecks](trials.json)

The selected glove's mean blue minus red moved from −0.002 to +0.266, compared with +0.188 in the reference crop. Mean crown luminance fell from 0.737 to 0.478, compared with 0.513 in the reference. The crown edit also changed 10.96% of sampled pixels outside its planned regions relative to the preceding glove edit. [Matched detail measurements](glove-and-underlayer-regions.json) · [Edit measurements](glove-and-underlayer-drift.json)

## Airborne silhouette and folded paint

Two direct comparisons preferred the slate-blue throne foreground. Its distinct lower-knee crop moved from 0.112 mean luminance to 0.215, compared with 0.210 in the reference. Its broad highlight still extends too far. Two comparisons preferred the final profile sleeve's broken elbow folds. The earlier pale inset's rigid ivory and periwinkle bands looked woven, and the first raised stripe looked like cord. Hair and hand linework remain visible differences.

The compass experiment tested the lower-body silhouette independently of the effect. Bringing back two legs and a chain improved the full-page gesture. The first painted compass recovered the broad pink shape but remained too opaque. A separate pass softened the halo and raised the focal window from 0.656 to 0.693 mean luminance, compared with 0.687 in the reference. The tighter crop and overlapping loops in the source still give it more foreground pressure. [Exact prompts](paint-and-silhouette-experiments.json) · [Edit measurements](paint-and-silhouette-drift.json) · [Matched detail measurements](paint-and-silhouette-regions.json)

The follow-up packs used the toolkit's `blind` command to randomize candidate letters, prepare matching detail views and remove identifying metadata. Reviewers received the labeled images and a shared rubric. The filename key stayed outside their review folder. [Blind review workflow](../../skills/gpt-image-prompt-craft/references/review.md) · [Trial ledger](trials.json)

The selected final sleeve earned 76 and 79 for style and 90 and 91 for illustration. The selected throne earned 78 and 86 for style and 91 and 93 for illustration. The softer compass ranked first in all three direct comparisons at 83–84 for style and received 86, 89 and 91 for illustration. The earlier compass remains in the shortlist. The ledger includes 190 generated trials and 201 blind rechecks. [Trial ledger](trials.json)

## Open gesture paths and edge crops

Two compass comparisons tested the same compiled brief with and without a placement attachment. The guide used open paths for two chain routes and flat silhouettes for the diagonal figure. With full-page bounds in the prompt, its style score was 80 against 78 for prose alone. With tighter bounds, it scored 81 against 78. The guided layouts better placed the rear boot, raised glove and edge-cropped seal. Both guided finishes remained below 90 for illustration in their initial reviews. [Compass guide](drafts/rings-trim-gesture-pair.json) · [Tighter compass bounds](drafts/rings-trim-tight-bounds.json)

Both leap comparisons also favored the guide over the matching prose by one to three style points. The selected control still led both groups because it filled more of the lower page with cobalt folds. Both revised skirts left more open space around the boots. [Leap guide](drafts/leap-skirt-gesture-pair.json) · [Tighter leap bounds](drafts/leap-skirt-tight-bounds.json)

The compass repaint improved illustration from 88 to 91 in its matched review, with style moving from 81 to 79. The smoother waist and sleeve paint erased some crease variation. A localized uneven pink glow improved style from 75 to 77 in its matched review, with illustration at 86. The leap repaint diffused the highlights but flattened several folds and scored 79 for style and 87 for illustration. No new cover entered the shortlist. [Trial ledger](trials.json)

The built-in renders from the eight layout trials came back at 989 × 1591 or 988 × 1591 even though the draft requested 944 × 1648. The compass narrowed by about 12% from its starting aspect ratio, and the leap widened by about 8%. The three local finish passes preserved their input dimensions. The glow edit changed 3.34% of sampled pixels outside its planned region. The ledger now contains 201 generated trials and 211 blind rechecks. [Exact prompts](gesture-path-experiments.json) · [Canvas and detail measurements](gesture-path-measurements.json)

## Value drawings and fabric color

The preparatory drawings establish large grayscale folds and printed hierarchy before the color passes. A fabric board from four other covers raised style from 79 to 83 on the leap value drawing and from 73 to 78 on the compass value drawing. The corresponding illustration scores rose from 93 to 94 and from 90 to 92. All four color passes kept the grayscale inputs at 989 × 1591. The leap board render had a nearby transition for roughly 94% of the strong grayscale edges in its front skirt crop. The remaining style differences include face and hand drawing, fold proportions and editorial placement. [Board recipe](boards/value-stage-fabric.json) · [Edge overlap measurements](value-stage-edge-overlap.json)

Extending the compass masthead raised style from 71 to 77 and cover type from 87 to 94 in its matched comparison. Opening the leap eyes moved style from 74 to 75. The separate one-pass leap picked up an unrelated pink arc from the shared prompt. Its corrected upper field still left a lighter matte palette and different figure proportions. The ten new color renders and two preparatory drawings are documented with their exact prompts. [Exact prompts](value-stage-experiments.json) · [Local edit measurements](value-stage-local-drift.json)

The earlier compact pink compass won direct comparisons at 82, 84 and 83 against 79 in each comparison for the outgoing render. Its illustration scores were 91, 92 and 92. The new muted-glow correction on the outgoing render scored 82 for style and 87 for illustration. The compact pink version entered the shortlist. The ledger contains 211 color renders and 224 blind rechecks. [Trial ledger](trials.json)

## Grayscale contour references for local drawing

Three local edit pairs compared prose with the same corrections plus grayscale detail boards from other covers. The reaching-hand board retained a shallow sideways hook on one finger and a fuller forward-facing bend on the other. It scored 83 for style in two blind comparisons, one point above prose in each. The grouped throne fringe scored 81 with the board and 80 with prose in its first comparison. The profile eye board narrowed the lid and scored 70, below prose at 71 and the control at 72. The muted taupe hair edit improved hue while making the locks more uniformly fine. [Board recipes](boards) · [Exact prompts](grayscale-drawing-experiments.json)

Softening the reaching fingertips' nail highlights scored 81 and 84 for style, with illustration at 90 and 93. Lowering the throne nose highlight after the fringe edit scored 86 and 82 for style, with illustration at 92 and 90. Both entered the shortlist after winning their respective direct comparisons. The nail pass changed 0.58% of sampled pixels outside its edit box relative to the curved-finger version. The nose pass changed 0.39% outside its box relative to the grouped fringe. The ledger contains 221 color renders and 244 blind rechecks. [Crop and drift measurements](grayscale-drawing-measurements.json) · [Trial ledger](trials.json)

## Masthead bleed and editorial framing

Three matched-input studies compared prose with a synthesized print proof and supplementary instructions. The reaching cover scored 80 with prose and 82 with the proof. The throne scored 82 with prose and 80 with the proof. The profile scored 77 with prose and 72 with the proof. The reaching proof broadened the black masthead and separated the credit tiers. The throne proof added a white title outline, and the profile proof left a white strip above the masthead. Each condition used a single generation. [Exact prompts and proof recipes](bleed-type-experiments.json)

The reaching proof ranked first in three blind comparisons at 80–83 for style, with illustration scores of 89, 92 and 92. The ivory and gold backrest with horizontal credit tiers won two comparisons at 82 and 85 for style, with illustration at 91 and 90. Muted profile locks won the final three-way comparison at 83 for style, 90 for illustration and 91 for cover type. A separate reviewer preferred the broken-highlight profile, which received illustration scores of 92, 87 and 89 across its reviews.

All 13 edits held their input dimensions. The reaching proof changed 1.84% of sampled pixels outside the planned regions, the throne credit stack 0.48%, and the muted profile locks 0.28%. The ledger contains 234 generated studies and 265 blind rechecks. [Edit measurements](bleed-type-measurements.json) · [Trial ledger](trials.json)

## Facial contours and grouped crown reflections

Two comparisons held the edit target constant and tested prose with and without an authored guide. The guide marked the visible iris, tapered lash, and nearby paint shapes on the original canvas. The profile scored 84 with prose, 83 with the guide, and 79 for the starting cover. The prose edit kept the separate lashes and clearer cheek-lock contour. The guide produced a heavier upper lid with a smaller visible iris. The action cover scored 82 with prose and 79 with the guide, against 87 for the control. Its broader redraws lost the source's varied color across hair locks and soft cheek modeling. The generation samples tested one render per condition. [Exact prompts and guide recipes](contour-shape-experiments.json)

For the profile, the prose contours won a second blind comparison at 81, ahead of the cheek repaint at 80 and the prior cover at 74. Both reviewers gave the prose edit 91 for illustration. The cheek repaint changed 1.68% of sampled pixels outside its intended rectangle, compared with 0.19% for the initial prose retouch outside its own rectangle. The second reviewer traced the loss to brighter cyan in the shoulder and hip.

For the courier, a reflection-only edit moved the hair from bright amber toward cooler slate and retained the original face. Two reviewers scored it 86 for style, one point ahead of the outgoing courier in each matched review. It earned 92 and 91 for illustration. Its crown still needs an uneven breakup of the broader cool sheen. The ledger contains 240 generated studies and 273 blind rechecks. [Edit measurements](contour-shape-measurements.json) · [Trial ledger](trials.json)

## Airborne silhouette, chain and pink light

Two previously generated tall covers served as editing targets. On the same starting cover, adding a second generated cover as a pink-light finish sample scored 84 for style and 91 for illustration, against 81 and 89 for prose alone. Both recovered the turned near leg, lifted rear boot and lower chain. The second image helped the light read as separate pale pockets. A separate tall edit restored the chain and diagonal silhouette at 87 for style, 91 for illustration and 92 for cover type.

The icy crown reached 91 for style in its first review and 82 in its recheck, with a cramped volume badge in both. Insetting the badge raised cover type from 84 to 92 in a direct comparison. Three other reviews scored the inset version 86, 91 and 92 for cover type. The more diffuse pink effect won both style comparisons against the included covers at 86 and 88 but scored 87 for cover type in both.

The compact chain edit led its first group at 89 style, 92 illustration and 94 cover type. Its later illustration scores were 86, 89 and 88. The taller coral-seal version met both illustration and cover-type minimums in three reviews, while its two comparisons with the selected cover split on style. The older compact cover stays selected. Reviewers agreed that the new tall silhouettes reproduce the pose and chain rhythm more closely and identified a consistent need to recover the softer open-eyed face and avoid crowding around the badge.

All eight edits held their input dimensions. The coral seal changed 0.66% of sampled pixels outside its planned region, and the inset badge changed 1.52%. The ledger contains 248 generated studies and 294 blind rechecks. [Exact prompts](airborne-crop-experiments.json) · [Edit measurements](airborne-crop-measurements.json) · [Trial ledger](trials.json)

## Stargazer face and glow

The narrow iris recolor reached 86 for style in two reviews and preserved the tall airborne pose. The initial full face edit scored 79 in prose and 82 with a face crop from an existing generated cover. The crop restored rounder eyes and a quiet smile, with illustration at 88. Recoloring the crown into broad icy bands scored 84 compared with 86 for the warmer eye version. The narrower follow-up on eyelids varied from 78 to 87 for style. Both reviewers still observed narrower eyes than the source. [Exact prompts and face crop recipe](stargazer-face-experiments.json)

The compact pink effect softened the previous concentric rim and retained the chain and close-up face. It scored 84, 87 and 86 for style in its three comparisons, ahead of the selected compact cover at 78, 83 and 81. Illustration scored 91, 92 and 90. Cover type scored 93, 94 and 91. The shortlist uses the first review. The edit changed 2.49% of sampled pixels outside the planned region and widened the frame by 0.07%. [Edit measurements](stargazer-face-measurements.json)

Blind review now accepts a separate crop position per candidate. In the tall-versus-compact comparison it shows the same facial features without requiring their relative position on the page to match. Six new studies bring the ledger to 254 generated images and 306 rechecks. [Blind review crop recipe](regions/stargazer-shortlist-check.json) · [Review command](../../skills/gpt-image-prompt-craft/references/review.md) · [Trial ledger](trials.json)

## Acrobat apron, fold paint and printed credits

The prose skirt redraw closed the front hem and scored 79 for style and 88 for illustration. Adding a rendered placement guide scored 83 and 90 in the same review. Its red seams turned inward near the hem, with a smaller front panel and clearer raised rear boot. The guide-based edit changed 2.42% of sampled pixels outside the intended region. Each condition was sampled once. [Placement guide](drafts/leap-closed-apron-guide.json) · [Exact generation prompts](leap-apron-experiments.json)

The independent repaint of the original fan shape led two comparisons at 85 and 82 for style, with illustration scores of 88 and 89. The added tapered crease scored 79 in the second comparison. On the guided skirt, the first fold correction added cloth weight but formed a continuous crescent like a second flap. It scored 82 against 79 for the unchanged guided skirt in the finish group.

Moving the Japanese credit block from white to the navy skirt added centered roles, rules, larger names and a restrained pale halo. The print edit scored 87 for style in its first review, with illustration at 91 and cover type at 93. It scored 84–86 in three shared reviews against the outgoing cover's 73–76. The two reviewers who compared the broader glove shadows with the overprint disagreed on which version matched the reference most closely. Both saw remaining differences around the curled finger shapes. The overprint uses its first review in the shortlist.

All eight studies kept the input dimensions. The overprint changed 2.41% of sampled pixels outside its intended region. The ledger contains 262 generated studies and 319 blind rechecks. [Edit measurements](leap-apron-measurements.json) · [Trial ledger](trials.json)

## Storm Scout braid, badge and cuff overlap

Two edits tested the same lower diagonal with prose alone or with a generated cover as an overlap cue. The added cue restored a pale gap above the cobalt leg, scoring 84 for style against 82 for prose alone. The selected cover led the comparison at 88. A softer face and broad fringe repaint scored 79. Reviewers preferred the broken highlights in the starting face and the editorial layout of the earlier serif badge version. [Exact prompts and attachments](tide-trim-experiments.json)

The dustier rose badge and lower-left imprint scored 87 for style in their initial comparison. The follow-up with tapered gold braid reached 88 style, 90 illustration and 92 cover type before lower scores in rechecks. For the separate lower-cuff edit, a contact shadow and continuous red piping raised style from 85 to 86 in the direct comparison, and illustration from 89 to 90.

Carrying the braid and rose badge over to the extended cuff won three direct style comparisons at 86, 90 and 89. Its illustration scores were 89, 85 and 88. The single-binding repaint scored 87 and 88 for style, with illustration at 86 and 87. The selected Storm Scout remains in the shortlist. Reviewers consistently pointed to the wide lower diagonal and flexible golden shoulder trim as strengths of the combined render.

All ten edits held their input dimensions. The tapered braid changed 0.23% of sampled pixels outside its planned rectangles. The combined edit changed 0.64%. The ledger contains 272 generated studies and 339 blind rechecks. [Edit measurements](tide-trim-measurements.json) · [Trial ledger](trials.json)

## Reaching Cartographer cobalt folds and crown

The compiled cobalt edit broadened the angular skirt facets into softer blue planes. It won two matched reviews at 86 and 85 for style, with illustration at 89 and 90. A third reviewer scored it 85 for style and 90 for illustration and preferred the existing cover at 88, citing the clearer creases beneath the thumb and red piping. The ten-cover selection is unchanged. The browser Prompt Craft workspace loads the same draft and produces the exact prompt used for the cobalt edit. [Cobalt draft](drafts/reach-soft-cobalt-edit.json) · [Exact prompts](reach-cobalt-experiments.json)

The smaller crown repaint led its first comparison at 85 for style and 89 for illustration. It reduced white glare while keeping some individual pale edge marks. The combined crown and imprint edit improved the print contrast in one review, but altered the cuff into a continuous bright pink rim and scored 80 and 78 for style. Its protected area changed by 3.87% of sampled pixels. The five edits all held their input dimensions. The ledger contains 277 generated studies and 348 blind rechecks. [Edit measurements](reach-cobalt-measurements.json) · [Trial ledger](trials.json)

## Reaching Cartographer review revisions

Two follow-ups applied a single evidence-backed correction through Prompt Craft. Lifting the original dark troughs in the value decision scored 83 for style. The original led that group at 87 because its skirt kept more fold structure. Adding two explicit crease anchors to the material decision of the softer skirt scored 85. That comparison favored the prior curved-plane version at 89 for its broader modeling and coherent creases. The browser workspace produced the same amended prompt as the CLI and preserved the before-and-after decision and observation in its draft history. [Value correction](corrections/reach-cobalt-lifted-troughs.json) · [Material correction](corrections/reach-cobalt-two-crease-anchors.json) · [Exact prompts](reach-revision-experiments.json)

The grouped hair repaint kept the softer navy folds and cleared some individual strands from around the eyes. It scored 87, 86 and 85 for style in three comparisons, ahead of the outgoing cover at 81, 84 and 81. Its illustration ratings were 89, 92 and 91. The first eligible review recorded 86 for style and 92 for both illustration and cover type. The later narrow cool-pink reflection scored 83 and 84 for style. It fragmented the pale crown band more than the broader edit.

The grouped-hair repaint changed 1.84% of sampled pixels outside its planned region. The value correction was a fraction of a percent wider in aspect ratio. The other four outputs held their input dimensions. The ledger contains 282 generated studies and 361 blind rechecks. [Edit measurements](reach-revision-measurements.json) · [Trial ledger](trials.json)

## Profile Runner shoulder overlap and satin sleeve

Separate edits to the shoulder hair and back inset scored 77 and 81. In a shared comparison of both changes, the prose edit scored 78 and the edit with a full style reference scored 84. The second had a folded hair lock over the shoulder and retained the pink inset into the waist. Reviewers still saw dark slate cloth, directional grain, and an elevated badge. [Exact prompts and attachments](profile-shoulder-inset-experiments.json)

A second pass used the same compiled draft with an optional local satin reference. The target-only edit scored 81, compared with 78 with the finish crop and 74 for the starting image in that review. The target-only edit also won both comparisons against the outgoing shortlist entry, 85 to 74 and 81 to 69. The shortlist uses its first review, which matches its median style score, with illustration at 92 and cover type at 95. Reviewers still saw an uninterrupted upper-sleeve sheen and long reflections on the shoulder hair. Each render condition was sampled once. [Shared browser and CLI draft](drafts/profile-broken-teal-planes.json) · [Trial ledger](trials.json)

All six edits kept the input dimensions. The target-only satin edit changed 1.17% of sampled pixels outside its planned region. The edit with the finish crop changed 0.92%. The ledger contains 288 generated studies and 372 blind rechecks. [Edit measurements](profile-shoulder-inset-measurements.json)

## Profile Runner badge placement and shoulder facets

Lowering the creator stack won three direct comparisons against the incoming cover by three, four and three style points. The green badge center moved from 38.9% to 43.6% of page height. The reference badge is at 43.8%. The separate masthead edit brought black ink to the top trim, but the wider gaps between letters earned 79 for style against 81 for its control. The compiled credit edit scored 78 with the target alone and 76 with a placement proof. The proof widened the canvas aspect ratio by 8.92% and placed the disk lower than requested. Each condition used one render. [Exact prompts](profile-glints-and-print-experiments.json) · [Credit proof](drafts/profile-lower-credit-proof.json) · [Measurements](profile-glints-and-print-measurements.json)

The ice-white sleeve repaint won both direct comparisons against the incoming cover, 81 to 72 and 80 to 74. It also led its comparison against the lowered badge version at 85 to 79. Its median review earned 81 for style, 90 for illustration and 96 for cover type. The revised silver band follows the sleeve bends. Reviewers still saw some foil-like ridges, finer facial lines and broad gold hair highlights. The edit changed 0.71% of sampled pixels outside its planned area. The ledger contains 296 generated studies and 385 blind rechecks. [Paired comparison report](profile-glints-and-print-paired.json) · [Trial ledger](trials.json)

## Storm Scout ink, paint and publisher imprint

The separate construction changes scored 76–81 for style. Narrowing the red boot edge erased a separate blue cuff face. The glove revision improved standalone illustration to 91 in its comparison, with sharper finger joints than the source. [Exact prompts](tide-ink-and-junctions-experiments.json)

One compiled edit tested no boards, the grayscale ink board alone, the sampled paint board alone, and both boards. In the single-board comparison the scores were 76, 74 and 80. In the two-board comparison the scores were 78 without the boards and 83 with both. The paint softened some blue and lavender transitions. All four outputs widened the target aspect ratio by about 9%. Explicitly preserving the portrait dimensions restored the 940 × 1673 canvas in the target-only follow-up. That edit still changed 18.77% of sampled pixels outside the planned boxes. The corrected two-board variant remained wider and scored 77 in its review. Each condition used one render. [Draft](drafts/tide-ink-and-color-variants.json) · [Framing correction](corrections/tide-preserve-portrait-canvas.json) · [Measurements](tide-ink-and-junctions-measurements.json)

The wider imprint won three direct comparisons against the outgoing shortlist cover, 80 to 75, 86 to 76, and 81 to 73. The shortlist uses the actual review closest to the median style score among reviews meeting both quality minimums. It scored 80 for style, 90 for illustration and 96 for type. The edit held the original canvas and changed 0.75% of sampled pixels outside the planned area. Reviewers still saw deep navy transitions across the sleeve and finer gold braid than in the reference. The ledger contains 308 generated studies and 406 blind rechecks. [Paired comparison report](tide-ink-and-junctions-paired.json) · [Trial ledger](trials.json)

## Storm Scout grayscale drawing and highlight recovery

The one-pass color redraw scored 73 for style. The color passes over new grayscale drawing scored 79–81 on their first comparisons, with illustration at 91–94. The incoming cover scored 85 in each of the two color comparisons. The grayscale approach kept the 940 × 1673 output and had a nearby strong transition for 97.3–99.7% of strong ink edges in the sampled sleeve, glove and foreground leg crops. Reviewers still identified matte cloth, pointed gold fringe and different hair color. Restoring green hair and a red-edged facing reached 79 and 83 for style in two comparisons. [Exact prompts](tide-line-mass-experiments.json) · [Color pass draft](drafts/tide-line-mass-color.json) · [Edge measurements](tide-line-mass-measurements.json)

The direct repaint of the incoming cover grouped the bright cheek and glove marks into softer pink and lavender planes. It scored 81 to 77 and 81 to 75 in two matched blind reviews. Both gave it 90 for illustration and at least 93 for cover type. Its first review is recorded in the shortlist. The broader repaint that also adjusted the gold scored 80 and 79 for style. The selected repaint held the existing canvas and changed 3.06% of sampled pixels outside the planned rectangles. The cool outer sleeve band, compact credit stack and larger white opening beside the far sleeve still differ from the source. The ledger contains 318 generated studies and 417 blind rechecks. [Paired comparison report](tide-line-mass-paired.json) · [Trial ledger](trials.json)

## Steel Warden masthead, overprinted credits and steel spine

Enlarging the masthead on the incoming cover moved the dark pixel share in the top 28% of the page from 11.2% to 23.6%. The corresponding source share was 28.6%. The edit scored 80 for style against 72 for its target and 84 for the earlier editorial variant. Its isolated title change left the smaller credits and unaccented publisher imprint in place. [Exact prompts](blade-overprint-and-spine-experiments.json) · [Measurements](blade-overprint-and-spine-measurements.json)

The credit-only comparison used the same compiled prompt with an optional authored proof that showed black lettering, an ivory outline and wider publisher spacing. The proof version scored 78 for style against 76 with the target alone. Both widened the aspect ratio by 7.38% and received 89 for illustration. The separate tall prose edit scored 80 with 89 for illustration. The outcomes reflect one sample per condition. [Print proof](drafts/blade-credit-overprint-proof.json) · [Compiled draft](drafts/blade-credit-overprint-pair.json)

The combined credit and dark blade-spine edit held its original canvas and changed 1.43% of sampled pixels outside the planned rectangles. Its five style reviews ranged from 79 to 86. It beat the outgoing cover 85 to 73, 79 to 67, and 82 to 70. The shortlist records its median style review at 82 with illustration at 91 and cover type at 96. Follow-ups with simplified armor, a higher face, a darker cheek contour and a warmer bevel produced mixed illustration scores. The broad pale armor and soft blade reflections remain distinct from the source. The ledger contains 328 generated studies and 434 blind rechecks. [Paired comparison report](blade-overprint-and-spine-paired.json) · [Trial ledger](trials.json)

## Fabric repaint comparisons on two covers

Drawing and material were the lowest-scoring axes across the shortlist, averaging 16.3 and 16.2 out of 20. Profile Runner and Acrobat Cadet each received three compiled cloth repaints. The first grouped the fabric into broad value planes. The second added tapered seam starts through a correction to the finish decision. The third used the same corrected prompt with a close fabric reference. The incoming cover led all four shared comparisons. Some repaints made the cloth smoother or darker in the center, reducing the source's distinct folded planes. Four of the six full-cover outputs widened the aspect ratio by more than 7%. [Profile Runner draft](drafts/profile-satin-value-planes.json) · [Acrobat Cadet draft](drafts/leap-satin-value-planes.json) · [Exact prompts and crops](cross-cover-satin-experiments.json)

The second test repainted a crop from each original generated cover using the source fabric sample. Both isolated repaints preserved the crop aspect ratio within 0.2%. For each cover, a full-page retouch used the same draft with and without that painted crop as an `insert` attachment. Both Profile Runner results widened the aspect ratio by 8.92%, and both Acrobat Cadet results widened it by 7.51%. The crop-assisted versions scored 71 and 67 for style. Their target-only counterparts scored 77 and 69 in the same groups, and the incoming covers scored 79 and 73. The isolated results show that the crop repaint can hold its proportions while the full-page edit changes the framing. Each condition used one render. [Profile insert draft](drafts/profile-satin-detail-insert.json) · [Acrobat insert draft](drafts/leap-satin-detail-insert.json) · [Measurements](cross-cover-satin-measurements.json)

The ten-cover selection remains unchanged. The complete ledger contains 338 full-cover studies and 442 blind rechecks. The two isolated crops are recorded as preparation assets. [Paired comparisons](cross-cover-satin-paired.json) · [Trial ledger](trials.json)

## Acrobat Cadet figure staging

Ten GPT Image renders tested figure scale, the crossing sleeve, and the right skirt silhouette. The short target-only edit held the 953 × 1651 crop and lost the two-finger gesture. The detailed edit widened the aspect ratio by 7.51% and lost the front hem. The third edit used a full-cover style attachment. It held the tall aspect ratio and enlarged the figure. Reviewers saw clipped fingers and a lacquer-like finish. [Exact prompts and inputs](leap-close-staging-experiments.json) · [Region measurements](leap-close-staging-measurements.json)

The stronger route started a new drawing from a flat composition guide and a face crop of the existing original acrobat. Adding the full reference as a style attachment produced a stronger diagonal from the larger face through the crossing sleeve to the raised skirt fold. In the shared first review, the render with the style attachment scored 86 for style, the drawing without it scored 77, and the incoming cover scored 74. Both new drawings measured 988 × 1592. Replay the draft by generating its placement guide and saving the identity crop at the path specified in the draft. Compile the second version with `--without-reference source` to omit the style attachment. [Prompt Craft draft](drafts/leap-close-staging.json) · [Placement guide](placements/leap-close-staging.png)

Three independent matched reviews preferred the new drawing 86 to 74, 83 to 73, and 81 to 74. The separate hair retouch comparison scored the drawing 82 and the two darker retouches 78 and 80. Reviewers still saw fine hair loops, long glossy marks, and white paper where the reference has pale blue and pink. The shortlist uses the new drawing's median matched review, which gave 83 for style, 93 for illustration, and 98 for manga-cover type. One additional comparison gave it 89 for illustration. The new drawing occupies the Acrobat Cadet slot based on its three matched wins. The ledger contains 348 full-cover studies and 452 blind rechecks. [Paired reviews](leap-close-staging-paired.json) · [Trial ledger](trials.json)

## Profile Runner and Tide composition comparisons

New drawings for each cover used the same compiled draft with a composition guide and an identity crop. The three conditions added a full-cover style attachment, added a board of three paint crops, or used only the two required attachments. Each condition used one render. All six new drawings widened the aspect ratio by 8.92% relative to the previous covers. Rebuild the paint boards from the named recipes under `boards/` into `reference-inputs/`, then use the recorded `--without-reference` arguments to reproduce each compiled prompt. [Profile Runner draft](drafts/profile-layout-first.json) · [Tide draft](drafts/tide-layout-first.json) · [Exact prompts and preparation](two-cover-layout-first-experiments.json)

Profile Runner's full-reference redraw scored 82 for style against 79 for the previous cover and 72 for the paint-board redraw. A follow-up that simplified the cheeks and eye with a local face crop beat the previous cover 81 to 73 and 82 to 73. Both reviewers also preferred it to its redraw parent. The selected 982 × 1602 cover has a larger outlined eye, less modeled mouth and softer cheek shadows. Its long glossy hair and broad blue sleeve highlights still differ from the reference.

Tide's full-reference redraw scored 77 and 83 in two comparisons. Reviewers noted angular shadows on the blue cloth. Raising the foreground knee on the previous cover kept its 940 × 1673 canvas, narrowed the white opening beside the far sleeve and won 81 to 77 and 85 to 82. The cyan rim and glossy blue fabric remain more pronounced than in the reference. The shortlist uses the lower of the two qualifying matched scores for each replacement. The ledger contains 358 full-cover studies and 467 blind rechecks. [Matched comparisons](two-cover-layout-first-paired.json) · [Canvas and detail measurements](two-cover-layout-first-measurements.json)

## Profile Runner sleeve creases and Tide knee light

Both draft comparisons held the same text decisions and varied the extra attachment. One version kept just the existing cover, one added an authored shape guide, and one added a local reference crop. A brief direct edit and a follow-up completed each five-image sequence. The built-in GPT Image tool returned the whole page in all cases. One render represents each condition. [Profile Runner draft](drafts/profile-crease-direction.json) · [Tide draft](drafts/tide-knee-turn.json) · [Exact prompts and attachment order](local-blue-finish-experiments.json)

Profile Runner's crop-assisted repaint won 84 to 78 and 86 to 81 over the previous cover. Reviewers preferred the short, irregular teal crease lights. They still saw an isolated far-elbow flash and a dark band between that flash and the cuff. The winning cover widened the aspect ratio by 4.29% and kept the book cropped at the right edge. The follow-up softened its own starting image with 2.28% of sampled pixels outside the edit rectangle crossing the color-change threshold. It scored 82 in the same comparison as the winning repaint's 86.

Tide's crop-assisted repaint won 81 to 75 and 85 to 82. Its broad blue knee reflection was closer, with an overly crisp dark crescent. The winning cover widened by 8.92%. The brief direct edit kept 940 × 1673 and changed 0.69% of sampled pixels above the threshold outside the planned region. It lost 81 to 84 in its first comparison. Both crop-assisted repaints entered the shortlist using the lower of their qualifying paired scores. The ledger contains 368 full-cover studies and 479 blind rechecks. [Blind comparisons](local-blue-finish-paired.json) · [Canvas and drift evidence](local-blue-finish-measurements.json)

## Refitting the paper trim

The source pages for Profile Runner and Tide measured 1060 × 1830. Ten GPT Image retouches used that shape as a target. On each cover, the short text prompt expressed the ratio as 106 parts wide by 183 parts tall. Its two variants used the original artwork alone or attached the source to guide the paper size. The other three versions used a compiled draft with no extra image, a standard placement guide, or a full-size placement guide. The two guide prompts were identical within each cover. Each condition used one render. [Exact prompts and attachments](reference-trim-experiments.json) · [Profile Runner draft](drafts/profile-reference-trim.json) · [Tide draft](drafts/tide-reference-trim.json)

Both short-prompt conditions returned ratios within 0.11% of the source on both covers. All three compiled Profile Runner retouches came back 3.44% narrower than the design. The compiled Tide retouch with the full-size guide and its text-only control came within 0.07%. The standard-guide version came back 3.44% narrower. Six of the ten renders met the 2% diagnostic tolerance. The frame checks also verified both full-size guide files at exactly 1060 × 1830. [Frame reports](reference-trim-measurements.json) · [Prompt Craft trim checks](../../skills/gpt-image-prompt-craft/references/placement.md#check-the-paper-shape)

The selected Profile Runner reframe measured 954 × 1648, 0.06% narrower in aspect than the reference. It won 81 to 76, 77 to 76, and 74 to 70 over the previous cover. The shortlist uses the middle review at 77 for style, 92 for illustration and 96 for cover type. Reviewers still found a shallower masthead, an inset book and isolated cyan reflections. Tide's format-assisted retouch scored 74 and 78 in two comparisons. The second score came with 89 for illustration. The Tide selection stays in place. The ledger contains 378 full-cover studies and 490 blind rechecks. [Blind comparisons](reference-trim-paired.json)

## Profile Runner edge crop and Steel Warden blade planes

Profile Runner's separate book and masthead edits each widened the existing aspect ratio by 7.38%. The combined edits using text alone, an authored placement guide, and a cropped reference book had the same wider aspect. The source-crop version won 74 to 69 and 78 to 76 in two blind comparisons. The dark share in the tested title window rose from 39.2% to 52.0%. The reference measured 49.1% there. The book crosses the right trim, and near-white pixels in the sampled edge strip fell from 74.4% to 7.1%. The reference had 26.5% near-white in that strip. The follow-up reframe came within 0.17% of the incoming tall ratio, while raising the glove and book and scoring 73 in the same comparison as the outgoing cover's 76. The shortlist uses the source-crop version with its lower qualifying score of 74. [Profile Runner draft](drafts/profile-book-and-masthead.json) · [Canvas and edge measurements](editorial-bleed-and-steel-measurements.json)

Steel Warden's longer dark spine held the exact 954 × 1648 canvas and changed 1.05% of sampled pixels above the color-change threshold outside its planned area. It won 84 to 81, 83 to 81, and 79 to 76 for style. Its illustration scores were 89, 91 and 90. The shortlist uses the lower qualifying matched review. The first prompt misstated the existing resolution as 940 × 1624. A matched repeat with the correct dimensions also maintained the actual canvas. It added regular dots on the bevel and scored 81 for style and 88 for illustration. Both paint guides measured 954 × 1648. The two combined Steel Warden renders widened the page and made the lower shapes look more like fabric. A blade-only follow-up kept the page but moved its point inside the right edge and scored 74. [Steel Warden draft](drafts/blade-cobalt-and-spine.json) · [Exact prompts and inputs](editorial-bleed-and-steel-experiments.json)

One Profile Runner reviewer clarified the two auxiliary ratings using technical illustration execution and printed manga-volume recognition after initially rating their similarity to the source's treatment. The same five style ratings stand. The ledger contains 390 full-cover studies and 502 blind rechecks. [Blind comparisons](editorial-bleed-and-steel-paired.json)

## Paint masses and sharp ink crops

The two matched reference boards for each cover share four source rectangles and the same order. The full-detail board preserves all four crops. The mixed board samples the hair or armor colors and keeps the grayscale ink tile at full detail. The three sampled tiles use 8-, 12- and 8-point grids. The unchanged ink tile has identical decoded pixels in both versions. Each lane also tested a compiled prompt with the target alone and two short edits. Each condition used one GPT Image render. [Profile Runner draft](drafts/profile-paint-and-ink.json) · [Steel Warden draft](drafts/blade-paint-and-ink.json) · [Board recipes and exact prompts](material-scale-boards-experiments.json)

Profile Runner's full-detail board edit beat the previous cover 81 to 74 and 80 to 75. Reviewers preferred the muted hair and broader teal sleeve light. The paper ratio widened by another 3.54%, and the book hardware still reads more polished than the reference. The mixed-board version scored 78 in the first comparison and held the previous ratio within 0.07%. The hair-only repaint won twice at 79. The full-detail edit reached 80 against its 79 when both appeared together.

Steel Warden's full-detail board edit won 83 to 79 and 77 to 73. Its lower blue shapes read more clearly as plates, with too-even steel grain and a wider crop. The ratio widened by 7.38%. The mixed board tied the previous cover at 79 and scored 78 in the second comparison, one point above the full-detail board there. Both covers entered the shortlist with the lower of their two qualifying full-detail reviews. The ledger contains 400 full-cover studies and 516 blind rechecks. [Paired results](material-scale-boards-paired.json) · [Color, frame and drift measurements](material-scale-boards-measurements.json)

## Paint transfer on narrow covers

Each lane tested six GPT Image edits. Five used the earlier narrow cover as the first image. The sixth reframed the wider cover directly. The same tool built a full-detail finish board and one that samples color in the first three tiles. Both boards have identical decoded pixels in the grayscale ink tile. The detailed and sampled versions used identical compiled instructions. Each condition had one render. [Profile Runner draft](drafts/profile-finish-transfer.json) · [Steel Warden draft](drafts/blade-finish-transfer.json) · [Exact prompts and input order](narrow-finish-transfer-experiments.json)

Nine of twelve renders returned the 954 × 1648 canvas exactly. All four short edits from narrow targets and both wide-to-tall reframes held that ratio. The compiled Profile Runner edit with the target alone widened by 7.38%. The two Steel Warden board-assisted edits widened by 7.27% and 7.38%. In aligned narrow-target edits, the sampled area outside the planned changes registered from 1.79% to 7.52% changed pixels. [Frame, color and drift measurements](narrow-finish-transfer-measurements.json)

Profile Runner's direct reframe preserved the right-edge book crop and restored the lower glove and tall trim. It won 78 to 76 and 79 to 77. A narrower paint transfer with the wide cover attached changed the sleeve tones but kept a white seam between the masthead and hair and left the book fully in frame. The selected reframe still has continuous sleeve sheen and more uniform hair lines. [Blind comparisons](narrow-finish-transfer-paired.json)

Steel Warden's short paint transfer with the wider cover attached won 78 to 76, 74 to 73, and 80 to 76. It also led the sampled-board edit by one point in their shared review and matched the desired trim. Its rear hand still falls outside the page and its steel reflections are too uniform. The target-only compiled edit won its two style comparisons and scored 89 for illustration in one. The two selected replacements use the lower middle qualifying review for each. The ledger now contains 412 full-cover studies and 537 blind rechecks. [Blind comparisons](narrow-finish-transfer-paired.json)

## Alternate covers edited from supplied artwork

Four supplied pages each served as the first edit image for two GPT Image passes. The first changed the character design and introduced uppercase display type. The second used a compiled draft to keep the changes smaller and set lowercase display type with a similar letter height, crop and credit rhythm. Each condition used one render. The two conditions changed both character scope and typography. [Prompts, edit regions and input order](source-retouch-experiments.json) · [Reusable workflow](../../skills/gpt-image-prompt-craft/references/source-cover-edit.md)

The lowercase local edit led all four three-way blind comparisons. Its scores were 93 for the reaching pose, 95 for the throne scene, 93 for the profile and 92 for the blade. Illustration scores ranged from 92 to 95 and manga format from 97 to 99. The reviewers saw closer paint, ink and print treatment, with differences in face contours, letter cropping and some highlights. These four alternate designs retain the supplied illustrations' staging and paint. [Blind comparisons](source-retouch-paired.json) · [Selected alternate reviews](source-retouch-reviews.json)

The short uppercase edits stayed within 0.13% of the reference aspect ratio. Their protected-region checks found 9.07% to 18.59% of sampled pixels changed above the color threshold outside the planned regions. The four compiled lowercase versions returned the same 938 × 1677 dimensions, 3.44% narrower in proportion than the references. Aligned drift measurements were skipped for those four. The full ledger contains 420 renders and 549 blind rechecks. [Framing and drift measurements](source-retouch-measurements.json)

## Holding narrow trim and retaining shared letters

Each supplied page received two short prompts with identical trim, portrait, color and secondary lettering directions. One reset the entire lowercase masthead. The other used a different title that retained four existing letter shapes. All eight results measured within 0.13% of the source proportions. The earlier compiled lowercase versions were 3.44% narrower. Each condition used one render. [Exact prompts](source-trim-experiments.json) · [Trim and paint measurements](source-trim-measurements.json)

The shared-letter edits ranked first in all four new three-way blind comparisons. They scored 89, 93, 90 and 91 for style, with illustration at 93–96 and format recognition at 98–99. Prior individual scores on the older covers reached 95. The improvement here is based on the same-reviewer comparisons. Protected-region color changes ranged from 7.85% to 24.52% above the threshold. Reviewers still saw cooler waist fabric, smoother knee highlights, brighter sleeve and blade accents, and heavier local ink. The ledger contains 428 renders and 561 blind rechecks. [Blind comparisons](source-trim-paired.json) · [Selected tighter-trim studies](source-trim-reviews.json)

## Local paint with full and cropped references

Two source-edited covers received one local GPT Image pass under each condition. The text-only prompt specified the correction and preserved geometry. The other two used identical wording and attached either the full source or its matching detail crop. The throne pass targeted the knee sheen. The blade pass targeted an overly bright cyan bevel. [Prompts and review regions](retouch-finish-scope-experiments.json)

The cropped blade reference moved mean saturation in the sampled bevel from 0.242 to 0.172, close to the source's 0.170. It won one blind comparison 91 to 88 and lost another 84 to 91. All three blade edits widened the page by 7.34%. The throne text-only edit retained 954 × 1649 and changed 1.27% of sampled pixels outside its edit area. Its knee light became a long stripe and scored 86 against the previous cover's 88. The full-reference and cropped throne edits also widened. These six variants left the selected covers in place. The ledger contains 434 renders and 567 blind rechecks. [Blind comparisons](retouch-finish-scope-paired.json) · [Paint and framing measurements](retouch-finish-scope-measurements.json)

The new `frame --check-bleed` option detected all three strips identified in review. The throne crop added a 54-pixel white strip, the full throne reference added a 43-pixel black strip, and the blade text-only edit added a 39-pixel black strip. The other three edits and both original targets had no detected strip. This check also runs when the overall aspect ratio matches. [Bleed check](../../skills/gpt-image-prompt-craft/references/placement.md#check-the-paper-shape)

## Marked pigment regions

The throne and blade covers each received three short GPT Image paint edits. The first used text, the second added a same-size opaque diagram, and the third added a detail crop after the diagram. The white polygons marked the knee reflection and blade highlight. The original cover stayed first in every request. Each condition had one render. [Exact prompts and polygon recipes](paint-zone-experiments.json)

All six results came back at 988 × 1591, 7.34% wider than the starting covers. New style scores ranged from 80 to 83, against 88 or 89 for the starting covers in the same blind comparisons. The added sample brought the blade's sampled saturation from 0.242 to 0.201, still above the reference's 0.170. The blade text-only render had a 57-pixel black strip at the right edge. The shortlist stayed in place. The ledger contains 440 renders and 573 blind rechecks. [Paired reviews](paint-zone-paired.json) · [Trim and paint measurements](paint-zone-measurements.json)

The CLI regenerated both diagrams byte for byte and converted the same recipes to transparent polygon masks at 954 × 1649. The two API manifests use those masks on the first image and request the closest supported output size, 960 × 1648. Those requests compiled and passed local checks. The native render trials used the opaque diagrams as references. Live API mask performance remains untested. [Polygon mask usage](../../skills/gpt-image-prompt-craft/references/draft.md#guide-a-local-api-edit-with-a-mask)

## Ten one-object edits with the original lettering

Each of ten supplied covers served as the only GPT Image attachment. The prompt retained the full page and print treatment and changed one visible object, such as a clasp, book decoration, wrist cuff, flower or ribbon. The new version led each of ten blind comparisons. Style scores ranged from 92 to 98 and averaged 95.0. Illustration scored 92–97 and printed-volume recognition 98–100. The best score was the ribbon study at 98. Its pale bands had slightly more abrupt ends and brighter edges than the adjoining wraps. [Exact prompts](retained-lettering-experiments.json) · [Blind comparisons](retained-lettering-paired.json) · [Ten edit reviews](retained-lettering-reviews.json)

All ten returned within 0.13% of the source aspect ratio. The frame check found no full-length neutral edge bands. In the aligned comparisons, 4.54% to 15.95% of sampled pixels outside the planned object boxes changed above the color threshold. The results are edited versions of the supplied illustrations and carry their original titles and imprint. The 100/100 gate accepts zero in this study. The separately drawn selection remains at 83.5 on average. The full ledger contains 450 renders and 587 blind rechecks. [Framing and drift](retained-lettering-measurements.json)

## Reapplying prop corrections from the supplied cover

Four matched pairs used an identical correction prompt per pair. One render started from the supplied cover and the other started from the previous prop edit. Both used a single attachment. All eight results returned 954 × 1649 without a detected full-length edge strip. Pixel changes outside the planned area depended on the starting image. For the book, the direct version changed 2.31% of sampled pixels outside the book area compared with the supplied cover. The revision changed 2.05% against its immediate target and 7.97% against the supplied cover. [Exact prompts](prop-refinement-experiments.json) · [Framing and drift](prop-refinement-measurements.json)

The direct book edit won 95 to 90 and 94 to 89. It kept the original book's pale rails and subdued violet surface, with some remaining mottling. The direct blade edit won 98 to 95 and 95 to 93. Reviewers still saw broad gold highlights near the ear. A faint mark from the source capture remains at upper left on that edit. The two ribbon and two brass-collar refinements scored below their starting covers in their matched reviews. [Blind comparisons](prop-refinement-paired.json)

The revised ten-cover source-edit selection uses the lower independent score for each of the two replacements. It averages 95.0 for style, with a range of 93–98. The variant that led the first blade comparison scored 98 there and 95 on recheck. No cover reached 100. The ledger now contains 458 renders and 595 blind rechecks. [Updated ten-cover selection](prop-refinement-reviews.json)

## Matching the neighboring paint on four props

Each original cover received two GPT Image edits with the same small design change. The longer prompt added instructions to carry local line weight, reflected light and edge transitions into the changed shape. All eight renders held 954 × 1649, within 0.13% of their source proportions, with no detected full-length edge strips. In the aligned image checks, 3.47% to 7.85% of sampled pixels outside the named edit areas changed above the color threshold. [Exact prompts](prop-paint-continuity-experiments.json) · [Trim and aligned difference measurements](prop-paint-continuity-measurements.json)

All eight variants beat their respective previous covers in both blind comparisons. The refreshed set uses the shorter clasp prompt, which scored 96 twice, and the longer prompts for the cord knot, glow and blossom. Those scored 96–97, 97 twice and 97 twice, respectively. Reviewers verified the new lobe, extra cord loop, enclosed crescent and folded petal, and cited remaining differences in highlight brightness, contour weight and local sheen. Each condition had one render. [Blind comparisons](prop-paint-continuity-paired.json)

The ten source-edited covers average 96.2 for style, with a range of 94–98, after using the lower observed score for each replacement. Finished illustration scores range from 95 to 99 and printed-volume recognition from 98 to 100. The 100/100 style gate accepts zero. The ledger contains 466 renders and 611 blind rechecks. [Updated ten-cover selection](prop-paint-continuity-reviews.json)

## Gilt details and capture-mark cleanup

Six GPT Image edits started from the supplied covers. The book and blade each tested two prompts, and the belt and ribbon each tested one smaller design change. The six edited directly from the supplied covers stayed within 0.13% of the source aspect ratio. Two cleanup renders started from the already edited blade and ribbon covers. Both widened their immediate targets by 7.34%. [Exact prompts](prop-contact-detail-experiments.json) · [Framing and drift](prop-contact-detail-measurements.json)

The selected book edit retained the original gold rails, page edge and glove overlap while adding a small four-point accent. It won 97 to 93 and 96 to 92 against the previous book. The companion edit with additional blending instructions scored 96 in both comparisons. The belt change won its first comparison and lost its second. The ribbon and blade prop alternatives scored below their respective previous versions. [Blind comparisons](prop-contact-detail-paired.json)

The combined blade prompt cleared the original viewer-interface mark and scored 90 against its 95 control. The separate blade cleanup left a faint trace and scored 84. The separate ribbon cleanup removed the gray display sliver and scored 91 against its 97 control after widening the composition. The selected blade and ribbon retain their original capture marks. The updated ten source edits average 96.4 for style and range from 95 to 98. None qualifies at 100. The ledger contains 474 renders and 622 blind rechecks. [Updated ten-cover selection](prop-contact-detail-reviews.json)

## Using nearby painted metal as a reference

Three matched pairs tested a brief local hardware edit and the same prompt with an additional paragraph describing existing metal paint in the cover. Two follow-up renders tested a small mark inside the original hardware outline. All eight renders stayed within 0.13% of the source proportions, with no detected full-length edge strips. [Exact prompts](adjacent-metal-paint-experiments.json) · [Trim and drift measurements](adjacent-metal-paint-measurements.json)

The revised belt buckle retained the smooth oval, leather tab and short prong and added a triangular stamp. It scored 97 against 94 in two blind reviews. In aligned samples it changed 2.43% of pixels outside the planned area above the threshold. Reviewers still saw a sharper amber reflection. The cuff variants led their first comparison and tied the prior edit in the repeat. The new collar scroll led two comparisons by a point, but it broadened the outline where the prompt called for an internal mark. The selected update uses the belt edit. [Blind comparisons](adjacent-metal-paint-paired.json)

The ten source edits now average 96.5 for style and range from 95 to 98. The 100/100 style gate accepts zero. The ledger contains 482 renders and 636 blind rechecks. [Updated ten-cover selection](adjacent-metal-paint-reviews.json)

## Changing pigment inside existing shapes

Six GPT Image renders used the supplied covers and asked for a local hue change within existing painted shapes. All six stayed within 0.13% of the source aspect ratio, with no detected full-length edge strips. The three selected variants matched at least 99.88% of the strong source edges in their aligned detail windows. The book rectangle's mean luma fell from 0.568 to 0.531 despite the prompt asking to hold brightness. [Exact prompts](local-pigment-experiments.json) · [Color, edge and framing measurements](local-pigment-measurements.json)

The plum book, slate wrap and pink glow each beat their previous prop design in both independent comparisons. Reviewers saw the earlier ornament, stripe route and inner glow contours retained, with new pigment. Differences in local brightness, highlight direction and bloom remain. Both blade variants kept the tab shapes and scored 93 against the prior blade's 97 in their matched comparison. [Paired blind reviews](local-pigment-paired.json)

The selected ten source edits use the lower review score for each replacement. The set now averages 96.4 for style, compared with 96.5 in the previous set, and ranges from 95 to 97. Scores of 98 were recorded on individual book and ribbon reviews. The strict 100/100 gate accepts zero. The ledger contains 488 renders and 647 blind rechecks. [Updated ten-cover selection](local-pigment-reviews.json)

## Redrawing a figure and repainting its materials

Profile Runner and Throne each tested three prompts with the same full-cover reference. Two conditions used the cover as an editable image to replace the person or change the pose. The third asked GPT Image to draw the entire cover anew. Two further renders used the freshly drawn profile cover as the edit target and repainted its coat, gloves, lining and book with the same color instructions. One of those passes also used a four-tile material board. The board reproduces byte for byte when built from the recorded recipe and the local `profile-hue-plum.png` donor. [Exact prompts](figure-scope-experiments.json) · [Board recipe](boards/profile-figure-paint.json)

In the matched comparisons, the fresh profile scored 74 against the prior profile's 81. The fresh throne scored 83 against the prior throne's 84. The throne replacement kept the page hierarchy and scored 86 against 84 in one review and 81 against 84 in the other. Reviewers described different face, hand, hair and prop lines across the new figures and recurring differences in paint, especially matte grain, angular shadows and the shape of glossy reflections. [Blind reviews](figure-scope-paired.json)

Starting from the fresh profile, the text-only repaint scored 80 and the board repaint scored 83 against the unpainted control's 77. A second reviewer scored the same two repaints 76 and 78. The board gave the coat broader navy and teal tones, cooled the book edge and muted the gilt. The sleeve and gloves still blended too smoothly, and the book remained inset at the right edge. Both repaints held the edit target's proportions, but roughly 12% of sampled pixels outside the two designated paint windows changed above threshold. [Blind reviews](figure-scope-paired.json) · [Framing, color and drift measurements](figure-scope-measurements.json)

The previous ten-cover selections remain in place. No new render reaches 100 for style. The ledger contains 496 renders and 657 blind rechecks. [New artwork selection](reviews.json) · [Source edit selection](local-pigment-reviews.json)

## Testing fold edges and paint values as separate references

Profile Runner and Throne each used a compiled edit draft with two optional attachments. The grayscale board shows where folds have hard or soft edges. The sampled color board shows the relative size and brightness of major paint shapes. Both boards use the same four crop rectangles per cover. Each draft produced one render with no board, one with each board alone, and one with both boards. [Profile draft](drafts/profile-figure-material-planes.json) · [Throne draft](drafts/throne-figure-material-planes.json) · [Exact prompts and board recipes](figure-material-planes-experiments.json)

The grayscale board led the matched one-board comparison on both covers, scoring 76 against 68 for the profile text control and 84 against 78 for the throne text control. The two-board profile repaint tied the edit target across two reviews, winning 84 to 81 and losing 76 to 79. It held the input dimensions and changed 3.92% of sampled pixels outside the planned windows, the least of the four profile edits. Reviewers still saw regular diagonal bars in the stripe where the reference had uneven highlights following individual folds. [Blind reviews](figure-material-planes-paired.json) · [Framing and drift measurements](figure-material-planes-measurements.json)

The throne with both boards scored 83 against the unpainted target's 82, and 89 against the prior shortlist cover's 77 in another review. Reviewers saw clearer red cape bands and shadow pockets. All four throne repaints came back with a width-to-height ratio 3.44% below the source. The two follow-ups both restored the ratio to within 0.07%, one from text alone and one with an earlier generated cover for framing. Both won against the prior shortlist cover in one review and lost in the repeat. Their smaller knee light still tended to hug the rim, and reviewers found that the cape lost broad red midtones to dark burgundy channels and bright continuous reflections. [Blind reviews](figure-material-planes-paired.json) · [Exact frame and knee prompts](figure-material-planes-experiments.json)

The ten-cover selection stays at 83.5 on average, with zero passing the strict style gate. This round brought the ledger to 506 renders and 674 blind rechecks. [New artwork selection](reviews.json) · [Trial ledger](trials.json)

## Simplifying portrait ink before the full-cover edit

Profile Runner and Throne first used a generated portrait crop and a four-tile reference board to simplify eyelid, nose and lip marks, pale skin planes and hair groups. The standalone edits held their crop aspect ratios within 1.3%. The next pass compiled one full-cover draft per subject in three conditions using the target alone, the target with the mark board, and the target with the prepared portrait. The prepared portrait led both matched comparisons, 77 to 71 for the profile and 81 to 71 for the throne against each text-only control. All six compiled outputs widened the aspect ratio by 7.38% relative to their targets. [Profile draft](drafts/profile-portrait-marks.json) · [Throne draft](drafts/throne-portrait-marks.json) · [Exact prompts and crop recipes](portrait-marks-experiments.json)

Both shorter prompts for each cover held the input at 954 × 1648. With the prepared crop in the second attachment, the profile changed 13.29% of sampled pixels outside the portrait rectangle, compared with 23.76% for its text-only edit. The corresponding throne figures were 6.72% and 20.54%. Changes in prompt wording and how trim was specified accompanied the shorter prompts. The throne insert improved its drawing score by one point against its edit target but fell to 81 from 83 overall. [Frame and edit measurements](portrait-marks-measurements.json) · [Blind comparisons](portrait-marks-paired.json)

The short profile edit with the prepared crop scored 82, 85 and 86 for style, with illustration at 92–95 and cover type at 98. It beat the previous selection 82 to 76 and 86 to 76 in two direct comparisons. Reviewers preferred its more selective ink and larger hair groups, and still saw a long hard jaw shadow, glossy uniform highlights and a book that misses the edge. The shortlist uses the median style review of 85. Its ten covers average 84.2 for style and zero pass the 100/100 gate. The ledger contains 516 full-cover renders and 682 blind rechecks. [Updated ten-cover selection](reviews.json)

## Carrying local metal and cloth paint into the full cover

Two prepared crops used local material boards to repaint Steel Warden's lower armor and Tide's cobalt knee. The crops changed their aspect ratios by less than 0.1%. Each full cover then used the same short edit with the target alone, the source-detail board, or the prepared local repaint. The additional images improved the score relative to text alone on both covers in the first matched comparisons. For Steel Warden, the prepared crop changed 2.95% of sampled pixels outside the planned edit, compared with 5.93% for the text-only edit. [Exact prompts and board recipes](formed-surface-edits-experiments.json) · [Trim and drift measurements](formed-surface-edits-measurements.json)

Steel Warden's board repaint had clearer opaque facets than its text control, with larger rounded overlaps and softer reflections than the existing selection. A narrower correction clarified two inked plate overlaps and widened the existing gold edge, scoring 82 to 79 against the selected cover in one review and 77 to 81 in the repeat. Reviewers still saw the gold as a bevel, where the reference shows a separate bracket. The existing selection held. [Blind comparisons](formed-surface-edits-paired.json)

The three Tide passes brought the page to within 0.28% of the source aspect ratio, from an original 5.65% wider at equal height. A follow-up added a compact cyan reflection at the knee bend while holding the tall crop to within 0.34% of the reference. It won 80 to 79 and 80 to 75 against the previous selection, with illustration at 92 and 94 and cover type at 97 and 96. Reviewers still saw simpler knee construction, a missing longer rim reflection and different edge contacts. [Blind comparisons](formed-surface-edits-paired.json)

The revised Tide enters the shortlist at 80, one point below the outgoing cover's archival review despite winning both direct comparisons. The ten-cover average moves from 84.2 to 84.1, with zero passing the strict style gate. The ledger contains 524 cover renders and 698 blind rechecks. [Updated ten-cover selection](reviews.json) · [Trial ledger](trials.json)

## Compiling a shorter prompt for a local edit

The same Reach and Rings drafts each compiled as a full prompt and as a compact edit, with the same attachment, change list and preservation list per cover. The compact format starts with the simplified aspect ratio. In these runs, it came roughly 40% shorter and tracked the input proportions within 0.1% on both covers. Reach changed 0.51% of sampled pixels outside the crown window under the compact prompt and 1.40% under the full prompt. Reach's full prompt led 77 to 75 in blind review, and the starting cover scored 79. The compact Rings edit preserved a wide input. The full prompt brought that cover closer to the source shape and scored 78 to 74 in blind review. [Exact prompts and drafts](compact-local-edits-experiments.json) · [Measurements](compact-local-edits-measurements.json) · [Compact edit format](../../skills/gpt-image-prompt-craft/references/draft.md#compact-prompts-for-local-edits)

The Rings trim-only follow-up returned 954 × 1648, within 0.07% of the source ratio. It split two comparisons with the intermediate render, 70 to 71 and 81 to 80, and beat the old shortlist cover twice, 77 to 72 and 81 to 76. The parallel trim-and-compartment request returned a wider frame and received a manga-cover score below 90 in one review. The trim-only cover enters the shortlist at its median style review of 77. Its right glove and badge still sit inside the trim, its crown stays below the masthead, and its emblem has softer pale boundaries than the source. [Blind comparisons](compact-local-edits-paired.json)

The shortlist now averages 83.4 for style, compared with 84.1 before the replacement. The old Rings archived at 84 and scored 72 and 76 in the two direct comparisons. None of the ten reaches the required 100. The ledger contains 530 full-cover renders and 707 blind rechecks. [Updated ten-cover selection](reviews.json) · [Trial ledger](trials.json)

## Painting the illustration before adding lettering

Steel Warden and Rings each used a six-tile material board to generate an unlettered original cover. The next GPT Image pass added editorial type either from written placement alone or with a flat type proof. A one-pass control used the same paint guide and type proof to draw and letter the page together. The unlettered paintings are preparation assets. Eight finished covers, including two local follow-ups, stayed within 0.13% of the source aspect ratios. [Exact prompts and proof recipes](staged-lettering-experiments.json) · [Frame and edit measurements](staged-lettering-measurements.json)

The text-only lettering pass changed 2.42% of sampled pixels outside the named print windows on Steel Warden and 5.65% on Rings. With the type proof attached, the corresponding changes were 80.79% and 60.61%. Steel Warden's proof version moved the face lower and repainted surrounding armor. On Rings the proof opened more space between the crown and the masthead. The staged text version scored higher than the proof version in both first-round comparisons. [Frame and edit measurements](staged-lettering-measurements.json) · [Blind comparisons](staged-lettering-paired.json)

The staged text Steel Warden scored 78 to 76 and 75 to 71 against the one-pass control. The same comparison split on Rings. The follow-up on Steel Warden added part of an independently readable rear diagonal, which still merged into the armor. On Rings the crown remained below the display type after the upper-contact edit. Neither new cover won its direct comparison with the relevant shortlist cover. The ten-cover average stays at 83.4, with zero at the 100/100 style threshold. The ledger contains 538 complete cover renders and 717 blind rechecks. [Blind comparisons](staged-lettering-paired.json) · [Selected reviews](reviews.json)

## Comparing transparent and white lettering proofs

Both proofs came from the same draft and measured 1060 × 1830. About 90% of the pixels in each transparent proof were fully clear. Flattening it over white reproduced the opaque version to within two levels per eight-bit channel. Each lane compared one render per proof with the same prompt and original unlettered target. The earlier text-only lettering render joined each blind pack. [Exact prompts and recipes](lettering-proof-ground-experiments.json) · [Guide and image measurements](lettering-proof-ground-measurements.json)

The transparent proofs scored 69 against 71 for Steel Warden and 63 against 65 for Rings. The text-only versions scored 77 and 71 in those comparisons. The transparent and white proof edits changed 83.41% and 82.56% of sampled pixels outside the print windows for Steel Warden, and 56.28% and 59.65% for Rings. The one-sample comparisons show that a clear proof still led to repainting on both covers. [Blind comparisons](lettering-proof-ground-paired.json) · [Guide export](../../skills/gpt-image-prompt-craft/references/placement.md#placement-proofs-for-cover-type)

A text-only edit directly on each shortlist cover changed 1.41% and 2.05% outside the local badge and credit windows. Steel Warden tied its starting cover at 75. Rings won 80 to 76 and 76 to 72 in direct comparisons. Reviewers preferred the partial badge crop, ruled credits and more open imprint. The emblem still lacks separate pale cells and the chain curves away from the print. Rings enters the selection at the lower of its two style reviews. The ten-cover average is 83.3, with zero at 100. The ledger contains 544 cover renders and 726 blind rechecks. [Blind comparisons](lettering-proof-ground-paired.json) · [Selected reviews](reviews.json)

## Rechecking the archive and applying three targeted corrections

Nine blind groups covered Rings, Steel Warden, and Tide, with the current cover in every group. Reviewers compared each current cover with two earlier high-scoring renders from its lane, then scored five new repairs. The archive check favored the current Rings and Steel Warden covers. An older Tide scored 81 to 79 and had a width-to-height ratio 5.65% above the source. [Exact prompts and archive candidates](archival-rechecks-experiments.json) · [Paired comparisons](archival-rechecks-paired.json)

Both Rings paint edits made the enclosed pale cells more legible. The prepared crop version scored 77 to 72 and 80 to 76 in its direct comparisons. In the repeat, the prepared crop and text-only versions received manga-cover scores of 89 and 88, below the required 90. The Steel Warden ochre return restored a broad gold face beside the cyan inset and won 83 to 80 and 79 to 76. It changed 2.00% of sampled pixels outside its edit window. Reviewers still saw a larger continuous gold wedge and fewer angular plate joins than in the reference. [Paired comparisons](archival-rechecks-paired.json) · [Edit measurements and hashes](archival-rechecks-measurements.json)

Both Tide reframes and all three other trial renders came within 0.07% of the reference ratio. The Tide reframe with the broader knee reflection scored 74 to 71 and 80 to 77 against the prior cover. Reviewers preferred the new cool surface and identified a visible paper channel between knee and sleeve where the source overlaps those shapes. The selected update records the lower style score from the two reviews, 74. Steel Warden likewise enters at its lower score, 79. These replacements won direct comparisons and bring the archival average from 83.3 to 82.8. None meets the 100/100 style threshold. The ledger contains 549 cover renders and 748 blind rechecks. [Updated ten-cover selection](reviews.json) · [Trial ledger](trials.json)

## Rebuilding overlap at the right page edge

Tide and Steel Warden each used a matched edit with text alone, a two-line guide, or a two-plane guide. The guides were transparent outside the local marks and matched the target's dimensions. All eight renders, including two follow-ups, came within 0.07% of the source ratio. [Exact prompts and guide recipes](occlusion-contacts-experiments.json) · [Trim and edit measurements](occlusion-contacts-measurements.json)

Tide's three first edits carried the knee across the far sleeve and through the right edge. The filled-plane version led the matched comparison at 78, compared with 76 for lines and 74 for text alone. Adding a pale cyan farther plane beat that filled-plane version 82 to 78 and 77 to 75, and beat the outgoing shortlist cover 82 to 74 and 77 to 71. Near-white share in the sampled right-edge window fell from 62.80% on the outgoing cover to 12.87% on the selected cover. The source reads as zero in that window. Reviewers still saw a brighter, taller cyan wedge than the source's shallow blue strip. [Blind comparisons](occlusion-contacts-paired.json) · [Right-edge measurements](occlusion-contacts-measurements.json)

For Steel Warden, the text edit led the first matched comparison at 81, compared with 79 for lines and 76 for filled planes. A follow-up extended the cool armor backing through the right crop under the stepped silver plate. It beat the outgoing cover 84 to 74 and 84 to 77. It changed 1.72% of sampled pixels outside its intended window. The side is now mostly blue, and the source has more white, warm gold and cobalt variation through the same edge strip. The selected cover also keeps the gold and cyan too close together. [Blind comparisons](occlusion-contacts-paired.json) · [Edit measurements](occlusion-contacts-measurements.json)

Both follow-ups won their direct comparisons and met the illustration and cover-type minimums. The shortlist used the lower style review for each replacement and averaged 83.6, up from 82.8. Zero met the 100/100 style target. At this stage the ledger contained 557 complete cover renders and 767 blind rechecks.

## Moving the far glove and rebuilding the stocking cuff

Rings and Tide each used one text-only edit and one edit with the same request plus a full-size transparent placement guide. Two independent reviewers assessed each pair alongside the starting cover. Each text-only edit then received one focused follow-up and two further blind reviews. All six renders held the reference aspect ratio within 0.07%. [Prompts and guide recipes](shape-junctions-experiments.json) · [Frame and edit measurements](shape-junctions-measurements.json)

Rings' text edit lowered the far arm, cleared the masthead and took the sleeve through the right trim. It beat the outgoing cover in all four direct comparisons by 3 to 9 style points. Its four style scores were 72, 77, 79 and 75, with illustration scores of at least 90. The guide matched the text edit once on style and trailed it once. Moving the palm another five percent down in a follow-up opened too much space below the badge and left the elbow inside the trim. Both follow-up reviewers preferred the first text edit. The selected cover still needs a more frontal palm and cleaner chain overlap. [Blind comparisons](shape-junctions-paired.json)

Tide's two first edits both scored 80 for style in both matched reviews. The guide gave the red binding a sharper turn, while one reviewer scored its illustration finish 87 because the gold tab was large and flat. The follow-up to the text edit kept the small fitting and turned the red binding visibly around the cuff. It beat the outgoing cover 83 to 77 and 85 to 80 and changed 0.89% of sampled pixels outside the planned window. Reviewers still saw a shallower cuff and brighter metal than the source. [Blind comparisons](shape-junctions-paired.json) · [Edit measurements](shape-junctions-measurements.json)

Both selected edits won their direct comparisons and met the illustration and cover-type minimums in every review. The selection used the lower middle style review for Rings and the lower review for Tide. The ten-cover style average rose from 83.6 to 84.1. Zero covers met the 100/100 style target. This stage brought the ledger to 563 renders and 785 blind rechecks.

## Grouping pale crown light and restoring lower diagonals

The three initial Rings edits started from the same cover. One regrouped the hair and repainted the crown. Another also muted reflections on navy cloth and repainted chain links as green-gray iron. A third used the broader request with a four-tile sampled palette. Two follow-ups separately added a broken pale band to the crown or separated the lower cloth into a short hem and two stocking contours. All five kept the source aspect ratio within 0.07%. [Prompts and palette recipe](rings-paint-masses-experiments.json) · [Frame and local measurements](rings-paint-masses-measurements.json)

In the matched crown crop, strongly saturated pixels fell from 27.75% on the starting cover to 22.70% after the hair-only edit, 18.35% after the broader text edit and 14.42% with the sampled palette. The source crop reads 16.02%. The palette version beat the broader text-only edit 83 to 81 and 83 to 80. The hair-only comparison with the broader text edit split, 84 to 79 and 82 to 86. Reviewers could still see differences in broken crown edges and the shadow between chain links. [Blind comparisons](rings-paint-masses-paired.json) · [Crop measurements](rings-paint-masses-measurements.json)

The pale-band follow-up changed 0.69% of sampled pixels outside its planned window. The separated-legs version opened the white gap and short hem, but both thighs slanted down in parallel. Reviewer scores for its style ranged from 74 to 87. Restoring the lower pose also requires the raised knee crossing the hem. [Blind comparisons](rings-paint-masses-paired.json) · [Edit measurements](rings-paint-masses-measurements.json)

The sampled-palette edit beat the previous shortlist cover 83 to 71 and 83 to 78, and the hair-only finalist 83 to 77 and 80 to 78. It split four direct comparisons against the pale-band follow-up. It entered the shortlist at a lower-middle style score of 81 and an illustration score of 93. The ten-cover average rose from 84.1 to 84.7, with zero at 100/100. The ledger then contained 568 renders and 810 blind rechecks. [Blind comparisons](rings-paint-masses-paired.json)

## Restoring two returning boot silhouettes

One compact Rings draft compiled as text alone, with a transparent hip-to-knee-to-heel path guide, and with a transparent filled-shape guide. All three restored two separately traceable leg routes, with the two boots returning at different heights. The text edit scored 80 against 76 for paths and 79 against 76 for filled shapes in matched reviews. A third reviewer tied the text and filled edit at 76 and scored the path edit 74. Text was the only condition with illustration scores of at least 90 in every review. [Draft and exact prompts](returning-leg-pose-experiments.json) · [Blind comparisons](returning-leg-pose-paired.json)

The filled guide covered more of the intended right heel window. Near-white share in that window was 13.88%, compared with 17.29% on the source and 44.30% on the text edit. Both pale paint and white paper contribute to this measurement. The text-only cover's review found clearer bends overall. The follow-up that lowered the rear boot left the toe and heel harder to distinguish in the crop. [Frame and local measurements](returning-leg-pose-measurements.json)

The crown-light follow-up kept the new pose and changed 0.88% of sampled pixels outside the hair window. It beat the outgoing cover 79 to 71 and 88 to 81, and its immediate input 79 to 78 and 80 to 77. It still has continuous crown bands, dark hem openings and a chain that clears the lower credits. Its four style reviews were 79, 88, 79 and 80. Selecting the lower-middle score of 79 lowered the ten-cover average from 84.7 to 84.5 despite both direct wins. At this stage the ledger contained 573 renders and 826 blind rechecks. [Blind comparisons](returning-leg-pose-paired.json)

## Weaving a chain through the credits and restoring the pale lower field

Rings' lower chain edits used the same request with and without a transparent route. Both drew the right-edge descent and the loop under the foreground leg. The two edits tied at 80 and at 83 in blind review. The guide put a visible fragment between the credit rows, but it appeared upright and detached. A follow-up to the text edit exposed a partial link on the diagonal between rows. It changed 0.54% of sampled pixels outside the planned window and beat the outgoing cover 81 to 77 in both reviews. Reviewers still saw an abrupt fragment near the second rule and smoother metal than in the source. [Prompts and path draft](chain-and-pastel-trim-experiments.json) · [Blind comparisons](chain-and-pastel-trim-paired.json)

Both initial Leap edits and the follow-up returned narrow covers within 0.07% of the source aspect ratio. Adding the pale color field and partly visible underskirt beat the trim-only edit 72 to 65 and 80 to 72. Extending the shaded scallops led the pale-field version 83 to 81 and 80 to 78, and beat the outgoing wider cover 83 to 74 and 80 to 73. The lower colors still blend too evenly, and the skirt has stronger satin highlights than the source. [Trim and edit measurements](chain-and-pastel-trim-measurements.json) · [Blind comparisons](chain-and-pastel-trim-paired.json)

Both follow-ups entered the selection at the lower of their two style reviews, 81 for Rings and 80 for Leap. The ten-cover average was 84.4, compared with 84.5 before these replacements. The ledger then contained 579 renders and 844 blind rechecks.

## Painting broad cobalt planes and localized reflections

Leap and Tide used matched fabric repaint drafts with and without an optional four-tile paint board. The board supplied example light transitions and crease scale. The prompt kept the existing pose, silhouette, crop and print. A follow-up on each board-assisted edit tested a small reflected-light correction. All six renders held the source aspect ratio within 0.50%. [Prompts and board recipes](diffuse-blue-fabric-experiments.json) · [Trim and paint measurements](diffuse-blue-fabric-measurements.json)

Leap's board-assisted version brought in broader cobalt planes and clearer tapered crease marks. It led the text-only edit 82 to 74 and 85 to 79. The follow-up restored a short pale flash and a dark break at the crossing sleeve's elbow. It beat the board version 84 to 83 and 86 to 84, and the outgoing cover 84 to 78 and 86 to 78. It changed 3.06% of sampled pixels outside the planned window. The central skirt light is still larger and more uniform than the source's patchier blue-gray reflections. [Blind comparisons](diffuse-blue-fabric-paired.json)

Tide's board-assisted version beat the text edit 81 to 76 in both comparisons. Both lowered the cobalt in the upper uniform enough to score below the outgoing cover. A local brighter knee reflection raised the 90th-percentile luma in that crop from 0.463 to 0.514, toward the source's 0.616. The chest and sleeves still read as too muted, and the follow-up also lost both comparisons with the outgoing cover. Tide remains unchanged in the selection. [Paint measurements](diffuse-blue-fabric-measurements.json) · [Blind comparisons](diffuse-blue-fabric-paired.json)

Leap entered at the lower style review of 84. The ten-cover average rose from 84.4 to 84.8, with zero covers at 100/100. The ledger then contained 585 renders and 862 blind rechecks.

## Placing a larger portrait and hair that crosses the trim

Two compact edit drafts tested the same instructions with and without a full-size transparent placement guide. The Leap guide marked two broad hair masses crossing the top and left edges. The Rings guide marked the larger crown, face and neck in front of the lower display type. All six covers, including the two local follow-ups, held the source aspect ratio within 0.07%. [Prompts and guide drafts](portrait-contact-edits-experiments.json) · [Trim and edit measurements](portrait-contact-edits-measurements.json)

The Leap guide directed both hair groups through the trim, while the text-only edit turned the upper fan back inside the page. The guide led the text edit 83 to 79 and 81 to 77. The broken-paint follow-up split its two comparisons against the guide. The two variants received illustration scores of 89 and 87 in one recheck, so the selected Leap cover stays in place. [Blind comparisons](portrait-contact-edits-paired.json)

The Rings guide restored the crown-to-masthead overlap and led the text edit 85 to 82 and 79 to 78. The orb follow-up made the pale inner cells more distinct and changed 1.29% of sampled pixels outside its planned edit box. It beat the guide version 82 to 79 and 83 to 81, and led the outgoing cover 82 to 75 and 83 to 79. The pale orb cells still have heavier dividers than the source, and hair highlights and cloth folds remain smoother. [Edit evidence](portrait-contact-edits-measurements.json) · [Blind comparisons](portrait-contact-edits-paired.json)

Rings entered the shortlist at its lower follow-up style review of 82. The ten-cover style average rose from 84.8 to 84.9. Zero met the 100/100 threshold. The ledger then contained 591 renders and 880 blind rechecks.

## Separating the cyan inlay and testing a steeper cuff

Steel Warden and Tide each used a compact lower-geometry edit with and without a transparent placement guide. Steel Warden moved an illuminated cyan inset onto the silver plate and repositioned the gold bracket. Tide changed the direction of the foreground leg and the shape of its cuff. All seven trial covers, including the follow-ups, measured within 0.07% of the source aspect ratio. [Prompts and placement drafts](lower-geometry-edits-experiments.json) · [Measurements](lower-geometry-edits-measurements.json)

Both Steel Warden methods moved the inset onto silver. The text-only edit led the guide 84 to 82 and 81 to 80. The split-inset follow-up made two distinct forms, while both remained below the blade. A separate edit from the guide version tucked the upper facet behind the blade and kept the lower channel separate. It led the outgoing cover 82 to 76 and 85 to 79. Its illustration scores were 89 and 90, so it missed the illustration minimum in one review. The right gold reflection remained narrow and the plate brushwork stayed more uniform than source. [Blind comparisons](lower-geometry-edits-paired.json)

Tide's guide gave the pale cuff more thickness around the stocking. It split comparisons with the outgoing cover, 83 to 80 and 85 to 86. Extending the red welt clarified the turn, but the raised leg still tilted uphill and hid more of the rear sleeve. Both reviews scored that follow-up 88 for illustration. A future geometry edit can use the outgoing cover's lower knee and visible rear forearm as fixed landmarks. [Blind comparisons](lower-geometry-edits-paired.json)

The shortlist stayed at 84.9 on average, with zero covers meeting the 100/100 style target. The ledger then contained 598 renders and 903 blind rechecks.

## Revising the two-person diagonal and seated glove contacts

Duet and Throne tested the same local silhouette edits with and without a full-size transparent placement guide. Both text-only versions kept the narrower input, about 3.0% below the source width-to-height ratio. Both guides and all three follow-ups returned a ratio within 0.07% of the source. [Exact inputs and prompts](figure-contact-edits-experiments.json) · [Frame and measurements](figure-contact-edits-measurements.json)

Duet's text edit opened the white gap and made the leaning shoulder and sleeve read continuously. It led the guide 79 to 77 and 81 to 80. A folio proof brought that version to the source trim and added a navy disc with a white number. The final edit moved the credits onto the chair, rounded the visible armrest terminal and softened the gold directly behind the print. It beat the reframe 78 to 75 and 85 to 84, and the outgoing cover 78 to 73 and 85 to 77. Both reviewers gave it 91 for illustration. The central armrest is now flatter and more uniformly amber than the source. [Blind comparisons](figure-contact-edits-paired.json)

Throne's guide brought both gloves in around the raised knee and led the text edit 85 to 80 and 85 to 83. Shortening the left fingertips split the two follow-up comparisons with the guided edit. Both received a finish score below 90 in one recheck. The existing Throne cover stays selected. [Blind comparisons](figure-contact-edits-paired.json)

Duet entered at the lower style review of 78. The outgoing cover's archived score was 87 and its two direct rechecks in the final groups were 73 and 77. The selection average was 84.0, down from 84.9. The ledger then contained 605 renders and 926 blind rechecks.

## Curving gold reflections and opening the visible eye

Duet and Profile Runner used the same compact local finish instructions in two conditions per cover, with and without a four-tile detail board. All six results, including both follow-ups, measured within 0.13% of the source aspect ratio. [Exact prompts and board recipes](local-finish-edits-experiments.json) · [Measurements](local-finish-edits-measurements.json)

In Duet, the written edit restored curved cream and rose light beside a brown return while keeping the pale outline around the credits. It beat the board-assisted edit 82 to 80 and 83 to 80, and beat the outgoing cover in all four shared reviews. The rounded terminal follow-up split the two comparisons with the text edit. Its lower end became a dark oval opening in one recheck. The selected text edit still has a near-straight cap and hard fingertip shadows. [Blind comparisons](local-finish-edits-paired.json)

In Profile Runner, lightening the cheek and reducing edge marks in the two initial conditions left the eye narrow. The targeted follow-up widened the lid opening from the original selected cover and kept the upward gaze. It won 86 to 84 and 80 to 79 against that cover, with an illustration score of 94 in both comparisons. The outer lash still reads as a continuous wing, and the jaw shade remains straighter than in the source. [Blind comparisons](local-finish-edits-paired.json)

Both replacements enter at style 80 on their conservative recorded reviews. The ten-cover average is 83.7, compared with 84.0 before the replacements. Zero meet the 100/100 style target. The ledger contains 611 renders and 944 blind rechecks. [Ten-cover selection](reviews.json)

## Repainting from a reduced-color underpainting

Action and Profile Runner each received a direct full illustration repaint and a repaint from a reduced-color underpainting made with GPT Image. Within each pair the finish prompt and the six-tile paint board were identical. The only changed input was the first image. The preparation pass retained the editorial composition and replaced internal gloss and shading with simpler shape masses. Each condition had one render. [Prompts and board recipes](material-rebuild-experiments.json)

| Compared repaint | Direct style /100 | Staged style /100 | Selected cover in the same reviews |
| --- | ---: | ---: | ---: |
| Action | 79, 79 | 70, 69 | 81, 78 |
| Profile Runner | 74, 77 | 77, 80 | 80, 83 |

Action's staged version simplified some palm and hair lines. Its braid, links and cloth lost reflected light and tonal range. Both reviews scored it below 85 for finish. Profile Runner's staged version kept the softer hip turn and beat the direct repaint in both comparisons, but the existing cover retained stronger material separation and finish. Both profile repaints scored below the required illustration minimum in their first two reviews. [Blind comparisons](material-rebuild-paired.json)

Two local follow-ups started from the selected covers. Action's palm edit split the two style comparisons and scored 88 for finish in one. Profile Runner's sleeve edit shortened the bright reflection but lost both style comparisons. Reviewers saw broader gradients where the source uses small irregular fold highlights. Sampled drift outside the edits was 0.92% for Action and 0.90% for Profile Runner. All six new finished renders held the source aspect ratio within 0.13%. [Frame, color and drift measurements](material-rebuild-measurements.json)

Keep the modeled paint as an edit target when the principal style gap is the width, color or edge of a reflection. Give the light a specific fold location, one firm edge at contact and a short transition into the surrounding midtone. Compare all changes at thumbnail and detail scales. The selection remains at 82.5 style on average, with zero covers at 100. The ledger contains 623 finished covers and 980 blind rechecks. [Ten-cover selection](reviews.json)

## Separating the volume marks from nearby artwork

Action and Duet each tested an at-scale transparent press proof against the same text without the proof. Both edits drew three small print groups on the existing generated cover, including the colored volume badge, two ruled credit pairs and the publisher imprint. The plate carried only the ink shapes and their relative type sizes. The original generated cover remained the first attachment. [Prompts and press-proof drafts](print-accents-experiments.json)

| Cover | Text alone /100 | Transparent proof /100 | Previous cover in the two follow-up reviews | Selected follow-up in the same reviews |
| --- | ---: | ---: | ---: | ---: |
| Action | 77, 78 | 79, 79 | 74, 77 | 80, 81 |
| Duet | 78, 72 | 79, 73 | 72, 74 | 76, 76 |

The proof won both matched comparisons for each cover. It gave Action a more compact white numeral, lower centered credit pairs and a small red publisher mark. Duet gained a darker layered badge rim, more prominent names and a more condensed imprint. Across the four first renders, 0.89% to 1.84% of sampled pixels outside the print windows changed above threshold. All six renders held the source aspect ratio within 0.07%. [Frame, print and drift measurements](print-accents-measurements.json)

Action's follow-up lowered the chain to open a white pocket around the red badge. The chain still grazes the disk and one reviewer saw a pointed link end below it. Duet's follow-up feathered the hard credit outline and kept the printed words legible against gold. The remaining halo is warmer than the near-white one in the source. Both follow-ups beat their initial proof version and the previous selected cover in both comparisons. [Blind comparisons](print-accents-paired.json)

Action enters the selection at style 80 and illustration 90. Duet enters at style 76 and illustration 92. The two changes offset in the archived ratings, keeping the ten-cover average at 82.5. The ledger contains 629 cover renders and 998 blind rechecks. Zero covers meet the 100/100 style target. [Ten-cover selection](reviews.json)

## Painting the crown and restoring the rear chain

Épée and Reaching Cartographer used one compact repaint prompt each. Both conditions used the same four-tile paint board. The second condition added a transparent full-size plate mapping the pale crown, darker turn and smaller broken accents. These were single renders per condition. [Exact prompts, boards and plates](crown-planes-experiments.json)

On Épée, the board alone led 82 to 80 and 84 to 82 against the added plate. Its dark blue-violet turn stayed clearer, and 2.77% of sampled pixels changed outside the edit window, compared with 7.03% with the plate. Against the selected Épée, the board won three comparisons and lost one. The later cream flecks detached from the underlying fringe paint and received 89 for finish in one review. The existing Épée remains selected. [Trim, color and drift evidence](crown-planes-measurements.json) · [Blind comparisons](crown-planes-paired.json)

On Reaching Cartographer, adding the full-size plate brought the page within 0.07% of the source aspect ratio. The board alone stayed about 3% narrower. The initial paint edits lost their comparisons against the selected cover. Lowering the rear forearm opened white space around the credits, but the upper chain became too horizontal. The final edit restored a sloping silver-gray arc and a short return beside the lowered wrist, with 0.95% sampled change outside the edited area. It led the arm-only edit 75 to 73 and 82 to 79, and the outgoing cover 75 to 73 and 82 to 80. Both final reviews gave it 90 for illustration. The rear grip still reads as a fist, and part of the chain fades before the credit column. [Blind comparisons](crown-planes-paired.json)

The new Reaching Cartographer enters at the lower style score of 75. The earlier archive score of 86 came from a different group of reviewers. The change brings the recorded ten-cover average to 81.4, with zero covers at the 100/100 target. The ledger contains 636 finished renders and 1,021 blind rechecks. [Ten-cover selection](reviews.json)

## Comparing reference crop detail on the rear metal plate

The Steel Warden trial used one compact edit draft and a matrix compiled with the toolkit's `experiment` command. The text-only control omitted the finish board. Two other requests shared identical prompt text and exchanged only that file. One used four full-detail crops and the other used the same crops on a ten-by-ten sample grid. The edit target and colors requested were common to all three. A fourth render from the full-detail result consolidated the white reflection at the stepped bevel. [Draft, matrix and compiled prompts](blade-warm-rear-plane-experiments.json)

The full-detail result beat the sampled board by one point in both comparisons. It tied the text-only render at 79 and beat it 77 to 76 in the repeat. It also led the outgoing cover in all six comparisons, with smaller areas of light and a clearer gold-to-steel contact. One reviewer scored its finish at 89. The pale-plane follow-up split its two comparisons against the detail result and received finish scores of 85 and 88. The latest draft can focus on the plate's stepped side plane when the larger white reflection is already in balance. [Blind comparisons](blade-warm-rear-plane-paired.json)

The four renders came within 0.07% of the source aspect ratio. The full-detail render changed 2.95% of sampled pixels outside the planned edit region, and the pale-plane follow-up changed 1.38% outside its own region. The incumbent stays selected. The benchmark contains 640 finished covers and 1,035 blind rechecks. The ten-cover style average remains 81.4, with zero at the 100/100 threshold. [Trim, color and drift](blade-warm-rear-plane-measurements.json) · [Ten-cover selection](reviews.json)

## Separating the far glove and right-edge plate silhouettes

Steel Warden used one edit draft for a text control and two transparent guide options. The first guide marked only the desired upper and lower paper openings. The second added cuff and plate geometry. The target and written instructions were identical across both guide requests. The openings-only guide led the more detailed guide 74 to 73 and 74 to 72, and led the text control 79 to 76 and 81 to 78 in separate matched reviews. It split its four comparisons against the incumbent and scored below 90 for finish in three reviews. The three initial renders restored the visible glove but let the paper openings merge into a large white lower-right field. [Draft, guide recipes and exact prompts](blade-open-silhouette-experiments.json)

A separate rear plate pass from the opened version partly restored the blue backing, while its tested bottom-right strip remained completely near-white. A glove-only pass from the incumbent preserved the original lower crop but left the pale wash behind the glove. The final pass removed the wash from a small upper-right notch while keeping the low plate. Near-white share under the far glove increased from 12.50% in the incumbent to 80.81% in the final edit, against 100% in the source window. The final edit kept the source aspect ratio within 0.07%. [Crop, color and drift measurements](blade-open-silhouette-measurements.json)

The final edit beat the incumbent 77 to 73 and 80 to 75. Reviewers preferred the white opening between the far glove and the rising blade. Its finish scores were 86 and 89. The broad lower plate and fragmented facial ink still need work. The incumbent remains selected. The benchmark contains 646 finished covers and 1,053 blind rechecks. The ten-cover style average remains 81.4, with zero covers passing the 100/100 gate. [Blind comparisons](blade-open-silhouette-paired.json) · [Ten-cover selection](reviews.json)

## Comparing solid paint swatches with full-detail crops

Throne and Leap each used a single compact draft and two versions of the same eight-tile board. One kept the crop detail. The other used `sampleGrid: 1` to show only the average RGB color inside each crop, excluding board padding. Both requests kept the same text, original cover, crop coordinates and sample order. [Drafts, matrices and board recipes](paint-swatches-experiments.json)

On Throne, the two board treatments split their direct comparisons. Both darkened the cape and dimmed the knee too far, and both lost against the selected cover. A separate two-shape plate restored the source trim to within 0.07% and kept the original red cape. Its lilac knee marks looked detached from the rounded form. Reviewers scored that follow-up 85 and 86 for finish. [Blind comparisons](paint-swatches-paired.json)

On Leap, the solid board led the detailed board 71 to 70 and 74 to 73. It split comparisons with the selected cover. The more muted blue-violet skirt and deeper welt helped, while long woven highlights still read more like satin than the source's separate painted patches. The text-only follow-up produced repeated diagonal bands and was about 3.06% narrower than the source. [Trim, local color and drift](paint-swatches-measurements.json)

The original Throne and Leap covers stay selected. The benchmark contains 652 finished renders and 1,071 blind rechecks. The ten-cover average remains 81.4 style, with zero covers at 100/100. [Ten-cover selection](reviews.json)

## Rechecking portrait and sword variants before repainting

Épée and Profile Runner each brought two original-art archive challengers into two new independent comparisons. The current Épée led both older covers in both groups. Its cyan glove and better crown contrast held up, while the left hair loop left a conspicuous white opening and the blade had a long diffuse sheen. Profile Runner's older portrait insert split its two comparisons with the current cover. Reviewers saw good face and fabric paint on the older insert and a crop advantage on the current cover's book and far arm. [Archive and edit comparisons](archive-informed-edits-paired.json)

The Épée text control filled the left opening behind the existing pink lock and gave the blade a shorter, more faceted reflection. It led the placement plate in both groups. It beat the prior selected cover three times and tied once, with recorded style scores of 83, 88, 84 and 83. The warm-fringe follow-up split its comparisons against the incumbent, with the longer pale highlight softening the desired paint breakup. [Prompts and guide recipes](archive-informed-edits-experiments.json)

The Profile Runner finish board brought the hair closer to the reference's warm gray and pale cream while retaining the existing book crop. It beat the text edit in both groups and the outgoing cover in all four shared groups. Reviewers rated it 83, 79, 79 and 75 for style. The softened eyelid follow-up tied it in both groups. The board edit stays selected. The front sleeve and hip retain longer shiny blue reflections than the source. All six finished renders held the reference ratio within 0.13%. [Crop, color and drift measurements](archive-informed-edits-measurements.json)

The two replacements enter at 83 and 79 style under the lower-middle selection rule. The ten-cover average falls from 81.4 to 81.1 because the older Épée score came from a different reviewer and was higher than the new recorded score. Zero covers meet 100/100. The ledger contains 658 finished renders and 1,101 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Testing a painted material study on Tide and Leap

GPT Image generated a six-tile study from reference crops of fabric, brass, glove and skin. Each lane used two full-cover edit requests with identical wording and the same first input. The second input was either the crop board or the generated study. The crop board led on Tide at 79 to 77 and 78 to 77. Leap split at 81 to 79 and 71 to 73 in the same order. This comparison used one render per condition. [Drafts and exact attachment order](shared-material-study-experiments.json) · [Shuffled blind reviews](shared-material-study-paired.json)

Two single-target edits followed the reviews. On Tide, the shorter crease and broken cyan reflection split against the selected cover at 79 to 81 and 82 to 80. Reviewers still saw a broad horizontal blue area where the reference has a diagonal foreground fold. On Leap, grouping the electric-blue hair strands into broad teal locks with pale lavender light won at 83 to 80 and 84 to 82 against the selected cover. Reviewers gave it 92 and 91 for illustration and 98 for cover type in both comparisons. Their remaining concerns included continuous hair sheen and the size and line density of the glove. All six covers held the reference aspect ratio within 0.11%. The Leap hair edit changed 2.68% of sampled pixels outside the planned window. [Blind comparisons](shared-material-study-paired.json) · [Frame and edit measurements](shared-material-study-measurements.json)

The selected Leap records the lower of its two style scores, 83. The outgoing archived score was 84 from an earlier reviewer, so the ten-cover average moves from 81.1 to 81.0 despite both direct wins. The ledger holds 664 finished covers and 1,119 blind rechecks. Zero selected covers meet 100/100. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Mapping silhouette and paint on Reach and Duet

Each cover had a text edit and a matched edit with a transparent, full-size map. The Reach map grouped the coral hair locks and marked the rear finger position. The Duet map marked the knee, lower hem and three brass values. The compiled requests shared the same target and editing instructions. The map variant added one attachment and its usage line. This comparison used one render per condition. [Exact prompts and map drafts](paired-shape-maps-experiments.json)

Reach's mapped edit beat the text edit at 80 to 78 and 80 to 79. Reviewers found the narrower upward hair lock and loose rear grip closer. A follow-up repainted the large foreground hand and earned 82 and 81 for style, against 76 and 74 for the selected cover in those comparisons. Its illustration finish scores were 89 and 88. The wider skirt, more saturated sash and softer palm transitions remained distinct. An archive recheck gave the selected cover 87 for style and 89 for finish, with style scores of 82 and 84 for its two older challengers. [Blind comparisons](paired-shape-maps-paired.json)

Duet's mapped edit beat the text edit at 81 to 80 and 79 to 78. It kept more of the surrounding cover stable. In the sampled pixels outside the intended edit window, 2.05% changed above threshold with the map and 7.34% changed with text alone. Reviewers still saw a rounded opening at the knee, and one gave the mapped edit 89 for finish. The brass repaint from the text edit scored 75 for style in both groups. The flatter gold bands clashed with the existing glossy chair back. The older dark-folio version led one archive comparison at 77 to 76, with the credits still in the white margin. [Frame and edit measurements](paired-shape-maps-measurements.json) · [Blind comparisons](paired-shape-maps-paired.json)

All six renders held the reference aspect ratio within 0.07%. The shortlist remains at 81.0 for style, with zero covers at 100. The ledger contains 670 covers and 1,143 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Repainting close-up light on Reach and Duet

GPT Image first repainted a crop of Reach's foreground hand and a crop of Duet's armrest. The final full-cover requests both used the generated cover as the target and the same source finish crop as the second attachment. The version with a painted study added that study as image three and one line describing its role. Each condition had one finished cover. [Crop boxes, drafts and exact prompts](close-study-repaints-experiments.json)

Reach's direct cover scored 81 and 84 for style, against 80 in both reviews for the outgoing cover. The study-assisted version scored 80 and 85. Both versions cleared 90 for illustration in both reviews. The direct version won both comparisons against the outgoing cover. Reviewers still noted rounded finger pads, smooth palm and skirt paint, and a shorter lower chain. [Blind comparisons](close-study-repaints-paired.json)

Duet's direct cover scored 80 in both comparisons against 76 for the outgoing cover. It earned illustration scores of 90 and 93. The study-assisted version scored 77 and 78 for style, with a brighter hotspot and thinner pink glints. The direct edit kept the closest yellow-to-brown range, with long regular reflections still visible. Outside the planned paint windows, the direct renders changed 1.09% and 1.71% of sampled pixels on Reach and Duet, respectively. The study-assisted edits changed 1.41% and 2.63%. All four finished covers held the reference ratio within 0.07%. [Blind comparisons](close-study-repaints-paired.json) · [Frame and drift measurements](close-study-repaints-measurements.json)

The direct Reach and Duet edits enter the shortlist at 81 and 80. The ten-cover average rises from 81.0 to 82.0. Zero covers meet 100/100 for style. The ledger contains 674 finished covers and 1,151 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Comparing edit wording on Profile Runner and Action

The experiment matrix now accepts replacement edit instructions. Each pair used the same target, source crop, brief and preservation directions. One version described the visible changes in general terms. The other specified where the changes should meet neighboring shapes. The compiled manifests confirmed that only the requested-edit lines changed. Each version had one render. [Exact prompts and crop recipes](contact-wording-experiments.json) · [Edit wording matrix format](../../skills/gpt-image-prompt-craft/references/draft.md#compile-a-reference-experiment)

Profile Runner's shorter wording produced a narrower hip and a segmented blue-gray stripe, with style scores of 80 and 83. Those results led the explicit-contact version's 78 and 77 and the outgoing cover's 74 and 77. The broader edit changed 12.56% of sampled pixels outside the planned windows, compared with 1.69% for the explicit version. Reviewers still found smoother shading on the hip and glove and more spread in the hair than in the source. [Blind comparisons](contact-wording-paired.json) · [Frame and drift measurements](contact-wording-measurements.json)

The explicit Action version kept the back forearm cropped at the left trim and closed the chain loop below the badge. It scored 81 and 80, against 79 and 78 for both the simpler edit and the outgoing cover. The simpler edit rendered an extra visible palm near the credits. The selected Action still has a wider lower skirt and brighter metal highlights. All four covers held the reference ratio within 0.07%. [Blind comparisons](contact-wording-paired.json) · [Frame and drift measurements](contact-wording-measurements.json)

Both revisions enter at 80 for style and clear 90 for technical finish and cover type in both blind reviews. The shortlist average rises to 82.1 and zero covers reach 100. The ledger contains 678 completed covers and 1,159 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Editing fold geometry and paint together or in sequence

The combined request included two instructions about the same fabric, one for fold geometry and one for paint. The staged version rendered the geometry instruction first and used that cover as the target for the paint instruction. Both paths kept the same finish crop, brief, and preservation directions. The geometry-only covers also received blind reviews. [Exact prompts and input order](fold-pass-order-experiments.json)

Action's combined edit led the two-pass edit at 84 to 82 and 81 to 79. It also lost one direct comparison against the outgoing cover at 79 to 82. The two-pass edit beat the outgoing cover in both of its comparisons at 82 to 79 and 79 to 77, with finish scores of 90 and 92. Reviewers still found the rolled skirt darker and smoother than the source. The selected two-pass cover changed 7.73% of sampled pixels outside the planned window relative to the initial cover. The combined edit changed 2.09%. [Blind comparisons](fold-pass-order-paired.json) · [Frame and drift measurements](fold-pass-order-measurements.json)

Profile Runner's combined and two-pass versions split their direct comparison at 81 to 83 and 82 to 81. The combined version led the outgoing cover in all three shared reviews, with 81, 81 and 82 for style. It gave the cuff a more economical crease and the hip a smaller blue reflection, while the glove lighting and fabric remained smoother than the reference. Its changes outside the window measured 4.23%, compared with 5.82% cumulative change in the two-pass version. All six renders stayed within 0.07% of the source aspect ratio. [Blind comparisons](fold-pass-order-paired.json) · [Frame and drift measurements](fold-pass-order-measurements.json)

Action enters the selection at style 79 on its lower blind score. Profile Runner enters at 81. The two changes offset each other in the archive and the ten-cover average stays at 82.1. Zero covers meet the 100/100 threshold. The ledger contains 684 completed covers and 1,171 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Comparing local and full-cover references for overlapping shapes

Rings and Steel Warden each used the same edit prompt and starting cover with two alternatives for the second input. One was a crop of the target junction and the other was the complete source cover. The toolkit verified that the compiled prompt stayed identical when the attachment changed. Each condition used one render. [Exact prompts and crop recipes](junction-reference-scope-experiments.json)

Rings' cropped reference led the full-cover reference at 83 to 81 and 81 to 80. It also led the selected cover in all four shared comparisons. The shorter angular bands and muted gold buckles improved leg separation. Its finish scores were 94, 89, 92 and 89. Simplifying the raised glove led the selected cover at 80 to 75 in both shared reviews. Reviewers saw stronger blue-white grouping and a mismatch with the other glove, with finish scores of 90 and 87. [Blind comparisons](junction-reference-scope-paired.json)

Steel Warden's crop and full reference split at 81 to 82 and 80 to 79. The full reference produced a clearer rear blade in the first review and changed 7.50% of sampled pixels outside the edit window, compared with 5.13% for the crop. The foreground steel follow-up broke the continuous reflection, earning 79 and 82 for style and 90 and 91 for finish. The selected cover scored 81 and 83 in those groups, with a better white opening around the rear blade. All six covers stayed within 0.07% of the reference aspect ratio. [Blind comparisons](junction-reference-scope-paired.json) · [Frame and drift measurements](junction-reference-scope-measurements.json)

The shortlist average remains 82.1, with zero covers at 100. The ledger contains 690 completed covers and 1,189 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Matching finishes across neighboring surfaces

The wording matrix compiled one request for a single surface and another with one extra instruction for an adjoining surface. Both retained the same generated edit target, source crop and preservation directions. Rings started from the previous glove study with its blue-white raised palm and thigh buckles. Steel Warden started from the selected cover with the right-side blade opening. Each version had one full render. [Exact prompts and input order](material-continuity-experiments.json)

On Rings, bringing the far glove into the existing blue-white treatment scored 82 and 83 for style, against 77 and 78 for the selected cover. The two-glove version scored 80 and 82. The far-glove version earned 93 and 92 for finish. Reviewers still saw the glossy face, hair and cloth as departures, and one wanted a small defining crease on the far palm. [Blind comparisons](material-continuity-paired.json)

Steel Warden's blade-only repaint scored 79 and 82 for style and 90 and 91 for finish. It beat the selected cover by three style points in both shared reviews. Adding the adjoining lower plate split the style comparison with the blade-only repaint at 80 to 79 and 81 to 82, and received 89 for finish in one review. The rear opening and front cutting edge remain distinct. The lower armor still shows more sheen and panel lines than the source. The blade-only version changed 3.86% of sampled pixels outside the larger shared edit area, compared with 6.54% for the two-surface version. All four full covers held the reference ratio within 0.07%. [Blind comparisons](material-continuity-paired.json) · [Frame and drift measurements](material-continuity-measurements.json)

Rings and Steel Warden enter at their lower style reviews, 82 and 79. The outgoing Steel Warden had an archived 84 from an earlier reviewer, so the recorded ten-cover average moves from 82.1 to 81.6. Zero selected covers reach 100. The ledger contains 694 complete covers and 1,197 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Reordering hair reference crops on Reach and Duet

The experiment compiler kept each generated edit target first and reversed the other two images. One crop showed the matching cover and the other showed similar hair paint on another source cover. The usage text followed its crop, with only its number and position changing. The prompts kept the same edits and preservation instructions. Each order had one render per cover. [Compiled prompts and crop recipes](hair-reference-order-experiments.json) · [Attachment order matrices](../../skills/gpt-image-prompt-craft/references/draft.md#compile-a-reference-experiment)

Reach's matched-first edit produced more coherent fringe groups and scored 82 and 85 for style, one point ahead of the analogue-first edit in both comparisons. The outgoing cover scored 81 and 82. Reviewers still saw brighter sash color, warmer skin and more even highlights than in the source. The matched-first edit changed 0.66% of sampled pixels outside the planned window. [Blind comparisons](hair-reference-order-paired.json) · [Frame and drift measurements](hair-reference-order-measurements.json)

Duet's orders split at 78 to 77 and 80 to 82. Both repainted the pale shoulder fringe blue. The follow-up restored the silver fringe and kept the grouped navy hair. Its style scores were 80 and 78, compared with 73 and 76 for the outgoing cover in the same reviews. Its finish scores were 94 and 91. The chair remains more glossy and the gap between the faces is wider than in the source. All five renders stayed within 0.07% of the source aspect ratio. [Blind comparisons](hair-reference-order-paired.json) · [Frame and drift measurements](hair-reference-order-measurements.json)

Reach and Duet enter at their lower blind style scores of 82 and 78. The outgoing archives used 81 and 80 from earlier groups, so the recorded average moves from 81.6 to 81.5. Zero covers reach 100. The ledger contains 699 complete covers and 1,210 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Transferring a before-and-after fold example

The example board placed matching crops from the two Action covers side by side. The right tile showed the completed skirt edit, with broader curved cloth planes and localized teal and lilac light. Tide and Throne each received one render with their own source detail and one that added the same Action pair. The matched requests shared the same target and change instructions. [Exact prompts and board recipe](fold-example-transfer-experiments.json)

Tide's before-and-after condition split with the crop alone at 81 to 79 and 80 to 81. The selected cover led both conditions in both comparisons. A local sleeve edit on the selected cover softened its blue rim and tied it at 83 in both later reviews. Reviewers still wanted clearer light separation around the sleeve. All three Tide covers came within 0.07% of the reference aspect ratio. [Blind comparisons](fold-example-transfer-paired.json) · [Frame and color measurements](fold-example-transfer-measurements.json)

Throne's crop alone led the example at 84 to 82 and 81 to 78. A separate rear-knee edit led the existing cover in four matched reviews, with style scores of 86, 85, 85 and 81. It was about 3% narrower than the reference and received 89 and 88 for finish in two reviews. Reframing with a prior wider render brought the aspect ratio to within 0.13% of the source. Its sharper knee cap scored 82 and 78 for style and 87 and 83 for finish. [Blind comparisons](fold-example-transfer-paired.json) · [Frame and color measurements](fold-example-transfer-measurements.json)

The ten-cover selection stays at 81.5 on average, with zero at 100. The ledger contains 706 full-cover renders and 1,233 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Repeating the same reflection edit

Tide and Throne each received two new renders with their previous exact prompt and identical edit target. The compiled inputs matched the previous requests and all six new cover files had distinct hashes. Blind packs included the active cover. This tests consistency over two additional draws per prompt. [Exact prompts](reflection-repeatability-experiments.json) · [Frame and paint measurements](reflection-repeatability-measurements.json)

Tide's repeats scored 82 and 82, and 80 and 83. The current cover scored 83 and 84 in the shared reviews. Differences were concentrated in the width of the sleeve light and how dark the sleeve stayed against the paper. Throne's repeats scored 82 and 84, and 83 and 85. Both beat the current cover's 81 and 83. Reviewers preferred the second repeat's separated knee reflections and gave it 92 for finish in both reviews. [Blind comparisons](reflection-repeatability-paired.json)

Throne's framing-only attempts scored 81 and 79 each. The first came back about 3.00% narrower than the source and the guide-assisted version about 3.06% narrower. The second repeat is about 2.84% narrower, compared with 3.00% for the outgoing cover. It enters the provisional shortlist because it improves the ratio and wins both matched style comparisons while meeting the finish and cover-type minimums. A provisional replacement can keep or reduce an existing trim difference above 2%. The strict style gate still requires 100/100. The archived mean moves from 81.5 to 81.3 because the older Throne score of 85 came from a different review group. The ledger holds 712 completed renders and 1,245 blind rechecks. [Ten-cover selection](reviews.json) · [Full ledger](trials.json)

## Matching the front knee's reflected light

Two edits kept the same Throne target and requested its existing ratio. One asked for dark fabric planes under a short lilac cap. The other asked to paint over the long sheen and keep an even smaller crest. Both returned more than 5.7% wider than the source and lost their two blind comparisons. The first scored 77 and 75 for style. The second scored 75 and 73. The shared target scored 81 and 79. Both reviewers saw too little tonal variation below the knee. [Exact prompts](throne-front-knee-reflection-experiments.json) · [Blind comparisons](throne-front-knee-reflection-paired.json)

A follow-up asked for a broad cap and two subdued midtones, using the source's ratio in the prompt. It returned within 0.29% of the source's ratio and scored 77 and 82 for style, compared with 80 and 82 for the target. Illustration finish was 91 and 93. The normalized shin patch moved from a mean luminance of 0.303 on the target to 0.221, closer to the source's 0.240. Reviewers still saw an overly soft transition from the lilac cap into the shadow. The style average remains 81.3 across the shortlist. The ledger holds 715 complete renders and 1,252 blind rechecks. [Paint and trim measurements](throne-front-knee-reflection-measurements.json) · [Trial ledger](trials.json)

## Using color and grayscale crops to repaint Duet's jacket

Three Duet edits used the same jacket direction and full-cover target. The color and grayscale boards used the same two source crops, so their prompts and positions stayed fixed. The words-only edit omitted the board and its usage line. All three restored a pale plane through the sleeve. Reviewers saw a clearer, smoother silver stripe in the two board-assisted versions and grain across the words-only shoulder. [Exact prompts and board recipes](duet-jacket-value-study-experiments.json)

The color edit scored 78 and 84 for style against 72 and 76 for the outgoing cover. The grayscale edit scored 78 and 82 against 72 and 75. The two edits tied at 78 when reviewed together. The words-only edit scored 78 and 79 and had one illustration score of 89. All three renders stayed within 0.11% of the source ratio. The color and grayscale edits each met the illustration and manga-type minimums in both reviews. The color edit enters at the lower style score of 78 because it changed 1.72% of sampled pixels outside the planned edit window, compared with 3.47% for grayscale. The chair still has more and narrower glints than the source. The shortlist average stays at 81.3, with zero of ten at 100 for style. The ledger contains 718 complete renders and 1,258 blind rechecks. [Blind comparisons](duet-jacket-value-study-paired.json) · [Frame and drift measurements](duet-jacket-value-study-measurements.json)

## Enlarging Duet's masthead and clearing the badge

Both Duet edits enlarged the black masthead past the side trim, put a tall ascender through the top and kept the leaning head in front. The words-only edit scored 77 and 84 for style, and the edit with a transparent proof scored 78 and 84. The outgoing cover scored 75 and 79 in those reviews. Each contender scored 92 for finish in both groups. Both renders crowded the badge with the lower end of the first letter. The sampled dark share across the masthead region went from 20.1% on the outgoing cover to 33.3% and 33.6%. The source measured 27.1%. [Exact prompts and proof recipe](duet-masthead-bleed-experiments.json) · [Print and frame measurements](duet-masthead-bleed-measurements.json)

Moving the badge down and lifting the nearby letter tip restored a narrow white gap. The clearance edit beat its immediate input 82 to 80 and 83 to 81 for style. Against the outgoing shortlist cover it scored 82 to 84 and 83 to 79. Its finish scores were 89 and 90. The proof version also scored 89 for finish in one of its two rechecks. All three renders stayed within 0.07% of the reference ratio. The words-only edit enters at its lower blind score of 77 because it beat the outgoing cover in both shared reviews and met both finish and cover-type minimums. Its badge still crowds the title. The archived average moves from 81.3 to 81.2. The ledger contains 721 complete covers and 1,267 blind rechecks. [Blind comparisons](duet-masthead-bleed-paired.json) · [Current selection](reviews.json)

## Preserving brush marks when grouping Action's hair

Three Action edits used the same prompt for broader navy locks and shorter magenta and periwinkle accents. The first attached two full-detail source crops. The second used the same crops sampled on a 14 by 14 grid. The third used the written directions alone. All three held the target dimensions and stayed within 0.07% of the source ratio. The full-detail edit changed 2.94% of sampled pixels outside the planned head window. The sampled and words-only edits changed 1.61% and 1.27%. [Exact prompts and board recipes](action-hair-grouping-experiments.json) · [Frame and local measurements](action-hair-grouping-measurements.json)

The full-detail edit scored 87 and 80 for style, compared with 80 and 73 for the outgoing cover in its two comparisons. Its finish scored 93 and 92. Both reviewers saw broader tapered locks with irregular brush marks, while the other edits produced smoother, more repeated highlight bands. The sampled edit scored 81 and 82. The words-only edit scored 80 and 75. The full-detail edit enters at its lower style score of 80. Its crown highlights are still broader than the source's in places, and the skirt remains darker and more expansive. The ten-cover average rises to 81.3. The ledger now holds 724 complete covers and 1,273 blind rechecks. [Blind comparisons](action-hair-grouping-paired.json) · [Current selection](reviews.json)

## Narrowing Action's skirt and repainting the existing folds

Two edits shortened and raised the left skirt tip using the same finish crop. One added a transparent proof of the desired cloth footprint and white pocket above the boot. The near-white share in the left pocket rose from 7.55% on the starting cover to 90.25% with the crop and 64.72% with the proof. The source measured 36.75% in that window. Both edits exposed too much paper there. In both blind comparisons the reviewers preferred the starting cover's separate angular folds over the newer rounded panels. The crop scored 78 and 79 for style, the proof scored 78 and 80, and the starting cover scored 84 and 85. One crop review also flagged a new tab below the hem. [Exact prompts and proof recipe](action-skirt-turn-experiments.json) · [Frame and local measurements](action-skirt-turn-measurements.json)

A separate paint-only edit kept the existing hem and added shorter cyan and lilac marks. It beat the starting cover 83 to 80 in one matched review and tied it at 84 in the other. Its finish scores were 96 and 94. The median luminance of the painted right-turn region moved from 0.349 to 0.322, farther from the source's 0.428. Both reviewers still saw a dark lower skirt. All three renders held the exact target dimensions. The shortlist stays at 81.3 for style, and the ledger now holds 727 complete covers and 1,280 blind rechecks. [Blind comparisons](action-skirt-turn-paired.json) · [Current selection](reviews.json)

## Measuring Action's skirt paint within each fold

Two crop-local polygons sample the paint inside the raised front and lower folds. In the previous paint-only edit, the median luminance of the raised fold fell from 0.294 to 0.212. The lower fold fell from 0.184 to 0.161. Their source medians were 0.341 and 0.400. The sampled interiors excluded near-white paper. [Polygon recipe](regions/action-skirt-paint-polygons.json) · [Measurement report](action-skirt-midtone-measurements.json)

Two new edits asked for medium blue bases across the existing folds, with and without the same source finish crop. Both raised the central plane to about 0.40, above the source's 0.341. On the lower fold the words-only edit reached 0.404 and the crop edit 0.349. The crop-assisted result scored 82 and 83 for style. The words-only edit scored 79 and 81. The starting cover scored 84 and 86 in the same reviews. Reviewers saw smoother blends and weaker transitions from navy to cyan. The shortlist remains at 81.3 with zero of ten at 100. The ledger holds 729 complete covers and 1,284 blind rechecks. [Exact prompts](action-skirt-midtone-experiments.json) · [Blind comparisons](action-skirt-midtone-paired.json)

## Balancing firm folds and soft shading on Épée

Two edits used the same directions for the violet sleeve and front of the uniform. The second added two close-ups of the source material. The board edit scored 87 and 86 for style, the words-only edit 85 and 82, and the starting cover 91 and 89. Both edits flattened the rounded mauve-to-indigo transition. The board also changed the cyan shading on the raised glove, which the draft asked to preserve. [Exact prompts and board recipe](epee-coat-brushwork-experiments.json) · [Blind comparisons](epee-coat-brushwork-paired.json)

The sleeve-only follow-up kept the chest shading and concentrated light toward the upper rim. It scored 84 and 88 for style, compared with 85 and 86 for the starting cover, and scored 94 and 95 for finish. The sleeve crop's median luma fell from 0.428 to 0.322 against the source's 0.412. About 1.80% of sampled pixels outside the planned edit window changed above threshold. All three renders stayed within 0.13% of the reference ratio. The shortlist stays at 81.3, with zero of ten at 100. The ledger holds 732 complete covers and 1,291 blind rechecks. [Paint and frame measurements](epee-coat-brushwork-measurements.json)

## Painting Épée's fringe with and without new lock angles

Three edits used the same crown and fringe crops. The paint-only prompt kept the existing lock outline. The shape edit asked for two sharper points, and its matched version added a transparent guide with two open paths. The paint-only version scored 90 and 89 for style against the starting cover's 87 and 84. Its broken cream and pink shapes were closer, but its page was 3.44% narrower than the reference. The shape edit without the proof scored 85 and 82. Reviewers saw a broad cream band and fewer overlapping points. [Exact prompts and guide](epee-fringe-facets-experiments.json) · [Blind comparisons](epee-fringe-facets-paired.json)

The proof-assisted edit scored 87 and 88 for style against 86 and 84 for the starting cover. Illustration finish was 94 and 93. It held the reference ratio within 0.07% and changed 5.78% of sampled pixels outside the planned window. It enters the shortlist at the lower blind score of 87. The main light still reads as one band in places, and the hair still sweeps wider around the waist. The ten-cover average rises to 81.7, with zero of ten at 100. The ledger holds 735 complete covers and 1,297 blind rechecks. [Paint, trim and drift](epee-fringe-facets-measurements.json) · [Current selection](reviews.json)

## Refitting the stronger Épée fringe repaint

Three refits started from the narrow paint-only Épée cover. Two asked to extend the existing side artwork and paper, with and without the correctly proportioned selected cover as a format guide. The third asked to shorten the page vertically. The extension with words alone returned at the same 938 × 1677 pixels, 3.44% narrower than the reference. The guide-assisted extension and vertical trim both returned at 954 × 1648, within 0.07% of the reference ratio. [Exact prompts and inputs](epee-fringe-trim-experiments.json) · [Frame and fringe measurements](epee-fringe-trim-measurements.json)

The extension with words alone tied the selected cover at 89 and beat it 86 to 83 while retaining the narrower frame. The guide-assisted extension scored 88 and 80 for style against 89 and 85 for the selected cover. Reviewers saw the face and credits move down. The vertical trim won 86 to 83 and lost 82 to 85, with reviewers identifying a more continuous feathered fringe highlight. The shortlist stays at 81.7 with zero of ten at 100. The ledger holds 738 complete covers and 1,303 blind rechecks. [Independent blind scores](epee-fringe-trim-paired.json) · [Current selection](reviews.json)

## Separating Épée's foreground hair from the coat

Both variants used the same paint directions and two source crops. One kept the existing outline, and the other narrowed the lock where it crosses the belt and asked for two tapered tips. The browser exported both Codex payloads. Their prompts, attachment order and recorded differences matched the CLI output. [Draft and crop recipe](epee-waist-lock-experiments.json)

The narrowed lock scored 90 and 87 for style, compared with 84 and 82 for paint alone and 81 and 80 for the starting cover. Its finish scores were 94 and 95. Both reviewers saw a clearer diagonal across the waist. One still saw too many parallel strand lines and a smooth highlight. Both edits held the original 954 × 1648 dimensions. The narrowed version changed 1.83% of sampled pixels outside the planned window, compared with 2.30% for paint alone. It enters the shortlist at 87, keeping the ten-cover average at 81.7. Zero covers meet 100 for style. The ledger holds 740 complete covers and 1,307 blind rechecks. [Blind comparisons](epee-waist-lock-paired.json) · [Frame and paint measurements](epee-waist-lock-measurements.json)

## Moving Steel Warden's cyan inlay onto the plate

Two edits moved the cyan ornament off the left cloth and formed two separate inlays in the silver plate. The first used the original source crops. The second added a crop from an earlier generated cover showing the sword overlap. Both beat the selected cover in their first two matched style reviews. The source-crop edit scored 77 and 80 for style, with finish scores of 90 and 88. The generated-example edit scored 78 and 80 for style, with finish scores of 91 and 89. Reviewers still saw too much even grain and sheen across the plate. [Exact prompts and crop recipes](warden-inlay-placement-experiments.json) · [Blind comparisons](warden-inlay-placement-paired.json)

The follow-up reduced the plate sheen while preserving the new inlays. The median luminance of the lower detail crop fell from 0.784 to 0.702 against 0.631 in the source. It met the finish minimum in both reviews, but its style scores split against the selected cover at 75 to 76 and 80 to 77. All three renders stayed within 0.07% of the reference ratio. The shortlist remains at 81.7 with zero of ten at 100. The ledger holds 743 complete covers and 1,316 blind rechecks. [Frame, paint and drift measurements](warden-inlay-placement-measurements.json)

## Comparing Duet's armrest paint and lower-right return

Both edits used the same paint instructions and two source crops. One kept the chair silhouette. The other rounded the main armrest, extended it through the right trim, and added a separate gold return below it. Both kept the starting canvas at 954 × 1648, within 0.07% of the source ratio. [Exact prompts and crop recipe](duet-chair-return-experiments.json) · [Frame, paint and drift measurements](duet-chair-return-measurements.json)

The paint-only edit scored 82 and 80 for style against 79 and 81 for the starting cover. The rounded armrest and return scored 79 and 83, with finish scores of 89 and 92. Both reviewers recognized the added return and called for broken highlights and more distinct finger shadows. Neither edit entered the shortlist. The ten-cover average remains 81.7, with zero of ten at 100. The ledger holds 745 complete covers and 1,320 blind rechecks. [Blind comparisons](duet-chair-return-paired.json) · [Selected reviews](reviews.json)

## Testing Duet's finger shadows and broken reflections

Three edits used the rounded armrest as their drawing target and kept the same detail board. One asked for tapered shadows below the fingertips, one asked for broken cream and pink reflections, and one combined both changes. Each new image appeared in two blind packets with the existing shortlist cover. [Prompts and crop recipe](duet-chair-shadow-shape-experiments.json) · [Blind comparisons](duet-chair-shadow-shape-paired.json)

The shadow edit scored 75 and 79 for style, the reflection edit 79 and 77, and the combined edit 78 twice. The existing shortlist cover scored 68 or 69 in the same packets. Each new edit scored 89 and 90 for finish, below the requirement of 90 in both reviews. Reviewers noted that the long, pointed fingertips differed from the reference's rounder hand drawing. The combined edit changed 1.22% of sampled pixels outside the planned window, the smallest change of the three. The shortlist remained at 81.7 with zero of ten at 100. This brought the ledger to 748 covers and 1,326 blind rechecks. [Frame and paint measurements](duet-chair-shadow-shape-measurements.json)

## Redrawing Duet's fingertips and skin planes

Both prompts asked for shorter, rounder tips on the hanging hand while preserving the cuff, pose, and brass highlights. The second added broader pink skin planes. The fingertip edit scored 85 and 78 for style, the edit with simplified paint scored 83 and 80, and the older shortlist cover scored 72 and 66 in the same reviews. Illustration finish was 91 and 89 for the fingertip edit, 89 twice for the paint edit, and 86 and 84 for the shortlist cover. Reviewers saw a cleaner fingertip silhouette and pointed out the remaining white knuckle streaks or repeated triangular shadows. Both also flagged the oversized foreground thigh. Neither edit cleared the finish minimum in both reviews, and the shortlist's recorded mean stayed at 81.7 with zero of ten at 100. The ledger holds 750 covers and 1,330 blind rechecks. [Prompts](duet-hand-ink-experiments.json) · [Blind comparisons](duet-hand-ink-paired.json)

Both edits kept the 954 × 1648 canvas. The share of sampled pixels changed outside the planned window was 1.82% for the fingertip edit and 1.31% with the added skin paint. [Frame, paint and drift measurements](duet-hand-ink-measurements.json)

## Rebuilding Duet's foreground overlap

Two prompts revised the knee, dark hem, rear leg and low seat. The prompts shared the same target and wording. One added a transparent guide with four overlapping shapes. The guided edit scored 78 and 75 for style. The words-only edit scored 77 and 71. The shortlist cover scored 71 and 61 in the same groups. Both new covers received one 88 and one 89 for finish. Reviewers identified a clearer foreground silhouette and white below the seat on the guided cover, with remaining differences in skin light and fine glints around the faces. [Prompts and guide](duet-knee-layer-experiments.json) · [Blind comparisons](duet-knee-layer-paired.json)

Near-white coverage in the sampled strip beneath the seat was 33.82% with the guide, 5.65% with words alone, and 100% in the source. Both edits kept the 954 × 1648 canvas. Outside the planned window, 1.53% of sampled pixels changed with the guide and 6.49% with words alone. The shortlist remained at 81.7 with zero of ten at 100. This brought the ledger to 752 covers and 1,334 blind rechecks. [Frame, paint and drift measurements](duet-knee-layer-measurements.json)

## Simplifying Duet's facial ink and highlights

Both revisions started from the guided foreground. They asked for a readable tapered upper eyelid, a short dark mouth line and broad pale skin planes. One request added two reference face crops. The words-only edit scored 78 for style in both blind reviews and 90 for finish both times. The edit with crops scored 82 and 81 for style, 91 and 92 for finish, and 96 and 97 for manga-cover recognition. The outgoing shortlist cover scored 66 and 65 for style in the same groups. [Prompts and crop recipe](duet-face-ink-experiments.json) · [Blind comparisons](duet-face-ink-paired.json)

Reviewers saw clearer eyelid ink and a restrained mouth line in the crop-assisted edit. The model also opened the leaning figure's eye and painted a thin red spectacle bridge across the nose. Softer thigh and hand shading still differed from the reference. Outside the two planned windows, 4.05% of sampled pixels changed with the crops and 11.72% with words alone. The crop-assisted edit enters the shortlist at 81, its lower review score. The ten-cover average is 82.1, with zero of ten reaching 100. The ledger holds 754 covers and 1,338 blind rechecks. [Frame, paint and drift measurements](duet-face-ink-measurements.json) · [Updated selection](reviews.json)

## Re-inking Steel Warden's face and regrouping its crown light

The paired requests shared the selected cover, a board of face and hair crops, and the same facial ink and skin directions. The second added one instruction to enlarge the ivory and rose shapes inside the pink crown. The face-only edit scored 77 and 78 for style and 91 and 92 for finish. The edit with a crown repaint scored 78 and 75 for style and 93 and 91 for finish. The previous selection scored 68 for style in both groups. Reviewers saw more continuous eyelid ink in both revisions and split on the crown, where broader highlights could still read as smooth ribbons. [Exact prompts and crop recipe](warden-face-crown-experiments.json) · [Blind comparisons](warden-face-crown-paired.json)

The face-only edit advanced provisionally at 77, the higher of the two edits' minimum style scores. The previous record of 79 came from an earlier review. Both edits kept the exact canvas. The face-only edit changed 2.89% of sampled pixels outside the planned head window, compared with 3.18% for the combination. The lower-right plate still takes up more of the page than in the source. This brought the ledger to 756 covers and 1,342 blind rechecks. [Frame and paint measurements](warden-face-crown-measurements.json)

## Opening Steel Warden's lower-right silhouette

Both armor edits started from the face-only version. The prompts shared the same wording and one added a transparent guide to position the pale plate, blue backing, gold underside and white opening. The guided edit scored 77 and 73 for style, compared with 75 and 71 for words alone and 72 and 67 for the face-only starting cover. Its initial finish scores were 92 and 91. Both variants restored a near-white lower-right corner in the sampled window. Reviewers found the opening taller and more continuous than the reference's small gaps between the armor pieces. The guide changed 1.85% of sampled pixels outside the planned area, compared with 2.55% for words alone. [Prompts and guide recipe](warden-lower-plate-overlap-experiments.json) · [Blind comparisons](warden-lower-plate-overlap-paired.json) · [Measurements](warden-lower-plate-overlap-measurements.json)

Two fresh reviewers compared the three stages directly. Each put the guided edit first, at 73 and 66 for style, followed by the face-only edit at 68 and 65 and the original shortlist cover at 64 in both groups. The guided edit scored 88 and 89 for finish and the face-only edit 87 and 88. Those rechecks ruled out both replacements. The original shortlist cover also scored below 90 for finish in the rechecks. The archive returns to its previous ten covers, averaging 82.1 across the selection reviews, with zero at 100. The ledger holds 758 renders and 1,352 blind rechecks. [Direct comparison across all three stages](warden-revision-chain-paired.json)

## Separating Steel Warden's armor facets and gold tab

Both requests started from the guided armor edit. They used the same source board and asked for smaller overlapping steel faces, a short seam and a compact cyan inset. The second request added one instruction for a folded gold tab along the right white opening. Two independent reviewers compared each revision with the archived cover and two others compared it with the immediate edit target. [Exact prompts and board recipe](warden-faceted-backing-experiments.json)

The edit with the tab scored 73 and 73 against the archived cover's 62 and 65, then 76 and 73 against the edit target's 71 and 69. It also beat the facets-only edit in every shared review. Its finish scores were 90, 90, 92 and 92, and its type scores were 96–97. The tab added an overlap, though the armor's broad brushed texture and lower white opening still differ from the reference. Near-white coverage in the wider gold-and-paper crop was 63.08%, compared with 23.96% in the source. The tab edit changed 2.05% of sampled pixels outside the planned window. [Four blind comparisons](warden-faceted-backing-paired.json) · [Frame and paint measurements](warden-faceted-backing-measurements.json)

The tab edit replaces the archived cover at its lower observed style score of 73. The previous entry's 79 came from an earlier review. The recorded mean moves from 82.1 to 81.5 even though this version won all four matched comparisons. Zero covers meet 100 for style. The ledger holds 760 renders and 1,362 blind rechecks. [Updated selection](reviews.json)

## Restoring Steel Warden's far glove and paper opening

The two requests kept the same wording. One added close-ups of the reference cuff, glove and neighboring paper. The crop-assisted cover scored 80, 73 and 76 for style, with the words-only cover at 75, 68 and 74 and the shortlist cover at 72, 62 and 71 in the same groups. Reviewers saw a clearly attached white glove, a gold loop and a distinct pale panel behind the torso. The crop-assisted cover scored 94, 87 and 92 for finish, so it stayed out of the shortlist. [Prompts and crop recipe](warden-far-glove-experiments.json) · [Three blind comparisons](warden-far-glove-paired.json)

Near-white coverage in the sampled upper pocket rose from 13.19% to 91.80% with the crops, compared with 86.57% using words alone and 100% in the source. The crop-assisted edit changed 2.79% of sampled pixels outside the planned window. Reviewers still flagged the smooth lower armor paint. The shortlist remained at 81.5 with zero at 100. This brought the ledger to 762 renders and 1,369 blind rechecks. [Frame, paint and drift measurements](warden-far-glove-measurements.json)

## Painting separate light shapes on Steel Warden's plate

Both edits kept the restored glove and repainted the steel faces under the front sword. The second used a transparent map for the broad white reflection, deep blue-violet turn and short cool accent. The words-only edit scored 80 and 73 for style against the shortlist cover's 75 and 66, then 79 and 77 against the starting glove cover's 75 and 75. It led the guided edit in three groups and tied it in one. Its finish scores were 92, 92, 93 and 90, and its cover-type scores ranged from 95 to 97. [Exact prompts and guide](warden-plate-light-shapes-experiments.json) · [Four blind comparisons](warden-plate-light-shapes-paired.json)

Both edits kept the 954 × 1648 canvas. The words-only edit changed 2.49% of sampled pixels outside the planned window, compared with 4.28% for the guide. Reviewers identified two isolated cyan accents on the guided cover. On the words-only cover they still saw a large pale patch, a regular bevel and heavier eyelid ink than in the source. The words-only edit replaces the prior shortlist cover at 73, its lowest review score, keeping the ten-cover mean at 81.5. Zero covers meet 100 for style. The ledger holds 764 renders and 1,379 blind rechecks. [Frame and paint measurements](warden-plate-light-shapes-measurements.json) · [Updated selection](reviews.json)

## Tapering Steel Warden's eye ink and cooling the jaw light

The two edits shared the same cover and detail board. Both asked for finer upper lids, more muted irises and a softer chin edge. The second added cool reflected light beneath the jaw. The combined edit scored 75, 77 and 77 for style, compared with 74, 79 and 76 for ink alone and 71, 75 and 74 for the prior shortlist cover. Its finish scores were 92, 91 and 91. Reviewers saw closer iris color and better taper, with the chin still longer and the foreground sword more evenly shaded than the reference. [Exact prompts and crop recipe](warden-tapered-face-ink-experiments.json) · [Blind comparisons](warden-tapered-face-ink-paired.json)

The combined edit changed 2.36% of sampled pixels outside the face window and held the full 954 × 1648 crop. It enters the shortlist at its lower score of 75. The ten-cover average rises to 81.7, with zero at 100. This brought the ledger to 766 renders and 1,386 blind rechecks. [Frame and paint measurements](warden-tapered-face-ink-measurements.json)

## Separating the olive blade plane from the pale reflection

Both Steel Warden edits used the same source board and asked for a broader olive-gray reflection inside the existing foreground blade. The second added broken pale-blue and ivory reflections on the cutting face. The combined edit scored 79, 83 and 83 for style. The dark-plane edit scored 78, 83 and 83. The starting cover scored 74, 79 and 79. The combined edit's finish scores were 91, 94 and 93. Reviewers preferred the clearer dark-to-light split and still saw longer bright streaks and more saturated hair and cloth than in the reference. [Exact prompts and crop recipe](warden-blade-olive-plane-experiments.json) · [Blind comparisons](warden-blade-olive-plane-paired.json)

The combined edit held the 954 × 1648 canvas and changed 2.19% of sampled pixels outside the planned windows. The rear blade tip moved just inside the right trim. The combined edit enters at its minimum style score of 79, raising the ten-cover average to 82.1. Zero covers meet 100 for style. The ledger holds 768 renders and 1,393 blind rechecks. [Frame and paint measurements](warden-blade-olive-plane-measurements.json) · [Updated selection](reviews.json)

## Muting Steel Warden's pink hair and cobalt uniform

The prompts shared a four-tile board. One requested dusty rose and lilac hair, and the other added slate-navy cloth. Both generations muted the uniform. The hair-only prompt also shifted the blue material under the sword, and 34.58% of sampled pixels outside the planned areas changed, compared with 9.44% for the explicit uniform edit. In a small blue-cloth sample, normalized blue minus red fell from 0.400 to 0.223 with the hair-only prompt and 0.190 with both instructions, against 0.202 in the source. [Exact prompts and board recipe](warden-muted-hair-uniform-experiments.json) · [Color and drift measurements](warden-muted-hair-uniform-measurements.json)

The hair-only prompt scored 79, 82 and 81 for style and 90, 94 and 92 for finish. The two-change prompt scored 77, 85 and 79 for style with one finish score of 88. The prior shortlist cover scored 69, 73 and 68 in the same groups. Reviewers saw closer color relationships and still flagged the diffuse chest lighting. The render from the hair-only prompt enters at its minimum score of 79, keeping the ten-cover mean at 82.1. Zero covers meet 100 for style. This brought the ledger to 770 renders and 1,400 blind rechecks. [Blind comparisons](warden-muted-hair-uniform-paired.json)

## Testing steel-blue light shapes on Steel Warden's tunic

The two edits asked for separate slate-blue light shapes on the chest. One used only the instructions, and the other added two reference crops. Both held the 954 × 1648 canvas and met the finish minimum in every review. The words-only edit scored 77, 84 and 75 for style. The crop-assisted edit scored 79, 79 and 77. Against the selected cover's 80, 80 and 73, the words-only edit won twice and the crop-assisted edit won once. Reviewers saw a broad gradient with words alone and an overly flat lavender shape with the crops. [Exact prompts and board recipe](warden-tunic-light-planes-experiments.json) · [Blind comparisons](warden-tunic-light-planes-paired.json)

The words-only edit changed 2.87% of sampled pixels outside the planned area, compared with 3.12% for the crop-assisted edit. The muted-palette cover remains selected. The ten-cover mean is 82.1, with zero at 100. The ledger holds 772 renders and 1,407 blind rechecks. [Frame, paint and drift measurements](warden-tunic-light-planes-measurements.json) · [Current selection](reviews.json)

## Simplifying Action's eyes and smile

Both requests asked for softer skin paint, one tapered upper lash contour and a simpler open smile. The second added two reference close-ups. The crop-assisted edit scored 81, 81 and 84 for style, compared with 79, 83 and 80 for words alone and 81, 79 and 83 for the shortlist cover. Its finish scores were 92, 89 and 91. The words-only edit simplified the iris reflections into nearly circular marks. The crops restored more iris variation, but the long forearm shadow developed a harder edge and the mouth stayed flatter than in the reference. [Exact prompts and crop recipe](action-expression-ink-experiments.json) · [Blind comparisons](action-expression-ink-paired.json)

Both edits kept the 954 × 1648 canvas. The crop-assisted edit changed 2.18% of sampled pixels outside the planned face area, compared with 6.12% for words alone. Neither edit met the finish minimum in every review. The shortlist remained at 82.1, with zero at 100. This brought the ledger to 774 renders and 1,414 blind rechecks. [Frame and paint measurements](action-expression-ink-measurements.json)

## Sharing a softer rose shadow across Action's forearm and palm

Both edits started from the crop-assisted expression cover. The prompts shared the same skin crops and forearm instructions. One added broader paint shapes and fewer palm creases. The combined edit scored 79 and 78 against the shortlist cover's 77 and 72, and 80 and 80 against the expression cover's 76 and 79. It beat the forearm-only edit in all four groups. The combined edit's finish scores of 92, 88, 91 and 92 kept it out of the shortlist. The previously selected cover scored 87 and 83 for finish in these paired rechecks. [Exact prompts and crop recipe](action-forearm-palm-paint-experiments.json) · [Four blind comparisons](action-forearm-palm-paint-paired.json)

The combined edit reduced palm gloss and changed 1.27% of sampled pixels outside the planned window. The forearm-only edit changed 1.68% outside that window. Both held the full 954 × 1648 canvas. Reviewers found that the combined edit softened the long transition more than the reference does and still left heavy eye contours and bright chain reflections. The shortlist retains its recorded 82.1 average, with zero at 100. The ledger holds 776 renders and 1,424 blind rechecks. [Frame and paint measurements](action-forearm-palm-paint-measurements.json)

## Comparing quieter steel on Action's chain links

Both edits started from the same forearm and palm repaint and used the same chain instructions. One also used two source crops. The crop-assisted edit scored 79 and 78 against the shortlist cover's 77 and 78, and 81 and 84 against the immediate edit target's 78 and 83. It beat the words-only edit in all four groups. It received finish scores of 89, 92, 93 and 89. [Exact prompts and crop recipe](action-chain-cool-steel-experiments.json) · [Four blind comparisons](action-chain-cool-steel-paired.json)

Both edits held the 954 × 1648 canvas. The crop-assisted edit changed 0.91% of sampled pixels outside the planned windows, compared with 1.28% for words alone. The two edits subdued the chrome reflections. All three sampled regions remained darker on average than the reference. The ten-cover shortlist stays at 82.1, with zero at 100. The ledger holds 778 renders and 1,434 blind rechecks. [Frame, paint and drift measurements](action-chain-cool-steel-measurements.json)

## Lightening Action's steel and thinning the links beside the credits

Both edits used the same chain crops and asked for pale silver faces with dark inner contours. The second also asked for narrower links near the credits. The paint-only edit scored 80, 82, 76 and 76 for style. The narrower edit scored 78, 81, 80 and 77. Both beat the shortlist cover in its two groups and the darker steel edit in its two groups. Finish scores ranged from 89 to 90 for paint alone and 88 to 90 for the narrower edit. Both covers fell short of the finish minimum in at least one review. [Exact prompts and crop recipe](action-chain-silver-rim-experiments.json) · [Four blind comparisons](action-chain-silver-rim-paired.json)

Both edits held the 954 × 1648 canvas. The narrower edit changed 0.72% of sampled pixels outside the planned windows, compared with 1.34% for paint alone. Reviewers saw clearer silver edges and more white in the slimmer loops. The large diagonal still crossed the credit area, where the reference turns down the left edge before looping below the credits. The shortlist stays at 82.1, with zero at 100. The ledger holds 780 renders and 1,444 blind rechecks. [Frame, paint and drift measurements](action-chain-silver-rim-measurements.json)

## Clearing Action's credits with two curved chain runs

Both edits asked for a narrow chain along the left trim and a separate arc below the credits. The second attached a transparent plate marking the two centerlines. Both removed the old diagonal from the credit stack. Reviewers saw a higher waist arc with the plate and a more continuous run behind the arm toward the boot with words alone. The words-only edit scored 79, 78, 81 and 82 for style, while the plate scored 77, 79, 81 and 81. Both improved on the shortlist cover in its two groups and on the slim-link edit in its two groups. [Exact prompts and guide recipe](action-chain-credit-clearance-experiments.json) · [Four blind comparisons](action-chain-credit-clearance-paired.json)

Both held the 954 × 1648 canvas. Words alone changed 1.08% of sampled pixels outside the planned windows, compared with 1.92% for the plate. Both finished below 90 in two of four reviews. Reviewers still saw strong cyan reflections, sharp gold glints and heavier facial contours than in the reference. The shortlist remains at 82.1, with zero at 100. The ledger holds 782 renders and 1,454 blind rechecks. [Frame, paint and drift measurements](action-chain-credit-clearance-measurements.json)

## Balancing the gold braid and blue jacket on Action

Both edits started from the chain reroute and used the same two paint crops. The first repainted only the shoulder braid. The second also muted the blue cloth highlights. The braid-only edit scored 84, 79, 86 and 81 for style, with finish scores of 92, 91, 93 and 91. The combined edit scored 77, 74, 78 and 73 for style, with finish scores of 88, 88, 90 and 87. The braid-only edit beat its immediate target twice. The shortlist cover scored 85 in both direct reviews and remains selected. [Exact prompts and crop recipe](action-collar-jacket-light-experiments.json) · [Four blind comparisons](action-collar-jacket-light-paired.json)

Both edits kept the 954 × 1648 canvas. The braid-only edit changed 4.14% of sampled pixels outside the shared planned windows, compared with 8.08% for the combined edit. Reviewers saw stronger cloth depth in the braid-only version. They described the braid's highlights as too regular and the combined version's jacket as too dark, with too little teal and lilac reflected light. The ten-cover shortlist stays at 82.1, with zero at 100. The ledger holds 784 renders and 1,464 blind rechecks. [Frame, paint and drift measurements](action-collar-jacket-light-measurements.json)

## Adding depth with Action's returning boot and foreground chain

Both edits enlarged the cropped boot beneath the skirt and made the foreground chain turn behind it. The second attached a transparent guide for the overlap and the lit face of the boot. The words-only edit scored 80, 75, 77 and 73 for style. The guide scored 78, 74, 74 and 75. The selected cover scored 77 and 80 in its matched groups. The starting collar edit scored 70 and 74 in its matched groups. Both new versions received one finish score of 88. Reviewers saw a more readable returning limb with thicker links and boot highlights that occupied too much of the lower-left opening. [Exact prompts and guide recipe](action-returning-boot-depth-experiments.json) · [Four blind comparisons](action-returning-boot-depth-paired.json)

The two 954 × 1649 renders stayed within 0.13% of the source aspect ratio. The words-only edit changed 1.24% of sampled pixels outside the lower-left edit window, compared with 2.16% for the guide. Both held the white pocket around the credits. The shortlist averages 82.1, with zero at 100. The ledger holds 786 renders and 1,474 blind rechecks. [Frame and drift measurements](action-returning-boot-depth-measurements.json)

## Restoring pale blue boot paint and space between the foreground links

Both edits used the same source crops and asked for a narrower returning boot, broad petrol-blue paint and a pale lavender cuff. The second also asked to reduce two foreground chain turns. The combined edit scored 78, 74, 80 and 79 for style. The boot-only edit scored 76, 74, 80 and 76. Both beat the glossy boot in its two matched groups. The shortlist cover scored 79 and 78 in its matched groups and remains selected. The combined edit's finish scores were 92, 88, 88 and 89. [Exact prompts and crop recipe](action-boot-satin-clearance-experiments.json) · [Four blind comparisons](action-boot-satin-clearance-paired.json)

In the lower-left sample containing both chain and paper, the share of bright pixels rose from 43.16% on the starting cover to 59.84% with boot paint alone and 62.92% with slimmer links. The source sample measured 62.95%. Reviewers saw smoother, cooler leather and more space between foreground shapes. They still saw a straighter leg and rounder cuff than the reference. The combined edit changed 1.75% of sampled pixels outside the planned window, compared with 1.71% for boot alone. The shortlist averages 82.1, with zero at 100. The ledger holds 788 renders and 1,484 blind rechecks. [Frame, paint and drift measurements](action-boot-satin-clearance-measurements.json)

## Comparing same-cover and cross-cover metal references for Épée

Both edits used identical directions for the upright blade, chain and gold fittings. The first attached three Épée details. The second used a blade and guard from Steel Warden and chain links from Action. The cross-cover edit scored 84, 78 and 80 for style, ahead of the same-cover edit's 83, 77 and 79 in all three groups. The selected cover scored 85, 81 and 82 and keeps its place. Both contenders cleared the finish and type minimums in all three reviews. [Exact prompts and both board recipes](epee-metal-paint-boards-experiments.json) · [Blind comparisons](epee-metal-paint-boards-paired.json)

The cross-cover edit gave the links a cohesive teal-gray face and brief edge highlights. Both edits introduced hard diagonal facets across the blade, where the reference uses a continuous cyan-white reflection with softer transitions. The cross-cover edit changed 2.54% of sampled pixels outside the windows, compared with 3.33% for the same-cover edit. Both stayed within 0.07% of the reference aspect ratio. The ten-cover shortlist averages 82.1, with zero at 100. The ledger holds 790 renders and 1,491 blind rechecks. [Frame, paint and drift measurements](epee-metal-paint-boards-measurements.json)

## Reconnecting the cyan reflection on Épée's blade and glove

Both edits started from the cross-cover metal repaint. They used the same two light crops and asked for one irregular cyan reflection along the upright blade. The combined edit also brought back reflected cyan in the raised glove. It scored 86 and 86 against the selected cover's 83 and 79, then 87 and 84 against the immediate target's 82 and 79. The blade-only edit scored 85, 82, 86 and 82. The combined edit cleared all four finish and type reviews with 93–95 for finish and 98 for cover type. [Exact prompts and crop recipe](epee-blade-reflection-flow-experiments.json) · [Four blind comparisons](epee-blade-reflection-flow-paired.json)

The combined version kept the 954 × 1648 canvas and changed 2.83% of sampled pixels outside the two shared windows. The blade-only version measured 1.36% outside those windows. Reviewers described a broader painted reflection and a cooler glove. They also saw a longer lower face and rounder upper eyelids than in the reference. The combined version enters the selection at its lowest score of 84. The outgoing cover's archived 87 came from an earlier review, so the recorded ten-cover average moves from 82.1 to 81.8 despite the direct wins. Zero covers reach 100. The ledger holds 792 renders and 1,501 blind rechecks. [Frame, paint and drift measurements](epee-blade-reflection-flow-measurements.json) · [Updated selection](reviews.json)

## Tightening Épée's jaw and eyelid ink

Both edits shortened the lower face, simplified the smile and tapered the upper eyelids. The second attached source crops. The crop-assisted edit scored 84, 83 and 82 for style and 92, 94 and 90 for finish. The words-only edit scored 82, 81 and 80 for style, with one finish score of 88. The selected cover scored 83, 84 and 83 for style in the same groups. Reviewers saw a more compact smirk with the crops. They also saw heavier lids, narrower eyes and less warm reflected light around the face. [Exact prompts and crop recipe](epee-lower-face-ink-experiments.json) · [Blind comparisons](epee-lower-face-ink-paired.json)

The crop-assisted edit changed 1.41% of sampled pixels outside the face window, compared with 13.33% for words alone. Both stayed within 0.13% of the source aspect ratio. The crop-assisted face won one of three comparisons against the selection. The ten-cover average is 81.8, with zero at 100. The ledger holds 794 renders and 1,508 blind rechecks. [Frame, paint and drift measurements](epee-lower-face-ink-measurements.json)

## Matching the cheek light and gaze on Épée

Both edits added warm light along the cheek and jaw of the crop-assisted face. The second also asked for a slightly larger eye opening and lighter lash ink. The combined edit scored 81 and 83 against the selected cover's 78 and 82, then 83 and 85 against the immediate target's 81 and 83. Its finish scores were 94, 91, 91 and 94. The rim-only edit scored 80, 82, 82 and 86 for style. Reviewers described the combined edit's cheek light as pale cream and closer to the source. They still saw heavier lashes, too little yellow in the adjacent hair and too many small reflections on the gold guard. [Exact prompts and crop recipe](epee-warm-rim-and-open-gaze-experiments.json) · [Four blind comparisons](epee-warm-rim-and-open-gaze-paired.json)

The combined edit returned at 954 × 1649, within 0.13% of the source aspect ratio. It changed 10.14% of sampled pixels outside the face window, compared with 1.29% for light alone. The combined edit enters the selection at its lowest score of 81. The ten-cover average moves from 81.8 to 81.5 because the outgoing cover's 84 came from an earlier review. Zero covers reach 100. The ledger holds 796 renders and 1,518 blind rechecks. [Frame, paint and drift measurements](epee-warm-rim-and-open-gaze-measurements.json) · [Updated selection](reviews.json)

## Separating the rear hair locks on Épée

Both edits split the broad lower-right hair fan into three angled locks. The second attached a transparent placement plate. The plate edit scored 81, 82 and 81 for style against the outgoing cover's 78, 75 and 78. Words alone scored 79, 83 and 79. Reviewers gave the plate edit 92–93 for finish and favored it in two of three comparisons against words alone. The diagonal gaps reveal the chain and create a stronger overlap. The wider imprint now crosses a white gap. Reviewers still saw too little muted cyan in the lower locks. [Exact prompts and placement recipe](epee-rear-hair-separation-experiments.json) · [Blind comparisons](epee-rear-hair-separation-paired.json)

Both edits stayed within 0.13% of the source aspect ratio. Outside the lower hair window, 2.46% of sampled pixels changed with the plate and 2.14% with words alone. The plate edit enters at its lowest style score of 81. The ten-cover average is 81.5, with zero at 100. The ledger holds 798 renders and 1,525 blind rechecks. [Frame, paint and drift measurements](epee-rear-hair-separation-measurements.json) · [Updated selection](reviews.json)

## Repainting the separated rear locks on Épée

Both edits asked for dusty mauve on the upper lock and restrained blue-teal reflections on the lower locks. The second attached two source crops. Words alone scored 86, 78 and 81 for style, with 94, 91 and 91 for finish. The crop-assisted edit scored 84, 80 and 80, with 92, 92 and 90 for finish. Both beat the outgoing cover's 82, 75 and 75 in the same groups. Words alone led the crop-assisted edit in two of three comparisons. Reviewers saw a warmer edge and quieter dominant colors, with smoother cyan bands than the source. [Exact prompts and crop recipe](epee-rear-hair-paint-planes-experiments.json) · [Blind comparisons](epee-rear-hair-paint-planes-paired.json)

The words-only edit changed 3.28% of sampled pixels outside the planned hair window, compared with 5.50% for the crop-assisted edit. The crops also shifted the far sleeve's pale highlight toward violet. Both stayed within 0.13% of the source aspect ratio. The words-only version enters at its lowest observed score of 78. The ten-cover average moves from 81.5 to 81.2 because the outgoing 81 was recorded in an earlier review. Zero covers reach 100. The ledger holds 800 renders and 1,532 blind rechecks. [Frame, paint and drift measurements](epee-rear-hair-paint-planes-measurements.json) · [Updated selection](reviews.json)

## Testing Épée's masthead and publisher imprint together

Both edits asked for solid near-black masthead ink, wider side bleed and a condensed lower-right imprint. The second attached a transparent placement proof. Words alone scored 79, 81 and 82 for style. The proof scored 78, 82 and 80. The selected cover scored 81, 82 and 82 in the same groups. Both edits cleared the finish and cover-type minimums. Reviewers preferred the original footer's tracking and cropped red mark. They saw flatter black ink in the new mastheads, with the wider proof changing the shape of the first two letters. [Exact prompts and placement recipe](epee-masthead-and-imprint-experiments.json) · [Blind comparisons](epee-masthead-and-imprint-paired.json)

The words-only edit changed 1.05% of sampled pixels outside the two print windows, compared with 3.60% for the proof. The original stays in the selection at a ten-cover average of 81.2, with zero at 100. The ledger holds 802 renders and 1,539 blind rechecks. [Frame and drift measurements](epee-masthead-and-imprint-measurements.json)

## Restoring black ink and simplifying Épée's gold guard

Both edits neutralized the original masthead ink while preserving its shapes and the widely tracked footer. The second also replaced the guard's row of pinpoint glints with broader yellow-gold and olive paint. The combined edit won all three style comparisons against both other covers, scoring 85, 86 and 83. The ink-only edit scored 83, 84 and 80. The selected cover scored 81, 82 and 79. The combined edit scored 92, 89 and 94 for finish. Reviewers still saw a deep recessed guard, heavy glove ink and brighter violet cloth shadows than in the reference. [Exact prompts and crop recipe](epee-black-ink-and-guard-experiments.json) · [Blind comparisons](epee-black-ink-and-guard-paired.json)

Both stayed within 0.13% of the source ratio. The combined edit changed 1.81% of sampled pixels outside the planned windows, compared with 1.72% for ink alone. Each received one finish score below 90. The ten-cover shortlist averages 81.2, with zero at 100. The ledger holds 804 renders and 1,546 blind rechecks. [Frame, paint and drift measurements](epee-black-ink-and-guard-measurements.json)

## Rebalancing Épée's violet uniform shadows

Both edits used the same cloth crops and replaced the bright chest streaks with a broad dusty mauve light over indigo shade. The second also muted the raised sleeve. The chest-only edit scored 82, 80, 83 and 84 for style. It beat the immediate target twice at 83 to 80 and 84 to 81. The combined edit scored 79, 83, 79 and 83. Both cleared the finish and type thresholds in all four reviews. The selected cover scored 82 in both matched groups. Reviewers found the new shadow structure closer, with chest folds that were too smooth and an especially even sleeve gradient in the combined edit. [Exact prompts and crop recipe](epee-uniform-shadow-masses-experiments.json) · [Four blind comparisons](epee-uniform-shadow-masses-paired.json)

Both renders stayed within 0.13% of the source ratio. Outside the two planned cloth windows, 4.25% of sampled pixels changed in the chest-only edit and 8.61% in the combined edit. The ten-cover shortlist averages 81.2, with zero at 100. The ledger holds 806 renders and 1,556 blind rechecks. [Frame, paint and drift measurements](epee-uniform-shadow-masses-measurements.json)

## Placing a single tapered cloth crease on Épée

Both edits added an angled crease and a short violet half-tone to the rounded chest repaint. The second attached a transparent plate locating the two shapes. The plate edit scored 80 and 84 against the selected cover's 76 and 78, then 84 and 86 against the chest repaint's 81 and 80. The words-only edit scored 78, 81, 83 and 82. The plate edit cleared all four finish reviews at 92–93. Reviewers saw a more convincing fold and better connected shade. They still found the crease longer and sharper than the source and saw heavier eyelids and a broader front fringe. [Exact prompts and placement recipe](epee-tapered-cloth-fold-experiments.json) · [Four blind comparisons](epee-tapered-cloth-fold-paired.json)

Both renders stayed within 0.07% of the reference aspect ratio. The plate version changed 2.00% of sampled pixels outside the cloth window, compared with 0.87% for words alone. It joins the selection at its lowest score of 80. The ten-cover average rises to 81.4, with zero at 100. The ledger holds 808 renders and 1,566 blind rechecks. [Frame, paint and drift measurements](epee-tapered-cloth-fold-measurements.json) · [Updated selection](reviews.json)

## Placing two light shapes on Steel Warden's tunic

Both edits asked for two cool reflections separated by deep navy. One attached a transparent light map marking their footprints. Words alone scored 80, 74 and 80 for style. The map scored 80, 73 and 81. The selected cover scored 83, 77 and 76 in the same groups. Both edits cleared the finish and cover-type thresholds. Reviewers found the new light localized and the cloth grain too fine and directional, which made the uniform and armor read more alike. [Exact prompts and light-map recipe](warden-shaped-tunic-reflections-experiments.json) · [Blind comparisons](warden-shaped-tunic-reflections-paired.json)

The map edit changed 4.01% of sampled pixels outside the tunic window, compared with 2.80% for words alone. Both stayed within 0.13% of the source aspect ratio. The ten-cover shortlist averages 81.4, with zero at 100. The ledger holds 810 renders and 1,573 blind rechecks. [Frame, paint and drift measurements](warden-shaped-tunic-reflections-measurements.json)

## Testing tapered seam ink on Steel Warden's tunic

Both edits used the same two reference crops and asked for short tapered ink at the chest and cuff. The second also softened directional grain inside the chest lights. The ink-only edit scored 82, 79 and 77 for style. The combined edit scored 76, 77 and 73. The selected cover scored 83, 79 and 77 in the same groups. Each contender cleared the finish and cover-type thresholds in all three reviews. Reviewers saw clearer garment turns with ink alone. Softening the grain removed too much of the broken paint, and both variants still had cooler or dimmer cloth lights than the source. [Exact prompts and crop recipe](warden-tapered-tunic-ink-experiments.json) · [Blind comparisons](warden-tapered-tunic-ink-paired.json)

Both renders stayed within 0.13% of the source aspect ratio. The ink-only edit changed 1.71% of sampled pixels outside the planned windows, compared with 2.66% for the combined edit. The ten-cover shortlist averages 81.4, with zero at 100. The ledger holds 812 renders and 1,580 blind rechecks. [Frame, paint and drift measurements](warden-tapered-tunic-ink-measurements.json)

## Comparing overlapping lower armor faces on Steel Warden

Both edits broke the broad plate into a pale front face, darker return and warm metal underneath. The second attached a transparent placement plan. The plan scored 74, 72 and 76 for style, ahead of words alone at 72, 71 and 73. The selected cover scored 78, 76 and 79 in the same groups and kept its place. Reviewers saw clearer steps in the plate edge with the plan, while the redraw reduced the color separation between the steel and gold and made the right-side opening read as a broad wedge. [Exact prompts and placement recipe](warden-overlapping-lower-facets-experiments.json) · [Blind comparisons](warden-overlapping-lower-facets-paired.json)

In the sampled gold-and-paper window, the share of bright pixels rose from 48.45% to 59.64% with words and to 53.93% with the plan. The source measured 48.06%. Both renders stayed within 0.07% of the source ratio. The plan changed 2.30% of sampled pixels outside the planned armor window, compared with 0.86% for words alone. The ten-cover shortlist averages 81.4, with zero at 100. The ledger holds 814 renders and 1,587 blind rechecks. [Frame, paint and drift measurements](warden-overlapping-lower-facets-measurements.json)

## Separating Steel Warden's armor materials with paint

Both edits kept the selected armor outline and added a pale reflection and stepped blue shadow inside it. The second also repainted the narrow gold return. The combined edit scored 77, 77 and 80 for style and 94, 90 and 92 for finish. It beat steel alone, which scored 76, 75 and 79 for style. The selected cover scored 80, 79 and 82 in the same groups. Reviewers saw a clearer facet seam in the new paint, but the reflections and bevel looked too smooth and the steel stayed darker than the source. [Exact prompts and crop recipe](warden-lower-metal-contact-light-experiments.json) · [Blind comparisons](warden-lower-metal-contact-light-paired.json)

Both stayed within 0.07% of the source aspect ratio. The combined edit changed 1.99% of sampled pixels outside the planned window, compared with 1.51% for steel alone. In the mixed gold-and-paper sample, the combined edit's bright share was 49.11%, compared with 47.85% in the source and 51.30% on the selected cover. The ten-cover shortlist averages 81.4, with zero at 100. The ledger holds 816 renders and 1,594 blind rechecks. [Frame, paint and drift measurements](warden-lower-metal-contact-light-measurements.json)

## Redrawing the Steel Warden composition

Both edits reduced the head, rebuilt the overlapping blades and redrew the layered armor. One also attached a transparent guide for relative size and placement. The text-only redraw scored 74, 74 and 79 for style. The guided redraw scored 71, 71 and 73. The selected cover scored 79, 74 and 73 in the same groups and kept its place. The new covers scored 90–94 for finish and 95–98 for cover type. Reviewers saw stronger blade depth and a closer head scale in the text-only redraw, alongside darker fabric that filled the openings around the blades. They also found the contours too even and the metal highlights too continuous. [Exact prompts and placement guide](warden-composition-rebuild-experiments.json) · [Blind comparisons](warden-composition-rebuild-paired.json)

Both redraws stayed within 0.13% of the source aspect ratio. In the lower armor and paper sample, bright pixels covered 39.52% of the source, 40.12% of the selected cover, 28.34% of the text-only redraw and 18.03% of the guided redraw. The ten-cover average holds at 81.4, with zero at 100. The ledger holds 818 renders and 1,601 blind rechecks. [Frame, paint and drift measurements](warden-composition-rebuild-measurements.json)

## Comparing ink and paint edges on Action

Both edits repainted the face, forearm, hand, cloth and metal on the same generated cover. The second added instructions for short ink at occlusions, hard steps on metal and a softer turn inside skin and cloth. The baseline repaint scored 68, 69 and 69 for style. The edge instructions scored 73, 72 and 68. The selected cover scored 82, 81 and 82 in the same groups and kept its place. Both repaints lost the smooth rose shadows and teal cloth reflections. The reviewers saw grain across both skin and fabric and favored the selected cover's smoother modeling. The new finish scores ranged from 67 to 78 and cover-type scores from 86 to 88. The selected cover also scored below 90 for finish and type in these rechecks. [Exact prompts](action-ink-paint-edge-hierarchy-experiments.json) · [Blind comparisons](action-ink-paint-edge-hierarchy-paired.json)

Both repaints stayed within 0.07% of the source ratio. The average blue-minus-red difference in the sampled palm and forearm was −0.132 for the source, −0.144 for the selected cover, −0.242 for the baseline repaint and −0.219 with the edge instructions. The ten-cover shortlist's recorded style average holds at 81.4, with zero at 100. The ledger holds 820 renders and 1,608 blind rechecks. [Frame, paint and drift measurements](action-ink-paint-edge-hierarchy-measurements.json)

## Transferring hair shapes between generated Profile Runner covers

Three edits repainted the same champagne hair. One used words alone. The others attached four matching crops from an earlier GPT Image cover, shown in color or grayscale. The color version scored 73, 77 and 70 for style. The grayscale version scored 73, 75 and 72. Words alone scored 71, 73 and 72. The current cover scored 80, 79 and 75 in the same groups and stays selected. All board-assisted grades met the finish and type minimums. Reviewers favored the existing fine ink in the bangs and irregular highlights on the outer locks. The repaints replaced them with broad, continuous light bands. [Exact prompts and board recipes](profile-archive-hair-shape-transfer-experiments.json) · [Blind comparisons](profile-archive-hair-shape-transfer-paired.json)

All three held the aspect ratio within 0.13% of the source. The sampled share of pixels changed outside the three hair windows was 1.09% for words alone, 1.62% for the color board and 2.41% for the grayscale board. The ten-cover shortlist averages 81.4 for recorded style, with zero at 100. The ledger holds 823 renders and 1,617 blind rechecks. [Frame, paint and drift measurements](profile-archive-hair-shape-transfer-measurements.json)

## Refitting a high-scoring older Épée cover

Both edits started from the narrow fringe repaint that had scored 89 and 90 in earlier reviews. Each asked for the same staggered fringe tips. One requested proportional horizontal widening and the other asked for new artwork only at the side edges. In the new blind packs, the older cover scored 81, 78 and 82 for style. Widening scored 80, 78 and 81. Side extension scored 78, 77 and 80. Both returned 7.32% wider than the reference ratio. The selected cover led at 89, 86 and 92, with finish at 87, 88 and 90. Reviewers preferred its narrower hair silhouette and irregular cyan blade reflections and flagged the uneven lash and glove contours. [Exact prompts](epee-archive-width-and-fringe-experiments.json) · [Blind comparisons](epee-archive-width-and-fringe-paired.json) · [Frame and paint measurements](epee-archive-width-and-fringe-measurements.json)

## Cleaning Épée's eyelids and raised glove

Two edits retained the selected cover's framing and retouched the tapered upper lids and small lower-lash marks. The second also cleaned the raised glove's contacts with the wrapped sword hilt. It scored 86, 80 and 86 for style, 94, 92 and 96 for finish, and 98, 97 and 98 for cover type. In the same reviews, the preceding selection scored 82, 77 and 85 for style. The eyes-only edit scored 83, 78 and 86. Reviewers saw clearer finger contours and smoother glove paint in the combined edit. Its upper lashes remain heavier and the warm yellow hair reflections sparser than the source. [Exact prompts](epee-clean-lash-contacts-experiments.json) · [Blind comparisons](epee-clean-lash-contacts-paired.json)

Both edits held the source aspect ratio within 0.13%. The sampled area outside the two windows showed 0.92% changed pixels for eyes only and 5.83% for the combined retouch. The combined edit enters the shortlist at its lowest blind style score of 80. The recorded ten-cover average remains 81.4, with zero at 100. The ledger holds 827 renders and 1,634 blind rechecks. [Frame, paint and drift measurements](epee-clean-lash-contacts-measurements.json) · [Updated selection](reviews.json)

## Testing warm fringe light and lighter eyelid ink

Three edits used the same Épée cover, with yellow reflections alone, a lighter eyelid line alone, and both together. The styles scored 78, 80 and 80 for yellow alone, 79, 77 and 80 for eyelids alone, and 75, 75 and 80 for both. The selected cover scored 78, 80 and 81 in the same groups and kept its place. All three revisions cleared the illustration and cover-type minimums. Reviewers saw more of the reference's yellow in the hair-only edit, with highlights that stayed too long and regular. Upper-lid weight remained a concern in each variant. [Exact prompts](epee-fringe-yellow-and-lash-weight-experiments.json) · [Blind comparisons](epee-fringe-yellow-and-lash-weight-paired.json)

All three stayed within 0.13% of the reference aspect ratio. Outside the same three planned windows, 3.87% of sampled pixels changed with yellow alone, 2.66% with eyelids alone, and 2.94% with both. [Frame, paint and drift measurements](epee-fringe-yellow-and-lash-weight-measurements.json)

## Calibrating Épée's blind reviews against published artwork

Three fresh reviewers scored shuffled packs containing an exact copy of the archive reference, another volume cover from the same series, and the selected GPT Image Épée. The exact copy scored 100 for style in all three reviews. The other volume scored 78–80 overall, 18–19 out of 20 for drawing, and 17–18 for materials. Reviewers gave its different pose and crossed-sword layout 10–11 for composition. The generated cover scored 83–86 overall, 16 for drawing and 15–16 for materials. Its new finish scores were 92–94 and type scores were 98–99. The comparison shows how much the aggregate reflects the match to a particular cover composition. It also isolates ink and paint gaps in the generated art. [Blind review controls and all scores](epee-blind-review-controls.json)

The ten-cover shortlist still averages 81.4 across its recorded selection reviews, with zero generated covers at 100. The benchmark keeps its existing rubric and counts only the generated cover's rechecks from these packs. The ledger holds 830 renders and 1,646 blind rechecks. [Selection](reviews.json) · [Trial ledger](trials.json)

## Comparing matching-cover and sibling-cover paint examples on Épée

Three edits used one prompt for the fringe, lashes, cheek and upper glove. Optional boards held the same three subjects from the matching reference or the other volume in the calibration. Both boards were finish references for the same generated edit target. The matching board scored 84, 85 and 82 for style, with illustration at 94, 93 and 94 and type at 96, 97 and 97. The sibling board scored 79, 81 and 80. Words alone scored 82, 83 and 83. The previous selection scored 79, 83 and 80 in the same groups. [Exact prompts and board recipes](epee-source-sibling-paint-language-experiments.json) · [Blind comparisons](epee-source-sibling-paint-language-paired.json)

Reviewers saw more distinct yellow and pink hair reflections with the matching board, plus cooler light on the cheek. The crown still has less of the reference's broad near-white highlight, and the glove has more violet. The matching-board edit changed 8.15% of sampled pixels outside the four windows. Words alone changed 3.52% and the sibling board changed 15.75%. All three stayed within 0.13% of the source ratio. The matching-board edit enters the shortlist at its lowest blind style score of 82. The ten-cover average rises to 81.6, with zero at 100. The ledger holds 833 renders and 1,655 blind rechecks. [Frame, paint and drift measurements](epee-source-sibling-paint-language-measurements.json) · [Updated selection](reviews.json)

## Refining Action's palm, jacket and chain with matching crops

Two edits used the same generated cover and the same brief for three localized surfaces. One added matching crops to show the connected rose shadow across the palm, soft teal and lilac light on cloth, and pale facing surfaces on the chain. The guided edit scored 83, 83 and 84 for style, against 85, 81 and 81 with words alone, 81, 76 and 78 for the previous selection, and 80, 73 and 77 for an earlier skirt repaint. The guided edit received 93, 92 and 93 for illustration and 97, 95 and 96 for cover type. Reviewers found the broad rose palm shadow and sparse creases closer. The skirt still fills more of the lower cover, the jacket fold turns more softly, and bright chain reflections crowd part of the credit area. [Exact prompts and board recipe](action-matched-material-details-experiments.json) · [Blind comparisons](action-matched-material-details-paired.json)

Both edits stayed within 0.07% of the reference aspect ratio. The guided edit changed 2.78% of sampled pixels outside the planned windows and words alone changed 1.31%. In the palm and forearm sample, the guided edit's bright share was 49.46%, compared with 50.83% for the reference and 54.40% for the previous selection. The guided edit enters the shortlist at its lowest blind style score of 83. The ten-cover average rises to 81.9, with zero at 100. The ledger holds 835 renders and 1,665 blind rechecks. [Frame, paint and drift measurements](action-matched-material-details-measurements.json) · [Updated selection](reviews.json)

## Refining Steel Warden's eye ink and material transitions

Two edits used the same generated cover and the same instructions for the lower lids, satin reflections and the meeting of gold and pale steel. One added detail crops from the corresponding reference surfaces. The crop-guided edit scored 79, 78 and 77 for style. It tied the previous selection once and won twice by four points. Words alone scored 78, 76 and 75. An earlier blade repaint scored 68, 68 and 65 in the same groups. The selected retouch scored 92–94 for illustration and 96 for cover type in all three reviews. Reviewers saw broader satin highlights with the crops and still found the two lights too even, the outer ink too uniform, and the gold-to-steel transition too smooth. [Exact prompts and board recipe](warden-matched-ink-and-materials-experiments.json) · [Blind comparisons](warden-matched-ink-and-materials-paired.json)

Both edits stayed within 0.07% of the source aspect ratio. The crop-guided edit changed 1.63% of sampled pixels outside the planned windows, compared with 1.86% with words alone. The new cover enters at its lowest review score of 77. The recorded shortlist average moves from 81.9 to 81.7 because the previous cover's recorded 79 came from an earlier review. Zero covers reach 100. The ledger holds 837 renders and 1,675 blind rechecks. [Frame, paint and drift measurements](warden-matched-ink-and-materials-measurements.json) · [Updated selection](reviews.json)

## Comparing skin and brass paint on Duet

Two edits retouched the hanging hand, brass arm and foreground leg on the same generated cover. One added three detail crops from the matching reference. Words alone scored 75, 78 and 76 for style, and the crop-guided edit scored 74, 76 and 74. The current cover scored 77, 81 and 79. The older folio version scored 68, 77 and 66. Reviewers preferred the current cover's continuous pink-edged brass reflection. The two retouches introduced isolated cream flashes and made the hand's joint shading more angular. Both missed the finish minimum in at least one review. [Exact prompts and board recipe](duet-matched-skin-and-brass-experiments.json) · [Blind comparisons](duet-matched-skin-and-brass-paired.json)

The edits held the aspect ratio within 0.13% of the reference. The words-only edit changed 3.13% of sampled pixels outside the planned windows, compared with 5.55% for the crop-guided edit. [Frame, paint and drift measurements](duet-matched-skin-and-brass-measurements.json)

## Refining Duet's foreground leg and seat overlap

Both follow-ups used the same two skin crops and asked for a wide pale pink light with a shorter angular mauve shadow. The second also asked to lift the lowest part of the leg slightly to reveal more seat fabric. The paint-only trial scored 83, 79 and 80 for style. The paint-and-crop trial scored 83, 81 and 84, against 78, 75 and 75 for the previous selection. The paint-and-crop trial scored 94, 93 and 94 for illustration and 98, 98 and 96 for cover type. Reviewers saw a closer broad pale light and angular cast shadow. They still found the contour finer and the blue seat more smoothly painted than in the reference. [Exact prompts and board recipe](duet-foreground-leg-light-and-crop-experiments.json) · [Blind comparisons](duet-foreground-leg-light-and-crop-paired.json)

Both held the aspect ratio within 0.07%. In the broad foreground leg sample, bright pixels rose from 20.58% to 31.91% with paint and crop, compared with 36.41% in the source. That edit changed 1.07% of sampled pixels outside the planned windows, compared with 10.22% for paint alone. The stronger edit joins at its lowest blind style score of 81. The ten-cover average remains 81.7, with zero at 100. The ledger holds 841 renders and 1,692 blind rechecks. [Frame, paint and drift measurements](duet-foreground-leg-light-and-crop-measurements.json) · [Updated selection](reviews.json)

## Testing an angled hip reflection on Profile Runner

The edit used two matching cloth crops and condensed the existing hip light into a smaller angled patch. It scored 77, 74 and 75 for style, against 79, 77 and 77 for the selected cover. Its finish scores were 92, 92 and 95, and its cover-type scores were 97, 96 and 97. Reviewers saw a clean blue accent beside the cuff, with insufficient light across the rest of the hip to match the source's layered fold planes. [Exact prompt and board recipe](profile-hip-fold-edged-light-experiments.json) · [Blind comparisons](profile-hip-fold-edged-light-paired.json)

The render held the source aspect ratio within 0.13%, and 6.98% of sampled pixels outside the hip window changed above threshold. Bright coverage in the hip sample stayed at about 12% in both covers, compared with 18.27% in the source. The shortlist remains at 81.7 for style, with zero at 100. The ledger holds 842 renders and 1,697 blind rechecks. [Frame, paint and drift measurements](profile-hip-fold-edged-light-measurements.json)

## Testing broader hip folds on Profile Runner

Both edits used the same selected cover and two matching cloth crops. One added a transparent guide for two blue planes beside the cuff. The crop-only edit scored 76, 73 and 75 for style. With the guide it scored 79, 76 and 74. The selected cover scored 81, 80 and 80 in the same reviews. Reviewers described the larger crop-only highlight as glossy. The guide gave the highlight a sharper corner and introduced a long edge that read as a garment seam. Each new edit received a finish score of 89 in one review. [Exact prompts and attachments](profile-layered-hip-midtone-experiments.json) · [Blind comparisons](profile-layered-hip-midtone-paired.json)

Both renders held the source aspect ratio within 0.13%. They changed 4.10% and 4.16% of sampled pixels outside the hip window, respectively. In the sample just behind the cuff, both edits increased the blue cast, taking it farther from the source's muted teal. The ten-cover mean stays at 81.7, with zero covers at 100. The ledger holds 844 renders and 1,707 blind rechecks. [Frame, paint and drift measurements](profile-layered-hip-midtone-measurements.json) · [Selected reviews](reviews.json)

## Comparing detailed crops and coarse color samples on Steel Warden

Both GPT Image edits used the selected cover and the same prompt to refine the lower gold bracket, enamel and cloth. One reference board retained the detail of two source crops. The other reduced each tile to 14 × 14 color samples before enlarging it. The detail-board edit scored 70, 67 and 72 for style. The sampled-board edit scored 74, 70 and 74. The current cover scored 79, 79 and 81. Reviewers preferred the current cover's substantial gold bracket, cool inset and internal seams. The two new renders reduced the bracket to a narrow rim, and their finish scores ranged from 86 to 90. [Exact prompts and board recipes](warden-lower-value-plan-experiments.json) · [Blind comparisons](warden-lower-value-plan-paired.json)

Both edits stayed within 0.07% of the source aspect ratio. The sampled board changed 2.12% of pixels outside the intended region, compared with 3.92% for the detail board. The gold and blue junction shifted farther from the source's warm-cool balance in both edits. The ten-cover style average remains 81.7, with zero covers at 100. The ledger holds 846 renders and 1,717 blind rechecks. [Frame, paint and drift measurements](warden-lower-value-plan-measurements.json)

## Reworking the left hair sweep on an earlier Épée cover

An earlier image with a lighter crown had scored 90 for style. GPT Image retouched its left hair sweep using two detail crops to close the white opening at the waist, extend the blue underside to the trim, and taper the pink lock toward the knee. Three blind reviews compared the edit, its immediate input, another older render, and the selected cover. The retouch won all three groups at 90, 86 and 91. The selected cover scored 82, 80 and 87, and the immediate input scored 84, 82 and 88. The retouch earned 97, 94 and 97 for illustration finish and 99, 96 and 99 for cover type. [Exact prompt and attachments](epee-archived-crown-left-lock-experiments.json) · [Blind comparisons](epee-archived-crown-left-lock-paired.json)

The edit held the aspect ratio within 0.13% of the source and changed 3.97% of sampled pixels outside the planned window. Reviewers saw a closer silhouette and noted the broad continuous highlight on the crown. Near-white coverage across the left detail fell from 4.98% to 3.35%, compared with 4.55% in the source. The edit enters the shortlist at its lowest blind style score of 86, raising the ten-cover average from 81.7 to 82.1. Zero covers reach 100. The ledger holds 847 renders and 1,728 blind rechecks. [Frame, paint and drift](epee-archived-crown-left-lock-measurements.json) · [Updated selection](reviews.json)

## Separating crown reflections on Épée

GPT Image used two detail crops to paint an ivory-pink crown patch, violet shadow and short yellow accents while retaining the new hair silhouette. The edit scored 87, 88 and 86 for style against 82, 85 and 81 for the selected cover in the same reviews. Illustration finish scored 94, 95 and 93 and cover type scored 98, 98 and 97. A third cover in the packs, the former selection with darker hair, scored 88, 84 and 86 for style. Reviewers saw more distinct light shapes, with further differences in the width and hue of the forehead shadow. [Prompt and crop recipe](epee-crown-separated-reflections-experiments.json) · [Blind comparisons](epee-crown-separated-reflections-paired.json)

Mean luminance in the upper crown moved from 0.637 to 0.575, compared with 0.566 in the source. The repaint held the reference ratio within 0.13% and changed 1.31% of sampled pixels outside the planned edit window. It enters the shortlist at 86, the lowest of its three blind style scores and the same recorded score as the outgoing cover. [Frame, paint and drift](epee-crown-separated-reflections-measurements.json)

## Raising the standing figure on an earlier Duet cover

Two layout crops guided GPT Image to lift the standing head on the earlier rounded-fingertips cover. Style scores rose from 68, 75 and 71 on that starting render to 69, 76 and 72 on the edit. The selected cover led in all three groups at 78, 81 and 81. Reviewers agreed that the higher head improved the masthead overlap. They preferred the current cover's contained knee, cooler skin paint, and clearer facial linework. The raised-head edit held the reference ratio within 0.07% and changed 2.01% of sampled pixels outside the planned window. [Prompt and layout crops](duet-archived-upper-figure-spacing-experiments.json) · [Blind comparisons](duet-archived-upper-figure-spacing-paired.json) · [Measurements](duet-archived-upper-figure-spacing-measurements.json)

The ten-cover style average remains 82.1, with zero covers at 100. The ledger holds 849 renders and 1,744 blind rechecks. [Current selection](reviews.json)

## Extending the lower backing on Steel Warden

GPT Image extended a shallow gold and steel backing through the right trim under the existing pale armor. It scored 85, 80 and 82 for style against 81, 80 and 80 for the selected cover. Its finish scores were 93, 89 and 89, below the selection requirement in two groups. Reviewers found the new blue reflection under the gold closer to the source and flagged the remaining broad white opening and uniform brushed grain on the plate. The render held the source aspect ratio within 0.07% and changed 7.83% of sampled pixels outside the planned window. Near-white coverage in the lower-right armor crop moved from 32.47% to 29.20%, compared with 29.42% in the reference. [Prompt and crop recipe](warden-outer-armor-return-experiments.json) · [Blind comparisons](warden-outer-armor-return-paired.json) · [Measurements](warden-outer-armor-return-measurements.json)

## Muting the sash on Reaching Cartographer

The crop-guided repaint scored 82, 80 and 81 for style against 80, 78 and 81 for the selected cover. Its finish scores were 92, 90 and 89. The selected cover received 89, 87 and 88 for finish in the same new checks. An earlier candidate scored 80, 83 and 85 for style and cleared the finish minimum in each group, with a frame 3.00% narrower than the reference. Reviewers found the new sash closer in gloss and too dark and finely textured. In the waist crop, mean luminance fell from 0.433 to 0.330, against 0.393 in the source. The repaint held the aspect ratio within 0.07% and changed 3.64% of sampled pixels outside the sash window. [Prompt and crop recipe](reach-woven-teal-sash-experiments.json) · [Blind comparisons](reach-woven-teal-sash-paired.json) · [Measurements](reach-woven-teal-sash-measurements.json)

The shortlist remains at 82.1 for recorded style, with zero at 100. The ledger holds 851 renders and 1,760 blind rechecks. [Current selection](reviews.json)

## Refining the finish on Steel Warden's blue plate

GPT Image reduced the diagonal grain on the steel plate while retaining the gold and blue backing. The edit scored 77, 80 and 81 for style, with finish scores of 91, 90 and 93. Its starting image, the extended-backing version, scored 85, 79 and 82 for style. The selected cover scored 82, 81 and 84 and stays in the shortlist. Reviewers said the new plate had a more uniform blue wash and needed a clearer division between light and dark faces. The edit held the source aspect ratio within 0.07% and changed 2.40% of sampled pixels outside the planned window. [Prompt and crop recipe](warden-backing-and-plate-finish-experiments.json) · [Blind comparisons](warden-backing-and-plate-finish-paired.json) · [Measurements](warden-backing-and-plate-finish-measurements.json)

## Repainting the sash and refitting an earlier Reaching Cartographer cover

The turquoise sash edit beat the selected cover in all three matched style reviews, scoring 84, 79 and 86 against 83, 76 and 81. Finish scored 92, 90 and 94. Reviewers preferred the quieter, brighter turquoise and saw fewer distinct fold lines than in the source. The mean luminance in the waist crop moved from 0.433 in the outgoing cover to 0.392, against 0.393 in the source. The repaint changed 1.36% of sampled pixels outside the planned window. [Prompts and attachments](reach-sash-and-trim-review-experiments.json) · [Blind comparisons](reach-sash-and-trim-review-paired.json) · [Measurements](reach-sash-and-trim-review-measurements.json)

The alternate reframe brought the earlier cover from 3.00% narrower than the reference to within 0.07%. Its style scores were 80, 82 and 81, with one win and one tie against the selected cover. The sash repaint joins the shortlist at its lowest style score of 79. The outgoing cover's archival score of 82 came from a different set of reviews, so the recorded ten-cover average moves from 82.1 to 81.8 despite the three direct wins. Zero covers reach 100. The ledger holds 854 renders and 1,778 blind rechecks. [Updated selection](reviews.json)

## Repainting Action's teal jacket fold

GPT Image widened the slate-teal reflection and added a lilac turn to the jacket below the extended arm. The edit scored 81, 80 and 77 for style, against 83, 85 and 83 for the selected cover. The older collar repaint scored 89, 88 and 78. The new reflection brought mean luminance in the broad jacket crop from 0.413 to 0.428, against 0.442 in the reference. Reviewers still saw a flatter blue fold with less cyan-to-navy separation. They found stronger blue and mauve separation on the older collar repaint and flagged its thin chain at the left edge. The new edit held the aspect ratio within 0.07% and changed 3.25% of sampled pixels outside the planned window. [Prompt and crop recipe](action-jacket-slate-lilac-experiments.json) · [Blind comparisons](action-jacket-slate-lilac-paired.json) · [Measurements](action-jacket-slate-lilac-measurements.json)

## Adding a diagonal fold beneath Tide's red binding

The new crease scored 84, 80 and 73 for style, against 85, 80 and 74 for the selected cover. It held the source aspect ratio within 0.07% and changed 1.19% of sampled pixels outside the knee window. The earlier lower-geometry render scored 81, 86 and 78 with finish scores of 92, 94 and 90. Two reviewers preferred its angled leg shape and more visible red-edged cuff, and identified repetitive grain and darker blue than in the source. The new local edit retained the broad horizontal foreground. [Prompt and crop recipe](tide-knee-angled-fold-under-binding-experiments.json) · [Blind comparisons](tide-knee-angled-fold-under-binding-paired.json) · [Measurements](tide-knee-angled-fold-under-binding-measurements.json)

The ten-cover shortlist averages 81.8 for recorded style, with zero at 100. The ledger holds 856 renders and 1,794 blind rechecks. [Current selection](reviews.json)

## Strengthening the chain on an earlier Action cover

GPT Image enlarged the links at the left trim and along the return above the skirt on the earlier collar repaint. The edit scored 87, 86 and 86 for style and 94 for illustration finish in all three reviews. Its starting cover scored 86, 83 and 85 for style. The selected cover scored 80, 87 and 81, keeping its place after the split result. Reviewers saw stronger chain framing and clearer credit space. They still found the palm lines or skirt paint farther from the printed reference. The edit held the aspect ratio within 0.07% and changed 1.00% of sampled pixels outside the planned windows. [Prompt and crop recipe](action-archived-collar-chain-weight-experiments.json) · [Blind comparisons](action-archived-collar-chain-weight-paired.json) · [Measurements](action-archived-collar-chain-weight-measurements.json)

## Repainting the raised knee on an earlier Tide cover

The edit kept the older render's angled knee and blue cuff and repainted the knee in cooler, lighter tones. It scored 84, 85 and 84 for style against 81, 84 and 78 for the selected cover and 82, 83 and 83 for its starting image. Illustration finish was 92, 93 and 93 and cover type was 98, 98 and 99. Reviewers preferred the knee silhouette and muted light. They noted the remaining broad smooth gradient and asked for smaller distinct reflection shapes. [Prompt and crop recipe](tide-archived-angled-knee-paint-experiments.json) · [Blind comparisons](tide-archived-angled-knee-paint-paired.json)

In the piping and pale-blue turn crop, mean luminance rose from 0.428 to 0.526, against 0.529 in the reference. The render held the reference ratio within 0.07% and changed 2.60% of sampled pixels outside the planned window. It enters the shortlist at its lowest style score of 84, raising the ten-cover average from 81.8 to 81.9. Zero covers reach 100. The ledger holds 858 renders and 1,810 blind rechecks. [Measurements](tide-archived-angled-knee-paint-measurements.json) · [Updated selection](reviews.json)

## Grouping the palm paint on Action's heavier-chain version

GPT Image grouped the palm shading into broader pink and ivory paint while leaving the heavier left chain and waist return in place. The edit scored 78, 78 and 79 for style, against 84, 83 and 85 for the selected cover and 76, 79 and 76 for its starting image. Finish scored 90, 89 and 88. Reviewers saw a quieter palm with too soft a transition at the wrist and too few tapered crease marks. The repaint held the reference aspect ratio within 0.07% and changed 1.76% of sampled pixels outside the planned window. [Prompt and crops](action-chain-version-palm-shadow-experiments.json) · [Blind comparisons](action-chain-version-palm-shadow-paired.json) · [Measurements](action-chain-version-palm-shadow-measurements.json)

## Breaking up Leap's fringe and bun highlights

GPT Image used two matching crops to turn broad glossy hair reflections into short separated blue and lavender marks on the existing teal locks. It scored 86, 87 and 86 for style against 82, 83 and 84 for the starting cover. Illustration finish scored 94, 94 and 92 and cover type scored 98, 99 and 95. Reviewers saw more distinct painted reflections and flagged the dense bright detail on the glove and face. The edit held the source aspect ratio within 0.13% and changed 3.08% of sampled pixels outside the planned window. It enters the shortlist at 86. [Prompt and crops](leap-broken-fringe-and-bun-light-experiments.json) · [Blind comparisons](leap-broken-fringe-and-bun-light-paired.json) · [Measurements](leap-broken-fringe-and-bun-light-measurements.json)

The ten-cover average rises from 81.9 to 82.2, with zero covers at 100. The ledger holds 860 renders and 1,826 blind rechecks. [Updated selection](reviews.json)

## Separating the pink hair highlights on Rings

The two-crop GPT Image edit broke the pink reflection into shorter pale marks. It scored 73, 80 and 79 for style against 75, 76 and 82 for the selected cover. Its illustration finish scores were 92, 92 and 91. Reviewers saw more distinct reflections and a darker blue crown. In the crown crop, mean luminance fell from 0.639 to 0.589, versus 0.698 in the reference. The edit held the aspect ratio within 0.07% and changed 1.02% of sampled pixels outside the planned window. The current cover stays selected. [Prompt and crops](rings-short-pink-hair-reflections-experiments.json) · [Blind comparisons](rings-short-pink-hair-reflections-paired.json) · [Measurements](rings-short-pink-hair-reflections-measurements.json)

## Matching Throne's paper proportions

GPT Image refit the complete selected cover from 941 × 1672 to 954 × 1648 using an earlier original render as a frame reference. The refit and the earlier render both measure within 0.07% of the reference ratio. The refit scored 75, 76 and 80 for style, compared with 75, 75 and 79 for its starting image. The earlier render, with gloves angled toward the knee, led all three reviews at 79, 80 and 81 for style, with finish scores of 94, 94 and 91 and cover type at 97 throughout. [Exact prompt and inputs](throne-existing-cover-ratio-fit-experiments.json) · [Blind comparisons](throne-existing-cover-ratio-fit-paired.json) · [Frame and paint measurements](throne-existing-cover-ratio-fit-measurements.json)

The earlier render joins the shortlist at its lowest matched score of 79. The outgoing score of 83 was from older reviewers, so the recorded mean falls from 82.2 to 81.8 despite three direct wins. All ten selected renders now match the reference ratios within 0.13%. Zero reach 100 for style. The ledger holds 862 renders and 1,842 blind rechecks. [Updated selection](reviews.json)

## Raising the cyan crown midtones on Rings

GPT Image raised the blue midtones of the shorter-reflection version while keeping the separated pink strokes. The repaint scored 77, 74 and 76 for style, compared with 81, 69 and 74 for the selected cover. Finish scored 90, 94 and 87. Reviewers found the cyan closer and the light strokes too fine and numerous. Crown-crop luminance rose from 0.589 on the immediate input to 0.683, versus 0.698 in the reference. The edit stayed within 0.13% of the source aspect ratio and changed 1.72% of sampled pixels outside the hair window. [Prompt and crops](rings-cyan-crown-midtone-lift-experiments.json) · [Blind comparisons](rings-cyan-crown-midtone-lift-paired.json) · [Measurements](rings-cyan-crown-midtone-lift-measurements.json)

## Repainting both halves of Throne's crimson cape

The crop-guided repaint grouped the sharp pink creases into broader crimson planes. It scored 81, 81 and 76 for style, against 79, 73 and 79 for the selected cover. Finish scored 93, 95 and 87. Reviewers preferred the quieter crimson and found the cape needed narrow warm highlights on the larger folds. The left crop's mean blue-minus-red moved from −0.326 to −0.232, close to −0.232 in the reference, while mean luminance fell from 0.301 to 0.286 against 0.365 in the source. The render held the aspect ratio within 0.07% and changed 7.07% of sampled pixels outside the planned cape windows. [Prompt and crops](throne-broad-crimson-cape-planes-experiments.json) · [Blind comparisons](throne-broad-crimson-cape-planes-paired.json) · [Measurements](throne-broad-crimson-cape-planes-measurements.json)

The shortlist remains at 81.8 for recorded style, with zero at 100. The ledger holds 864 renders and 1,858 blind rechecks. [Current selection](reviews.json)

## Comparing a defined pink orb with the luminous Rings version

GPT Image painted flatter pale-pink compartments and narrower rose divisions on the cyan-crown render. The new orb scored 77, 79 and 77 for style and 86, 86 and 88 for finish. Its unmodified luminous input scored 82, 82 and 79 for style and 90, 90 and 91 for finish, beating the selected cover's style scores of 78, 79 and 76. Reviewers preferred the light cyan crown and retained glow, while the dark ridges around the orb still look deeper and thicker than in the source. The new orb changed 0.63% of sampled pixels outside its planned window and both variants held the aspect ratio within 0.13%. The earlier cyan-crown version enters the shortlist at 79 on this fresh three-review comparison. It scored 87 for finish in one earlier blind group. [Prompt and crops](rings-pink-orb-defined-planes-experiments.json) · [Blind comparisons](rings-pink-orb-defined-planes-paired.json) · [Measurements](rings-pink-orb-defined-planes-measurements.json)

## Restoring short warm reflections on Throne's cape

The edit added restrained highlights to the broader crimson folds. It scored 84, 86 and 83 for style, against 77, 77 and 75 for the selected cover and 82, 83 and 79 for its direct input. Illustration finish scored 92, 93 and 93, and cover type scored 96, 96 and 97. Reviewers preferred the localized satin highlights and found the general cape midtones darker than the source. The edit held the reference aspect ratio within 0.07% and changed 2.03% of sampled pixels outside the planned cape windows. It enters the shortlist at its lowest style score of 83. [Prompt and crops](throne-cape-bounded-warm-reflections-experiments.json) · [Blind comparisons](throne-cape-bounded-warm-reflections-paired.json) · [Measurements](throne-cape-bounded-warm-reflections-measurements.json)

The two replacements bring the ten-cover recorded mean to 81.9. Zero covers reach 100. The ledger holds 866 renders and 1,874 blind rechecks. [Updated selection](reviews.json)

## Rebuilding Steel Warden's lower armor planes

The first GPT Image edit replaced the continuous navy drapery with layered blue plates. It scored 85, 82 and 82 for style and 89, 89 and 87 for finish. The matched comparisons against the selected cover produced one win, one tie and one loss. Reviewers saw more distinct cool armor planes and found the large bevels and seams too uniform.

A second edit added localized cyan reflections and separated the lower-left overlap. Three fresh blind reviewers scored it 80, 83 and 81 for style, three to six points above the current selection in the same reviews. Finish scored 92, 92 and 80. Cover type scored 97, 97 and 96. The remaining broad frontal plate needs a more distinct overlap with a tapered dark seam and short reflected edge. Both revisions stayed within 0.07% of the source aspect ratio. The second changed 1.47% of sampled pixels outside its planned edit area. [Drafts, crops, measurements and blind reviews](warden-armor-plane-and-seam-study.json)

The latest variant missed the finish minimum in one review. The selected covers still average 81.9 for style, with zero at 100. The ledger holds 868 renders and 1,887 blind rechecks. [Current selection](reviews.json)

## Separating Steel Warden's front plates

Two GPT Image edits started from the same cyan-seam trial and separated the front armor under the curved sword. One sent a source crop that showed an angular inset. The words-only variant formed a gently curved bevel and made the contact shadow visible. Three clean reviewers scored the words-only version 81, 79 and 80 for style, 90, 90 and 91 for finish, and 97, 97 and 98 for cover type. The crop variant scored 80, 80 and 81 for style and 89, 91 and 92 for finish. Reviewers liked its clearer step and disagreed about the finish of its dark notch and bright rim. Both variants beat the selected cover for style in all three matched reviews. The selected cover scored 74, 77 and 75 in those same comparisons.

Both edits stayed within 0.07% of the reference aspect ratio. The crop changed 1.03% of sampled pixels outside the planned window and the words-only edit changed 1.49%. The front armor sample in the selected revision is 17.66% near-white, compared with 24.45% in the source. The larger uninterrupted white opening below the plate and the glossy torso modeling remain visible differences. The words-only revision enters the shortlist at its lowest style review of 79. The ten-cover mean is now 82.1, with zero at 100. The ledger holds 870 renders and 1,897 blind rechecks. [Draft, exact prompts, measurements and matched reviews](warden-front-plate-overlap-study.json) · [Updated shortlist](reviews.json)

## Separating Rings' lower costume layers

Both GPT Image variants shortened the long violet reflections on the legs. The second added two pale pink underlayers where the charcoal hem meets the red straps and a short cool heel plane. Three fresh reviewers preferred the second variant in each matched style comparison. It scored 81, 78 and 77 for style, 88, 91 and 87 for finish, and 87, 87 and 82 for cover type. The paint-only scores were 78, 74 and 76 for style. Its navy paint removed too much reflected pink from the chest in two reviews. The original still has a tighter silhouette under the right sleeve, flatter pale bands, and larger, less ornate contours in the face.

The paint-only version changed 3.17% of sampled pixels outside the planned windows. The version with pale underlayers changed 1.46% and stayed within 0.07% of the source aspect ratio. Both missed the finish and cover-type minimums in the new review round. The shortlist stays at 82.1 for style, with zero at 100. The ledger holds 872 renders and 1,904 blind rechecks. [Matched prompts, measurements and resolved reviews](rings-lower-plane-separation-study.json)

## Separating Rings' shoulder pads from the hair

The first two edits replaced the segmented iris reflections and condensed the side coils into broad hooks. The crop-guided version scored 84, 83 and 84 for style, and the words-only version scored 82, 81 and 83. Both missed the illustration finish minimum. Reviewers recognized the simpler eye ink and found the new hair too smooth beside the painted fringe.

A third edit started from the same cover. It kept the round eyes, confined their light to small uneven catchlights and placed the tapered hair behind distinct oval shoulder pads. Three fresh blind reviewers scored it 86, 85 and 86 for style, 91, 92 and 92 for finish, and 95, 96 and 95 for cover type. It beat the previous selection by four or five style points in each matched review. The version stays within 0.13% of the source aspect ratio and changed 4.87% of sampled pixels outside the planned close-up windows. Reviewers found the pads too flat and the pale crown light too concentrated. The revision enters the shortlist at its lowest style score of 85. The ten-cover mean is 82.7, with zero at 100. The ledger holds 875 renders and 1,919 blind rechecks. [Drafts, crops, measurements and resolved reviews](rings-eye-ink-and-shoulder-layers-study.json)

## Opening the lower-left paper on Reaching Cartographer

Two edits simplified the fragmented iris highlights. One also changed two sash folds. The eye-only version won all three matched style comparisons with scores of 82, 84 and 83. Its finish scores were 88, 90 and 86. The sash variant scored 81, 83 and 82 for style. Reviewers preferred the readable iris contours, while several still wanted larger, rounded catchlights.

A cut along the lower-left cobalt skirt reopened the white wedge under the hand and tightened the imprint halo. It scored 83, 82 and 85 for style in a fresh comparison, with finish scores of 87, 86 and 90. GPT Image removed the short chain from that corner. A follow-up restored a mostly horizontal run of steel links. It beat the previous selection and its immediate input in all three matched style reviews. Style scored 85, 80 and 81, finish scored 89, 86 and 84, and cover type scored 93, 92 and 90. Reviewers pointed to heavier eye and hand contours and broad smooth sash shading.

Near-white pixels in the sampled lower-left area rose from 16.18% on the eye-only edit to 32.92% with the new skirt edge. Restoring the chain brought the share to 27.58%, compared with 38.28% in the reference. The chain edit changed 1.43% of sampled pixels outside its planned window. All four renders stayed within 0.13% of the reference aspect ratio. The shortlist still averages 82.7 for style, with zero at 100. The ledger holds 879 renders and 1,942 blind rechecks. [Prompts, crops, measurements and resolved reviews](reach-iris-paper-and-chain-study.json)

## Painting Reaching Cartographer's foreground hand

Both initial edits kept the restored chain and white opening. They thinned the ink at lit fingertips and broke the palm's mauve gradient into brighter pads, quiet pink middle values and shorter shadows. The hand-only version scored 85, 80 and 85 for style, 92, 86 and 90 for finish, and 93, 90 and 95 for cover type. It beat the input and the simultaneous cuff repaint in every matched style review. The cuff repaint flattened the metal into broader orange bands and reduced the shorter glints.

A follow-up added a small light and two finger-base creases. All three reviewers scored it 82 for style and preferred it to its hand-only input. Finish ranged from 87 to 90. A final placement guide put a narrower light beside the web. It scored 84, 84 and 82 for style and 87, 89 and 82 for finish. Two reviewers preferred the broader light in the preceding version. The page-size guide edit altered 4.07% of sampled pixels outside its planned window, compared with 0.92% on the light-and-creases pass. All four variants held the source aspect ratio within 0.13%.

The ten-cover mean is 82.7, with zero at 100. The ledger holds 883 renders and 1,968 blind rechecks. [Drafts, placement guide recipe, measurements and blind scores](reach-palm-paint-and-placement-study.json)

## Raising the broad midtones on Throne's cape

GPT Image opened the dark outer folds toward warm crimson while preserving the figure, gloves and chair. Mean luminance in the left and right cape samples rose from 0.260 and 0.254 to 0.299 and 0.302. The respective source samples measure 0.344 and 0.323. The edit held the reference aspect ratio within 0.07% and changed 2.76% of sampled pixels outside the planned cape windows.

Three fresh blind reviewers scored the edit 85, 84 and 84 for style, 93, 90 and 90 for finish, and 94, 93 and 95 for cover type. They preferred the broader warm red and found the new pink reflections too continuous along some ridges. The edit beat the selected cover in all three matched comparisons. It enters the shortlist at its lowest style score of 84. The ten-cover mean is 82.8, with zero at 100. The ledger holds 884 renders and 1,976 blind rechecks. [Prompt, reference board, measurements and matched reviews](throne-cape-open-vermilion-planes-study.json)

## Simplifying Steel Warden's eye ink and testing navy cloth light

The eye-only edit rounded the lower eye openings and confined the white accents to the irises. It won the three initial matched style reviews at 84, 82 and 82, with illustration finish at 91, 90 and 91. Adding broader fringe highlights yielded 80, 83 and 85 for style, with finish at 89, 92 and 94. The reviewers preferred cleaner eye contours in both and disagreed over the broader hair bands.

Two navy cloth edits started from the eye-only version. Short angular blue-gray bands looked metallic to the new panel. A broader gray-blue reflection read more convincingly as fabric to two reviewers, while the overall navy grew darker. In the matched chest crop, luminance fell from 0.394 to 0.341 with the bands and 0.375 with the broader repaint, against 0.440 in the source. The broader repaint changed 1.78% of sampled pixels outside its planned window. All four renders held the reference ratio within 0.07%.

Across nine reviewers, the eye-only version won eight matched style comparisons and scored 80–84 for style. The later finish scores went as low as 88, so the benchmark retains the current selection. The ten-cover mean is 82.8, with zero at 100. The ledger holds 888 renders and 1,999 blind rechecks. [Drafts, matched reviews and measurements](warden-eye-ink-and-navy-cloth-study.json)

## Locating Profile Runner’s cuff-side cloth with an outline

Both edits used the same muted teal cloth directions and source crop. One added a transparent polygon outline as an extra reference in Codex. The outline edit scored 83, 85 and 82 for style versus 79, 83 and 77 without it. The selected cover scored 84, 86 and 81 in those same reviews and stays in the shortlist. Reviewers found the outline edit’s cloth plane easier to read, with a broad highlight that still reads too bright or glossy. The outline edit changed 8.03% of protected-area samples above the color-change threshold, compared with 2.07% for the unguided edit. The batch now has 890 renders and 2,006 blind rechecks. The shortlist mean remains 82.8, with zero at 100. [Draft](drafts/profile-muted-hip-markup.json) · [Exact prompts, matched reviews, and measurements](profile-muted-hip-markup-study.json)

## Inking Reaching Cartographer’s sash and repainting Steel Warden’s front plate

Reaching Cartographer's sash now has narrow creases running from the waist around the knot and into the tail. Three fresh blind reviewers scored it 88, 86 and 85 for style, against 86, 83 and 83 for the existing cover. Finish scored 91 in all three reviews and cover type scored 94, 92 and 94. Reviewers preferred the clearer cloth tension and found some of the fine tail streaks too closely spaced. The revision enters the shortlist at its lowest style score of 85. It changed 0.97% of sampled pixels outside the planned edit region.

Steel Warden's stepped recess and ivory reflection scored 88, 87 and 81 for style. Two reviewers preferred the more distinct plate face and the third found the warm, irregular reflection less like the source. The follow-up cooled and straightened that reflection but reduced the near-white share in the matched plate crop from 19.75% to 16.83%, against 22.72% in the source. Three fresh reviewers scored it 84, 83 and 79 for style, 85, 91 and 84 for finish, and 91, 92 and 87 for cover type. Steel Warden retains its current selection. All three renders held the reference aspect ratio within 0.07%.

The shortlist mean rose from 82.8 to 83.4. The ledger holds 893 renders and 2,024 blind rechecks. The strict gate accepts zero covers at 100. [Drafts, exact prompts, blind reviews, and measurements](reach-sash-ink-and-warden-plate-reflection-study.json)

## Separating Steel Warden’s fringe and print corrections

The first two GPT Image edits consolidated fine fringe strokes into a few broad locks. The crop-guided version scored 83, 79 and 83 for style and won all three matched comparisons against the selected cover. Its finish ranged from 85 to 90. The words-only version scored 80, 83 and 79. Reviewers liked its staggered tips and found a dark seam and smooth inner fringe less like the painted source.

Two follow-ups started from the crop-guided version. The narrower division edit shifted 6.99% of sampled pixels inside the planned window above the color-change threshold. The version with a transparent outline used stronger shape wording and shifted 21.23%. It formed a visibly separate smaller lock under the main sweep. It scored 80, 83 and 81 for style, winning all three comparisons against the selected cover and its direct input. Illustration finish was 90 in all three reviews. Cover recognition was 95, 89 and 94. The outline and wording changed together in this comparison.

A final typography-only edit replaced the mottled masthead fill with charcoal ink and made the small red imprint mark readable. Typography gained three points out of 20 in all three matched reviews against its input. Manga-cover recognition went from 94, 86 and 89 to 98, 91 and 94. The print edit won all three style comparisons with scores of 85, 81 and 82. Finish scored 92, 88 and 91. The edit changed 1.86% of sampled pixels outside the planned print windows. The five variants kept the reference aspect ratio within 0.13%.

None of the revisions cleared both finish and cover-type minimums across its review panel. The shortlist remains at 83.4 for style, with zero covers at 100. The ledger holds 898 renders and 2,049 blind rechecks. [Drafts, exact prompts, blind comparisons, and measurements](warden-fringe-and-print-ink-study.json)

## Coordinating Steel Warden’s paint and narrowing the lower-right opening

Two edits retained the stronger black masthead and red imprint mark while repainting the hair, cheeks, navy cloth and foreground metals. They shared the same brief. One included a board of four source crops. Its style scores were 83, 84 and 80, with illustration finish at 92, 92 and 90. The words-only pass scored 80, 83 and 82 for style, with finish at 90, 90 and 92. Two reviewers preferred the board edit and noted clearer fringe and eyelid contours. The third found the steel too uniformly blue. Both passes changed about 10% of sampled pixels outside their planned edit boxes.

Extending the blue backing toward the bottom trim reduced the near-white share in the matched corner crop from 65.42% to 49.81%. The reference measures 25.37% in that crop. Reviewers found the new continuous gold rim too uniform. A follow-up ended that rim at the upper overlap and added a small inked step. It scored 87, 86 and 86 for style and beat the selected cover in all three comparisons. Illustration finish scored 89, 90 and 88. Reviewers wanted a stronger shadow or a second blue plane inside the step. The two backing edits changed 1.75% and 1.54% of sampled pixels outside the planned window. Each of the four new variants held the reference aspect ratio within 0.13%.

The words-only repaint’s finish fell to 86 on a later blind recheck. The board version lost one of its matched style comparisons. The existing selection stays, with a ten-cover style mean of 83.4 and zero at 100. The ledger holds 902 renders and 2,078 blind rechecks. [Drafts, reference board recipe, independent comparisons, and measurements](warden-coordinated-paint-and-backing-study.json)

## Testing a monochrome construction reference and smaller eye highlights

A preparatory GPT Image pass converted the stepped-backing cover to monochrome with fewer shadow shapes. Two full-color edits used the same color target and written directions. One included the monochrome drawing as an additional layout reference. The ink-guided version scored 76, 76 and 71 for style, five to six points below the words-only result in each matched review. Reviewers saw flatter plate color and jagged cloth light where the source uses shorter brush edges and softer transitions. The drawing attachment also increased the sample share changed outside the planned edit boxes from 8.51% to 19.77%.

A narrower follow-up used an eye crop from the words-only render to show compact iris reflections. It removed several bright lower-lid flecks and changed 1.21% of sampled pixels outside the eye window. Reviewers saw clean contours, but wanted rounder lower lids and more variation inside the red irises. Style scored 83, 83 and 82. Illustration finish scored 92, 88 and 89. All three color renders stayed within 0.13% of the reference aspect ratio.

The selected ten covers still average 83.4 for style, with zero at 100. There are 905 color renders and 2,099 blind rechecks in the ledger. The monochrome drawing is recorded alongside the comparison as a preparatory input. [Drafts, exact prompts, matched reviews, and measurements](warden-construction-guided-finish-study.json)

## Refining Duet’s seat contact and Tide’s stocking crease

Duet’s crop-guided seat correction scored 82, 84 and 85 for style. Two reviewers preferred the selected cover’s firmer contact. A shorter follow-up kept the skin paint and placed one inked edge and seat fold. It scored 89, 83 and 84 for style, with finish at 94, 90 and 88. Two reviewers preferred it to the selected cover. The third found the contact line too soft. The shorter edit changed 1.66% of sampled pixels outside its planned window.

Tide’s three-reflection repaint scored 83, 87 and 85 for style. In the first round, all three reviewers preferred the selected cover’s broader cyan light. The crease-only follow-up kept that light and scored 91, 86 and 85 for style against 91, 87 and 85 for the selected cover. Its finish scores were 94, 90 and 88. Only 4.31% of sampled pixels within the planned window changed above the threshold. The new fold was too subtle to read consistently.

All four variants were within 0.13% of the source aspect ratio. Neither cover’s selection changes. The ten-cover average is 83.4 with zero at 100. The ledger contains 909 renders and 2,125 blind rechecks. [Drafts, exact prompts, blind reviews, and measurements](duet-seat-and-tide-knee-contours-study.json)

The two first-round pairs each happened to place their new render first in all three review folders. Future panels can generate every folder in one call with `blind --packs 3`, which rotates candidate positions across reviewers. The scores above are from the original blind folders.

## Rechecking earlier Épée and Profile covers with rotated review positions

For each cover, the archive search kept generated artwork with at least three recorded ratings against the same source and at least 90 for finish and cover type in each rating. It ranked eligible candidates by median style, then by minimum style, minimum finish and rating count. The two highest-ranked alternatives joined the selected cover in three matched reviews. Each candidate appeared exactly once in each of the three letter positions.

The selected Épée artwork scored 91, 92 and 90 in the archive comparison. The two alternatives scored 88, 85 and 90, and 83, 86 and 86. Reviewers consistently liked the selected cover’s pointed forelock and crown colors, and wanted stronger boundaries in the steel reflection. Two follow-up edits added a compact cyan facet. Both returned 988 × 1591, a 7.34% wider aspect ratio than the 954 × 1649 target. The crop-assisted version scored 89, 87 and 88 for style and 90 for finish in every review. The words-only version scored 86, 87 and 85 for style. Reviewers thought the longer variations on the existing blade described steel more convincingly. The widened frames were excluded from aligned pixel-drift comparisons.

The earlier Profile hip correction scored 86, 92 and 90 in its archive recheck, against 86, 91 and 89 for the selected cover. It received 89 for finish in one review. A new elbow edit based on that variant scored 89, 87 and 86 for style and 85, 89 and 87 for finish. It made the sleeve highlight more continuous and altered 5.38% of sampled pixels outside the planned elbow box. All three reviewers preferred the selected sleeve treatment.

The ten-cover selection remains at 83.4 for recorded style, with zero at 100. The ledger contains 912 renders and 2,158 blind rechecks. [Archive ranking criteria, exact prompts, and matched reviews](epee-profile-archive-and-local-finish-study.json)

## Restoring Épée’s tall frame and keeping the varied steel reflections

Both refits started from the previous 988 × 1591 blade repaint and asked for the original 477:824 portrait ratio. One attached the selected narrow cover as a format guide. It returned 954 × 1649. The same wording without the guide returned the exact requested 954 × 1648. Neither had a detected neutral edge strip. The guided refit scored 84, 87, 88 and 88 for style and the words-only refit scored 83, 87, 86 and 86. The selected cover scored 86, 89, 84 and 90 in the same panel. Most reviewers preferred the selected blade’s irregular light changes to the new abrupt cyan wedge.

A smaller edit started from the selected cover itself and put a short blue break in its brightest reflection while keeping the surrounding sheen. It returned 954 × 1649 and changed 0.97% of sampled pixels outside the specified blade window. The three style scores were 91, 90 and 83, against 93, 88 and 83 for the selected cover. The new edit’s illustration finish scores were 90, 92 and 86. The remaining differences include how sharply the highlight turns across the bevel and how the red imprint mark meets the trim.

Each group rotated every candidate through every letter position. The shortlist remains at 83.4 for recorded style, with zero at 100. The ledger contains 915 renders and 2,180 blind rechecks. [Drafts, exact prompts, rotated reviews, and measurements](epee-narrow-refit-and-steel-light-study.json)

## Testing Action's skirt planes and Throne's shorter satin reflections

Both studies compared identical written edits with and without a two-tile reference crop board. Three independent reviewers each saw the selected cover and both new renders. The three packs rotated each candidate through A, B and C.

The crop-guided Action skirt scored 86, 89 and 87 for style, against 89, 86 and 85 for the selected cover. Two reviewers preferred the cyan lining and the separation between cloth faces. The third saw a broad, diffuse surface with less fold definition. The new finish scores were 89, 92 and 92. The words-only skirt scored 83, 83 and 82 for style, with finish at 89 in all three reviews. Its saturated blue and detached violet marks weakened the satin effect. The crop-guided version changed 1.96% of sampled pixels outside the planned skirt window. Keeping the existing fold and changing only the lining would isolate the improvement the reviewers saw.

The crop-guided Throne cape scored 83, 89 and 88 for style, against 89, 88 and 85 for the selected cover. The two higher reviews preferred the shorter reflections and the third found the fold fan too soft. Finish scored 89, 92 and 93. The words-only edit scored 79, 82 and 82 for style and lost more of the directional fold structure. The crop-guided version changed 1.10% of sampled pixels outside the planned cape windows. In the left shoulder crop, mean luminance fell from 0.281 to 0.262, away from the reference's 0.295. Shortening a single highlight while preserving its underlying fold and midtone would isolate the remaining correction.

All four renders stayed within 0.13% of the source aspect ratio. Both crop-guided edits won two out of three matched style comparisons and received a finish score of 89 in the remaining review. The ten selected covers still average 83.4 for style, with zero at 100. The ledger holds 919 renders and 2,194 blind rechecks. [Exact prompts, crops, rotated reviews and measurements](action-skirt-and-throne-satin-study.json)

## Isolating Action's lining and one Throne cape glint

Both follow-up edits kept the selected cover as their starting image. Each used the same written instructions with and without a transparent polygon marking the intended paint area. Three fresh reviewers saw each candidate and its selected control at cover and detail scale, with every candidate rotating through A, B and C.

Action's location-guided revision changed the skirt lining to muted pale cyan while retaining the dark rim and the outer cloth planes. It won all three comparisons with style scores of 85, 87 and 87, against 81, 84 and 83 for the selected cover. Illustration finish scored 92, 91 and 91, and printed-cover recognition scored 94, 92 and 96. The words-only version also won all three comparisons, at 83, 86 and 85. All three reviewers gave it a lower style score than the guided revision. They found its brighter center glossier than the reference and preferred the guide's softer falloff. The guided version changed 2.28% of sampled pixels outside the planned lining window.

Throne's location-guided revision shortened the lower right cape reflection without the broad smoothing of the previous cape repaint. It won all three comparisons with style scores of 84, 88 and 87, against 82, 86 and 83 for the selected cover. Illustration finish scored 92, 91 and 90, and printed-cover recognition scored 95, 94 and 95. The words-only version scored 85, 89 and 85 for style and 93, 92 and 89 for finish. In the right crest crop, mean luminance moved from 0.221 to 0.209 for the guided revision, against 0.207 in the reference. It changed 1.24% of sampled pixels outside the planned reflection window. Reviewers still saw softer folds and a less defined transition into the maroon trough.

The guided revisions replace both selected covers at their lowest matched style scores, 85 for Action and 84 for Throne. All four renders stayed within 0.13% of their reference aspect ratios. The ten-cover shortlist averages 83.6, with zero at 100. The ledger holds 923 renders and 2,208 blind rechecks. [Exact prompts, polygon guides, blind reviews and measurements](action-lining-and-throne-local-glint-study.json)

## Testing Steel Warden's broad pale steel face and soft bevel light

The first pair repainted the right foreground plate beneath the curved sword with identical wording. One attached two source paint crops. The crop-guided edit scored 85, 83 and 81 for style, four to five points above the selected control in all three matched reviews. Finish scored 90, 89 and 88. All three reviewers preferred its cool white steel face and found the interior blue band too sharply bounded. The words-only edit scored 79, 76 and 75 for style and 83, 84 and 86 for finish. Its white face looked warmer, with a harder blue step.

A follow-up asked GPT Image to soften the crop-guided version's blue band and preserve the curved joint. It beat its input in all three fresh style comparisons at 84, 85 and 85. It won two of three against the selected cover, which scored 86, 83 and 82. The follow-up smoothed the reflection but erased the overlapping joint, and finish scored 85, 85 and 88. The earlier crop-guided version scored 82, 82 and 83 for style in that second panel, with two losses against the selection.

In the matched crop, near-white coverage rose from 10.67% on the selection to 23.66% in the crop-guided edit and 27.15% in the follow-up. The source measured 17.00%. The crop-guided edit changed 1.55% of sampled pixels outside its planned window. The follow-up changed 4.32% outside its smaller window, and all three stayed within 0.13% of the source aspect ratio. The remaining correction calls for a moderate pale reflection with the plate division retained through the gem and the lower point.

The shortlist remains at 83.6 for style, with zero at 100. The ledger contains 926 renders and 2,223 blind rechecks. [Exact prompts, source crop plans, blind scores and measurements](warden-pale-steel-and-feathered-bevel-study.json)

## Checking Steel Warden's preserved armor joint

GPT Image started from the pale crop-guided plate and used a transparent location guide inset from the saber, gem and overlapping joint. The new image retained the joint, a softer blue turn and the exact 954 × 1648 canvas. It scored 84, 84 and 88 for style, with finish at 86, 87 and 91 and printed-cover recognition at 92, 93 and 93. It won two of three style comparisons against the selected cover and two of three against the preceding feathered edit. Reviewers preferred the defined plate overlap and found parts of the right face too dark and uniformly brushed. Near-white coverage in the matched paint crop fell to 9.93%, below the source's 17.00%.

The polygon drift check isolated the narrow joint from the overall edit area. Against the common pale-plate input, the old feathered edit changed 74.27% of samples in the joint polygon and kept 67.16% of the original strong edges within two comparison pixels in the surrounding joint crop. The new revision changed 58.28% of samples in the joint polygon and kept 93.41% of those edge matches. Its outside-area change was 7.14%. The measured color changes and the visible seam can coexist because the two checks track different properties.

The revision missed the 90 finish cutoff in two reviews. The ten-cover shortlist averages 83.6 for style, with zero at 100. The ledger contains 927 renders and 2,231 blind rechecks. [Exact prompt, protected polygon, independent reviews and measurements](warden-moderated-turn-and-joint-study.json)

## Staggering Steel Warden's lower-right armor

Two GPT Image edits extended the metal behind the pale plate into the large white wedge. They used the same wording, with and without a transparent location guide. The words-only version made two offset returns with a short gold underside. It scored 83, 79, 84 and 81 for style. It beat its direct input in all four blind comparisons and the selected cover in three. Finish scored 87, 89, 91 and 88. The guided version scored 83, 77, 81 and 78 for style. Reviewers found that its long bright rim read as a continuous rail. They preferred the words-only version's separate pieces and found its blue more dominant and its bevels more regular than the source's.

In the matched corner crop, near-white coverage fell from 50.73% in the direct input to 36.36% in the words-only revision and 43.38% in the guided revision. The source measured 25.37% and the selected cover measured 65.22%. The protected front-plate polygon changed in 1.03% of samples for the words-only edit and 7.31% for the guided edit. Outside the planned corner polygon, the corresponding changes were 1.82% and 2.44%. Both renders returned 954 × 1649 and stayed within 0.13% of the source ratio.

The words-only revision missed the 90 finish threshold in three reviews. The ten-cover shortlist still averages 83.6 for style, with zero at 100. The ledger contains 929 renders and 2,245 blind rechecks. [Exact prompts, local measurements and four rotated blind reviews](warden-interleaved-corner-study.json)

## Grouping Profile Runner's windswept locks

Both edits replaced the separate glossy ribbons behind the left shoulder with a more connected sweep. They used identical wording, with one adding two source paint crops. The crop-guided edit scored 83, 83 and 87 for style, winning two comparisons and tying the selected cover in the third. The words-only edit scored 82, 80 and 83 for style and 92, 92 and 93 for illustration finish. Reviewers preferred the guided edit's high hooked crest, connected underside and beige light. They found its lower shadows too cool and too evenly scalloped.

The follow-up asked for three short internal shadow boundaries while retaining the existing silhouette. It produced a larger, flatter inner edge and scored 83, 84 and 79 for style, with finish at 87, 88 and 85. In the same three fresh comparisons the crop-guided input scored 86, 86 and 79 for style, beating the selected cover in all three. The input received two finish scores of 89 across both panels. The follow-up tied its input once and lost twice.

In the matched hair crop, near-white coverage was 28.50% on the selected cover, 24.36% in the crop-guided edit, 22.01% in the words-only edit and 25.08% in the follow-up, against 25.20% in the source. The two grouped-hair versions changed 2.49% and 1.10% of sampled pixels outside the intended window, respectively. The follow-up changed 0.77% outside its smaller window. All three stayed within 0.13% of the source ratio. Near-white coverage describes the amount of light hair and visible paper in this crop. The shape of the openings was judged in the blind panels.

The ten-cover shortlist averages 83.6 for style, with zero at 100. The ledger contains 932 renders and 2,260 blind rechecks. [Drafts, crop recipes, blind reviews and measurements](profile-grouped-locks-and-shadow-edges-study.json)

## Warming Profile Runner's lower locks and testing one lifted curl

Both GPT Image edits started from the crop-guided connected sweep. One warmed the lower hair while keeping its existing shapes. The other lifted a small curl near the badge. Four fresh blind reviewers saw the shortlisted cover, the common input and both new edits, with every candidate shown once in each letter position.

The warm repaint won all four style comparisons against both the selection and its input. Its style scores were 84, 85, 82 and 85, its finish scores were 94, 91, 92 and 93, and its manga-cover recognition scores were 96, 96, 95 and 96. Reviewers preferred the warmer beige and ochre while noting repeated gloss and soft inner contours. The separate lifted curl scored 81, 83, 81 and 85 for style. It tied the warm repaint in one review and scored lower in the other three.

The warm edit returned the exact 954 × 1648 draft dimensions and changed 1.08% of sampled pixels outside the planned hair window. The lifted-curl edit changed 1.39%. The warm edit shifted mean blue-minus-red in the lock-and-badge crop from −0.025 to −0.064, against −0.032 in the reference. The metric describes the whole crop and the visual reviewers preferred the warmer hair even though its crop average went farther redward.

Profile Runner enters the shortlist at its lowest matched style score of 82, up from 81. The ten-cover shortlist averages 83.7, with zero at 100. The ledger contains 934 renders and 2,274 blind rechecks. [Exact prompts, protected detail measurements and rotated reviews](profile-warm-underlocks-and-curl-study.json)

## Lowering Duet's brass chair back and restoring the portrait trim

Both first-pass edits requested a low curve between the two figures. The words-only render added a fuller round crest beside the book. It won all three matched style comparisons at 85, 84 and 86, with finish at 90, 94 and 91. At 989 × 1591 it was 7.38% wider in aspect ratio than the 954 × 1648 draft. The location-guided version kept the exact tall trim and scored 84, 82 and 84 for style. Its finish scored 89, 92 and 89. Reviewers found its shallower crest and narrow highlight less like the source's rounded brass.

The first follow-up used the selected cover as a format guide to refit the wide render. The second used a crop of the fuller crest to retouch the narrow guided cover. Both returned 954 × 1648. The refit won three of four matched comparisons against the selection and scored 82, 79, 82 and 83 for style. Finish scored 91, 89, 89 and 87. The local repaint scored 81, 81, 80 and 81 for style and 90, 90, 88 and 85 for finish. It changed 1.80% of sampled pixels outside its planned crest window.

The first panel favored the lower curve for clearing the seated face. The second panel found the resulting central white area more open than the reference, which has other figure and object shapes in that interval. The refit's matched chair-and-figure crop was 36.62% near-white, compared with 16.85% for the selection and 5.71% for the source. That crop includes several different subjects. The next contour comparison can retain a small lift near the book and use a shallower central drop.

The ten-cover shortlist still averages 83.7 for style, with zero at 100. The ledger contains 938 renders and 2,295 blind rechecks. [Exact prompts, crop coordinates, blind reviews and measurements](duet-chair-back-arc-and-portrait-study.json)

## Comparing two shallower curves in Duet's brass backrest

Both renders used the same tall portrait input and transparent location guide. The wording matrix requested a smaller or larger lift at the lowest point of the chair's central dip. Four independent reviewers saw both revisions, the direct input and the selected cover. Each candidate occupied every letter position once.

The smaller lift scored 82, 84, 89 and 85 for style, winning three of four matched comparisons with the selection. Its finish scored 87, 87, 90 and 87. The larger lift scored 84, 83, 85 and 82 for style and 88, 86, 87 and 84 for finish. It won three comparisons and tied the fourth against the selection. The direct input beat the larger lift in three comparisons and the smaller lift in two. Reviewers saw a rounded crest and more convincing brass on the direct input, and one preferred the smaller lift and another scored it equally in their matched comparisons.

In the narrow central crop, near-white coverage was 84.95% on the tall direct input, 83.49% after the smaller lift and 75.93% after the larger lift. The selected cover measured 33.73% and the source 15.16% in their matched crop positions. The region includes figure overlap as well as the chair edge. Reviewers found the slightly flatter chair legible but saw an overly continuous dark stripe in the higher version. The smaller edit changed 3.00% of outside samples and the larger 4.69%. Both stayed within 0.13% of the source aspect ratio, with the larger edit at the exact 954 × 1648 draft size.

The shortlist remains at 83.7 for style, with zero at 100. The ledger contains 940 renders and 2,309 blind rechecks. [Wording matrix, exact prompts and blind reviews](duet-shallower-brass-saddle-study.json)

## Separating Duet's book and uniform reflections

Two GPT Image edits kept the correctly sized low chair back and the same figures. One repainted the saturated blue and gold book as a matte indigo cover with a small gilt seal. The other repainted the seated officer's fringe and three fasteners in broader ivory and gold shapes. Each won all four matched style comparisons against both the tall input and the selected cover. The folio edit scored 79, 85, 84 and 84 for style. The trim edit scored 81, 86, 85 and 83. Each had three finish scores of at least 90 in that panel.

A follow-up used a crop of the dark folio to repaint the book in the trim variant. Four fresh blind reviewers preferred the combination to each single edit and to the selected cover. It scored 83, 86, 83 and 83 for style, 90, 91, 87 and 86 for finish, and 95, 95, 90 and 92 for printed-cover recognition. Reviewers found that the quieter book kept attention on the figures and that the larger gold and silver shapes made the materials easier to distinguish. They still saw finer, busier hair and fringe than in the source.

All three renders returned the exact 954 × 1648 draft canvas. In the book-and-hand crop, the strong-edge share dropped from 7.64% on the tall input to 5.02% in the folio edit and 5.07% in the combined edit, near the reference crop's 4.92%. The combined edit changed 3.43% of sampled pixels outside its paint polygon. The grip polygon includes portions of the edited cover between the fingers, so its color changes do not isolate finger contour movement.

The two sub-90 finish scores kept the combined edit out of the shortlist. The ten selected covers average 83.7 for style, with zero at 100. The ledger contains 943 renders and 2,338 blind rechecks. [Exact prompts, crop coordinates, measurements and two rotated review panels](duet-quiet-folio-and-trim-study.json)

## Comparing Duet's petrol hair paint and small warm glints

The first two GPT Image edits broadened the navy and petrol hair paint on the cover with the quiet folio and simplified trim. They used the same wording, with one adding two source hair crops. The words-only repaint scored 86, 80, 86 and 78 for style and beat the selected cover in all four comparisons. It split the panel with its direct input. The crop-guided repaint scored 84, 79, 84 and 77 for style. Reviewers found the crop-guided crowns darker and the words-only blue slightly closer, with broad matte bands in both versions.

A follow-up added short cream and rose reflections over the words-only dark blue. It won all three matched style comparisons against both its input and the selected cover. It scored 82, 84 and 85 for style, 87, 89 and 88 for finish, and 90, 91 and 95 for printed-cover recognition. Reviewers preferred the warm light at the crown and temple and found the larger blue bands still more continuous than the source's strand-shaped highlights.

Mean saturation in the upper-head crop fell from 0.374 on the direct input to 0.297 in the words-only repaint and 0.292 in the glint edit, against 0.213 in the source. The glint edit changed 1.72% of sampled pixels outside the three marked paint windows. All three renders stayed within 0.13% of the source aspect ratio. The crop-guided edit returned the exact 954 × 1648 draft dimensions.

The finish scores kept the new variants out of the shortlist. The ten selected covers still average 83.7 for style, with zero at 100. The ledger contains 946 renders and 2,360 blind rechecks. [Exact prompts, crop recipes, and blind comparisons](duet-petrol-crowns-and-warm-glints-study.json)

## Comparing fine facial ink and pale wash on Duet

Two GPT Image edits started from the warm hair-glint render. They shared face outlines and a board of source paint crops. One requested fine ink around the glasses, eyes and mouths. The other used the same line treatment and requested broader pale cheek planes with a shorter jaw shadow. Four independent reviewers scored both edits alongside the direct input and selected cover. Each image occupied each letter position once.

The ink-and-wash edit scored 75, 79, 79 and 75 for style, 92, 89, 88 and 89 for illustration finish, and 95, 92, 94 and 95 for printed manga cover recognition. It won three of four style comparisons against its direct input and one against the selection. It scored higher than the ink-only edit in all four comparisons. Reviewers preferred its readable lower glasses rim and fine upper mouth line. They still found the skin warmer and glossier and the hair reflections broader than in the reference. The selected cover's broken hair lights and painted shadow planes gave it a stronger match in three of four comparisons.

Both edits returned 954 × 1649 and stayed within 0.13% of the reference aspect ratio. The ink-only edit changed 7.22% of sampled pixels inside the two plan polygons and 1.53% outside them. The ink-and-wash edit changed 12.09% inside and 1.67% outside. Mean luminance in the seated face crop was 0.573 on the direct input, 0.583 on the ink-only edit and 0.578 on the ink-and-wash edit, against 0.610 in the reference. That crop includes skin, hair and surrounding paper.

The ten-cover shortlist still averages 83.7 for style, with zero at 100. The ledger contains 948 renders and 2,374 blind rechecks. [Wording matrix, exact prompts, region plans and four blind reviews](duet-face-line-and-wash-study.json)

## Testing a shoulder-height brass rim on the selected Duet

Two edits started from the selected cover and used the same instructions. One included a full-size transparent plate that marked the reclaimed paper, rounded brass crest and short cream reflection. Four fresh reviewers compared both edits with the selected cover and the earlier tall chair refit. Each image appeared in each letter position once.

The plate-guided edit scored 79, 78, 76 and 81 for style, 86, 89, 90 and 91 for illustration finish, and 93, 95, 93 and 95 for printed manga cover recognition. It beat the words-only edit in all four reviews and the selected cover in three. It split the panel with the earlier refit. Reviewers preferred its clearer rim and balanced overlap in some comparisons. They found the brown shadow band and long rim highlight smoother and more continuous than the source's broken reflections.

The plate-guided version returned the exact 954 × 1648 draft canvas. It changed 2.75% of sampled pixels outside the planned rim and 1.13% in the protected seated-head polygon. The words-only version returned 989 × 1591, which is 7.32% wider in aspect ratio than the reference, so it has no aligned drift measurement. In the matched chair crop, near-white coverage was 28.80% on the selected cover, 46.14% with the plate, 54.85% with words alone and 61.55% on the tall refit. The source crop measured 7.97% and also contains the overlapping hand, arm and flower.

The plate-guided edit missed the finish minimum in two reviews and lost one style comparison against the selected cover. The ten selected covers still average 83.7 for style, with zero at 100. The ledger contains 950 renders and 2,388 blind rechecks. [Exact prompts, placement plate, measurements and four blind reviews](duet-shoulder-height-brass-study.json)

## Restoring a curved brass reflection on Duet

Two GPT Image renders repainted the crest and the armrest beneath the hand with the same wording and location guide. One included two source material crops. The version with crops scored 77, 84, 76 and 77 for style, above the other version's 75, 81, 74 and 75. Both lost all four matched comparisons with the previous shortlist and with the direct input. Reviewers found the separate pale and brown patches too flat and detached from the brass curve. The crop-guided cover returned the exact 954 × 1648 trim and changed 6.70% of sampled pixels outside the planned paint regions. The version without crops returned 989 × 1591, 7.32% wider than the source ratio.

A follow-up kept the direct input's curved armrest reflection. It repainted just the upper crest with a narrow white-pink core, a small break and a softened edge. It won all three matched style comparisons with the previous shortlist at 86 against 81, 80 and 81 and all three against the direct input, which scored 85 each time. Illustration finish was 93, 92 and 92, with printed manga cover recognition at 97, 96 and 96. Reviewers found the glint wrapped around the crest more convincingly. They still saw a smooth band below it and weaker separation around the lower credits.

The follow-up returned the exact 954 × 1648 canvas. It changed 9.24% of sampled pixels within the small crest polygon, 1.50% outside it and 1.33% within the protected foreground armrest polygon. Mean luminance in the larger crest crop rose from 0.597 to 0.601, against 0.490 in the source. The measured region includes surfaces beyond the highlight.

The follow-up replaces Duet at 86 for style, up from the previous recorded selection score of 81. The ten-cover average rises from 83.7 to 84.2, with zero at 100. The ledger contains 953 renders and 2,410 blind rechecks. [Exact prompts, crop and polygon plans, measurements and seven blind reviews](duet-faceted-brass-reflections-study.json)

## Run the benchmark

1. Crop out phone and player elements. The reusable study drafts look for numbered crops in the local `reference-inputs/` folder beside `drafts/`.
2. Adapt the [study drafts](drafts) or the [general cover example](../../skills/gpt-image-prompt-craft/examples/manga-cover.json). Compile and render with GPT Image.
3. Use `board` to assemble source crops, `plate` to make a placement attachment, and `verify` or `regions` to locate differences. Use `blind` to prepare an anonymous comparison for an independent reviewer. [Review protocol](../../skills/gpt-image-prompt-craft/references/review.md)
4. Use `unblind` to verify the source and candidate digests and resolve each blind review. Include the current cover in repeated blind packs and use `paired` to compare each variant and its control under the same reviewer. Supply a batch with `requested: 10`, `originPolicy: "new-artwork"` and one review per selected image to check the set against the acceptance gate.

From the repository root:

```shell
node skills/gpt-image-prompt-craft/scripts/craft.mjs gate benchmarks/cover-fidelity/reviews.json
```

The current registry exits 2 because the target remains unmet. [Per-axis evidence](reviews.json) · [Image measurements](measurements.json)

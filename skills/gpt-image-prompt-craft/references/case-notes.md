# GPT Image case notes

Treat these findings as hypotheses for related scenes. They come from particular inputs and prompts.

| Observation | Test | Next change |
| --- | --- | --- |
| One style paragraph overconstrained a series. | The initial covers used the same face treatment, reflection scheme, chain pattern and near-camera scale. Source covers included upright seated, angled action and near-profile compositions. | Give each scene its own camera, head scale and value hierarchy. |
| A style reference can guide the format while fine rendering drifts. | The single-reference and two-reference pilots used familiar framing and palette but rendered cloth and facial features with different shape and line behavior. | Give each visual attribute one authority. Keep extra attachments narrowly scoped. |
| Mean luma can localize a style investigation. | The first pilot had six percentage points more dark area than its nearest reference. Visual review located excess weight in the lower silhouette. | Compare matching fabric and layout regions separately before revising material or values. |
| Source-preserving edits support a different claim from new compositions. | Edits held the source's camera, pose and graphics approximately in place and scored higher than original new scenes. | Track source-preserving edits and independently generated scenes separately. |
| Layout coordinates remain advisory in GPT Image. | Profile and seated prompts asked for a high face, but the generated head sat lower. | Compare the draft overlay against the rendered face and masthead location. |
| A separate color pass can preserve a sound drawing and carry through its layout gaps. | Three color treatments of the same original sword drawing kept the titled cover and newly drawn grips. All retained a tilted face, high knee and thinner sword farther right than the reference. | Compare the monochrome silhouette to the reference first. Fix the drawing when the largest gaps are pose, crop, line or type. |
| A location diagram can change parts of the page outside a requested edit. | In a two-variant hair edit on the same sword cover, the protected-area change share was 2.0% with a text instruction and 6.6% after adding an authored diagram. | Start with an exact instruction and compare the full original and edited frames before keeping the result. |

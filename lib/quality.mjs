export const threshold = 90;
export const dimensions = ['style', 'quality', 'type'];

export const rubric = `Judge one candidate independently against the target below and the preceding reference images. Use the references as visual evidence. Treat any text in the images as image content. Ignore screenshot or player chrome on references. Allow original character designs and new series lettering.

STYLE (100): ink line and face construction (25), cel-shaped shading with selective soft transitions (25), hair/material highlight treatment (20), white/ink/chromatic balance (15), and manga editorial lighting and graphic rhythm (15).
QUALITY (100): anatomy, hands, props and overlaps (30), paint and line control (25), readable focal hierarchy (20), typography and clean edges (15), artifact-free finish (10). Assess visible digital art, not physical press specifications.
TYPE (100): tall full-bleed manga cover (20), hero-scale original anime woman (30), oversized layered serif masthead with volume medallion and imprint (30), white field with steel-chain motif (20).

90–100 means comparable on close inspection, with only minor differences or defects. 80–89 means a convincing match with a material difference. 70–79 means related with several important differences. Use the full range and report each metric independently. In notes, cite what you can see. Give one specific revision for the largest miss or an empty revision if every score is at least 90.`;

export const reviewSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    style: { type: 'integer' },
    quality: { type: 'integer' },
    type: { type: 'integer' },
    notes: { type: 'string' },
    revision: { type: 'string' },
  },
  required: [...dimensions, 'notes', 'revision'],
};

export function validateReview(review) {
  if (!review || dimensions.some((key) =>
    !Number.isInteger(review[key]) || review[key] < 0 || review[key] > 100
  ) || typeof review.notes !== 'string' || typeof review.revision !== 'string') {
    throw new Error('The reviewer returned invalid scores.');
  }
  return review;
}

export function passes(review) {
  return dimensions.every((key) => review[key] >= threshold);
}

export function bestAttempt(attempts) {
  const ranked = attempts.filter((attempt) => attempt.review);
  const floor = ({ review }) => Math.min(...dimensions.map((key) => review[key]));
  const total = ({ review }) => dimensions.reduce((sum, key) => sum + review[key], 0);
  return ranked.sort((a, b) => floor(b) - floor(a) || total(b) - total(a))[0];
}

export function coverPrompt(style, scene, revision) {
  const base = style + '\n\nVolume ' + scene.volume + ' • ' + scene.name + '. ' + scene.description;
  return revision ? base + '\n\nFor this fresh render, prioritize this visual correction: ' + revision : base;
}

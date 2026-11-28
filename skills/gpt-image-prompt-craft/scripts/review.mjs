export const axes = {
  layout: 'Page hierarchy, silhouette, depth and position of quiet areas',
  values: 'Palette distribution, values and lighting',
  drawing: 'Line weight, facial and anatomical construction',
  material: 'Rendering of surfaces and distribution of detail',
  typography: 'Graphic and lettering treatment, where applicable',
};

const text = (v) => typeof v === 'string' && v.trim().length > 0;
function score(value, high, label) {
  if (!Number.isInteger(value) || value < 0 || value > high) throw new Error(label + ' must be an integer from 0 to ' + high + '.');
  return value;
}

export function evaluate(review) {
  if (!text(review?.candidate) || !Array.isArray(review?.references) || !review.references.length ||
      !review.references.every(text) || !text(review?.reviewer)) {
    throw new Error('Name the candidate, reviewer and references used.');
  }
  if (review.method !== 'independent-visual' || review.scales?.thumbnail !== true || review.scales?.detail !== true) {
    throw new Error('Strict visual review requires an independent reviewer and both thumbnail and detail views.');
  }
  let style = 0;
  const deductions = [];
  for (const key of Object.keys(axes)) {
    const item = review.axes?.[key];
    style += score(item?.score, 20, key);
    if (!text(item?.evidence)) throw new Error('Record visible evidence for ' + key + '.');
    if (item.score < 20) deductions.push({ axis: key, ...item });
  }
  const quality = score(review.quality?.score, 100, 'Quality');
  const type = score(review.type?.score, 100, 'Type');
  if (!text(review.quality?.evidence) || !text(review.type?.evidence)) {
    throw new Error('Record visible evidence for quality and type.');
  }
  if (deductions.length && !text(review.nextCorrection)) {
    throw new Error('Log one concrete next correction for the largest style gap.');
  }
  return {
    ...review,
    score: { style, quality, type },
    required: { style: 100, quality: 90, type: 90 },
    passed: style === 100 && quality >= 90 && type >= 90,
    deductions: deductions.sort((a, b) => a.score - b.score),
  };
}

export function evaluateBatch(batch) {
  if (!Number.isInteger(batch?.requested) || batch.requested < 1 || !Array.isArray(batch?.reviews)) {
    throw new Error('A batch needs a positive requested count and an array of strict review records.');
  }
  const results = batch.reviews.map(evaluate);
  const unique = new Set(results.map(({ candidate }) => candidate));
  if (unique.size !== results.length) throw new Error('A batch may only include one review per distinct candidate.');
  if (results.length > batch.requested) throw new Error('Supply selected candidates up to the requested count.');
  const accepted = results.filter(({ passed }) => passed).length;
  return { requested: batch.requested, reviewed: results.length, accepted, passed: accepted === batch.requested, results };
}

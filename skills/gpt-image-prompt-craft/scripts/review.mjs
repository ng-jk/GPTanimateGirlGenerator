export const axes = {
  layout: 'Page hierarchy, silhouette, depth and position of quiet areas',
  values: 'Palette distribution, values and lighting',
  drawing: 'Line weight, facial and anatomical construction',
  material: 'Rendering of surfaces and distribution of detail',
  typography: 'Graphic and lettering treatment, where applicable',
};

const origins = new Set(['new-render', 'generated-retouch', 'source-retouch']);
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
  if (review.origin !== undefined && !origins.has(review.origin)) {
    throw new Error('Origin must be new-render, generated-retouch or source-retouch.');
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
  if (batch.originPolicy !== undefined && batch.originPolicy !== 'new-artwork') {
    throw new Error('Use new-artwork for originPolicy, or omit it.');
  }
  const restricted = batch.originPolicy === 'new-artwork';
  const results = batch.reviews.map((review) => {
    const result = evaluate(review);
    if (!restricted) return result;
    const eligible = result.origin === 'new-render' || result.origin === 'generated-retouch';
    return { ...result, eligible, accepted: eligible && result.passed };
  });
  const unique = new Set(results.map(({ candidate }) => candidate));
  if (unique.size !== results.length) throw new Error('A batch may only include one review per distinct candidate.');
  if (results.length > batch.requested) throw new Error('Supply selected candidates up to the requested count.');
  const accepted = results.filter((result) => restricted ? result.accepted : result.passed).length;
  return { requested: batch.requested, reviewed: results.length, accepted, passed: accepted === batch.requested, results };
}

function distribution(values) {
  const ordered = [...values].sort((a, b) => a - b);
  const middle = Math.floor(ordered.length / 2);
  const median = ordered.length % 2 ? ordered[middle] : (ordered[middle - 1] + ordered[middle]) / 2;
  return { minimum: ordered[0], median, maximum: ordered.at(-1) };
}

export function compareBlindReviews(record) {
  const { anchor, groups } = record ?? {};
  if (!text(anchor) || !Array.isArray(groups) || !groups.length) {
    throw new Error('Name an anchor candidate and provide at least one matched review group.');
  }

  const reviewers = new Set();
  const candidates = new Map();
  const fingerprints = new Map();
  let references;
  let referenceFingerprint;
  for (const group of groups) {
    if (!Array.isArray(group) || group.length < 2) throw new Error('Each group needs the anchor and at least one contender.');
    const reviews = group.map(evaluate);
    const reviewer = reviews[0].reviewer;
    if (reviewers.has(reviewer) || reviews.some((review) => review.reviewer !== reviewer)) {
      throw new Error('Use one distinct reviewer per group.');
    }
    if (new Set(reviews.map((review) => review.candidate)).size !== reviews.length) {
      throw new Error('Use each candidate at most once per group.');
    }
    const baseline = reviews.find((review) => review.candidate === anchor);
    if (!baseline) throw new Error('Every group must include the named anchor.');

    references ??= baseline.references;
    if (reviews.some((review) => review.references.length !== references.length ||
        review.references.some((reference, index) => reference !== references[index]))) {
      throw new Error('Use the same reference list in the same order for every review.');
    }
    reviewers.add(reviewer);

    for (const review of reviews) {
      if (review.referenceSha256) {
        referenceFingerprint ??= review.referenceSha256;
        if (referenceFingerprint !== review.referenceSha256) throw new Error('The reference bytes differ between matched reviews.');
      }
      if (review.sha256) {
        const prior = fingerprints.get(review.candidate);
        if (prior && prior !== review.sha256) throw new Error('The image bytes differ for ' + review.candidate + ' between matched reviews.');
        fingerprints.set(review.candidate, review.sha256);
      }
      if (review === baseline) continue;
      if (!candidates.has(review.candidate)) candidates.set(review.candidate, []);
      candidates.get(review.candidate).push({ reviewer, anchorStyle: baseline.score.style, ...review.score });
    }
  }

  const comparisons = Array.from(candidates, ([candidate, evidence]) => {
    const deltas = evidence.map(({ style, anchorStyle }) => style - anchorStyle);
    return {
      candidate,
      reviewed: evidence.length,
      wins: deltas.filter((delta) => delta > 0).length,
      ties: deltas.filter((delta) => delta === 0).length,
      losses: deltas.filter((delta) => delta < 0).length,
      style: distribution(evidence.map(({ style }) => style)),
      pairedStyleDifference: distribution(deltas),
      quality: distribution(evidence.map(({ quality }) => quality)),
      type: distribution(evidence.map(({ type }) => type)),
      evidence,
    };
  });
  return { anchor, references, reviewers: [...reviewers], comparisons };
}

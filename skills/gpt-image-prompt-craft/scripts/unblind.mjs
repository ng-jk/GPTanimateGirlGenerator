import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { basename, isAbsolute } from 'node:path';
import { evaluate } from './review.mjs';

export async function unblindReview(key, assessment) {
  const images = key?.images;
  if (!Array.isArray(images) || images.length < 3 || images.length > 5 || images.some((entry, index) =>
    entry?.id !== (index === 0 ? 'Source' : 'ABCD'[index - 1]) ||
    typeof entry.original !== 'string' || !isAbsolute(entry.original) ||
    typeof entry.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(entry.sha256))) {
    throw new Error('Use a private key with image fingerprints from the blind command.');
  }
  const [source, ...candidates] = images;
  if (new Set(candidates.map(({ original }) => basename(original))).size !== candidates.length) {
    throw new Error('Candidate filenames must be distinct.');
  }
  const { reviewer, reference, scales, scores } = assessment ?? {};
  if (!scores || typeof scores !== 'object' || Array.isArray(scores) || Object.keys(scores).length !== candidates.length ||
    candidates.some(({ id }) => !Object.hasOwn(scores, id))) {
    throw new Error('Supply one score record for each candidate letter in the private key.');
  }
  const reviews = candidates.map(({ id, original, sha256 }) => {
    const { axes, quality, type, nextCorrection, origin, variant } = scores[id] ?? {};
    const review = {
      candidate: basename(original), sha256, references: [reference], referenceSha256: source.sha256,
      reviewer, method: 'independent-visual', scales, axes, quality, type, nextCorrection, origin, variant,
    };
    evaluate(review);
    return review;
  });
  await Promise.all(images.map(async ({ id, original, sha256 }) => {
    const digest = createHash('sha256');
    for await (const chunk of createReadStream(original)) digest.update(chunk);
    if (digest.digest('hex') !== sha256) throw new Error('The original for ' + id + ' changed after the review pack was prepared.');
  }));
  return reviews;
}

/* Real publication dates from the saint-story git history.
   First 14 lives: 2026-12-26T00:51:11Z. Six more: 2026-12-26T02:14:27Z.
   Last sourced editorial pass: 2026-12-26T04:40:09Z. */

export const SAINT_STORY_DATE_MODIFIED = "2026-12-26T04:40:09.000Z";

const FIRST_BATCH = "2026-12-26T00:51:11.000Z";
const SECOND_BATCH = "2026-12-26T02:14:27.000Z";

const SECOND_BATCH_SLUGS = new Set([
  "our-lady-of-guadalupe",
  "jude-thaddeus",
  "michael-the-archangel",
  "francis-of-assisi",
  "rita-of-cascia",
  "john-paul-ii",
]);

export function saintDatePublished(slug: string, override?: string) {
  if (override?.trim()) return override.trim();
  return SECOND_BATCH_SLUGS.has(slug) ? SECOND_BATCH : FIRST_BATCH;
}

export function saintDateModified(override?: string) {
  if (override?.trim()) return override.trim();
  return SAINT_STORY_DATE_MODIFIED;
}

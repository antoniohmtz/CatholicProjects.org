/**
 * Optional saint-story share portraits.
 * Leave a slug out to keep the text-only card.
 * When a verified Wikimedia or museum image is added, set the remote URL and a short credit.
 * crop is optional and uses percent of the source image: top, left, width, height.
 */
export type SaintOgPortrait = {
  url: string;
  credit: string;
  crop?: { top: number; left: number; width: number; height: number };
};

export const SAINT_OG_PORTRAITS: Record<string, SaintOgPortrait> = {};

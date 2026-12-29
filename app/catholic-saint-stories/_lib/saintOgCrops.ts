/** Percent crop boxes (top/left/width/height) tuned so share images show the saint figure only. */
export type SaintOgCrop = {
  top: number;
  left: number;
  width: number;
  height: number;
};

export const SAINT_OG_CROPS: Record<string, SaintOgCrop> = {
  "francis-of-assisi": { top: 16.2, left: 18, width: 64, height: 64 },
  "rita-of-cascia": { top: 18.5, left: 18, width: 64, height: 61 },
  "anthony-of-padua": { top: 16.0, left: 18, width: 64, height: 63 },
  "juan-diego": { top: 18.5, left: 18, width: 64, height: 61 },
  joseph: { top: 17.0, left: 29.5, width: 41, height: 67.6 },
  "mary-mother-of-god": { top: 14.2, left: 31.0, width: 38, height: 71.6 },
  "our-lady-of-guadalupe": { top: 18.8, left: 30.0, width: 40, height: 65.5 },
  "michael-the-archangel": { top: 7.2, left: 14, width: 72, height: 47.2 },
  "therese-of-lisieux": { top: 0, left: 33.5, width: 33, height: 63.5 },
  "carlo-acutis": { top: 8, left: 34, width: 40, height: 92 },
  "padre-pio": { top: 0, left: 35, width: 33.5, height: 100 },
  "pier-giorgio-frassati": { top: 0, left: 34.5, width: 31, height: 100 },
  "maximilian-kolbe": { top: 0, left: 33, width: 34, height: 100 },
  genesius: { top: 0, left: 35, width: 30, height: 100 },
  "margaret-mary-alacoque": { top: 0, left: 0, width: 100, height: 84 },
  sebastian: { top: 0, left: 0, width: 100, height: 100 },
  "vincent-de-paul": { top: 0, left: 0, width: 100, height: 100 },
  "damien-of-molokai": { top: 0, left: 0, width: 100, height: 100 },
  "fulton-sheen": { top: 0, left: 0, width: 100, height: 100 },
};

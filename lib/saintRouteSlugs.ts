const SAINT_ES_SLUGS: Record<string, string> = {
  "padre-pio": "san-pio-de-pietrelcina",
  "anthony-of-padua": "san-antonio-de-padua",
  "therese-of-lisieux": "santa-teresita-del-nino-jesus",
  "our-lady-of-guadalupe": "nuestra-senora-de-guadalupe",
  "jude-thaddeus": "san-judas-tadeo",
  "michael-the-archangel": "san-miguel-arcangel",
  "francis-of-assisi": "san-francisco-de-asis",
  "rita-of-cascia": "santa-rita-de-casia",
  "john-paul-ii": "san-juan-pablo-ii",
};

const SAINT_EN_SLUGS = new Set([
  "sebastian",
  "vincent-de-paul",
  "margaret-mary-alacoque",
  "damien-of-molokai",
  "fulton-sheen",
  "mary-mother-of-god",
  "joseph",
  "genesius",
  "pier-giorgio-frassati",
  "carlo-acutis",
  "padre-pio",
  "anthony-of-padua",
  "maximilian-kolbe",
  "therese-of-lisieux",
  "our-lady-of-guadalupe",
  "jude-thaddeus",
  "michael-the-archangel",
  "francis-of-assisi",
  "rita-of-cascia",
  "john-paul-ii",
]);

const ES_TO_EN = Object.fromEntries(Object.entries(SAINT_ES_SLUGS).map(([en, es]) => [es, en]));

export function saintLanguageSwitchPath(slug: string, next: "en" | "es") {
  const en = SAINT_EN_SLUGS.has(slug) ? slug : ES_TO_EN[slug];
  if (!en) return null;
  const localized = next === "es" ? SAINT_ES_SLUGS[en] ?? en : en;
  return next === "es" ? `/catholic-saint-stories/santos/${localized}` : `/catholic-saint-stories/saints/${localized}`;
}

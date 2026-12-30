import type { ResourceCategory, ResourceLang } from "./resources";

export const PRINTABLES_HUB_EN = "/printables";
export const PRINTABLES_HUB_ES = "/es/imprimibles";
export const COLORING_COLLECTION_EN = "/printables/catholic-coloring-pages";
export const COLORING_COLLECTION_ES = "/es/imprimibles/dibujos-catolicos-para-colorear";

export const CATEGORY_ES_SLUG: Record<ResourceCategory, string> = {
  prayers: "oraciones",
  mass: "la-misa",
  sacraments: "sacramentos",
  saints: "santos",
  "bible-stories": "historias-biblicas",
  "advent-christmas": "adviento-navidad",
  "lent-easter": "cuaresma-pascua",
  "liturgical-year": "ano-liturgico",
};

const CATEGORY_LABELS: Record<ResourceCategory, { en: string; es: string }> = {
  prayers: { en: "Catholic Prayers", es: "Oraciones Católicas" },
  mass: { en: "The Mass", es: "La Santa Misa" },
  sacraments: { en: "The Sacraments", es: "Los Sacramentos" },
  saints: { en: "Lives of the Saints", es: "Vidas de los Santos" },
  "bible-stories": { en: "Bible Stories", es: "Historias bíblicas" },
  "advent-christmas": { en: "Advent & Christmas", es: "Adviento y Navidad" },
  "lent-easter": { en: "Lent & Easter", es: "Cuaresma y Pascua" },
  "liturgical-year": { en: "The Liturgical Year", es: "El Año Litúrgico" },
};

export function printableHubPath(lang: ResourceLang) {
  return lang === "es" ? PRINTABLES_HUB_ES : PRINTABLES_HUB_EN;
}

export function coloringCollectionPath(lang: ResourceLang) {
  return lang === "es" ? COLORING_COLLECTION_ES : COLORING_COLLECTION_EN;
}

export function printableCategoryPath(lang: ResourceLang, category: ResourceCategory) {
  return lang === "es"
    ? `${PRINTABLES_HUB_ES}/${CATEGORY_ES_SLUG[category]}`
    : `${PRINTABLES_HUB_EN}/${category}`;
}

export function printableDetailPath(lang: ResourceLang, category: ResourceCategory, slug: string) {
  return `${printableCategoryPath(lang, category)}/${encodeURIComponent(slug)}`;
}

export function categoryLabel(category: ResourceCategory, lang: ResourceLang) {
  return CATEGORY_LABELS[category][lang];
}

const ES_SLUG_TO_CATEGORY = Object.fromEntries(
  (Object.entries(CATEGORY_ES_SLUG) as Array<[ResourceCategory, string]>).map(([category, slug]) => [slug, category]),
) as Record<string, ResourceCategory>;

export function categoryFromEsSlug(slug: string): ResourceCategory | null {
  return ES_SLUG_TO_CATEGORY[slug] ?? null;
}

export function isResourceCategorySlug(value: string): value is ResourceCategory {
  return Object.prototype.hasOwnProperty.call(CATEGORY_ES_SLUG, value);
}

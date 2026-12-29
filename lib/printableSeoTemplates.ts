import { librarySheetKind, saintNameFromRecord, spanishSaintName } from "./printableKind";
import { catalogSheetDescription, quotesBalanced, splitQuotedSentences } from "./sheetCopy";
import {
  resourceTitle,
  storedResourceDescription,
  type ResourceLang,
  type ResourceRecord,
} from "./resources";

export const SEO_TITLE_SUFFIX = " | CatholicProjects.org";
export const SEO_TITLE_MAX = 60;
export const SEO_DESCRIPTION_MIN = 140;
export const SEO_DESCRIPTION_MAX = 155;

const TOPIC_NAMES: Record<string, { en: string; es: string }> = {
  "nativity-storybook-wks": { en: "Nativity Mini Book", es: "Librito de la Navidad" },
  "nativity-wreath-wks": { en: "Nativity Wreath", es: "Corona de la Navidad" },
  "nativity-pop-up-scene-wks": { en: "Pop-Up Nativity Scene", es: "Nacimiento desplegable" },
  "nativity-story-wheel-wks": { en: "Nativity Story Wheel", es: "Rueda de la Navidad" },
  "lent-words-wks": { en: "Lent Words", es: "Palabras de Cuaresma" },
  "the-hail-mary": { en: "Hail Mary", es: "Ave María" },
  "the-lords-prayer": { en: "Our Father", es: "Padre Nuestro" },
  "the-glory-be": { en: "Glory Be", es: "Gloria al Padre" },
  "guardian-angel-prayer": { en: "Guardian Angel Prayer", es: "Ángel de la Guarda" },
  "act-of-contrition": { en: "Act of Contrition", es: "Acto de Contrición" },
  "grace-before-meals": { en: "Grace Before Meals", es: "Bendición de la Mesa" },
  "prayer-to-st-michael": { en: "St. Michael Prayer", es: "Oración a San Miguel" },
  "the-apostles-creed": { en: "Apostles' Creed", es: "Credo de los Apóstoles" },
  "anointing-of-the-sick-ref": { en: "Anointing of the Sick", es: "Unción de los Enfermos" },
  "reconciliation-ref": { en: "Confession", es: "Confesión" },
};

const DESCRIPTION_FALLBACKS: Record<string, { en: string; es: string }> = {
  coloring: {
    en: "Free Catholic coloring page for catechism class and home. Print the Color Version and the Coloring Page in English and Spanish for your class.",
    es: "Dibujo católico gratis para colorear en el catecismo y en casa. Incluye la versión a color y para colorear, en español e inglés, para niños.",
  },
  reference: {
    en: "Free Catholic fact sheet for kids, ready for catechism class and home. Color Version and Coloring Page in English and Spanish, for families.",
    es: "Hoja informativa católica gratis para niños, lista para el catecismo y el hogar. A color y para colorear, en español e inglés, para la clase.",
  },
  storybook: {
    en: "Free fold-and-color Catholic printable for kids. Print one sheet, color it, and fold it into a little book for class or for use at home now.",
    es: "Librito católico gratis para doblar y colorear. Imprime una hoja, coloréala y dóblala para el catecismo o la casa, en español e inglés, hoy.",
  },
  prayer: {
    en: "Free Catholic prayer worksheet for catechism class and home. Color Version and Coloring Page PDFs in English and Spanish, for families today.",
    es: "Hoja de oración católica gratis para el catecismo y el hogar. PDF a color y para colorear, en español e inglés, para los niños y sus familias.",
  },
  other: {
    en: "Free Catholic printable for catechism class and home. Color Version and Coloring Page PDFs in English and Spanish, for kids and families today.",
    es: "Hoja católica gratis para el catecismo y el hogar. PDF a color y para colorear, en español e inglés, para niños, familias y catequistas hoy.",
  },
};

export function printableSeoName(resource: ResourceRecord, lang: ResourceLang) {
  const kind = librarySheetKind(resource);
  if (kind === "other" && resource.slug !== "lent-words-wks") {
    return resourceTitle(resource, lang).trim();
  }
  const topic = TOPIC_NAMES[resource.slug];
  if (topic) return topic[lang];
  if (resource.category === "saints") {
    if (lang === "es") {
      const spanish = spanishSaintName(resource);
      if (spanish) return spanish;
    }
    const fromRecord = saintNameFromRecord(resource, lang);
    if (fromRecord) return fromRecord;
  }
  const title = resourceTitle(resource, lang).trim();
  return title.replace(/\s+(Coloring (Sheet|Page)|Printable Worksheet)$/i, "").trim() || title;
}

function titleCandidates(resource: ResourceRecord, lang: ResourceLang) {
  const name = printableSeoName(resource, lang);
  const kind = librarySheetKind(resource);
  if (resource.slug === "nativity-storybook-wks") {
    return lang === "es"
      ? [
          "Librito de la Navidad para doblar y colorear – gratis",
          "Librito de la Navidad para colorear – gratis",
          "Librito de la Navidad",
        ]
      : [
          "Nativity Mini Book for Kids – Free Catholic Printable",
          "Nativity Mini Book for Kids – Free Printable",
          "Nativity Mini Book for Kids",
        ];
  }
  if (lang === "es" && resource.slug === "lent-words-wks") {
    return [
      "Cuaresma: palabras de la Iglesia – hoja gratis para niños",
      "Palabras de Cuaresma: hoja católica gratis",
      "Hoja de Cuaresma para niños",
    ];
  }

  if (lang === "es") {
    if (kind === "coloring") {
      return [
        `${name} para colorear – dibujo católico gratis`,
        `${name} para colorear – dibujo gratis`,
        `${name} para colorear`,
      ];
    }
    if (kind === "reference") {
      return [
        `${name}: hoja informativa para niños – gratis`,
        `${name}: hoja informativa para niños`,
        `${name}: hoja para niños`,
      ];
    }
    if (kind === "storybook") {
      return [
        `${name}: librito para doblar y colorear – gratis`,
        `${name}: librito para doblar – gratis`,
        `${name}: librito para colorear`,
      ];
    }
    if (kind === "prayer") {
      return [
        `${name}: hoja de oración católica para niños – gratis`,
        `${name}: hoja de oración católica – gratis`,
        `${name}: hoja de oración – gratis`,
      ];
    }
    return [
      `${name} – hoja católica gratis`,
      `${name}: hoja católica gratis`,
      `${name} – hoja gratis`,
      name,
    ];
  }

  if (kind === "coloring") {
    return [
      `${name} Coloring Page – Free Catholic Printable`,
      `${name} Coloring Page – Free Printable`,
      `${name} Coloring Page`,
    ];
  }
  if (kind === "reference") {
    return [
      `${name} Fact Sheet for Kids – Free Catholic Worksheet`,
      `${name} Fact Sheet – Free Catholic Worksheet`,
      `${name} Fact Sheet for Kids`,
    ];
  }
  if (kind === "storybook") {
    return [
      `${name} Fold-and-Color Saint Book – Free Printable`,
      `${name} Fold-and-Color Book – Free Printable`,
      `${name} Mini Book – Free Printable`,
    ];
  }
  if (kind === "prayer") {
    return [
      `${name} Prayer Worksheet – Free Catholic Printable`,
      `${name} Worksheet – Free Catholic Printable`,
      `${name} Prayer Worksheet`,
    ];
  }
  if (resource.slug === "lent-words-wks") {
    return [
      "Lent Worksheet for Kids: Words of the Church – Free PDF",
      "Lent Worksheet for Kids: Words of the Church",
      "Lent Words Worksheet – Free Catholic Printable",
    ];
  }
  if (resource.slug === "nativity-storybook-wks") {
    return [
      "Nativity Mini Book for Kids – Free Catholic Printable",
      "Nativity Mini Book for Kids – Free Printable",
      "Nativity Mini Book for Kids",
    ];
  }
  return [
    `${name} – Free Catholic Printable`,
    `${name} – Free Printable`,
    name,
  ];
}

export function fitSeoTitle(candidates: string[]) {
  for (const candidate of candidates) {
    const withSuffix = `${candidate}${SEO_TITLE_SUFFIX}`;
    if (withSuffix.length <= SEO_TITLE_MAX) return withSuffix;
    if (candidate.length <= SEO_TITLE_MAX) return candidate;
  }
  const last = candidates[candidates.length - 1] ?? "";
  return last.length <= SEO_TITLE_MAX ? last : last.slice(0, SEO_TITLE_MAX).trim();
}

export function printableSeoTitle(resource: ResourceRecord, lang: ResourceLang) {
  return fitSeoTitle(titleCandidates(resource, lang));
}

export function splitSeoSentences(text: string) {
  return splitQuotedSentences(text);
}

function descriptionFallback(resource: ResourceRecord, lang: ResourceLang) {
  const kind = librarySheetKind(resource);
  const key = kind === "coloring" || kind === "reference" || kind === "storybook" || kind === "prayer" ? kind : "other";
  return DESCRIPTION_FALLBACKS[key][lang];
}

function lastUnbalancedQuoteIndex(text: string) {
  let straightOpen = -1;
  let curlyOpen = -1;
  let guillemetOpen = -1;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"') straightOpen = straightOpen === -1 ? index : -1;
    else if (char === "“") curlyOpen = index;
    else if (char === "”") curlyOpen = -1;
    else if (char === "«") guillemetOpen = index;
    else if (char === "»") guillemetOpen = -1;
  }
  return Math.max(straightOpen, curlyOpen, guillemetOpen);
}

function cutAtWordBoundary(text: string, max: number) {
  const value = text.trim();
  if (!value) return "";
  if (value.length <= max && quotesBalanced(value)) return value;

  let cut = value.length <= max ? value : value.slice(0, max);
  if (value.length > max) {
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > 0) cut = cut.slice(0, lastSpace);
  }
  cut = cut.trim().replace(/[.,;:]+$/, "").trim();

  while (cut && !quotesBalanced(cut)) {
    const openAt = lastUnbalancedQuoteIndex(cut);
    if (openAt <= 0) {
      cut = cut.replace(/["“”«»]/g, "").trim();
      break;
    }
    cut = cut.slice(0, openAt).trim().replace(/[.,;:]+$/, "").trim();
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > 0 && cut.length === openAt) cut = cut.slice(0, lastSpace).trim();
  }

  if (cut.length > max) return cutAtWordBoundary(cut, max);
  return cut;
}

export function truncateSeoDescription(text: string, max = SEO_DESCRIPTION_MAX) {
  const value = text.trim();
  if (!value) return "";
  if (value.length <= max && quotesBalanced(value)) return value;

  let built = "";
  for (const sentence of splitSeoSentences(value)) {
    const next = built ? `${built} ${sentence}` : sentence;
    if (next.length > max) break;
    if (!quotesBalanced(next)) break;
    built = next;
  }
  if (built) return built;
  return cutAtWordBoundary(value, max);
}

export function fitSeoDescription(source: string, fallback: string) {
  const fromSource = truncateSeoDescription(source);
  if (fromSource) return fromSource;
  return truncateSeoDescription(fallback) || fallback.trim();
}

export function printableSeoDescription(resource: ResourceRecord, lang: ResourceLang) {
  const source =
    storedResourceDescription(resource, lang) ||
    catalogSheetDescription(resource.slug, lang) ||
    "";
  return fitSeoDescription(source, descriptionFallback(resource, lang));
}

export function printablePreviewAlt(
  resource: ResourceRecord,
  lang: ResourceLang,
  detail?: string,
) {
  const name = printableSeoName(resource, lang);
  const kind = librarySheetKind(resource);
  if (lang === "es") {
    const base =
      kind === "coloring"
        ? `Vista previa de ${name} para colorear`
        : kind === "storybook"
          ? `Vista previa del librito de ${name}`
          : kind === "reference"
            ? `Vista previa de la hoja informativa de ${name}`
            : `Vista previa de ${name}`;
    return detail ? `${base}, ${detail}` : base;
  }
  const base =
    kind === "coloring"
      ? `${name} coloring page preview`
      : kind === "storybook"
        ? `${name} Fold-and-Color Saint Book preview`
        : kind === "reference"
          ? `${name} fact sheet preview`
          : `${name} printable preview`;
  return detail ? `${base}, ${detail}` : base;
}

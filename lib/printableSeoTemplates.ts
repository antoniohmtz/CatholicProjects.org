import {
  librarySheetKind,
  saintNameFromRecord,
  spanishSaintName,
} from "./printableKind";
import { catalogSheetDescription, quotesBalanced, splitQuotedSentences } from "./sheetCopy";
import {
  cleanGradeRange,
  resourceTitle,
  storedResourceDescription,
  type ResourceLang,
  type ResourceRecord,
} from "./resources";

export const SEO_TITLE_SUFFIX = " | CatholicProjects.org";
export const SEO_TITLE_MAX = 60;
export const SEO_DESCRIPTION_MIN = 120;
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

function isCompleteSentence(sentence: string) {
  const value = sentence.trim();
  return Boolean(value) && /[.!?]["'”’»]?$/.test(value) && quotesBalanced(value);
}

function completeSentenceCount(text: string) {
  return splitSeoSentences(text).filter(isCompleteSentence).length;
}

export function isShippableSeoDescription(text: string) {
  const value = text.trim();
  if (value.length < SEO_DESCRIPTION_MIN || value.length > SEO_DESCRIPTION_MAX) return false;
  if (!value.endsWith(".")) return false;
  if (!quotesBalanced(value)) return false;
  const sentences = splitSeoSentences(value);
  if (sentences.length < 1 || sentences.length > 2) return false;
  return sentences.every(isCompleteSentence);
}

export function takeCompleteSeoSentences(text: string, max = SEO_DESCRIPTION_MAX, min = SEO_DESCRIPTION_MIN) {
  const sentences = splitSeoSentences(text).filter(isCompleteSentence);
  let built = "";
  for (const sentence of sentences) {
    if (built && completeSentenceCount(built) >= 2) break;
    const next = built ? `${built} ${sentence}` : sentence;
    if (next.length > max) break;
    built = next;
    if (built.length >= min && built.endsWith(".") && quotesBalanced(built) && completeSentenceCount(built) <= 2) {
      return built;
    }
  }
  return built.length >= min && built.length <= max && built.endsWith(".") && quotesBalanced(built) ? built : "";
}

function detailsBlob(resource: ResourceRecord, lang: ResourceLang) {
  return [
    resourceTitle(resource, lang),
    resource.title_en,
    resource.title_es || "",
    storedResourceDescription(resource, lang),
    resource.description_en || "",
    resource.description_es || "",
    resource.grade_range || "",
  ].join(" ");
}

function seoSheetName(resource: ResourceRecord, lang: ResourceLang) {
  if (resource.category === "saints") {
    if (lang === "es") {
      const spanish = spanishSaintName(resource);
      if (spanish) return spanish;
    }
    const fromRecord = saintNameFromRecord(resource, lang);
    if (fromRecord) return fromRecord;
  }
  return printableSeoName(resource, lang);
}

function seoGradeLabel(resource: ResourceRecord, lang: ResourceLang, source: string) {
  const fromField = cleanGradeRange(resource.grade_range);
  const fromText = source.match(/\b(?:Grades?|Grados?)\s+([K0-9]+(?:\s*[–-]\s*[K0-9]+)?)/i)?.[1]?.replace(/\s+/g, "") || "";
  const grade = fromField || fromText;
  if (!grade) return "";
  return lang === "es" ? `Grados ${grade}` : `Grades ${grade}`;
}

function extractPatronage(source: string, lang: ResourceLang) {
  const value = source.replace(/\s+/g, " ");
  if (lang === "es") {
    const match = value.match(
      /\b((?:santa?\s+)?patron[oa]\s+de\s+.+?)(?=\s+y\s+(?:la oración|el retrato)|, con |\.|$)/i,
    );
    return cleanPatronage(match?.[1] || "");
  }
  const match = value.match(
    /\b((?:patron(?:ess)?(?:\s+saint)?)\s+of\s+.+?)(?=\s+and the prayer|, with |\.|$)/i,
  );
  return cleanPatronage(match?.[1] || "");
}

function cleanPatronage(value: string) {
  return value
    .replace(/\s+/g, " ")
    .replace(/,\s*(?:remembered|cuya fiesta|whose feast|a quien).*$/i, "")
    .replace(/[,\s]+$/g, "")
    .trim();
}

function mentionsBothLanguages(source: string) {
  return /English and Spanish|inglés y español|español e inglés/i.test(source);
}

function sheetTypePhrase(resource: ResourceRecord, lang: ResourceLang) {
  const kind = librarySheetKind(resource);
  const name = seoSheetName(resource, lang);
  const feminine = /^(Santa|Sts\.\s+)?Santa\b/i.test(name) || /^Santa\b/i.test(name);
  if (lang === "es") {
    if (kind === "coloring") return "hoja para colorear";
    if (kind === "reference") {
      if (resource.category === "saints") return feminine ? "hoja de santa" : "hoja de santo";
      return "hoja de referencia";
    }
    if (kind === "storybook") return /librito/i.test(name) ? "" : "librito para doblar y colorear";
    if (kind === "prayer") return "hoja de oración";
    if (/spinner|wheel|rueda/i.test(`${resource.slug} ${resource.title_en} ${resource.title_es || ""}`)) {
      return "manualidad";
    }
    if (/craft|wreath|corona|nacimiento|manualidad/i.test(`${resource.slug} ${resource.title_en} ${resource.title_es || ""}`)) {
      return "manualidad";
    }
    return "hoja católica";
  }
  if (kind === "coloring") return "coloring sheet";
  if (kind === "reference") return resource.category === "saints" ? "saint sheet" : "reference sheet";
  if (kind === "storybook") {
    if (/mini book|saint book/i.test(name)) return "";
    return resource.category === "saints" ? "fold-and-color saint book" : "mini book";
  }
  if (kind === "prayer") return /prayer|oration|oración/i.test(name) ? "worksheet" : "prayer worksheet";
  if (/spinner|wheel/i.test(`${resource.slug} ${resource.title_en}`)) return "craft";
  if (/craft|wreath|nativity|stand-up/i.test(`${resource.slug} ${resource.title_en}`)) return "craft";
  return "printable";
}

function activityPhrase(source: string, resource: ResourceRecord, lang: ResourceLang) {
  const kind = librarySheetKind(resource);
  if (lang === "es") {
    if (/rezan?|rezar/i.test(source)) return "Los niños rezan con esta hoja.";
    if (/colorean|colorear/i.test(source) || kind === "coloring") return "Los niños colorean esta hoja.";
    if (/doblan|doblar/i.test(source) || kind === "storybook") return "Los niños doblan y colorean este librito.";
    if (/aprenden/i.test(source) || kind === "reference") return "Los niños aprenden con esta hoja.";
    return "";
  }
  if (/\bpray/i.test(source)) return "Children pray with this printable.";
  if (/\bcolor/i.test(source) || kind === "coloring") return "Children color this sheet.";
  if (/\bfold/i.test(source) || kind === "storybook") return "Children fold and color this book.";
  if (/\blearn/i.test(source) || kind === "reference") return "Children learn from this sheet.";
  return "";
}

function factSentenceOne(resource: ResourceRecord, lang: ResourceLang, source: string, withPatronage: boolean, withGrade: boolean) {
  const name = seoSheetName(resource, lang);
  const type = sheetTypePhrase(resource, lang);
  const typeAlreadyInName = type && name.toLowerCase().includes(type.toLowerCase());
  const grade = withGrade ? seoGradeLabel(resource, lang, source) : "";
  const patronage = withPatronage ? extractPatronage(source, lang) : "";
  if (lang === "es") {
    const head = type && !typeAlreadyInName ? `${name}, ${type}` : name;
    const gradeBit = grade ? ` para ${grade}` : "";
    const patronBit = patronage ? `, ${patronage}` : "";
    return `${head}${gradeBit}${patronBit}.`;
  }
  const typeBit = type && !typeAlreadyInName ? ` ${type}` : "";
  const gradeBit = grade ? ` for ${grade}` : "";
  const patronBit = patronage ? `, ${patronage}` : "";
  return `${name}${typeBit}${gradeBit}${patronBit}.`;
}

function factSentenceTwo(resource: ResourceRecord, lang: ResourceLang, source: string, variant: number) {
  const both = mentionsBothLanguages(source) || Boolean(resource.en_color_pdf_path && resource.es_color_pdf_path);
  const activity = activityPhrase(source, resource, lang);
  if (lang === "es") {
    if (variant === 0 && both) return "Imprimible católico gratis en español e inglés para el catecismo y el hogar.";
    if (variant === 1 && both) return "Gratis en español e inglés para el catecismo y el hogar.";
    if (variant === 2) return "Imprimible católico gratis para el catecismo y el hogar.";
    if (variant === 3 && activity) return activity;
    if (variant === 4) return "Hoja católica gratis para el catecismo, la parroquia y el hogar.";
    if (variant === 5 && both) return "Imprimible católico gratis en español e inglés para el catecismo, la parroquia y el hogar.";
    return "Hoja católica gratis para el catecismo y el hogar.";
  }
  if (variant === 0 && both) return "Free Catholic printable in English and Spanish for catechism and home.";
  if (variant === 1 && both) return "Free printable in English and Spanish for catechism class and home.";
  if (variant === 2) return "Free Catholic printable for catechism class and home.";
  if (variant === 3 && activity) return activity;
  if (variant === 4) return "A free Catholic printable for catechism class, parish, and home.";
  if (variant === 5 && both) return "Free Catholic printable in English and Spanish for catechism class and home.";
  return "A free Catholic printable for catechism and home.";
}

export function buildFactSeoDescription(resource: ResourceRecord, lang: ResourceLang, source: string) {
  const patronage = extractPatronage(source, lang);
  const candidates: string[] = [];
  for (const withPatronage of patronage ? [true, false] : [false]) {
    for (const withGrade of [true, false]) {
      const first = factSentenceOne(resource, lang, source, withPatronage, withGrade);
      candidates.push(first);
      for (let variant = 0; variant <= 6; variant += 1) {
        candidates.push(`${first} ${factSentenceTwo(resource, lang, source, variant)}`);
      }
    }
  }

  const ranked = candidates
    .map((candidate) => candidate.replace(/\s+/g, " ").trim())
    .filter(isShippableSeoDescription)
    .sort((a, b) => {
      const aPatron = patronage && a.toLowerCase().includes(patronage.toLowerCase()) ? 1 : 0;
      const bPatron = patronage && b.toLowerCase().includes(patronage.toLowerCase()) ? 1 : 0;
      if (aPatron !== bPatron) return bPatron - aPatron;
      const grade = seoGradeLabel(resource, lang, source);
      const aGrade = grade && a.includes(grade) ? 1 : 0;
      const bGrade = grade && b.includes(grade) ? 1 : 0;
      if (aGrade !== bGrade) return bGrade - aGrade;
      return a.length - b.length;
    });
  if (ranked[0]) return ranked[0];

  const first = factSentenceOne(resource, lang, source, Boolean(patronage), true);
  const pads =
    lang === "es"
      ? [
          "Imprimible católico gratis en español e inglés para el catecismo, la parroquia y el hogar.",
          "Imprimible católico gratis en español e inglés para catequistas, parroquias y familias.",
        ]
      : [
          "Free Catholic printable in English and Spanish for catechism class and family use at home.",
          "Free Catholic printable in English and Spanish for catechists, parishes, and families at home.",
        ];
  for (const pad of pads) {
    const next = `${first} ${pad}`.replace(/\s+/g, " ").trim();
    if (isShippableSeoDescription(next)) return next;
  }
  return "";
}

export function truncateSeoDescription(text: string, max = SEO_DESCRIPTION_MAX) {
  return takeCompleteSeoSentences(text, max, 1) || "";
}

export function fitSeoDescription(source: string, fallback: string) {
  const fromSource = takeCompleteSeoSentences(source);
  if (fromSource) return fromSource;
  return takeCompleteSeoSentences(fallback) || "";
}

export function printableSeoDescription(resource: ResourceRecord, lang: ResourceLang) {
  const source =
    storedResourceDescription(resource, lang) ||
    catalogSheetDescription(resource.slug, lang) ||
    "";
  const fromUploaded = takeCompleteSeoSentences(source);
  if (fromUploaded) return fromUploaded;
  const fromFacts = buildFactSeoDescription(resource, lang, source || detailsBlob(resource, lang));
  if (fromFacts) return fromFacts;
  const fallbackFacts = buildFactSeoDescription(resource, lang, detailsBlob(resource, lang));
  if (fallbackFacts) return fallbackFacts;
  return takeCompleteSeoSentences(descriptionFallback(resource, lang));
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

import { printableSeoDescription, printableSeoTitle, SEO_DESCRIPTION_MAX, SEO_TITLE_MAX } from "../lib/printableSeoTemplates";
import { getPrintableSeoContent } from "../lib/publicPrintables";
import type { ResourceRecord } from "../lib/resources";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function sheet(partial: Partial<ResourceRecord> & Pick<ResourceRecord, "slug" | "title_en" | "category">): ResourceRecord {
  return {
    id: partial.slug,
    title_es: null,
    description_en: null,
    description_es: null,
    grade_range: "Grades 5–6",
    resource_type: "worksheet",
    en_color_pdf_path: "sheet/en-color.pdf",
    en_bw_pdf_path: "sheet/en-bw.pdf",
    es_color_pdf_path: "sheet/es-color.pdf",
    es_bw_pdf_path: "sheet/es-bw.pdf",
    en_color_preview_path: "sheet/en-color.png",
    en_bw_preview_path: "sheet/en-bw.png",
    es_color_preview_path: "sheet/es-color.png",
    es_bw_preview_path: "sheet/es-bw.png",
    status: "published",
    sort_order: 0,
    created_by: null,
    created_at: null,
    updated_at: null,
    ...partial,
  };
}

const boscoColor = sheet({
  slug: "st-john-bosco-coloring-wks",
  category: "saints",
  title_en: "St. John Bosco Coloring Sheet",
  title_es: "Hoja para colorear: San Juan Bosco",
  description_en:
    'A portrait coloring sheet for Grades 5–6 showing St. John Bosco. It includes the prayer "St. John Bosco, pray for us."',
});
const boscoRef = sheet({
  slug: "st-john-bosco-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. John Bosco",
  title_es: "San Juan Bosco",
});
const boscoBook = sheet({
  slug: "st-john-bosco-storybook-wks",
  category: "saints",
  title_en: "The Story of St. John Bosco",
  title_es: "La historia de San Juan Bosco",
  description_en: "A foldable mini-storybook. Page 2 is a folding guide.",
});
const fatima = sheet({
  slug: "sts-francisco-and-jacinta-marto-coloring-wks",
  category: "saints",
  title_en: "Sts. Francisco and Jacinta Marto Coloring Sheet",
  title_es: "Hoja para colorear: San Francisco y Santa Jacinta Marto",
});
const francisTrap = sheet({
  slug: "st-francis-de-sales-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. Francis de Sales",
  title_es: "San Francisco de Sales",
});
const lent = sheet({
  slug: "lent-words-wks",
  category: "lent-easter",
  title_en: "Lent: Words of the Church",
  title_es: "La Cuaresma: palabras de la Iglesia",
  description_en: "A one-page Lent worksheet for Grades 5–6 that teaches twelve words the Church uses.",
});
const nativity = sheet({
  slug: "nativity-storybook-wks",
  category: "advent-christmas",
  title_en: "Nativity Mini Book for Kids: Free Printable to Fold and Color",
  title_es: "Librito de la Navidad para colorear: gratis para imprimir",
  description_en: "A fold-and-color mini book. Page 2 is a folding guide.",
});
const josephStand = sheet({
  slug: "st-joseph-stand-up-wks",
  category: "saints",
  title_en: "St. Joseph the Carpenter Stand-Up Craft",
  title_es: "Manualidad: San José el carpintero",
  description_en: "A cut, fold, and glue stand-up craft of St. Joseph the Carpenter.",
  description_es: "Una manualidad de San José el carpintero para recortar, doblar, pegar y poner de pie.",
});
const wreath = sheet({
  slug: "nativity-wreath-wks",
  category: "advent-christmas",
  title_en: "Nativity Christmas Wreath",
  title_es: "Corona navideña del Nacimiento",
  description_en: "Color, cut and hang a Christmas wreath.",
});

assert(
  printableSeoTitle(boscoColor, "en") === "St. John Bosco Coloring Page – Free Catholic Printable",
  `unexpected Bosco EN coloring title: ${printableSeoTitle(boscoColor, "en")}`,
);
assert(
  printableSeoTitle(boscoColor, "es") === "San Juan Bosco para colorear – dibujo católico gratis",
  `unexpected Bosco ES coloring title: ${printableSeoTitle(boscoColor, "es")}`,
);
assert(
  printableSeoTitle(boscoRef, "en").includes("Fact Sheet for Kids"),
  `Bosco EN ref title should use fact sheet wording: ${printableSeoTitle(boscoRef, "en")}`,
);
assert(!printableSeoTitle(boscoRef, "en").includes("Learn About It"), "ref titles must not use Learn About It");
assert(
  printableSeoTitle(boscoBook, "en").includes("Fold-and-Color Saint Book"),
  `Bosco EN storybook title: ${printableSeoTitle(boscoBook, "en")}`,
);
assert(
  printableSeoTitle(boscoBook, "es").includes("librito"),
  `Bosco ES storybook title: ${printableSeoTitle(boscoBook, "es")}`,
);
assert(
  printableSeoTitle(fatima, "es").includes("San Francisco y Santa Jacinta Marto"),
  "Fatima title must keep the record saint name",
);
assert(
  !printableSeoTitle(fatima, "es").includes("Asís"),
  "a francisco slug must not become San Francisco de Asís",
);
assert(
  printableSeoTitle(francisTrap, "es").includes("San Francisco de Sales"),
  "Francis de Sales must keep his own name",
);
assert(
  printableSeoTitle(lent, "en") === "Lent Worksheet for Kids: Words of the Church – Free PDF",
  `unexpected Lent title: ${printableSeoTitle(lent, "en")}`,
);
assert(
  getPrintableSeoContent(nativity, "en").h1 === "Nativity Mini Book for Kids",
  `nativity H1 should drop the doubled fold wording, got ${getPrintableSeoContent(nativity, "en").h1}`,
);
assert(
  getPrintableSeoContent(nativity, "es").h1 === "Librito de la Navidad para colorear",
  `nativity ES H1 should drop the doubled wording, got ${getPrintableSeoContent(nativity, "es").h1}`,
);

const standEn = getPrintableSeoContent(josephStand, "en");
const standEs = getPrintableSeoContent(josephStand, "es");
assert(standEn.h1 === "St. Joseph the Carpenter Stand-Up Craft", `stand-up EN H1 should be the record title, got ${standEn.h1}`);
assert(standEs.h1 === "Manualidad: San José el carpintero", `stand-up ES H1 should be the record title, got ${standEs.h1}`);
assert(
  standEn.seoTitle === "St. Joseph the Carpenter Stand-Up Craft – Free Printable",
  `stand-up EN title: ${standEn.seoTitle}`,
);
assert(
  standEs.seoTitle === "Manualidad: San José el carpintero – hoja católica gratis",
  `stand-up ES title: ${standEs.seoTitle}`,
);
assert(!/fold-and-color|saint book|mini book|librito|para colorear/i.test(`${standEn.seoTitle} ${standEs.seoTitle} ${standEn.h1} ${standEs.h1}`), "stand-up titles must not use book or coloring wording");
assert(!standEn.classroom && !standEs.classroom, "stand-up should not show a folding classroom tip");
assert(!standEn.included.some((item) => /fold|saint book/i.test(item)), "stand-up included list must not mention folding or a saint book");
assert(!standEs.included.some((item) => /doblar|librito/i.test(item)), "stand-up ES included list must not mention folding or a little book");
assert(printableSeoTitle(boscoColor, "en").includes("Coloring Page"), "coloring suffix keeps the coloring template");
assert(printableSeoTitle(boscoRef, "en").includes("Fact Sheet"), "ref suffix keeps the fact sheet template");
assert(printableSeoTitle(boscoBook, "en").includes("Fold-and-Color"), "storybook suffix keeps the book template");
assert(
  getPrintableSeoContent(wreath, "en").h1 === "Nativity Christmas Wreath",
  `unknown craft H1 should stay the record title, got ${getPrintableSeoContent(wreath, "en").h1}`,
);
assert(
  printableSeoTitle(wreath, "es") === "Corona navideña del Nacimiento – hoja católica gratis",
  `unknown craft ES title: ${printableSeoTitle(wreath, "es")}`,
);

for (const resource of [boscoColor, boscoRef, boscoBook, fatima, francisTrap, lent, nativity, josephStand, wreath]) {
  for (const lang of ["en", "es"] as const) {
    const title = printableSeoTitle(resource, lang);
    assert(title.length <= SEO_TITLE_MAX, `${resource.slug} ${lang} title is ${title.length} chars: ${title}`);
    assert(!title.includes("Learn About It"), `${resource.slug} ${lang} title still says Learn About It`);
  }
}

const desc = printableSeoDescription(boscoColor, "en");
assert(desc.length <= SEO_DESCRIPTION_MAX, `description too long: ${desc.length}`);
assert(!desc.includes('"St. John Bosco, pray for us') || desc.includes('"St. John Bosco, pray for us."'), "description must not cut inside the prayer quote");
assert(/[.!?]"?$/.test(desc), `description should end on a sentence: ${desc}`);

const lentItems = getPrintableSeoContent(lent, "en", { extraPageCount: 1, pageCount: 2 }).included;
assert(
  !lentItems.some((item) => /folding/i.test(item)),
  "Lent Words should not list folding instructions",
);

console.log("printable title checks passed");

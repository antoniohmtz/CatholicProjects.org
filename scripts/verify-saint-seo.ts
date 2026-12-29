import { displayResourceTitle, saintNameFromRecord, spanishSaintName } from "../lib/printableKind";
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

const fatimaRef = sheet({
  slug: "sts-francisco-and-jacinta-marto-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "Sts. Francisco and Jacinta Marto",
  title_es: "San Francisco y Santa Jacinta Marto",
});

const fatimaColoring = sheet({
  slug: "sts-francisco-and-jacinta-marto-coloring-wks",
  category: "saints",
  title_en: "Sts. Francisco and Jacinta Marto Coloring Sheet",
  title_es: "Hoja para colorear: San Francisco y Santa Jacinta Marto",
});

const fatimaStory = sheet({
  slug: "sts-francisco-and-jacinta-marto-storybook-wks",
  category: "saints",
  title_en: "The Story of Sts. Francisco and Jacinta Marto",
  title_es: "La historia de San Francisco y Santa Jacinta Marto",
});

const francisRef = sheet({
  slug: "st-francis-of-assisi-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. Francis of Assisi",
  title_es: "San Francisco de Asís",
});

const francisColoring = sheet({
  slug: "st-francis-of-assisi-coloring-wks",
  category: "saints",
  title_en: "St. Francis of Assisi Coloring Sheet",
  title_es: "Hoja para colorear: San Francisco de Asís",
});

const francisStory = sheet({
  slug: "st-francis-of-assisi-storybook-wks",
  category: "saints",
  title_en: "The Story of St. Francis of Assisi Fold-and-Color Saint Book",
  title_es: "Librito para doblar y colorear: San Francisco de Asís",
});

const tarcisiusColoring = sheet({
  slug: "st-tarcisius-coloring-wks",
  category: "saints",
  title_en: "St. Tarcisius Coloring Page",
  title_es: "San Tarsicio",
});

const augustineRef = sheet({
  slug: "st-augustine-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. Augustine",
  title_es: "San Agustín",
});

const anthonyStory = sheet({
  slug: "st-anthony-of-padua-storybook-wks",
  category: "saints",
  title_en: "The Story of St. Anthony of Padua Fold-and-Color Saint Book",
  title_es: "La historia de San Antonio de Padua",
});

assert(
  spanishSaintName(fatimaRef) === "San Francisco y Santa Jacinta Marto",
  `Fátima ref should use the record title, got ${spanishSaintName(fatimaRef)}`,
);
assert(
  spanishSaintName(fatimaColoring) === "San Francisco y Santa Jacinta Marto",
  `Fátima coloring should use the record title, got ${spanishSaintName(fatimaColoring)}`,
);
assert(
  spanishSaintName(fatimaStory) === "San Francisco y Santa Jacinta Marto",
  `Fátima storybook should use the record title, got ${spanishSaintName(fatimaStory)}`,
);
assert(
  !spanishSaintName(fatimaRef).includes("Asís") && !spanishSaintName(fatimaColoring).includes("Asís"),
  "a slug containing francisco must not map to San Francisco de Asís",
);

assert(spanishSaintName(francisRef) === "San Francisco de Asís", "Assisi ref should keep the exact-slug Spanish name");
assert(spanishSaintName(francisColoring) === "San Francisco de Asís", "Assisi coloring should keep the exact-slug Spanish name");
assert(spanishSaintName(francisStory) === "San Francisco de Asís", "Assisi storybook should keep the exact-slug Spanish name");
assert(spanishSaintName(tarcisiusColoring) === "San Tarsicio", "Tarcisius should keep the exact-slug Spanish name");
assert(spanishSaintName(augustineRef) === "San Agustín", "Augustine should keep the exact-slug Spanish name");

const keywordTrap = sheet({
  slug: "st-francis-de-sales-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. Francis de Sales",
  title_es: "San Francisco de Sales",
});
assert(
  spanishSaintName(keywordTrap) === "San Francisco de Sales",
  `Francis de Sales must not inherit Assisi from a francis keyword, got ${spanishSaintName(keywordTrap)}`,
);

const johnTrap = sheet({
  slug: "st-john-bosco-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. John Bosco",
  title_es: "San Juan Bosco",
});
assert(spanishSaintName(johnTrap) === "San Juan Bosco", "John Bosco should keep his own Spanish title");

assert(
  saintNameFromRecord(fatimaStory, "en") === "Sts. Francisco and Jacinta Marto",
  `English saint name should drop storybook wording, got ${saintNameFromRecord(fatimaStory, "en")}`,
);

const fatimaRefEs = getPrintableSeoContent(fatimaRef, "es");
const fatimaColorEs = getPrintableSeoContent(fatimaColoring, "es");
const fatimaStoryEs = getPrintableSeoContent(fatimaStory, "es");
assert(
  fatimaRefEs.seoTitle.includes("San Francisco y Santa Jacinta Marto") &&
    (fatimaRefEs.seoTitle.includes("hoja informativa") || fatimaRefEs.seoTitle.includes("hoja para niños")),
  `unexpected Fátima ES ref title: ${fatimaRefEs.seoTitle}`,
);
assert(
  fatimaRefEs.h1 === "San Francisco y Santa Jacinta Marto · Para aprender",
  `unexpected Fátima ES ref H1: ${fatimaRefEs.h1}`,
);
assert(
  fatimaColorEs.seoTitle.includes("San Francisco y Santa Jacinta Marto para colorear"),
  `unexpected Fátima ES coloring title: ${fatimaColorEs.seoTitle}`,
);
assert(
  fatimaColorEs.h1 === "Para colorear: San Francisco y Santa Jacinta Marto",
  `unexpected Fátima ES coloring H1: ${fatimaColorEs.h1}`,
);
assert(
  fatimaStoryEs.seoTitle.includes("San Francisco y Santa Jacinta Marto") &&
    fatimaStoryEs.seoTitle.includes("librito"),
  `unexpected Fátima ES storybook title: ${fatimaStoryEs.seoTitle}`,
);
assert(
  fatimaStoryEs.h1 === "Librito para doblar y colorear: San Francisco y Santa Jacinta Marto",
  `unexpected Fátima ES storybook H1: ${fatimaStoryEs.h1}`,
);

const fatimaRefEn = getPrintableSeoContent(fatimaRef, "en");
const fatimaColorEn = getPrintableSeoContent(fatimaColoring, "en");
const fatimaStoryEn = getPrintableSeoContent(fatimaStory, "en");
assert(
  fatimaRefEn.seoTitle.includes("Sts. Francisco and Jacinta Marto") &&
    fatimaRefEn.seoTitle.includes("Fact Sheet") &&
    !fatimaRefEn.seoTitle.includes("Learn About It"),
  `unexpected Fátima EN ref title: ${fatimaRefEn.seoTitle}`,
);
assert(fatimaRefEn.h1 === "Sts. Francisco and Jacinta Marto · Learn About It", `unexpected Fátima EN ref H1: ${fatimaRefEn.h1}`);
assert(
  fatimaColorEn.seoTitle.includes("Sts. Francisco and Jacinta Marto Coloring Page"),
  `unexpected Fátima EN coloring title: ${fatimaColorEn.seoTitle}`,
);
assert(
  fatimaColorEn.h1 === "Sts. Francisco and Jacinta Marto Coloring Page",
  `unexpected Fátima EN coloring H1: ${fatimaColorEn.h1}`,
);
assert(
  fatimaStoryEn.seoTitle.includes("Sts. Francisco and Jacinta Marto") &&
    (fatimaStoryEn.seoTitle.includes("Fold-and-Color") || fatimaStoryEn.seoTitle.includes("Mini Book")),
  `unexpected Fátima EN storybook title: ${fatimaStoryEn.seoTitle}`,
);
assert(
  fatimaStoryEn.h1 === "Sts. Francisco and Jacinta Marto Fold-and-Color Saint Book",
  `unexpected Fátima EN storybook H1: ${fatimaStoryEn.h1}`,
);

const francisRefEs = getPrintableSeoContent(francisRef, "es");
assert(
  francisRefEs.seoTitle.includes("San Francisco de Asís") && francisRefEs.seoTitle.includes("hoja informativa"),
  `Assisi ES ref title should stay unchanged, got ${francisRefEs.seoTitle}`,
);
assert(francisRefEs.h1 === "San Francisco de Asís · Para aprender", `Assisi ES ref H1 should stay unchanged, got ${francisRefEs.h1}`);
assert(
  getPrintableSeoContent(francisColoring, "es").h1 === "Para colorear: San Francisco de Asís",
  "Assisi ES coloring H1 should stay unchanged",
);
assert(
  getPrintableSeoContent(francisColoring, "es").seoTitle ===
    "San Francisco de Asís para colorear – dibujo católico gratis",
  "Assisi ES coloring title should stay unchanged",
);
assert(
  getPrintableSeoContent(francisStory, "es").h1 === "Librito para doblar y colorear: San Francisco de Asís",
  "Assisi ES storybook H1 should stay unchanged",
);
assert(
  getPrintableSeoContent(francisStory, "es").seoTitle.includes("San Francisco de Asís") &&
    getPrintableSeoContent(francisStory, "es").seoTitle.includes("librito"),
  "Assisi ES storybook title should stay unchanged",
);
assert(
  getPrintableSeoContent(francisStory, "en").h1 === "St. Francis of Assisi Fold-and-Color Saint Book",
  `Assisi EN storybook H1 should drop The Story of, got ${getPrintableSeoContent(francisStory, "en").h1}`,
);
assert(
  getPrintableSeoContent(anthonyStory, "en").h1 === "St. Anthony of Padua Fold-and-Color Saint Book",
  `Anthony EN storybook H1 should drop The Story of, got ${getPrintableSeoContent(anthonyStory, "en").h1}`,
);

for (const [slug, titleEn, expected] of [
  ["st-augustine-storybook-wks", "The Story of St. Augustine Mini-Storybook", "St. Augustine Fold-and-Color Saint Book"],
  ["st-john-bosco-storybook-wks", "The Story of St. John Bosco", "St. John Bosco Fold-and-Color Saint Book"],
  ["st-juan-diego-storybook-wks", "The Story of St. Juan Diego", "St. Juan Diego Fold-and-Color Saint Book"],
] as const) {
  const record = sheet({ slug, category: "saints", title_en: titleEn });
  const h1 = getPrintableSeoContent(record, "en").h1;
  assert(h1 === expected, `unexpected ${slug} EN H1: ${h1}`);
}

assert(
  displayResourceTitle(anthonyStory, "es") === "Librito para doblar y colorear: San Antonio de Padua",
  `Anthony ES storybook H1 should use the record saint name, got ${displayResourceTitle(anthonyStory, "es")}`,
);
assert(
  getPrintableSeoContent(anthonyStory, "es").seoTitle.includes("San Antonio de Padua") &&
    getPrintableSeoContent(anthonyStory, "es").seoTitle.includes("librito"),
  `Anthony ES storybook title should use the existing template, got ${getPrintableSeoContent(anthonyStory, "es").seoTitle}`,
);

console.log("saint SEO checks passed");

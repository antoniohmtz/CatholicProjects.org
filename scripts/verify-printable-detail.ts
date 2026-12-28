import { printableIncludedItems, printablePackageNote } from "../lib/packageContents";
import { getPrintableSeoContent } from "../lib/publicPrintables";
import {
  extraPreviewStoragePath,
  gradeRangeTag,
  parsePreviewFileName,
  storedResourceDescription,
  type ResourceRecord,
} from "../lib/resources";
import { extraPreviewFromFilename } from "../lib/zipPackage";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function sheet(partial: Partial<ResourceRecord> & Pick<ResourceRecord, "slug" | "title_en" | "category">): ResourceRecord {
  return {
    id: partial.slug,
    title_es: null,
    description_en: null,
    description_es: null,
    grade_range: null,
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

const storybook = sheet({
  slug: "st-tarcisius-storybook-wks",
  category: "saints",
  title_en: "The Story of St. Tarcisius Mini-Storybook",
  title_es: "Mini Libro: La historia de San Tarsicio",
  description_en:
    "A one-sheet foldable 8-page mini-storybook for Grades 5–6. Page 2 is a step-by-step folding guide.",
  description_es: "Un minilibro plegable. La página 2 es una guía para doblarlo.",
  grade_range: "Grades 5–6",
});

const reference = sheet({
  slug: "st-augustine-ref",
  category: "saints",
  title_en: "St. Augustine",
  description_en: "A short reference sheet on Saint Augustine.",
  grade_range: "Grados 5–8",
  resource_type: "reference",
});

const empty = sheet({
  slug: "plain-sheet",
  category: "mass",
  title_en: "Plain Sheet",
  grade_range: "3–5",
});

assert(gradeRangeTag("Grades 5–6", "en") === "Grades 5–6", "English grade tag should not duplicate Grades");
assert(gradeRangeTag("GRADES 5–6", "en") === "Grades 5–6", "English grade tag should normalize GRADES");
assert(gradeRangeTag("Grados 5–6", "es") === "Grados 5–6", "Spanish grade tag should not duplicate Grados");
assert(gradeRangeTag("5–6", "en") === "Grades 5–6", "bare grade range should gain a Grades prefix");
assert(gradeRangeTag("Grades 5–8", "es") === "Grados 5–8", "Spanish tag should replace an English Grades prefix");

assert(
  storedResourceDescription(storybook, "en") === storybook.description_en,
  "English detail summary should use description_en",
);
assert(
  storedResourceDescription(storybook, "es") === storybook.description_es,
  "Spanish detail summary should use description_es",
);
assert(storedResourceDescription(empty, "en") === "", "missing descriptions should stay empty");

const storyContent = getPrintableSeoContent(storybook, "en");
assert(storyContent.summary === storybook.description_en, "detail summary should show the stored English description");
assert(storyContent.seoDescription === storybook.description_en, "SEO description should use description_en");
assert(storyContent.tags[0] === "Grades 5–6", `expected Grades 5–6, got ${storyContent.tags[0]}`);
assert(storyContent.h1.includes("Printable Worksheet"), "storybook H1 should stay a worksheet heading");
assert(
  storyContent.included.some((item) => /folding/i.test(item)),
  "storybook included list should mention folding instructions",
);
assert(
  storyContent.included.includes("English Color PDF") && storyContent.included.includes("Spanish B&W PDF"),
  "included list should name each available PDF",
);
assert(/storybook sheet/i.test(storyContent.packageNote), "package note should mention the storybook sheet");

const refContent = getPrintableSeoContent(reference, "en");
assert(refContent.h1 === "St. Augustine Reference Sheet", `unexpected reference H1: ${refContent.h1}`);
assert(refContent.seoTitle.includes("Reference Sheet"), "reference SEO title should say Reference Sheet");
assert(refContent.tags[0] === "Grades 5–8", `Spanish-prefixed grade should normalize, got ${refContent.tags[0]}`);

const esRef = getPrintableSeoContent(reference, "es");
assert(esRef.h1.startsWith("Hoja de Referencia:"), `unexpected Spanish reference H1: ${esRef.h1}`);

const fallback = getPrintableSeoContent(empty, "en");
assert(fallback.summary.includes("Plain Sheet"), "empty descriptions should fall back to generated copy");

assert(
  parsePreviewFileName("st-tarcisius-storybook-wks-en-color-p2.webp")?.page === 2,
  "extra preview filenames should parse page numbers",
);
assert(
  extraPreviewStoragePath("demo", "en-color", 2, "webp") === "demo/demo-en-color-p2.webp",
  "extra preview storage paths should stay stable",
);
assert(
  extraPreviewFromFilename("st-tarcisius-storybook-wks-en-color-page-2.png")?.slot === "en-color",
  "zip extra preview images should map to a slot",
);

const note = printablePackageNote(storybook, "en");
assert(note.split(".").filter(Boolean).length <= 2, "portal package note should stay concise");
assert(printableIncludedItems(reference, "en").includes("English Color PDF"), "reference sheets should list PDFs");

console.log("printable detail checks passed");

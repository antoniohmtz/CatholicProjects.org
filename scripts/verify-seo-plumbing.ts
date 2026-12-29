import { printableSeoDescription } from "../lib/printableSeoTemplates";
import { buildPrintableDetailJsonLd } from "../lib/printablePageSeo";
import { saintStoryBackLinkForPrintable } from "../lib/saintPrintableLinks";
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
    grade_range: "5–6",
    resource_type: "worksheet",
    en_color_pdf_path: "sheet/en-color.pdf",
    en_bw_pdf_path: "sheet/en-bw.pdf",
    es_color_pdf_path: "sheet/es-color.pdf",
    es_bw_pdf_path: "sheet/es-bw.pdf",
    en_color_preview_path: "https://www.catholicprojects.org/preview/en-color.png",
    en_bw_preview_path: "https://www.catholicprojects.org/preview/en-bw.png",
    es_color_preview_path: "https://www.catholicprojects.org/preview/es-color.png",
    es_bw_preview_path: "https://www.catholicprojects.org/preview/es-bw.png",
    status: "published",
    sort_order: 0,
    created_by: null,
    created_at: null,
    updated_at: null,
    ...partial,
  };
}

const bosco = sheet({
  slug: "st-john-bosco-coloring-wks",
  category: "saints",
  title_en: "St. John Bosco Coloring Sheet",
  title_es: "Hoja para colorear: San Juan Bosco",
  description_en:
    "A portrait coloring sheet for Grades 5–6 showing St. John Bosco. It includes the prayer \"St. John Bosco, pray for us.\" Students color the portrait, read a short life, and take the page home for catechism class and family prayer.",
  description_es:
    "Una hoja para colorear para Grados 5–6 con el retrato de San Juan Bosco. Incluye la oración \"San Juan Bosco, ruega por nosotros.\" Los niños colorean el retrato y llevan la hoja a casa.",
});
const rita = sheet({
  slug: "st-rita-of-cascia-coloring-wks",
  category: "saints",
  title_en: "St. Rita of Cascia Coloring Sheet",
  title_es: "Hoja para colorear: Santa Rita de Casia",
  description_en:
    "A portrait coloring sheet for Grades 5–6 showing St. Rita of Cascia. Students color the portrait and take the page home.",
});

const boscoDesc = printableSeoDescription(bosco, "en");
const ritaDesc = printableSeoDescription(rita, "en");
assert(boscoDesc !== ritaDesc, "printable meta descriptions must be unique");
assert(boscoDesc.length <= 155, `Bosco description too long: ${boscoDesc.length}`);

const jsonLd = buildPrintableDetailJsonLd("en", bosco);
const resource = (jsonLd["@graph"] as Array<Record<string, unknown>>)[0];
assert(Array.isArray(resource["@type"]) && (resource["@type"] as string[]).includes("LearningResource"), "printable JSON-LD must be a LearningResource");
assert(resource.isAccessibleForFree === true, "printable JSON-LD must be free");
assert(resource.inLanguage === "en", "printable JSON-LD language");
assert(typeof resource.url === "string" && String(resource.url).startsWith("https://www.catholicprojects.org/"), "printable JSON-LD url must be www");
const image = resource.image as { url?: string } | undefined;
assert(image?.url === "https://www.catholicprojects.org/preview/en-color.png", `printable JSON-LD image must be the cover preview, got ${image?.url}`);
assert(resource.educationalLevel === "Grades 5–6", `educationalLevel should come from the page grade text, got ${resource.educationalLevel}`);

const noGrade = sheet({
  slug: "lent-words-wks",
  category: "lent-easter",
  title_en: "Lent: Words of the Church",
  grade_range: null,
});
const noGradeLd = buildPrintableDetailJsonLd("en", noGrade);
const noGradeResource = (noGradeLd["@graph"] as Array<Record<string, unknown>>)[0];
assert(!("educationalLevel" in noGradeResource), "omit educationalLevel when the page has no grade text");

assert(
  saintStoryBackLinkForPrintable("st-joseph-stand-up-wks", "en")?.href === "/catholic-saint-stories/saints/joseph",
  "Joseph stand-up printable should link to the Joseph story",
);
assert(
  saintStoryBackLinkForPrintable("st-francis-of-assisi-ref", "en")?.href ===
    "/catholic-saint-stories/saints/francis-of-assisi",
  "Francis printable should still link to the Francis story",
);

console.log("seo plumbing checks passed");

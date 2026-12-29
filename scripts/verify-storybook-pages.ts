import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getPrintableSeoContent } from "../lib/publicPrintables";
import {
  getStorybookPageCopy,
  relatedPrintableSlugs,
  resolveRelatedPrintables,
  storybookSeoTitle,
} from "../lib/storybooks";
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

const source = JSON.parse(
  readFileSync(resolve("lib/storybooks/st-francis-of-assisi-storybook-wks.json"), "utf8"),
) as {
  en: Array<{ heading: string; text: string }>;
  es: Array<{ heading: string; text: string }>;
  sources: { en: string; es: string };
};

const copy = getStorybookPageCopy("st-francis-of-assisi-storybook-wks");
assert(copy, "Francis storybook copy should be registered");
assert(copy.story.en.length === 6, "English story should have six pages");
assert(copy.story.es.length === 6, "Spanish story should have six pages");
assert(copy.story.en[0].heading === source.en[0].heading, "English headings should stay verbatim");
assert(copy.story.en[0].text === source.en[0].text, "English story text should stay verbatim");
assert(copy.story.es[2].text === source.es[2].text, "Spanish story text should stay verbatim");
assert(copy.story.sources.en === source.sources.en, "English sources should stay verbatim");
assert(copy.story.en[0].heading.includes("Merchant’s"), "English story should keep the curly apostrophe");
assert(copy.story.es[2].text.includes("«Francisco"), "Spanish story should keep the guillemets");

assert(
  relatedPrintableSlugs("st-francis-of-assisi-storybook-wks").join(",") ===
    [
      "st-francis-of-assisi-ref",
      "st-francis-of-assisi-coloring-wks",
      "nativity-story-wheel-wks",
      "nativity-storybook-wks",
      "nativity-pop-up-scene-wks",
    ].join(","),
  "related slug list should stay a simple ordered list",
);

const published = [
  sheet({ slug: "st-francis-of-assisi-ref", title_en: "St. Francis of Assisi", category: "saints", resource_type: "reference" }),
  sheet({ slug: "nativity-storybook-wks", title_en: "Nativity Mini Book", category: "advent-christmas" }),
  sheet({
    slug: "nativity-story-wheel-wks",
    title_en: "Nativity Story Wheel",
    category: "advent-christmas",
    status: "draft",
  }),
];
const resolved = resolveRelatedPrintables(relatedPrintableSlugs("st-francis-of-assisi-storybook-wks"), published);
assert(
  resolved.map((item) => item.slug).join(",") === "st-francis-of-assisi-ref,nativity-storybook-wks",
  `unpublished related slugs should stay hidden, got ${resolved.map((item) => item.slug).join(",")}`,
);

const francis = sheet({
  slug: "st-francis-of-assisi-storybook-wks",
  category: "saints",
  title_en: "The Story of St. Francis of Assisi Fold-and-Color Saint Book",
  title_es: "Librito para doblar y colorear: San Francisco de Asís",
  description_en:
    "The story of St. Francis, the rich merchant’s son who gave up everything to follow Jesus. Print one sheet, color it, and fold it into a little book. Great for his feast on October 4, catechism class, or home.",
  description_es:
    "La historia de San Francisco, el hijo de un rico mercader que lo dejó todo para seguir a Jesús. Imprime una hoja, coloréala y dóblala para hacer un librito. Ideal para su fiesta el 4 de octubre, el catecismo o la casa.",
});

const en = getPrintableSeoContent(francis, "en");
const es = getPrintableSeoContent(francis, "es");
assert(en.h1 === "The Story of St. Francis of Assisi Fold-and-Color Saint Book", `unexpected English H1: ${en.h1}`);
assert(es.h1 === "Librito para doblar y colorear: San Francisco de Asís", `unexpected Spanish H1: ${es.h1}`);
assert(
  en.summary === francis.description_en,
  `English description should keep all three sentences, got ${en.summary}`,
);
assert(
  es.summary === francis.description_es,
  `Spanish description should keep all three sentences, got ${es.summary}`,
);
assert(
  en.seoTitle === `${storybookSeoTitle(francis.slug, "en")} | CatholicProjects.org`,
  `unexpected English SEO title: ${en.seoTitle}`,
);
assert(
  es.seoTitle === `${storybookSeoTitle(francis.slug, "es")} | CatholicProjects.org`,
  `unexpected Spanish SEO title: ${es.seoTitle}`,
);
assert(en.seoDescription === francis.description_en, "English SEO description should use the full copy");
assert(es.seoDescription === francis.description_es, "Spanish SEO description should use the full copy");

console.log("storybook page checks passed");

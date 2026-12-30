import { coloringPrintables, groupedColoringPrintables, coloringCollectionPath } from "../lib/coloringCollection";
import { currentFeastMonth, losAngelesYearMonth, saintsForFeastMonth, saintsForMonthBlock } from "../lib/monthSaints";
import { LENT_2027_DATES } from "../lib/lentHub";
import type { ResourceRecord } from "../lib/resources";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function sheet(partial: Partial<ResourceRecord> & Pick<ResourceRecord, "slug" | "title_en" | "category">): ResourceRecord {
  return {
    id: partial.slug,
    title_es: partial.title_es ?? null,
    description_en: null,
    description_es: null,
    grade_range: "K-6",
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

const pages = [
  sheet({ slug: "st-rita-of-cascia-coloring-wks", category: "saints", title_en: "St. Rita of Cascia", title_es: "Santa Rita de Casia" }),
  sheet({ slug: "st-augustine-coloring-wks", category: "saints", title_en: "St. Augustine", title_es: "San Agustín" }),
  sheet({ slug: "st-augustine-ref", category: "saints", title_en: "St. Augustine", resource_type: "reference" }),
  sheet({ slug: "our-father-coloring-wks", category: "prayers", title_en: "Our Father", title_es: "Padre Nuestro" }),
  sheet({ slug: "mass-coloring-wks", category: "mass", title_en: "Parts of the Mass" }),
  sheet({ slug: "nativity-coloring-wks", category: "advent-christmas", title_en: "Nativity" }),
  sheet({ slug: "lent-words-wks", category: "lent-easter", title_en: "Lent Words" }),
];

assert(coloringPrintables(pages).length === 5, "only coloring-wks sheets belong on the collection");
const groups = groupedColoringPrintables(pages, "en");
assert(groups.map((group) => group.id).join(",") === "saints,prayers,sacraments-mass,seasons", `unexpected groups: ${groups.map((g) => g.id)}`);
assert(groups[0].items.map((item) => item.slug).join(",") === "st-augustine-coloring-wks,st-rita-of-cascia-coloring-wks", "saints should be A-Z");
assert(coloringCollectionPath("en") === "/printables/catholic-coloring-pages", "EN collection path");
assert(coloringCollectionPath("es") === "/es/imprimibles/dibujos-catolicos-para-colorear", "ES collection path");

const december = new Date("2026-12-30T20:00:00.000Z");
assert(losAngelesYearMonth(december).month === 12, "December 30 UTC evening is still December in Los Angeles");
assert(currentFeastMonth(december) === 12, "current feast month uses America/Los_Angeles");
assert(saintsForFeastMonth(12).some((row) => row.saint.slug === "juan-diego"), "December includes Juan Diego");
assert(saintsForFeastMonth(1).some((row) => row.saint.slug === "mary-mother-of-god"), "January includes Mary, Mother of God");
assert(saintsForMonthBlock(12).length % 4 === 0, "December month block fills a 4-column grid");
assert(saintsForMonthBlock(1).length % 4 === 0, "January month block fills a 4-column grid");
assert(saintsForMonthBlock(12).some((row) => row.saint.slug === "juan-diego"), "December block keeps Juan Diego");
assert(saintsForMonthBlock(1).length <= 8, "January month block stays within the display cap");

assert(LENT_2027_DATES.ashWednesday.iso === "2027-02-10", "Ash Wednesday 2027");
assert(LENT_2027_DATES.easter.iso === "2027-03-28", "Easter 2027");
assert(LENT_2027_DATES.palmSunday.iso === "2027-03-21", "Palm Sunday 2027");

console.log("coloring collection checks passed");

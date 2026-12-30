import { getSaint, saintPath, saintSlug } from "../app/catholic-saint-stories/_lib/saints";
import {
  expectedPrintableSlug,
  printableStemFromSlug,
  publishedPrintableLinksForSaint,
  saintForPrintableSlug,
  saintPrintableHeading,
  saintPrintablePreviewAlt,
  saintPrintablePreviewPath,
  saintPrintableSubline,
  saintStoryBackLinkForPrintable,
  saintStoryReadLabel,
  saintWorksheetBlockForSaint,
} from "../lib/saintPrintableLinks";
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

assert(printableStemFromSlug("st-francis-of-assisi-ref") === "st-francis-of-assisi", "Francis stem");
assert(printableStemFromSlug("sts-francisco-and-jacinta-marto-ref") === "sts-francisco-and-jacinta-marto", "Fatima stem");
assert(printableStemFromSlug("st-joseph-stand-up-wks") === "st-joseph", "Joseph stand-up stem");
assert(saintForPrintableSlug("st-francis-of-assisi-ref")?.slug === "francis-of-assisi", "Assisi printable maps to Francis");
assert(saintForPrintableSlug("sts-francisco-and-jacinta-marto-ref") === null, "Fatima printables have no story page yet");
assert(saintForPrintableSlug("st-francis-de-sales-ref") === null, "substring francis must not match a saint stem");
assert(saintForPrintableSlug("nativity-storybook-wks") === null, "unrelated slugs stay unmapped");

const francisSaint = getSaint("francis-of-assisi");
const ritaSaint = getSaint("rita-of-cascia");
const anthonySaint = getSaint("anthony-of-padua");
const pioSaint = getSaint("padre-pio");
const josephSaint = getSaint("joseph");
assert(francisSaint, "St. Francis of Assisi story page must exist");
assert(ritaSaint, "St. Rita of Cascia story page must exist");
assert(anthonySaint, "St. Anthony of Padua story page must exist");
assert(pioSaint, "Padre Pio story page must exist");
assert(josephSaint, "St. Joseph story page must exist");
assert(saintSlug(francisSaint, "es") === "san-francisco-de-asis", "Spanish Francis story slug");
assert(saintSlug(ritaSaint, "es") === "santa-rita-de-casia", "Spanish Rita story slug");
assert(saintSlug(anthonySaint, "es") === "san-antonio-de-padua", "Spanish Anthony story slug");
assert(saintPath("en", "francis-of-assisi") === "/catholic-saint-stories/saints/francis-of-assisi", "EN Francis story path");
assert(saintPath("es", "francis-of-assisi") === "/catholic-saint-stories/santos/san-francisco-de-asis", "ES Francis story path");
assert(saintPath("es", "rita-of-cascia") === "/catholic-saint-stories/santos/santa-rita-de-casia", "ES Rita story path");

assert(getSaint("juan-diego"), "Juan Diego now has a story page");
assert(getSaint("tarcisius"), "Tarcisius now has a story page");
assert(getSaint("augustine"), "Augustine now has a story page");
assert(getSaint("john-bosco"), "John Bosco now has a story page");
assert(!getSaint("francisco-and-jacinta-marto"), "Fátima shepherds have no story page yet");

assert(saintPrintableHeading("en", francisSaint) === "Free worksheets for this saint", "EN heading");
assert(saintPrintableHeading("es", francisSaint) === "Hojas gratis de este santo", "ES heading for a saint");
assert(saintPrintableHeading("es", ritaSaint) === "Hojas gratis de esta santa", "ES heading for St. Rita");
assert(saintStoryReadLabel("en", francisSaint) === "Read St. Francis of Assisi's life", "EN read label");
assert(saintStoryReadLabel("es", francisSaint) === "Lee la vida de San Francisco de Asís", "ES read label");
assert(saintStoryReadLabel("es", ritaSaint) === "Lee la vida de Santa Rita de Casia", "ES Rita read label");
assert(saintPrintableSubline("en") === "Print them for catechism class or home.", "EN printables subline");
assert(saintPrintableSubline("es") === "Imprímelas para el catecismo o la casa.", "ES printables subline");
assert(
  saintPrintablePreviewAlt("en", francisSaint, "coloring") === "Saint Francis of Assisi coloring page preview",
  "EN coloring alt text",
);

const published = [
  sheet({ slug: "st-francis-of-assisi-ref", category: "saints", resource_type: "reference", title_en: "St. Francis of Assisi" }),
  sheet({ slug: "st-francis-of-assisi-coloring-wks", category: "saints", title_en: "St. Francis of Assisi Coloring Sheet" }),
  sheet({
    slug: "st-francis-of-assisi-storybook-wks",
    category: "saints",
    title_en: "The Story of St. Francis of Assisi Fold-and-Color Saint Book",
  }),
  sheet({
    slug: "sts-francisco-and-jacinta-marto-ref",
    category: "saints",
    resource_type: "reference",
    title_en: "Sts. Francisco and Jacinta Marto",
  }),
  sheet({
    slug: "st-rita-of-cascia-coloring-wks",
    category: "saints",
    title_en: "St. Rita of Cascia Coloring Sheet",
    status: "draft",
  }),
  sheet({
    slug: "st-joseph-stand-up-wks",
    category: "saints",
    title_en: "St. Joseph the Carpenter Stand-Up Craft",
    title_es: "Manualidad: San José el carpintero",
  }),
];

const francisLinks = publishedPrintableLinksForSaint(francisSaint, "en", published);
assert(francisLinks, "Francis should have published printable links");
assert(
  francisLinks.links.map((item) => item.slug).join(",") ===
    "st-francis-of-assisi-ref,st-francis-of-assisi-coloring-wks,st-francis-of-assisi-storybook-wks",
  `Francis links should stay on the Assisi stem, got ${francisLinks.links.map((item) => item.slug).join(",")}`,
);
assert(francisLinks.links[0]?.label === "Learn About It", "EN reference label");
assert(francisLinks.links[1]?.label === "Coloring Page", "EN coloring label");
assert(francisLinks.links[2]?.label === "Fold-and-Color Saint Book", "EN storybook label");
assert(francisLinks.links[0]?.href === "/printables/saints/st-francis-of-assisi-ref", "EN printable path");
assert(francisLinks.links[0]?.freeLabel === "Free PDF", "EN free PDF line");
assert(francisLinks.subline === "Print them for catechism class or home.", "EN block subline");
assert(
  saintPrintablePreviewPath(
    sheet({ slug: "st-francis-of-assisi-ref", category: "saints", title_en: "St. Francis of Assisi" }),
    "en",
  ) === "sheet/en-color.png",
  "preview path prefers the stored Supabase color preview",
);
assert(
  saintPrintablePreviewPath(
    sheet({
      slug: "st-francis-of-assisi-coloring-wks",
      category: "saints",
      title_en: "St. Francis of Assisi Coloring Sheet",
      en_color_preview_path: null,
    }),
    "en",
  ) === "st-francis-of-assisi-coloring-wks/st-francis-of-assisi-coloring-wks-en-color.png",
  "preview path falls back to the public bucket naming pattern",
);

const francisEs = publishedPrintableLinksForSaint(francisSaint, "es", published);
assert(francisEs?.links[0]?.label === "Para aprender", "ES reference label");
assert(francisEs?.links[1]?.label === "Para colorear", "ES coloring label");
assert(francisEs?.links[2]?.label === "Librito para doblar y colorear", "ES storybook label");
assert(francisEs?.links[0]?.href === "/es/imprimibles/santos/st-francis-of-assisi-ref", "ES printable path");
assert(francisEs?.links[0]?.freeLabel === "PDF gratis", "ES free PDF line");
assert(francisEs?.subline === "Imprímelas para el catecismo o la casa.", "ES block subline");
assert(
  !francisEs?.links.some((item) => item.slug.includes("francisco-and-jacinta")),
  "Francis story page must not link Fátima sheets",
);

const ritaLinks = publishedPrintableLinksForSaint(ritaSaint, "es", published);
assert(ritaLinks === null, "draft Rita sheets must stay unpublished");

const pioBlock = saintWorksheetBlockForSaint(pioSaint, "en", published);
assert(pioBlock.links.length === 0, "Padre Pio has no published sheets in this fixture");
assert(pioBlock.fallback?.href === "/printables/saints", "saints without sheets fall back to the saints category");
assert(pioBlock.heading === "Free worksheets for this saint", "fallback keeps the saint worksheet heading");

const josephLinks = publishedPrintableLinksForSaint(josephSaint, "en", published);
assert(josephLinks?.links[0]?.slug === "st-joseph-stand-up-wks", "Joseph stand-up sheet matches the Joseph story");
assert(josephLinks?.links[0]?.label === "St. Joseph the Carpenter Stand-Up Craft", "stand-up uses the visitor title");

const backEn = saintStoryBackLinkForPrintable("st-francis-of-assisi-ref", "en");
const backEs = saintStoryBackLinkForPrintable("st-francis-of-assisi-coloring-wks", "es");
assert(backEn?.href === "/catholic-saint-stories/saints/francis-of-assisi", "EN back-link path");
assert(backEn?.label === "Read St. Francis of Assisi's life", "EN back-link label");
assert(backEs?.href === "/catholic-saint-stories/santos/san-francisco-de-asis", "ES back-link path");
assert(backEs?.label === "Lee la vida de San Francisco de Asís", "ES back-link label");
assert(
  saintStoryBackLinkForPrintable("st-juan-diego-ref", "en")?.href === "/catholic-saint-stories/saints/juan-diego",
  "Juan Diego printable links back to the saint profile",
);
assert(
  saintStoryBackLinkForPrintable("st-juan-diego-ref", "es")?.label === "Lee la vida de San Juan Diego",
  "Spanish Juan Diego printable links back to the saint profile",
);
assert(
  saintStoryBackLinkForPrintable("st-joseph-stand-up-wks", "en")?.href === "/catholic-saint-stories/saints/joseph",
  "Joseph stand-up printable should link to the Joseph story page",
);
assert(saintStoryBackLinkForPrintable("sts-francisco-and-jacinta-marto-ref", "en") === null, "Fátima printables have no story page yet");
assert(
  saintStoryBackLinkForPrintable("st-francis-of-assisi-ref", "en")?.href !==
    saintStoryBackLinkForPrintable("sts-francisco-and-jacinta-marto-ref", "en")?.href,
  "Assisi and Fátima back-links must not collide",
);

assert(expectedPrintableSlug("st-francis-of-assisi", "reference") === "st-francis-of-assisi-ref", "reference slug");
assert(expectedPrintableSlug("st-rita-of-cascia", "coloring") === "st-rita-of-cascia-coloring-wks", "coloring slug");
assert(expectedPrintableSlug("st-anthony-of-padua", "storybook") === "st-anthony-of-padua-storybook-wks", "storybook slug");

console.log("saint printable link checks passed");

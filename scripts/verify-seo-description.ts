import { quotesBalanced, twoSentenceDescription } from "../lib/sheetCopy";
import {
  SEO_DESCRIPTION_MAX,
  fitSeoDescription,
  printableSeoDescription,
  truncateSeoDescription,
} from "../lib/printableSeoTemplates";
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

const stationsEs =
  "Una manualidad de Cuaresma de dos ruedas para Grados 5–6, que los niños recortan y unen con un broche de latón para rezar las 14 estaciones tradicionales del Vía Crucis. La rueda de abajo trae el nombre de cada estación y una ilustración, y la rueda de arriba tiene una ventana para ver una estación a la vez y la oración “Te adoramos, oh Cristo, y te bendecimos, Que por tu santa cruz redimiste al mundo.” Incluye una página aparte para el catequista.";

const truncatedStations = truncateSeoDescription(stationsEs);
assert(truncatedStations.length <= SEO_DESCRIPTION_MAX, `Stations ES truncation exceeded max: ${truncatedStations}`);
assert(quotesBalanced(truncatedStations), `Stations ES truncation left an unbalanced quote: ${truncatedStations}`);
assert(
  truncatedStations ===
    "Una manualidad de Cuaresma de dos ruedas para Grados 5–6, que los niños recortan y unen con un broche de latón para rezar las 14 estaciones tradicionales",
  `Stations ES should cut at a word boundary, got ${truncatedStations}`,
);
assert(!truncatedStations.includes("“"), "Stations ES meta cut should not open a quote it cannot close");

const quoted =
  'Students pray “We adore you, O Christ, and we praise you. Because by your holy cross, you have redeemed the world.” Then they turn the wheel for the next station and keep the quotation intact for class.';
const twoQuoted = twoSentenceDescription(quoted);
assert(quotesBalanced(twoQuoted), `two-sentence copy left an unbalanced quote: ${twoQuoted}`);
assert(twoQuoted.includes("redeemed the world.”"), "two-sentence copy must keep the closing curly quote");

const guillemets =
  "Los niños leen «Alabado seas, mi Señor, con todas tus criaturas. Amén.» y después colorean el retrato del santo con cuidado en clase.";
assert(quotesBalanced(twoSentenceDescription(guillemets)), "guillemet quotes must stay balanced in two-sentence copy");
assert(
  twoSentenceDescription(guillemets).includes("Amén.»"),
  "a period inside guillemets must not end the sentence",
);

const longSentence =
  "A portrait coloring sheet for Grades 5-6 showing St. Francis of Assisi in his brown Franciscan habit with a hood and a white knotted cord, with a halo, a small bird on his outstretched hand, a lamb resting beside his feet, an olive branch, and a stone archway behind him.";
const wordCut = truncateSeoDescription(longSentence);
assert(wordCut.length <= SEO_DESCRIPTION_MAX, `word-boundary cut exceeded max: ${wordCut.length}`);
assert(!/\s$/.test(wordCut), "word-boundary cut should not end with a space");
assert(longSentence.startsWith(wordCut), `word-boundary cut must stay inside the source: ${wordCut}`);
assert(wordCut.split(" ").every((word) => longSentence.includes(word)), "word-boundary cut must not split a word");

const sentenceFit = truncateSeoDescription(
  "A two-wheel Lent craft for Grades 5–6 that students cut out and join with a brass fastener to pray the 14 traditional Stations of the Cross. The bottom wheel shows each station.",
);
assert(
  sentenceFit ===
    "A two-wheel Lent craft for Grades 5–6 that students cut out and join with a brass fastener to pray the 14 traditional Stations of the Cross.",
  `should keep the first complete sentence, got ${sentenceFit}`,
);

const francis = sheet({
  slug: "st-francis-of-assisi-coloring-wks",
  category: "saints",
  title_en: "St. Francis of Assisi Coloring Sheet",
  title_es: "Hoja para colorear: San Francisco de Asís",
  description_en:
    "A portrait coloring sheet for Grades 5–6 showing St. Francis of Assisi with a bird and a lamb. Below the portrait is his title as patron of ecology.",
  description_es:
    "Una hoja para colorear de San Francisco de Asís. Debajo del retrato aparece su título de patrono de la ecología.",
});
const francisContent = getPrintableSeoContent(francis, "en");
assert(
  francisContent.summary.includes("patron of ecology"),
  `Francis summary should follow uploaded details, got ${francisContent.summary}`,
);
assert(
  !francisContent.summary.includes("A coloring page of St. Francis of Assisi with a bird and a lamb"),
  "Francis summary must not use the hardcoded catalog fallback",
);
assert(
  printableSeoDescription(francis, "en").includes("patron of ecology") ||
    printableSeoDescription(francis, "en").startsWith("A portrait coloring sheet"),
  `Francis SEO description should follow uploaded details, got ${printableSeoDescription(francis, "en")}`,
);
assert(
  getPrintableSeoContent(francis, "es").summary.includes("patrono de la ecología"),
  "Francis ES summary should follow the uploaded Spanish details",
);

const fitted = fitSeoDescription(stationsEs, "Hoja católica gratis para el catecismo y el hogar.");
assert(quotesBalanced(fitted), "fitSeoDescription must keep quotes balanced");
assert(fitted.length <= SEO_DESCRIPTION_MAX, "fitSeoDescription must stay within the max");

console.log("seo description checks passed");

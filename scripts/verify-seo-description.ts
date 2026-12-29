import { quotesBalanced, twoSentenceDescription } from "../lib/sheetCopy";
import {
  SEO_DESCRIPTION_MAX,
  SEO_DESCRIPTION_MIN,
  buildFactSeoDescription,
  isShippableSeoDescription,
  printableSeoDescription,
  takeCompleteSeoSentences,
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

assert(
  takeCompleteSeoSentences(stationsEs) === "",
  "a first sentence longer than 155 characters must not be chopped",
);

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

const sentenceFit = takeCompleteSeoSentences(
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
    "A portrait coloring sheet for Grades 5–6 showing St. Francis of Assisi in his brown Franciscan habit with a hood and a white knotted cord, with a halo, a small bird on his outstretched hand, a lamb resting beside his feet, an olive branch, and a stone archway behind him. Below the portrait is his line “Praised be You, my Lord, with all Your creatures.” from the Canticle of the Creatures (1225), his feast day of October 4, his title as patron of ecology, and the prayer “St. Francis of Assisi, pray for us.” Includes Color and Black & White printable versions.",
  description_es:
    "Una hoja para colorear para Grados 5–6 con el retrato de San Francisco de Asís con su hábito franciscano marrón, capucha y cordón blanco con nudos, con una aureola, un pajarito en su mano extendida, un corderito descansando junto a sus pies, una rama de olivo y un arco de piedra detrás de él. Debajo del retrato aparecen su frase «Alabado seas, mi Señor, con todas tus criaturas» del Cántico de las criaturas (1225), su fiesta del 4 de octubre, su título de patrono de la ecología, y la oración «San Francisco de Asís, ruega por nosotros». Incluye versiones imprimibles a color y en blanco y negro.",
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
const francisMeta = printableSeoDescription(francis, "en");
assert(isShippableSeoDescription(francisMeta), `Francis EN meta is not shippable: ${francisMeta}`);
assert(francisMeta.includes("patron of ecology"), `Francis EN meta should mention ecology, got ${francisMeta}`);
assert(!francisMeta.includes("with a halo, a"), "Francis EN meta must not chop the long uploaded sentence");
const francisMetaEs = printableSeoDescription(francis, "es");
assert(isShippableSeoDescription(francisMetaEs), `Francis ES meta is not shippable: ${francisMetaEs}`);
assert(francisMetaEs.includes("patrono de la ecología"), `Francis ES meta should mention ecology, got ${francisMetaEs}`);
assert(!/Los niños |Children (pray|learn|color|fold)/.test(`${francisMeta} ${francisMetaEs}`), "Francis meta must not use activity filler");

const francisRef = sheet({
  slug: "st-francis-of-assisi-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. Francis of Assisi",
  title_es: "San Francisco de Asís",
  description_en:
    "A Saint Sheet for Grades 5–6 about St. Francis of Assisi, patron of Italy and ecology, with his portrait in the brown Franciscan habit, holding a small bird beside a crucifix. Students learn how the son of a wealthy cloth merchant gave up his riches.",
  description_es:
    "Una hoja de santo para Grados 5–6 sobre San Francisco de Asís, patrono de Italia y de la ecología, con su retrato con el hábito franciscano marrón, sosteniendo un pajarito junto a un crucifijo. Los niños aprenden cómo el hijo de un rico comerciante de telas renunció a sus riquezas.",
});
assert(
  printableSeoDescription(francisRef, "es") ===
    "San Francisco de Asís, hoja de santo para Grados 5–6, patrono de Italia y de la ecología. Gratis para el catecismo y el hogar.",
  `Francis ES ref meta should use the catechism-and-home closing, got ${printableSeoDescription(francisRef, "es")}`,
);
assert(
  !/Los niños aprenden|Children learn|Children pray/.test(
    `${printableSeoDescription(francisRef, "en")} ${printableSeoDescription(francisRef, "es")}`,
  ),
  "Francis ref meta must not use activity filler",
);
assert(
  getPrintableSeoContent(francis, "es").summary.includes("patrono de la ecología"),
  "Francis ES summary should follow the uploaded Spanish details",
);

const stations = sheet({
  slug: "stations-of-the-cross-spinner-wks",
  category: "lent-easter",
  title_en: "Stations of the Cross Spinner",
  title_es: "Rueda del Vía Crucis",
  description_en:
    "A two-wheel Lent craft for Grades 5–6 that students cut out and join with a brass fastener to pray the 14 traditional Stations of the Cross. The bottom wheel shows each station’s name.",
  description_es: stationsEs,
});
const stationsMetaEs = printableSeoDescription(stations, "es");
assert(isShippableSeoDescription(stationsMetaEs), `Stations ES meta is not shippable: ${stationsMetaEs}`);
assert(!stationsMetaEs.includes("estaciones tradicionales") || stationsMetaEs.endsWith("."), "Stations ES meta must not end mid-phrase");
assert(quotesBalanced(stationsMetaEs), "Stations ES meta must keep quotes balanced");

const facts = buildFactSeoDescription(francis, "en", francis.description_en || "");
assert(facts.length >= SEO_DESCRIPTION_MIN && facts.length <= SEO_DESCRIPTION_MAX, `fact description length ${facts.length}`);

console.log("seo description checks passed");

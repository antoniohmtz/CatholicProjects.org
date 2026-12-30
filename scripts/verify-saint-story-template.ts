import { createElement } from "react";
import { existsSync, statSync } from "fs";
import { join } from "path";
import { renderToStaticMarkup } from "react-dom/server";
import { SAINTS } from "../app/catholic-saint-stories/_lib/saints";
import {
  loadAllSaints,
  loadSaint,
  loadSaintRecord,
  resetSaintLoaderCache,
  saintsSortedByFeast,
  saintsSortedByName,
} from "../app/catholic-saint-stories/_lib/saintStoryLoader";
import { parseSaintStoryFields, reelForLang, SAINT_STORY_JSON_SCHEMA } from "../app/catholic-saint-stories/_lib/saintStorySchema";
import { saintTemplateDemoRecord } from "../app/catholic-saint-stories/_lib/saintTemplateDemo";
import { saintStoryView, emptyOptionalMarkup } from "../app/catholic-saint-stories/_lib/saintStoryView";
import { SaintOptionalSections } from "../app/catholic-saint-stories/_components/SaintOptionalSections";
import { buildSaintJsonLd } from "../app/catholic-saint-stories/_lib/saintSeo";
import { calendarHasFeastData, saintsWithFeastDates, upcomingSaints } from "../app/catholic-saint-stories/_lib/saintCalendar";
import content from "../app/catholic-saint-stories/_lib/saintPagesContent.json";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

resetSaintLoaderCache();
const loaded = loadAllSaints();
assert(loaded.length === SAINTS.length, `loader should keep all ${SAINTS.length} saints, got ${loaded.length}`);
assert(loaded.length === 44, `expected 44 saints, got ${loaded.length}`);
assert(content.length === 44, "verified content must cover 44 saints");

for (const saint of SAINTS) {
  const live = loadSaint(saint.slug);
  const row = content.find((item) => item.slug_en === saint.slug);
  assert(live, `loader missed ${saint.slug}`);
  assert(row, `content missed ${saint.slug}`);
  if (saint.slug !== "francis-of-assisi") {
    assert(live.en.bio.join("\n") === saint.en.bio.join("\n"), `${saint.slug} English bio must stay unchanged`);
    assert(live.es.bio.join("\n") === saint.es.bio.join("\n"), `${saint.slug} Spanish bio must stay unchanged`);
  }
  assert(live.answer_en === row.answer_en, `${saint.slug} answer_en must match verified data`);
  assert(live.answer_es === row.answer_es, `${saint.slug} answer_es must match verified data`);
  assert(live.title_en === row.title_en, `${saint.slug} title_en must match verified data`);
  const view = saintStoryView(live, "en");
  assert(view.answer === row.answer_en, `${saint.slug} renders the verified answer`);
  assert(view.showQuickFacts && view.showFaq && view.showKids, `${saint.slug} verified sections must render`);
  if (row.quote) {
    assert(view.quoteText === row.quote.text_en, `${saint.slug} quote text must match`);
    assert(view.quoteLabel === row.quote.label_en, `${saint.slug} quote label must match`);
  }
}

const francis = loadSaint("francis-of-assisi")!;
assert(francis.en.bio.some((line) => line.includes("Go, Francis, and repair my Church in ruins.")), "Francis English story uses the approved line");
assert(francis.en.bio.some((line) => line.includes("ruined chapel of San Damiano")), "Francis English life uses San Damiano");
assert(francis.es.bio.some((line) => line.includes("capilla en ruinas de San Damiano")), "Francis Spanish life uses San Damiano");
assert(!francis.en.bio.join(" ").includes("Saint Damian"), "Francis English life does not call the chapel Saint Damian");
assert(!francis.es.bio.join(" ").includes("San Damián"), "Francis Spanish life does not call the chapel San Damián");
const francisFacts = saintStoryView(francis, "en").facts.find((fact) => fact.key === "patron_of");
assert(francisFacts && "lines" in francisFacts && francisFacts.lines?.includes("Those who promote ecology: declared by Pope John Paul II on November 29, 1979 (Inter sanctos)"), "Francis patronage pairs ecology with its own note");
assert(francisFacts && "lines" in francisFacts && francisFacts.lines?.includes("Italy: declared by Pope Pius XII on June 18, 1939, together with St. Catherine of Siena"), "Francis patronage pairs Italy with its own note");
assert(francisFacts && "lines" in francisFacts && francisFacts.lines?.includes("Animals: popular devotion"), "Francis patronage pairs animals with its own note");
const francisFactsEs = saintStoryView(francis, "es").facts.find((fact) => fact.key === "patron_of");
assert(francisFactsEs && "lines" in francisFactsEs && francisFactsEs.lines?.includes("Italia: declarado por el papa Pío XII el 18 de junio de 1939, junto con Santa Catalina de Siena"), "Francis Spanish patronage pairs Italy with its own note");
assert(saintStoryView(loadSaint("pier-giorgio-frassati")!, "en").facts.find((fact) => fact.key === "patron_of" && "lines" in fact)?.lines?.includes("Young adults"), "patronage without a note stays on its own");
assert(francis.es.bio.some((line) => line.includes("«Ve, Francisco, y repara mi Iglesia en ruinas»")), "Francis Spanish story uses the approved line");
assert(francis.quote_en === "Go, Francis, and repair my Church in ruins.", "Francis quote field stays the Benedict XVI wording");
assert(!francis.en.bio.join(" ").includes("repair my house"), "old San Damiano wording must be gone from the English story");

const guadalupe = loadSaint("our-lady-of-guadalupe")!;
const guadalupeView = saintStoryView(guadalupe, "en");
assert(guadalupeView.quoteLabel === "Words of Mary, from tradition", "Guadalupe quote label");
assert(saintStoryView(guadalupe, "es").quoteLabel === "Palabras de María, según la tradición", "Guadalupe Spanish quote label");
assert(guadalupeView.reelCaption === "The account of the apparitions, as handed down by tradition", "Guadalupe reel caption");
const noImage = new Set([
  "carlo-acutis",
  "padre-pio",
  "therese-of-lisieux",
  "john-bosco",
  "valentine",
  "patrick",
  "benedict",
  "faustina",
  "catherine-of-siena",
  "our-lady-of-fatima",
  "joan-of-arc",
  "anne-and-joachim",
  "rose-of-lima",
  "teresa-of-calcutta",
  "martin-de-porres",
  "tarcisius",
  "juan-diego",
  "peter-and-paul",
  "kateri",
]);
for (const saint of loadAllSaints()) {
  const en = saintStoryView(saint, "en");
  const es = saintStoryView(saint, "es");
  if (noImage.has(saint.slug)) {
    assert(!en.showImage, `${saint.slug} must stay on the no-image hero`);
    assert(!es.showImage, `${saint.slug} Spanish page must stay on the no-image hero`);
    continue;
  }
  assert(en.showImage && saint.image, `${saint.slug} must use the approved self-hosted image`);
  assert(saint.image!.src === `/saints/art/${saint.slug}.jpg`, `${saint.slug} image must be self-hosted`);
  assert(!saint.image!.src.includes("wikimedia"), `${saint.slug} must not hotlink Wikimedia`);
  const file = join(process.cwd(), "public", saint.image!.src);
  assert(existsSync(file), `${saint.slug} image file is missing`);
  assert(statSync(file).size <= 360 * 1024, `${saint.slug} image must stay near 350KB`);
  assert(en.imageCredit === saint.image!.credit_en, `${saint.slug} English credit must match the approved line`);
  assert(es.imageCredit === saint.image!.credit_es, `${saint.slug} Spanish credit must match the approved line`);
}
assert(loadSaint("margaret-mary-alacoque")?.image?.credit_en?.includes("Sheila1988"), "Margaret Mary credit names the photographer");
assert(loadSaint("margaret-mary-alacoque")?.image?.credit_en?.includes("CC BY-SA 4.0"), "Margaret Mary credit names the license");
assert(loadSaint("sebastian")?.image?.credit_es?.includes("Camelia.boban"), "Sebastian Spanish credit names the photographer");
assert(loadSaint("sebastian")?.image?.license_url === "https://creativecommons.org/licenses/by-sa/3.0", "Sebastian license URL");
assert(loadSaint("margaret-mary-alacoque")?.es.name === "Santa Margarita María Alacoque", "Spanish name has no de");
assert(loadSaint("damien-of-molokai")?.en.feast === "10 May", "Damien hub feast matches the US memorial");
assert(loadSaint("damien-of-molokai")?.es.feast === "10 de mayo", "Damien Spanish feast matches the US memorial");

const frassatiEn = saintStoryView(loadSaint("pier-giorgio-frassati")!, "en");
const frassatiEs = saintStoryView(loadSaint("pier-giorgio-frassati")!, "es");
assert(!frassatiEn.showReel, "English Frassati page must not fall back to the Spanish reel");
assert(frassatiEs.showReel, "Spanish Frassati page may show the Spanish reel");
assert(!saintStoryView(loadSaint("therese-of-lisieux")!, "en").showImage, "Therese has no image");
assert(!saintStoryView(loadSaint("carlo-acutis")!, "en").showImage, "Carlo has no image");
assert(!saintStoryView(loadSaint("padre-pio")!, "en").showImage, "Padre Pio has no image");
assert(saintStoryView(loadSaint("francis-of-assisi")!, "en").showImage, "Francis uses the approved Reni image");
assert(Boolean(guadalupeView.showImage), "Guadalupe uses the approved tilma image");

assert(reelForLang(loadSaint("sebastian")!.reel, "en") === null, "flagged Sebastian English reel stays unembedded");
assert(reelForLang(loadSaint("rita-of-cascia")!.reel, "en") === null, "flagged Rita English reel stays unembedded");
assert(reelForLang(loadSaint("rita-of-cascia")!.reel, "es") !== null, "Rita Spanish reel stays embeddable");
assert(reelForLang(loadSaint("padre-pio")!.reel, "es") === null, "flagged Padre Pio Spanish reel stays unembedded");

const names = saintsSortedByName("en").map((saint) => saint.en.name);
const sorted = [...names].sort((a, b) => a.localeCompare(b, "en"));
assert(names.join("|") === sorted.join("|"), "name sort helper must stay alphabetical");
const feastOrder = saintsSortedByFeast().map((saint) => saint.slug);
assert(feastOrder[0] === "mary-mother-of-god", "hub list must start with Mary, Mother of God on January 1");
assert(feastOrder[1] === "sebastian", "hub list must follow the liturgical calendar");
assert(feastOrder.at(-1) === "lucy", "hub list must end with Saint Lucy on December 13");
assert(calendarHasFeastData(), "existing feast dates should fill the calendar");
assert(saintsWithFeastDates().length === 44, "every current saint already has a feast date");
assert(
  upcomingSaints(3, new Date(2026, 11, 29)).map((saint) => saint.slug).join("|") === "mary-mother-of-god|sebastian|agnes",
  "on December 29 the next feasts wrap to Mary, Sebastian, and Agnes",
);
assert(
  upcomingSaints(3, new Date(2026, 0, 1)).map((saint) => saint.slug).join("|") === "mary-mother-of-god|sebastian|agnes",
  "a feast today stays first among the upcoming saints",
);

let threw = false;
try {
  parseSaintStoryFields({ invented: "nope" });
} catch {
  threw = true;
}
assert(threw, "loader must reject unknown fields");

const francisHtml = renderToStaticMarkup(createElement(SaintOptionalSections, { saint: francis, lang: "en" }));
assert(francisHtml.includes('data-saint-section="quick-facts"'), "live Francis now renders quick facts");
assert(francisHtml.includes('data-saint-section="sources"'), "live Francis renders sources");
assert(saintStoryView(francis, "en").showSources, "Francis English sources section is present");
assert(saintStoryView(francis, "es").sources.some((source) => source.name_es.includes("San Francisco")), "Francis Spanish sources use Spanish names");
assert(saintStoryView(francis, "en").sources.some((source) => source.name_en.includes("(in Latin)")), "Francis English Inter sanctos keeps the Latin note from the data");
assert(!saintStoryView(francis, "es").sources.some((source) => /latín|latin/i.test(source.name_es)), "Francis Spanish Inter sanctos does not invent a language note");
assert(saintStoryView(loadSaint("therese-of-lisieux")!, "en").showSources, "Therese sources section is present");
assert(!saintStoryView(loadSaint("therese-of-lisieux")!, "en").showImage, "Therese stays without an image");
assert(francisHtml.includes("Go, Francis, and repair my Church in ruins.") || francis.quote_en === "Go, Francis, and repair my Church in ruins.", "Francis quote is present in data");

assert(saintStoryView(francis, "en").title === "Saint Francis of Assisi | Feast Day: October 4", "Francis English title uses the feast template");
assert(saintStoryView(francis, "es").title === "San Francisco de Asís | Fiesta: 4 de octubre", "Francis Spanish title uses the feast template");

const francisLd = buildSaintJsonLd("en", francis);
const francisGraph = francisLd["@graph"] as Array<Record<string, unknown>>;
const francisArticle = francisGraph.find((node) => node["@type"] === "Article");
assert(francisArticle, "Article schema required");
assert(francisArticle.headline === "Saint Francis of Assisi | Feast Day: October 4", "Article headline matches the page title");
assert(francisArticle.mainEntityOfPage === "https://www.catholicprojects.org/catholic-saint-stories/saints/francis-of-assisi", "Article mainEntityOfPage is the canonical URL");
assert(typeof francisArticle.image === "string" && String(francisArticle.image).includes("/saints/art/francis-of-assisi.jpg"), "Francis Article includes the licensed image");
assert(francisGraph.some((node) => node["@type"] === "BreadcrumbList"), "BreadcrumbList required");
assert(francisGraph.some((node) => node["@type"] === "FAQPage"), "FAQPage appears when FAQ exists");
for (const slug of ["carlo-acutis", "padre-pio", "therese-of-lisieux"]) {
  const graph = buildSaintJsonLd("en", loadSaint(slug)!)["@graph"] as Array<Record<string, unknown>>;
  const article = graph.find((node) => node["@type"] === "Article");
  assert(article && !("image" in article), `${slug} Article must omit image`);
}

const demo = loadSaintRecord(saintTemplateDemoRecord(), {
  sources: [{ name_en: "TEST SOURCE NAME EN", name_es: "TEST SOURCE NAME ES", url: "https://www.catholicprojects.org" }],
});
const demoHtml = renderToStaticMarkup(createElement(SaintOptionalSections, { saint: demo, lang: "es" }));
assert(demoHtml.includes("TEST ANSWER LINE ES"), "ES demo answer");
assert(SAINT_STORY_JSON_SCHEMA.properties.quick_facts, "JSON schema documents quick_facts");
assert(loadSaint("template-demo") === undefined, "demo fixture must stay off unless SAINT_TEMPLATE_DEMO=1");

const emptyFields = parseSaintStoryFields({});
assert(Object.keys(emptyFields).length === 0, "empty optional fields stay empty");

console.log("saint story template checks passed");

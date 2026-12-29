import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SAINTS } from "../app/catholic-saint-stories/_lib/saints";
import {
  loadAllSaints,
  loadSaint,
  loadSaintRecord,
  resetSaintLoaderCache,
  saintsSortedByName,
} from "../app/catholic-saint-stories/_lib/saintStoryLoader";
import { parseSaintStoryFields, SAINT_STORY_JSON_SCHEMA } from "../app/catholic-saint-stories/_lib/saintStorySchema";
import { saintTemplateDemoRecord } from "../app/catholic-saint-stories/_lib/saintTemplateDemo";
import { saintStoryView, emptyOptionalMarkup } from "../app/catholic-saint-stories/_lib/saintStoryView";
import { SaintOptionalSections } from "../app/catholic-saint-stories/_components/SaintOptionalSections";
import { buildSaintJsonLd } from "../app/catholic-saint-stories/_lib/saintSeo";
import { calendarHasFeastData, saintsWithFeastDates } from "../app/catholic-saint-stories/_lib/saintCalendar";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

resetSaintLoaderCache();
const loaded = loadAllSaints();
assert(loaded.length === SAINTS.length, `loader should keep all ${SAINTS.length} saints, got ${loaded.length}`);
assert(loaded.length === 20, `expected 20 saints, got ${loaded.length}`);

for (const saint of SAINTS) {
  const live = loadSaint(saint.slug);
  assert(live, `loader missed ${saint.slug}`);
  assert(live.en.bio.join("\n") === saint.en.bio.join("\n"), `${saint.slug} English bio must stay unchanged`);
  assert(live.es.bio.join("\n") === saint.es.bio.join("\n"), `${saint.slug} Spanish bio must stay unchanged`);
  assert(live.en.seoTitle === saint.en.seoTitle, `${saint.slug} English title fallback must stay the current seoTitle`);
  assert(!live.quick_facts, `${saint.slug} should not invent quick facts`);
  assert(!live.faq, `${saint.slug} should not invent an FAQ`);
  assert(!live.prayer, `${saint.slug} should not invent a full prayer block`);
  const view = saintStoryView(live, "en");
  assert(!view.showQuickFacts && !view.answer && !view.showFaq && !view.showKids && !view.showReel, `${saint.slug} empty optional fields must stay hidden`);
}

const names = saintsSortedByName("en").map((saint) => saint.en.name);
const sorted = [...names].sort((a, b) => a.localeCompare(b, "en"));
assert(names.join("|") === sorted.join("|"), "hub list must be sorted by English name");

assert(calendarHasFeastData(), "existing feast dates should fill the calendar");
assert(saintsWithFeastDates().length === 20, "every current saint already has a feast date");

let threw = false;
try {
  parseSaintStoryFields({ invented: "nope" });
} catch {
  threw = true;
}
assert(threw, "loader must reject unknown fields");

threw = false;
try {
  parseSaintStoryFields({ prayer: { type: "x", text_en: "a", text_es: "b" } });
} catch {
  threw = true;
}
assert(threw, "prayer without source must fail validation");

const emptyParsed = parseSaintStoryFields({});
assert(Object.keys(emptyParsed).length === 0, "empty extras must stay empty");

const francis = loadSaint("francis-of-assisi");
assert(francis, "Francis must load");
const francisHtml = renderToStaticMarkup(createElement(SaintOptionalSections, { saint: francis, lang: "en" }));
const francisEmpty = emptyOptionalMarkup(francisHtml);
assert(!francisEmpty.hasQuickFacts && !francisEmpty.hasAnswer && !francisEmpty.hasFaq && !francisEmpty.hasKids && !francisEmpty.hasReel && !francisEmpty.hasPrayerBlock, "live Francis page must render no empty optional boxes");
assert(!francisHtml.includes("Quick facts") && !francisHtml.includes("TEST "), "live markup must not include placeholder copy");

const francisLd = buildSaintJsonLd("en", francis);
const francisGraph = francisLd["@graph"] as Array<Record<string, unknown>>;
assert(francisGraph.some((node) => node["@type"] === "Article"), "Article schema required");
assert(!francisGraph.some((node) => node["@type"] === "FAQPage"), "FAQPage must be omitted when no FAQ is present");
const article = francisGraph.find((node) => node["@type"] === "Article")!;
assert(article.datePublished && article.dateModified, "Article needs real dates");
assert(article.author && article.publisher, "Article needs author and publisher");
assert(article.inLanguage === "en", "Article inLanguage");

const demo = loadSaintRecord(saintTemplateDemoRecord(), {
  sources: [{ name_en: "TEST SOURCE NAME EN", name_es: "TEST SOURCE NAME ES", url: "https://www.catholicprojects.org" }],
});
const demoView = saintStoryView(demo, "en");
assert(demoView.showQuickFacts && demoView.answer && demoView.showFaq && demoView.showKids && demoView.showReel && demoView.showPrayerBlock, "demo fixture should fill optional sections");
const demoHtml = renderToStaticMarkup(createElement(SaintOptionalSections, { saint: demo, lang: "es" }));
assert(demoHtml.includes("TEST ANSWER LINE ES"), "ES demo answer");
assert(demoHtml.includes("TEST FAQ QUESTION ES"), "ES demo FAQ");
assert(demoHtml.includes('data-saint-section="quick-facts"'), "demo quick facts render");
const demoLd = buildSaintJsonLd("es", demo);
assert((demoLd["@graph"] as Array<Record<string, unknown>>).some((node) => node["@type"] === "FAQPage"), "FAQPage appears when FAQ exists");
assert(demo.storySources[0]?.name_es === "TEST SOURCE NAME ES", "ES source names come from data");

assert(SAINT_STORY_JSON_SCHEMA.properties.quick_facts, "JSON schema documents quick_facts");
assert(loadSaint("template-demo") === undefined, "demo fixture must stay off unless SAINT_TEMPLATE_DEMO=1");

console.log("saint story template checks passed");
console.log(JSON.stringify(SAINT_STORY_JSON_SCHEMA, null, 2));

import type { Lang } from "./seo";
import type { Saint } from "./saints";
import { SAINT_EDITORIAL, type SaintEditorial } from "./saintEditorial";
import { loadSaint, saintSourcesForPage, type LoadedSaint } from "./saintStoryLoader";
import {
  reelForLang,
  saintAnswer,
  saintFaqForLang,
  saintKidsSummary,
  saintPrayerText,
  saintQuoteLabel,
  saintTitleOverride,
  saintImageCredit,
  saintImageObjectPosition,
  visibleQuickFacts,
  youtubeIdFromUrl,
} from "./saintStorySchema";

export function saintPageTitle(saint: Saint, lang: Lang) {
  return saintTitleOverride(saint, lang) ?? saint[lang].seoTitle;
}

function editorialFor(saint: Saint, lang: Lang): SaintEditorial {
  const existing = SAINT_EDITORIAL[saint.slug];
  if (existing) return existing;
  const copy = saint[lang];
  return {
    categories: [],
    monogram: copy.name.slice(0, 1),
    feastMonth: 1,
    feastDay: 1,
    search: [],
    en: {
      lived: saint.en.feast,
      hook: saint.en.summary,
      beats: saint.en.bio.map((body, index) => ({ heading: `TEST SECTION ${index + 1} EN`, body })),
      whyToday: saint.en.summary,
    },
    es: {
      lived: saint.es.feast,
      hook: saint.es.summary,
      beats: saint.es.bio.map((body, index) => ({ heading: `TEST SECTION ${index + 1} ES`, body })),
      whyToday: saint.es.summary,
    },
  };
}

export function saintStoryView(saint: LoadedSaint | Saint, lang: Lang) {
  const copy = saint[lang];
  const editorial = editorialFor(saint, lang);
  const faq = saintFaqForLang(saint, lang);
  const facts = visibleQuickFacts(saint.quick_facts, lang);
  const prayerText = saintPrayerText(saint, lang);
  const kids = saintKidsSummary(saint, lang);
  const reel = reelForLang(saint.reel, lang);
  const reelId = reel ? youtubeIdFromUrl(reel.url) : null;
  const quoteText = lang === "es" ? saint.quote_es : saint.quote_en;
  const prayerTitle = lang === "es" ? saint.prayer?.title_es : saint.prayer?.title_en;
  const sources = saintSourcesForPage(saint);
  const prayerSource = saint.prayer?.source
    ? sources.find((source) => source.key === saint.prayer?.source)
    : undefined;
  const related = (saint.related_saints ?? [])
    .map((slug) => loadSaint(slug))
    .filter((item): item is LoadedSaint => Boolean(item) && item.slug !== saint.slug);

  return {
    title: saintPageTitle(saint, lang),
    answer: saintAnswer(saint, lang),
    quoteLabel: saintQuoteLabel(saint, lang),
    quoteText: quoteText?.trim() || null,
    quoteSpeaker: saint.quote_speaker ?? null,
    facts,
    prayerText,
    prayerType: saint.prayer?.type ?? null,
    prayerTitle: prayerTitle ?? null,
    prayerSource: prayerSource ? (lang === "es" ? prayerSource.name_es : prayerSource.name_en) : null,
    faq,
    kids,
    reelId,
    reelCaption: reel?.caption ?? null,
    related,
    printablesOverride: saint.printables ?? [],
    scripture: saint.scripture_refs ?? [],
    catechism: saint.catechism_refs ?? [],
    image: saint.image?.src ? saint.image : null,
    imageCredit: saintImageCredit(saint.image, lang),
    imageObjectPosition: saintImageObjectPosition(saint.image),
    sources: sources.map((source) => ({
      ...source,
      url: lang === "es" ? source.url_es ?? source.url : source.url,
    })),
    showQuickFacts: facts.length > 0,
    showFaq: faq.length > 0,
    showKids: Boolean(kids),
    showReel: Boolean(reelId),
    showRelated: related.length > 0,
    showPrayerBlock: Boolean(prayerText),
    showImage: Boolean(saint.image?.src),
    showScripture: (saint.scripture_refs ?? []).length > 0,
    showCatechism: (saint.catechism_refs ?? []).length > 0,
    editorial,
    copy,
  };
}

export function emptyOptionalMarkup(html: string) {
  return {
    hasQuickFacts: html.includes('data-saint-section="quick-facts"'),
    hasAnswer: html.includes('data-saint-section="answer"'),
    hasFaq: html.includes('data-saint-section="faq"'),
    hasKids: html.includes('data-saint-section="kids"'),
    hasReel: html.includes('data-saint-section="reel"'),
    hasPrayerBlock: html.includes('data-saint-section="prayer-full"'),
    hasRelated: html.includes('data-saint-section="related"'),
    hasImage: html.includes('data-saint-section="image"'),
    hasScripture: html.includes('data-saint-section="scripture"'),
    hasCatechism: html.includes('data-saint-section="catechism"'),
  };
}

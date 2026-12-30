import type { Metadata } from "next";
import { PARENT_URL, SITE, type Lang } from "./seo";
import { SAINT_PATHS, saintPath, saintSlug, type Saint } from "./saints";
import { loadAllSaints, loadSaint, type LoadedSaint } from "./saintStoryLoader";
import { saintFaqForLang } from "./saintStorySchema";
import { saintPageTitle } from "./saintStoryView";
import { CALENDAR_PATHS, calendarHasFeastData } from "./saintCalendar";

const SITE_NAME = "Catholic Projects";

function resolveSaint(saint: Saint): LoadedSaint | Saint {
  return loadSaint(saint.slug) ?? saint;
}

export function buildSaintIndexMetadata(lang: Lang): Metadata {
  const title = lang === "en"
    ? "Lives of the Saints | Catholic Projects"
    : "Vidas de santos para niños | Catholic Projects";
  const description = lang === "en"
    ? "Short lives of the saints, with the feast day of each, in English and Spanish."
    : "Vidas de santos para niños, con el día de fiesta de cada uno, en español y en inglés.";
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${SITE}${SAINT_PATHS[lang]}`,
      languages: {
        en: `${SITE}${SAINT_PATHS.en}`,
        es: `${SITE}${SAINT_PATHS.es}`,
        "x-default": `${SITE}${SAINT_PATHS.en}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: SAINT_PATHS[lang],
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export function buildSaintCalendarMetadata(lang: Lang): Metadata {
  const title = lang === "en"
    ? "Catholic feast days by month | Catholic Projects"
    : "Santoral por mes | Catholic Projects";
  const description = lang === "en"
    ? "Lives of the saints listed by feast month and day."
    : "Vidas de los santos, ordenadas por mes y día de fiesta.";
  const indexable = calendarHasFeastData();
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: CALENDAR_PATHS[lang],
      languages: { en: CALENDAR_PATHS.en, es: CALENDAR_PATHS.es, "x-default": CALENDAR_PATHS.en },
    },
    openGraph: { type: "website", siteName: SITE_NAME, url: CALENDAR_PATHS[lang], title, description, locale: lang === "en" ? "en_US" : "es_LA" },
    twitter: { card: "summary", title, description },
    robots: { index: indexable, follow: indexable },
  };
}

export function buildSaintMetadata(lang: Lang, saint: Saint): Metadata {
  const loaded = resolveSaint(saint);
  const c = loaded[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const title = saintPageTitle(loaded, lang);
  const description = c.seoDescription;
  const image = loaded.image?.src
    ? (loaded.image.src.startsWith("http") ? loaded.image.src : `${SITE}${loaded.image.src}`)
    : undefined;
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${SITE}${saintPath(lang, saintSlug(loaded, lang))}`,
      languages: {
        en: `${SITE}${saintPath("en", loaded.slug)}`,
        es: `${SITE}${saintPath("es", loaded.slug)}`,
        "x-default": `${SITE}${saintPath("en", loaded.slug)}`,
      },
    },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      url: `${SITE}${saintPath(lang, saintSlug(loaded, lang))}`,
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
      alternateLocale: [other === "en" ? "en_US" : "es_LA"],
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: { index: true, follow: true },
  };
}

const PUBLISHER = {
  "@type": "Organization",
  name: "CatholicProjects.org",
  url: PARENT_URL,
} as const;

export function buildSaintIndexJsonLd(lang: Lang) {
  const url = `${SITE}${SAINT_PATHS[lang]}`;
  const saints = loadAllSaints();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: lang === "en" ? "Lives of the Saints" : "Vidas de santos para niños",
        description: lang === "en"
          ? "Short lives of the saints, with the feast day of each."
          : "Vidas de santos para niños, con el día de fiesta de cada uno.",
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: PUBLISHER,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "CatholicProjects.org",
        potentialAction: {
          "@type": "SearchAction",
          target: `${url}?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "CatholicProjects.org", item: PARENT_URL },
          { "@type": "ListItem", position: 2, name: lang === "en" ? "Lives of the Saints" : "Vidas de santos para niños", item: url },
        ],
      },
      {
        "@type": "ItemList",
        name: lang === "en" ? "Lives of the Saints" : "Vidas de santos para niños",
        numberOfItems: saints.length,
        itemListElement: saints.map((saint, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE}${saintPath(lang, saintSlug(saint, lang))}`,
          name: saint[lang].name,
        })),
      },
    ],
  };
}

export function buildSaintJsonLd(lang: Lang, saint: Saint) {
  const loaded = resolveSaint(saint);
  const c = loaded[lang];
  const url = `${SITE}${saintPath(lang, saintSlug(loaded, lang))}`;
  const title = saintPageTitle(loaded, lang);
  const image = loaded.image?.src
    ? (loaded.image.src.startsWith("http") ? loaded.image.src : `${SITE}${loaded.image.src}`)
    : undefined;
  const faq = saintFaqForLang(loaded, lang);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": url,
      url,
      headline: title,
      description: c.seoDescription,
      inLanguage: lang,
      mainEntityOfPage: url,
      ...(image ? { image } : {}),
      publisher: PUBLISHER,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "CatholicProjects.org", item: PARENT_URL },
        { "@type": "ListItem", position: 2, name: lang === "en" ? "Lives of the Saints" : "Vidas de santos para niños", item: `${SITE}${SAINT_PATHS[lang]}` },
        { "@type": "ListItem", position: 3, name: c.name, item: url },
      ],
    },
  ];
  if (faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      inLanguage: lang,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

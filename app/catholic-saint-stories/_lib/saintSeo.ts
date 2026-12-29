import type { Metadata } from "next";
import { BRAND, PARENT_URL, SITE, type Lang } from "./seo";
import { SAINT_PATHS, saintPath, saintSlug, type Saint } from "./saints";
import { loadAllSaints, loadSaint, type LoadedSaint } from "./saintStoryLoader";
import { saintFaqForLang } from "./saintStorySchema";
import { saintPageTitle } from "./saintStoryView";
import { CALENDAR_PATHS, calendarHasFeastData } from "./saintCalendar";

function resolveSaint(saint: Saint): LoadedSaint | Saint {
  return loadSaint(saint.slug) ?? saint;
}

export function buildSaintIndexMetadata(lang: Lang): Metadata {
  const title = lang === "en"
    ? "Catholic Saint Stories | Short Saint Videos"
    : "Historias de los Santos | Videos cortos de los santos";
  const description = lang === "en"
    ? "Short Catholic saint videos for Instagram, Facebook, TikTok, and YouTube — so more people come across the lives of the saints in their daily feed."
    : "Videos cortos de los santos para Instagram, Facebook, TikTok y YouTube — para que más gente encuentre las vidas de los santos en su día a día.";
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
      siteName: BRAND,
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
    ? "Catholic feast days by month | Catholic Saint Stories"
    : "Santoral por mes | Historias de los Santos";
  const description = lang === "en"
    ? "Catholic Saint Stories lives listed by feast month and day."
    : "Las vidas de Historias de los Santos, ordenadas por mes y día de fiesta.";
  const indexable = calendarHasFeastData();
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: CALENDAR_PATHS[lang],
      languages: { en: CALENDAR_PATHS.en, es: CALENDAR_PATHS.es, "x-default": CALENDAR_PATHS.en },
    },
    openGraph: { type: "website", siteName: BRAND, url: CALENDAR_PATHS[lang], title, description, locale: lang === "en" ? "en_US" : "es_LA" },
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
      siteName: BRAND,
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
        name: lang === "en" ? "Catholic Saint Stories" : "Historias de los Santos",
        description: lang === "en"
          ? "Short Catholic saint videos for social media, and a full index of saint lives."
          : "Videos cortos de los santos para redes sociales, y un índice completo de sus vidas.",
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: PUBLISHER,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "CatholicProjects.org", item: PARENT_URL },
          { "@type": "ListItem", position: 2, name: lang === "en" ? "Saint Stories" : "Historias de santos", item: url },
        ],
      },
      {
        "@type": "ItemList",
        name: lang === "en" ? "All saint stories" : "Todas las historias de santos",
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
        { "@type": "ListItem", position: 2, name: lang === "en" ? "Saint Stories" : "Historias de santos", item: `${SITE}${SAINT_PATHS[lang]}` },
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

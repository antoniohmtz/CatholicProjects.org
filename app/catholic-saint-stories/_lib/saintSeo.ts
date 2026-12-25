import type { Metadata } from "next";
import { BRAND, PARENT, PARENT_URL, SITE, type Lang } from "./seo";
import { SAINTS, SAINT_PATHS, saintPath, type Saint } from "./saints";

export function buildSaintIndexMetadata(lang: Lang): Metadata {
  const title = lang === "en"
    ? "Saint Stories | Catholic Saint Stories"
    : "Historias de santos | Catholic Saint Stories";
  const description = lang === "en"
    ? "Short lives of the saints, drawn from Catholic sources, with the films from Catholic Saint Stories."
    : "Vidas breves de los santos, tomadas de fuentes católicas, con las películas de Catholic Saint Stories.";
  const other: Lang = lang === "en" ? "es" : "en";
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: SAINT_PATHS[lang],
      languages: { en: SAINT_PATHS.en, es: SAINT_PATHS.es, "x-default": SAINT_PATHS.en },
    },
    openGraph: { type: "website", siteName: BRAND, url: SAINT_PATHS[lang], title, description, locale: lang === "en" ? "en_US" : "es_LA" },
    twitter: { card: "summary", title, description },
    robots: { index: true, follow: true },
  };
}

export function buildSaintMetadata(lang: Lang, saint: Saint): Metadata {
  const c = saint[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const title = `${c.name} | Catholic Saint Stories`;
  const description = c.summary;
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: saintPath(lang, saint.slug),
      languages: {
        en: saintPath("en", saint.slug),
        es: saintPath("es", saint.slug),
        "x-default": saintPath("en", saint.slug),
      },
    },
    openGraph: {
      type: "article",
      siteName: BRAND,
      url: saintPath(lang, saint.slug),
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
      alternateLocale: [other === "en" ? "en_US" : "es_LA"],
    },
    twitter: { card: "summary", title, description },
    robots: { index: true, follow: true },
  };
}

export function buildSaintIndexJsonLd(lang: Lang) {
  const url = `${SITE}${SAINT_PATHS[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: lang === "en" ? "Saint Stories" : "Historias de santos",
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@type": "Organization", name: PARENT, url: PARENT_URL },
      },
      {
        "@type": "ItemList",
        itemListElement: SAINTS.map((saint, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE}${saintPath(lang, saint.slug)}`,
          name: saint[lang].name,
        })),
      },
    ],
  };
}

export function buildSaintJsonLd(lang: Lang, saint: Saint) {
  const c = saint[lang];
  const url = `${SITE}${saintPath(lang, saint.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": url,
    url,
    headline: c.name,
    description: c.summary,
    inLanguage: lang,
    about: { "@type": "Person", name: c.name },
    publisher: { "@type": "Organization", name: BRAND, url: `${SITE}${SAINT_PATHS.en}` },
    citation: saint.sources.map((s) => s.href ?? s.name),
  };
}

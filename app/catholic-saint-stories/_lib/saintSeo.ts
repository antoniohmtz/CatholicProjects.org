import type { Metadata } from "next";
import { BRAND, PARENT, PARENT_URL, SITE, type Lang } from "./seo";
import { SAINT_PATHS, saintPath, saintSlug, type Saint } from "./saints";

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
      canonical: SAINT_PATHS[lang],
      languages: { en: SAINT_PATHS.en, es: SAINT_PATHS.es, "x-default": SAINT_PATHS.en },
    },
    openGraph: {
      type: "website",
      siteName: BRAND,
      url: SAINT_PATHS[lang],
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
      images: [{ url: `/images/saint-stories/og/hub-${lang}.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/images/saint-stories/og/hub-${lang}.jpg`] },
    robots: { index: true, follow: true },
  };
}

export function buildSaintMetadata(lang: Lang, saint: Saint): Metadata {
  const c = saint[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const title = c.seoTitle;
  const description = c.seoDescription;
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: {
      canonical: saintPath(lang, saintSlug(saint, lang)),
      languages: {
        en: saintPath("en", saint.slug),
        es: saintPath("es", saint.slug),
        "x-default": saintPath("en", saint.slug),
      },
    },
    openGraph: {
      type: "article",
      siteName: BRAND,
      url: saintPath(lang, saintSlug(saint, lang)),
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
      alternateLocale: [other === "en" ? "en_US" : "es_LA"],
      images: [{
        url: `/images/saint-stories/og/${saint.slug}-${lang}.jpg`,
        width: 1200,
        height: 630,
        alt: c.name,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/images/saint-stories/og/${saint.slug}-${lang}.jpg`],
    },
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
        name: lang === "en" ? "Catholic Saint Stories" : "Historias de los Santos",
        description: lang === "en"
          ? "Short Catholic saint videos for social media."
          : "Videos cortos de los santos para redes sociales.",
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@type": "Organization", name: PARENT, url: PARENT_URL },
      },
      {
        "@type": "ItemList",
        itemListElement: [
          { id: "f3Asd9aBMhE", en: "St. John Berchmans", es: "San Juan Berchmans" },
          { id: "pohNCoMmal0", en: "St. Stanislaus Kostka", es: "San Estanislao de Kostka" },
          { id: "5IcgeeDwpSs", en: "Saints Perpetua & Felicity", es: "Santas Perpetua y Felicidad" },
          { id: "8HtfK_rAPTc", en: "St. Gabriel of Our Lady of Sorrows", es: "San Gabriel de la Dolorosa" },
          { id: "ct-cVfDcT3Q", en: "St. Nunzio Sulprizio", es: "San Nunzio Sulprizio" },
          { id: "8hsPKzz4ptk", en: "St. Rose of Viterbo", es: "Santa Rosa de Viterbo" },
          { id: "f4M2yXgXuC8", en: "St. Roque González", es: "San Roque González" },
          { id: "T_5SurPYGFo", en: "St. Fidelis of Sigmaringen", es: "San Fiel de Sigmaringa" },
        ].map((video, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `https://www.youtube.com/watch?v=${video.id}`,
          name: lang === "es" ? video.es : video.en,
        })),
      },
    ],
  };
}

export function buildSaintJsonLd(lang: Lang, saint: Saint) {
  const c = saint[lang];
  const url = `${SITE}${saintPath(lang, saintSlug(saint, lang))}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": url,
        url,
        headline: c.seoTitle,
        description: c.seoDescription,
        inLanguage: lang,
        about: { "@type": "Person", name: c.name },
        publisher: { "@type": "Organization", name: BRAND, url: `${SITE}${SAINT_PATHS.en}` },
        citation: saint.sources.map((s) => s.href ?? s.name),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PARENT, item: PARENT_URL },
          { "@type": "ListItem", position: 2, name: lang === "en" ? "Saint Stories" : "Historias de santos", item: `${SITE}${SAINT_PATHS[lang]}` },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
    ],
  };
}

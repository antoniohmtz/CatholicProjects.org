import type { Metadata } from "next";
import {
  COLORING_COLLECTION_COPY,
  coloringCollectionAlternates,
  coloringCollectionPath,
  coloringPrintables,
} from "./coloringCollection";
import { absoluteUrl, printableDetailPath, printableHubPath } from "./publicPrintables";
import { displayResourceTitle } from "./printableKind";
import { resourceDescription, type ResourceLang, type ResourceRecord } from "./resources";
import { BRAND, SITE } from "./siteSeo";

const educationalAudience = [
  { "@type": "EducationalAudience", educationalRole: "teacher" },
  { "@type": "EducationalAudience", educationalRole: "parent" },
  {
    "@type": "PeopleAudience",
    audienceType: "Volunteer parish catechists, Directors of Religious Education, and Catholic families",
  },
];

export function buildColoringCollectionMetadata(lang: ResourceLang): Metadata {
  const copy = COLORING_COLLECTION_COPY[lang];
  const path = coloringCollectionPath(lang);
  const languages = coloringCollectionAlternates();
  return {
    metadataBase: new URL(SITE),
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: path, languages },
    openGraph: {
      type: "website",
      siteName: BRAND,
      url: path,
      title: copy.title,
      description: copy.description,
      locale: lang === "en" ? "en_US" : "es_LA",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: copy.title }],
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: ["/opengraph-image"] },
    robots: { index: true, follow: true },
  };
}

export function buildColoringCollectionJsonLd(lang: ResourceLang, printables: ResourceRecord[]) {
  const copy = COLORING_COLLECTION_COPY[lang];
  const url = absoluteUrl(coloringCollectionPath(lang));
  const items = coloringPrintables(printables);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: copy.h1,
        description: copy.description,
        inLanguage: lang,
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        audience: educationalAudience,
      },
      {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(printableDetailPath(lang, item.category, item.slug)),
          name: displayResourceTitle(item, lang),
          description: resourceDescription(item, lang),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: BRAND, item: `${SITE}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "es" ? "Hojas gratis para catecismo" : "Free Catholic Worksheets",
            item: absoluteUrl(printableHubPath(lang)),
          },
          { "@type": "ListItem", position: 3, name: copy.h1, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

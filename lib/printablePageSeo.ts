import type { Metadata } from "next";
import { getCategoryEditorial } from "./categoryEditorial";
import {
  absoluteUrl,
  categoryLabel,
  getPrintableSeoContent,
  printableCategoryPath,
  printableDetailPath,
  printableHubAlternates,
  printableHubPath,
  printableLanguageAlternates,
  printablePreviewUrls,
} from "./publicPrintables";
import {
  gradeRangeTag,
  isReferenceSheet,
  resourceDescription,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
} from "./resources";
import { BRAND, SITE, jsonLdScript } from "./siteSeo";
import { displayResourceTitle } from "./printableKind";

const educationalAudience = [
  { "@type": "EducationalAudience", educationalRole: "teacher" },
  { "@type": "EducationalAudience", educationalRole: "parent" },
  {
    "@type": "PeopleAudience",
    audienceType: "Volunteer parish catechists, Directors of Religious Education, and Catholic families",
  },
];

export function buildPrintablesHubMetadata(lang: ResourceLang): Metadata {
  const title =
    lang === "es"
      ? "Hojas católicas para imprimir y catecismo | CatholicProjects.org"
      : "Free Printable Catholic Worksheets for Catechism Class | CatholicProjects.org";
  const description =
    lang === "es"
      ? "Hojas católicas para imprimir y catecismo para niños. A color y para colorear, en español e inglés. Gratis para catequistas, parroquias y familias."
      : "Free printable Catholic worksheets for catechism class. Color Version and Coloring Page PDFs in English and Spanish. Free for catechists, parishes, and families.";
  const path = printableHubPath(lang);
  const languages = printableHubAlternates();
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      type: "website",
      siteName: BRAND,
      url: path,
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    robots: { index: true, follow: true },
  };
}

export function buildPrintablesCategoryMetadata(lang: ResourceLang, category: ResourceCategory): Metadata {
  const editorial = getCategoryEditorial(category, lang);
  const title = editorial.seoTitle;
  const description = editorial.seoDescription;
  const path = printableCategoryPath(lang, category);
  const languages = printableLanguageAlternates(category);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      type: "website",
      siteName: BRAND,
      url: path,
      title,
      description,
      locale: lang === "en" ? "en_US" : "es_LA",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    robots: { index: true, follow: true },
  };
}

export function buildPrintableDetailMetadata(lang: ResourceLang, resource: ResourceRecord): Metadata {
  const content = getPrintableSeoContent(resource, lang);
  const path = printableDetailPath(lang, resource.category, resource.slug);
  const languages = printableLanguageAlternates(resource.category, resource.slug);
  const titleName = displayResourceTitle(resource, lang);
  const imageUrl = absoluteUrl(`${path}/opengraph-image`);

  return {
    metadataBase: new URL(SITE),
    title: { absolute: content.seoTitle },
    description: content.seoDescription,
    alternates: { canonical: path, languages },
    openGraph: {
      type: "article",
      siteName: BRAND,
      url: path,
      title: content.seoTitle,
      description: content.seoDescription,
      locale: lang === "en" ? "en_US" : "es_LA",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${titleName} cover` }],
    },
    twitter: {
      card: "summary_large_image",
      title: content.seoTitle,
      description: content.seoDescription,
      images: [imageUrl],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export function buildPrintablesHubJsonLd(lang: ResourceLang, printables: ResourceRecord[]) {
  const url = absoluteUrl(printableHubPath(lang));
  const title =
    lang === "es" ? "Hojas gratis para catecismo" : "Free Catholic Worksheets";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: title,
        inLanguage: lang,
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        audience: educationalAudience,
      },
      {
        "@type": "ItemList",
        numberOfItems: printables.length,
        itemListElement: printables.map((item, index) => ({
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
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}

export function buildPrintablesCategoryJsonLd(
  lang: ResourceLang,
  category: ResourceCategory,
  printables: ResourceRecord[],
) {
  const url = absoluteUrl(printableCategoryPath(lang, category));
  const label = categoryLabel(category, lang);
  const editorial = getCategoryEditorial(category, lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: editorial.h1,
        description: editorial.seoDescription,
        inLanguage: lang,
        isAccessibleForFree: true,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        audience: educationalAudience,
      },
      {
        "@type": "ItemList",
        numberOfItems: printables.length,
        itemListElement: printables.map((item, index) => ({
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
          { "@type": "ListItem", position: 3, name: label, item: url },
        ],
      },
    ],
  };
}

function coverImageUrl(resource: ResourceRecord, lang: ResourceLang) {
  const preview = printablePreviewUrls(resource, lang).color;
  if (!preview) return "";
  return preview.startsWith("http") ? preview : absoluteUrl(preview);
}

function educationalLevelFromPage(resource: ResourceRecord, lang: ResourceLang, tags: string[]) {
  if (!resource.grade_range?.trim()) return undefined;
  const visible = tags.find((tag) => /grade|grado/i.test(tag));
  return visible || gradeRangeTag(resource.grade_range, lang);
}

export function buildPrintableDetailJsonLd(lang: ResourceLang, resource: ResourceRecord) {
  const content = getPrintableSeoContent(resource, lang);
  const path = printableDetailPath(lang, resource.category, resource.slug);
  const url = absoluteUrl(path);
  const imageUrl = coverImageUrl(resource, lang);
  const title = displayResourceTitle(resource, lang);
  const educationalLevel = educationalLevelFromPage(resource, lang, content.tags);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LearningResource", "CreativeWork"],
        "@id": url,
        name: content.h1,
        url,
        description: resourceDescription(resource, lang) || content.seoDescription,
        isAccessibleForFree: true,
        inLanguage: lang,
        learningResourceType: isReferenceSheet(resource)
          ? lang === "es"
            ? "Para aprender"
            : "Learn About It"
          : "Worksheet",
        educationalUse: "instruction",
        ...(educationalLevel ? { educationalLevel } : {}),
        audience: educationalAudience,
        image: imageUrl
          ? {
              "@type": "ImageObject",
              url: imageUrl,
              name: lang === "es" ? `Vista previa de ${title}` : `${title} preview`,
            }
          : undefined,
        publisher: { "@id": `${SITE}/#organization` },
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
          {
            "@type": "ListItem",
            position: 3,
            name: categoryLabel(resource.category, lang),
            item: absoluteUrl(printableCategoryPath(lang, resource.category)),
          },
          { "@type": "ListItem", position: 4, name: title, item: url },
        ],
      },
    ],
  };
}

export { jsonLdScript };

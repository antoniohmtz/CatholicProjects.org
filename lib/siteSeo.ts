import type { Metadata } from "next";
import { CATALOG } from "./resourcesCatalog";
import { SAINT_PATHS } from "../app/catholic-saint-stories/_lib/saints";

/* Canonical host used by sitemap XML, robots.ts, and saint-story SEO. */
export const SITE = "https://www.catholicprojects.org";
export const BRAND = "Catholic Projects";
export const ORG_NAME = "Catholic Projects";
export const ORG_ALTERNATE_NAMES = ["CatholicProjects.org", "CatholicProjects"] as const;
export const SITE_ALTERNATE_NAME = "CatholicProjects.org";
export const CONTACT = "team@catholicprojects.org";
export const LOGO = `${SITE}/brand/catholicprojects-logo.png`;
export const AUGUSTINE_PATH = "/resources/st-augustine-mini-stand-up-saint";
export const AUGUSTINE_IMAGE = `${SITE}/resources/st-augustine-mini-stand-up-saint.png`;

export const HOME_TITLE = "Catholic Projects | Free Catholic Worksheets & Lives of the Saints";
export const HOME_DESCRIPTION =
  "Free Catholic worksheets for catechism class and home, with short lives of the saints. Printable pages in English and Spanish for catechists and families.";

export const RESOURCES_TITLE = "Free Catholic CCD Worksheets for Catechists and Families | Catholic Projects";
export const RESOURCES_DESCRIPTION =
  "CatholicProjects.org offers fresh, free pages across subjects for catechists and parish leaders. English and Spanish. Free for catechists, parishes, and families.";

export const AUGUSTINE_TITLE = "St. Augustine Mini Stand-Up Saint Printable | Catholic Projects";
export const AUGUSTINE_DESCRIPTION =
  "Free printable St. Augustine stand-up saint for volunteer catechists and the home. Color, cut, fold, and stand, with a 30-second Catechist’s Companion. English and Spanish. Free account for catechists, parishes, and families.";

const HOME_LANGUAGES = { en: "/", es: "/es", "x-default": "/" } as const;
const RESOURCES_LANGUAGES = { en: "/resources", es: "/resources", "x-default": "/resources" } as const;
const AUGUSTINE_LANGUAGES = {
  en: AUGUSTINE_PATH,
  es: AUGUSTINE_PATH,
  "x-default": AUGUSTINE_PATH,
} as const;

function pageMetadata({
  title,
  description,
  path,
  languages,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  locale = "en_US",
}: {
  title: string;
  description: string;
  path: string;
  languages: Record<string, string>;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  locale?: "en_US" | "es_LA";
}): Metadata {
  return {
    metadataBase: new URL(SITE),
    title: { absolute: title },
    description,
    applicationName: BRAND,
    authors: [{ name: ORG_NAME, url: SITE }],
    creator: ORG_NAME,
    publisher: ORG_NAME,
    category: "religion",
    alternates: { canonical: path, languages },
    openGraph: {
      type: "website",
      siteName: BRAND,
      url: path,
      title,
      description,
      locale,
      alternateLocale: [locale === "en_US" ? "es_LA" : "en_US"],
      images: [{ url: image, width: imageWidth, height: imageHeight, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
  };
}

export const homeMetadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  languages: HOME_LANGUAGES,
  image: "/opengraph-image",
  imageAlt: "CatholicProjects.org — free Catholic printables and lives of the saints",
  imageWidth: 1200,
  imageHeight: 630,
});

export const HOME_TITLE_ES = "Catholic Projects | Hojas de catecismo gratis para imprimir";
export const HOME_DESCRIPTION_ES =
  "Hojas católicas para catecismo e imprimir, con vidas breves de los santos. Páginas en español e inglés para catequistas y familias.";

export const homeEsMetadata = pageMetadata({
  title: HOME_TITLE_ES,
  description: HOME_DESCRIPTION_ES,
  path: "/es",
  languages: HOME_LANGUAGES,
  image: "/opengraph-image",
  imageAlt: "CatholicProjects.org — materiales católicos gratuitos y vidas de los santos",
  imageWidth: 1200,
  imageHeight: 630,
  locale: "es_LA",
});

export const resourcesMetadata = pageMetadata({
  title: RESOURCES_TITLE,
  description: RESOURCES_DESCRIPTION,
  path: "/resources",
  languages: RESOURCES_LANGUAGES,
  image: "/resources/opengraph-image",
  imageAlt: "Free Catholic CCD worksheets for catechists and families from CatholicProjects.org",
  imageWidth: 1200,
  imageHeight: 630,
});

export const augustineMetadata = pageMetadata({
  title: AUGUSTINE_TITLE,
  description: AUGUSTINE_DESCRIPTION,
  path: AUGUSTINE_PATH,
  languages: AUGUSTINE_LANGUAGES,
  image: "/resources/st-augustine-mini-stand-up-saint.png",
  imageAlt: "St. Augustine Mini Stand-Up Saint printable sheet",
  imageWidth: 1346,
  imageHeight: 1726,
});

const educationalAudience = [
  { "@type": "EducationalAudience", educationalRole: "teacher" },
  { "@type": "EducationalAudience", educationalRole: "parent" },
  {
    "@type": "PeopleAudience",
    audienceType: "Volunteer parish catechists, parish leaders, and Catholic families",
  },
];

function learningResource({
  name,
  url,
  description,
  educationalLevel,
  learningResourceType,
}: {
  name: string;
  url: string;
  description: string;
  educationalLevel: string;
  learningResourceType: string;
}) {
  return {
    "@type": "LearningResource",
    name,
    url,
    description,
    isAccessibleForFree: true,
    inLanguage: ["en", "es"],
    educationalLevel,
    learningResourceType,
    educationalUse: "instruction",
    audience: educationalAudience,
    publisher: { "@id": `${SITE}/#organization` },
  };
}

export const ORGANIZATION_SAME_AS = [
  "https://www.facebook.com/profile.php?id=61592672761916",
  "https://www.instagram.com/catholicsaintstories",
  "https://www.youtube.com/@catholicsaintstories2",
  "https://www.tiktok.com/@catholicsaintstories2",
] as const;

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildHomeJsonLd(lang: "en" | "es" = "en") {
  const isEs = lang === "es";
  const pageUrl = isEs ? `${SITE}/es` : `${SITE}/`;
  const title = isEs ? HOME_TITLE_ES : HOME_TITLE;
  const description = isEs ? HOME_DESCRIPTION_ES : HOME_DESCRIPTION;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE}/#organization`,
        name: ORG_NAME,
        alternateName: [...ORG_ALTERNATE_NAMES],
        url: SITE,
        logo: { "@type": "ImageObject", url: LOGO },
        email: CONTACT,
        description: HOME_DESCRIPTION,
        sameAs: [...ORGANIZATION_SAME_AS],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: BRAND,
        alternateName: SITE_ALTERNATE_NAME,
        url: SITE,
        publisher: { "@id": `${SITE}/#organization` },
        description: HOME_DESCRIPTION,
        inLanguage: ["en", "es"],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#organization` },
        inLanguage: lang,
        audience: educationalAudience,
        isAccessibleForFree: true,
      },
      {
        "@type": "ItemList",
        "@id": `${SITE}/#faith-formation-resources`,
        name: "Free Catholic CCD printables and lives of the saints",
        description:
          "Fresh, free resources across subjects for catechists and parish leaders, and short lives of the saints.",
        numberOfItems: CATALOG.length + 2,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: learningResource({
              name: "Free Catholic CCD worksheets",
              url: `${SITE}/resources`,
              description: RESOURCES_DESCRIPTION,
              educationalLevel: "Grades K–8",
              learningResourceType: "Worksheet",
            }),
          },
          {
            "@type": "ListItem",
            position: 2,
            item: learningResource({
              name: "Lives of the Saints",
              url: `${SITE}${SAINT_PATHS.en}`,
              description: "Short lives of the saints, with the feast day of each, in English and Spanish.",
              educationalLevel: "All ages",
              learningResourceType: "Saint life",
            }),
          },
          ...CATALOG.map((item, index) => ({
            "@type": "ListItem",
            position: index + 3,
            item: learningResource({
              name: item.title.en,
              url: `${SITE}${item.href.en}`,
              description: item.summary.en,
              educationalLevel: item.grades.includes("g68") && item.grades.includes("k2")
                ? "Grades K–8"
                : item.grades.map((grade) => (grade === "k2" ? "K–2" : grade === "g35" ? "3–5" : "6–8")).join(", "),
              learningResourceType: item.kind === "printable" ? "Worksheet" : "Saint story",
            }),
          })),
        ],
      },
    ],
  };
}

export function buildResourcesJsonLd() {
  const url = `${SITE}/resources`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: RESOURCES_TITLE,
        description: RESOURCES_DESCRIPTION,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: { "@id": `${SITE}/#organization` },
        inLanguage: ["en", "es"],
        isAccessibleForFree: true,
        audience: educationalAudience,
        educationalLevel: "Grades K–8",
      },
      {
        "@type": "ItemList",
        name: "Free Catholic CCD worksheets",
        numberOfItems: CATALOG.length,
        itemListElement: CATALOG.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: learningResource({
            name: item.title.en,
            url: `${SITE}${item.href.en}`,
            description: item.summary.en,
            educationalLevel: item.grades.map((grade) => (grade === "k2" ? "K–2" : grade === "g35" ? "3–5" : "6–8")).join(", "),
            learningResourceType: item.kind === "printable" ? "Worksheet" : "Saint story",
          }),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: BRAND, item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Free CCD worksheets", item: url },
        ],
      },
    ],
  };
}

export function buildAugustineJsonLd() {
  const url = `${SITE}${AUGUSTINE_PATH}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...learningResource({
          name: "St. Augustine Mini Stand-Up Saint",
          url,
          description: AUGUSTINE_DESCRIPTION,
          educationalLevel: "Grades 1–5",
          learningResourceType: "Worksheet",
        }),
        "@id": url,
        image: AUGUSTINE_IMAGE,
        timeRequired: "PT20M",
        teaches: "The life of Saint Augustine and the restlessness of the heart for God",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: BRAND, item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Free CCD worksheets", item: `${SITE}/resources` },
          { "@type": "ListItem", position: 3, name: "St. Augustine Mini Stand-Up Saint", item: url },
        ],
      },
    ],
  };
}

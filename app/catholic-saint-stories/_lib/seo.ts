import type { Metadata } from "next";

/* Catholic Saint Stories SEO source of truth.
   Shared by both language routes, the OG images, sitemap, and robots. */

export type Lang = "en" | "es";

export const SITE = "https://www.catholicprojects.org";
export const PATHS = {
  en: "/catholic-saint-stories/support",
  es: "/catholic-saint-stories/apoyo",
} as const;

export const BRAND = "Catholic Saint Stories";
export const PARENT = "CatholicProjects";
export const PARENT_URL = "https://www.catholicprojects.org";
export const LOGO = `${SITE}/brand/catholicprojects-logo.png`;
export const CONTACT = "team@catholicprojects.org";

export const SOCIAL = {
  instagram: "https://www.instagram.com/catholicsaintstories/",
  facebook: "https://www.facebook.com/profile.php?id=61592672761916",
  tiktok: "https://www.tiktok.com/@catholicsaintstories2",
  youtube: "https://www.youtube.com/@catholicsaintstories2",
};

export const FAQ = {
  en: [
    {
      q: "What is Catholic Saint Stories?",
      a: "Short films about the lives of the saints, shared free on Instagram, Facebook, TikTok, and YouTube, in English and Spanish, so a young person can meet a real life given to Christ.",
    },
    {
      q: "Why do you need support?",
      a: "The films are paid for out of pocket by an independent Catholic creator. There is no parish, diocese, or foundation behind this work. Viewer support is what keeps it going.",
    },
    {
      q: "How does a gift help?",
      a: "It keeps short saint stories reaching young people on social media, in English and Spanish, and it keeps every story free to watch and share.",
    },
    {
      q: "Are gifts tax-deductible?",
      a: "No. CatholicProjects is not a 501(c)(3) organization, and contributions are not tax-deductible.",
    },
    {
      q: "Can I cancel monthly support?",
      a: "Yes. Monthly gifts renew until you cancel. You can cancel anytime. One-time gifts are charged once.",
    },
    {
      q: "Do the films stay free?",
      a: "Yes. Every film is free to watch, and it will stay that way.",
    },
  ],
  es: [
    {
      q: "¿Qué es Catholic Saint Stories?",
      a: "Películas breves sobre las vidas de los santos, compartidas gratis en Instagram, Facebook, TikTok y YouTube, en español y en inglés, para que un joven encuentre una vida real entregada a Cristo.",
    },
    {
      q: "¿Por qué necesitan apoyo?",
      a: "Las películas las paga de su bolsillo un creador católico independiente. No hay parroquia, diócesis ni fundación detrás. El apoyo de quienes miran es lo que permite seguir.",
    },
    {
      q: "¿En qué ayuda un aporte?",
      a: "Mantiene las historias breves de los santos llegando a los jóvenes en las redes, en español y en inglés, y conserva cada historia gratis para verla y compartirla.",
    },
    {
      q: "¿Los aportes son deducibles de impuestos?",
      a: "No. CatholicProjects no es una organización 501(c)(3), y los aportes no son deducibles de impuestos.",
    },
    {
      q: "¿Puedo cancelar el apoyo mensual?",
      a: "Sí. Los aportes mensuales se renuevan hasta que canceles. Puedes cancelar cuando quieras. Las donaciones únicas se cobran una sola vez.",
    },
    {
      q: "¿Las películas siguen siendo gratis?",
      a: "Sí. Cada película es gratis, y así seguirá.",
    },
  ],
} as const;

export const SEO = {
  en: {
    title: "Support the Mission | CatholicProjects.org",
    description:
      "Support Catholic Saint Stories so young people can meet the saints as real people who loved and served Christ. Give once or monthly to keep every short story free in English and Spanish.",
    ogTitle: "Support the Mission",
    ogSub: "CatholicProjects.org · English & Español",
    locale: "en_US",
    breadcrumb: "Support",
    donateName: "Support the Mission",
    donateDescription:
      "A voluntary gift that keeps short saint stories reaching young people on social media, in English and Spanish, and keeps every story free to watch and share.",
  },
  es: {
    title: "Apoyar la misión | CatholicProjects.org",
    description:
      "Apoya Catholic Saint Stories para que los jóvenes conozcan a los santos como personas reales que amaron y sirvieron a Cristo. Dona una vez o cada mes para que cada historia breve siga siendo gratis en español y en inglés.",
    ogTitle: "Apoyar la misión",
    ogSub: "CatholicProjects.org · Español e inglés",
    locale: "es_LA",
    breadcrumb: "Apoyar",
    donateName: "Apoyar la misión",
    donateDescription:
      "Un aporte voluntario que mantiene las historias breves de los santos llegando a los jóvenes en las redes, en español y en inglés, y conserva cada historia gratis para verla y compartirla.",
  },
} as const;

/* Next.js Metadata for one language route. hreflang + canonical + OG + robots. */
export function buildMetadata(lang: Lang): Metadata {
  const s = SEO[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  return {
    metadataBase: new URL(SITE),
    title: { absolute: s.title },
    description: s.description,
    applicationName: BRAND,
    authors: [{ name: PARENT, url: PARENT_URL }],
    creator: PARENT,
    publisher: PARENT,
    category: "religion",
    alternates: {
      canonical: PATHS[lang],
      languages: { en: PATHS.en, es: PATHS.es, "x-default": PATHS.en },
    },
    openGraph: {
      type: "website",
      siteName: BRAND,
      url: PATHS[lang],
      title: s.title,
      description: s.description,
      locale: s.locale,
      alternateLocale: [SEO[other].locale],
    },
    twitter: {
      card: "summary_large_image",
      title: s.title,
      description: s.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    other: { "theme-color": "#0C0C0E" },
  };
}

/* JSON-LD: Organization, Project, WebPage, DonateAction, FAQ, breadcrumbs. */
export function buildJsonLd(lang: Lang) {
  const s = SEO[lang];
  const url = `${SITE}${PATHS[lang]}`;
  const faq = FAQ[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${PARENT_URL}/#organization`,
        name: PARENT,
        url: PARENT_URL,
        logo: { "@type": "ImageObject", url: LOGO },
        email: CONTACT,
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/catholic-saint-stories/#brand`,
        name: BRAND,
        url: `${SITE}${PATHS.en}`,
        logo: { "@type": "ImageObject", url: LOGO },
        parentOrganization: { "@id": `${PARENT_URL}/#organization` },
        sameAs: Object.values(SOCIAL),
        description:
          lang === "en"
            ? "Short films about the lives of the saints, released free in English and Spanish on the feeds where young people live."
            : "Películas breves sobre las vidas de los santos, publicadas gratis en español e inglés en las redes donde viven los jóvenes.",
      },
      {
        "@type": "Project",
        "@id": `${SITE}/catholic-saint-stories/#project`,
        name: BRAND,
        url: `${SITE}${PATHS[lang]}`,
        description: s.description,
        parentOrganization: { "@id": `${PARENT_URL}/#organization` },
        sponsor: { "@id": `${SITE}/catholic-saint-stories/#brand` },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        name: PARENT,
        url: SITE,
        publisher: { "@id": `${PARENT_URL}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: s.title,
        description: s.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/catholic-saint-stories/#project` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${url}/opengraph-image` },
        potentialAction: { "@id": `${url}#donate` },
      },
      {
        "@type": "DonateAction",
        "@id": `${url}#donate`,
        name: s.donateName,
        description: s.donateDescription,
        target: {
          "@type": "EntryPoint",
          urlTemplate: url,
          actionPlatform: [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform",
          ],
        },
        recipient: { "@id": `${SITE}/catholic-saint-stories/#brand` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: lang,
        isPartOf: { "@id": url },
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PARENT, item: PARENT_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "es" ? "Vidas de los santos" : "Lives of the Saints",
            item: lang === "es" ? `${SITE}/catholic-saint-stories/santos` : `${SITE}/catholic-saint-stories/saints`,
          },
          { "@type": "ListItem", position: 3, name: s.breadcrumb, item: url },
        ],
      },
    ],
  };
}

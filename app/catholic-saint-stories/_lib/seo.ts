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
      a: "Short, faithful films about the lives of the saints, shared free on Instagram, Facebook, TikTok, and YouTube, so a young person can meet an ordinary life given to Christ and be moved to return to the parish. CatholicProjects.org is a separate effort: most Catholic resource sites are outdated, paid, and cover only a few subjects, so we offer fresh, free resources across subjects to support catechists and parish leaders.",
    },
    {
      q: "Why do you need support?",
      a: "The films and the free tools are paid for out of pocket by an independent Catholic creator. There is no parish, diocese, or foundation behind this work. Viewer support is what keeps it going.",
    },
    {
      q: "How does a gift help?",
      a: "It keeps the saint stories free and running, and it helps fund longer films, Saint Stories for Kids, more languages, and fresh, free resources across subjects for catechists and parish leaders.",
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
      a: "Películas breves y fieles sobre las vidas de los santos, compartidas gratis en Instagram, Facebook, TikTok y YouTube, para que un joven encuentre una vida común entregada a Cristo y se sienta movido a volver a la parroquia. CatholicProjects.org es un esfuerzo aparte: la mayoría de los sitios de recursos católicos están anticuados, cobran y cubren solo unos pocos temas, así que ofrecemos recursos frescos y gratuitos de muchos temas para apoyar a catequistas y líderes parroquiales.",
    },
    {
      q: "¿Por qué necesitan apoyo?",
      a: "Las películas y las herramientas gratuitas las paga de su bolsillo un creador católico independiente. No hay parroquia, diócesis ni fundación detrás. El apoyo de quienes miran es lo que permite seguir.",
    },
    {
      q: "¿En qué ayuda un aporte?",
      a: "Mantiene las historias de los santos gratis y en marcha, y ayuda a financiar películas más largas, Historias de Santos para Niños, más idiomas y recursos frescos y gratuitos de muchos temas para catequistas y líderes parroquiales.",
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
    title: "Support Catholic Saint Stories | Keep the Saint Films Free",
    description:
      "Faithful films of the saints, free on the feeds where young people already live. Support an independent Catholic creator so the stories stay free and can move someone back toward the parish. Give once or monthly.",
    ogTitle: "Stories of the Saints. Made for the feeds where young people live.",
    ogSub: "Free cinematic films · English & Español",
    locale: "en_US",
    breadcrumb: "Support",
    donateName: "Support Catholic Saint Stories",
    donateDescription:
      "A voluntary gift that keeps free saint films reaching young people on social media and helps keep fresh, free resources available across subjects for catechists and parish leaders.",
  },
  es: {
    title: "Apoya Catholic Saint Stories | Mantén gratis las películas de los santos",
    description:
      "Películas fieles de los santos, gratis en las redes donde ya viven los jóvenes. Apoya a un creador católico independiente para que las historias sigan gratis y puedan mover a alguien de vuelta a la parroquia. Dona una vez o cada mes.",
    ogTitle: "Historias de los Santos. Hechas para las redes donde viven los jóvenes.",
    ogSub: "Películas gratuitas · Español e inglés",
    locale: "es_LA",
    breadcrumb: "Apoyar",
    donateName: "Apoyar Catholic Saint Stories",
    donateDescription:
      "Un aporte voluntario que mantiene las películas gratuitas de los santos llegando a los jóvenes en redes sociales y ayuda a conservar recursos frescos y gratuitos de muchos temas para catequistas y líderes parroquiales.",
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
    other: { "theme-color": "#120D09" },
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
            ? "Faithful short films about the lives of the saints, released free in English and Spanish on the feeds where young people live."
            : "Películas breves y fieles sobre las vidas de los santos, publicadas gratis en español e inglés en las redes donde viven los jóvenes.",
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
          { "@type": "ListItem", position: 2, name: BRAND, item: `${SITE}${PATHS.en}` },
          { "@type": "ListItem", position: 3, name: s.breadcrumb, item: url },
        ],
      },
    ],
  };
}

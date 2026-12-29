import type { Saint } from "./saints";

/* TEST-ONLY fixture. Placeholder copy, never used as a live saint record.
   Served only when SAINT_TEMPLATE_DEMO=1. */

export const SAINT_TEMPLATE_DEMO = process.env.SAINT_TEMPLATE_DEMO === "1";

export function saintTemplateDemoRecord(): Saint {
  return {
    slug: "template-demo",
    slugEs: "demo-plantilla",
    related: ["joseph", "therese-of-lisieux", "carlo-acutis"],
    videos: [],
    sources: [
      { name: "TEST SOURCE NAME EN", href: "https://www.catholicprojects.org" },
    ],
    quote_label_en: "TEST QUOTE LABEL EN",
    quote_label_es: "TEST QUOTE LABEL ES",
    answer_en: "TEST ANSWER LINE EN — placeholder, not a saint fact.",
    answer_es: "TEST ANSWER LINE ES — texto de prueba, no es un dato del santo.",
    title_en: "TEST TITLE OVERRIDE EN",
    title_es: "TEST TITLE OVERRIDE ES",
    quick_facts: {
      feast: { en: "TEST FEAST EN", es: "TEST FEAST ES" },
      born: { en: "TEST BORN EN", es: "TEST BORN ES" },
      died: { en: "TEST DIED EN", es: "TEST DIED ES" },
      canonized: { en: "TEST CANONIZED EN", es: "TEST CANONIZED ES" },
      patron_of: { en: "TEST PATRON EN", es: "TEST PATRON ES" },
      symbols: { en: "TEST SYMBOLS EN", es: "TEST SYMBOLS ES" },
    },
    prayer: {
      type: "test-prayer",
      text_en: "TEST PRAYER TEXT EN. Placeholder only.",
      text_es: "TEST PRAYER TEXT ES. Solo texto de prueba.",
      source: "TEST PRAYER SOURCE",
    },
    faq: [
      {
        q_en: "TEST FAQ QUESTION EN?",
        a_en: "TEST FAQ ANSWER EN.",
        q_es: "TEST FAQ QUESTION ES?",
        a_es: "TEST FAQ ANSWER ES.",
      },
      {
        q_en: "TEST FAQ SECOND QUESTION EN?",
        a_en: "TEST FAQ SECOND ANSWER EN.",
        q_es: "TEST FAQ SECOND QUESTION ES?",
        a_es: "TEST FAQ SECOND ANSWER ES.",
      },
    ],
    kids_summary_en: "TEST KIDS SUMMARY EN. Placeholder paragraph for the template.",
    kids_summary_es: "TEST KIDS SUMMARY ES. Párrafo de prueba para la plantilla.",
    reel: {
      url: "https://www.youtube.com/shorts/dQw4w9wgGcQ",
      status: "ok",
    },
    related_saints: ["joseph", "mary-mother-of-god", "therese-of-lisieux"],
    printables: ["st-francis-of-assisi-ref"],
    scripture_refs: [
      { label_en: "TEST SCRIPTURE REF EN", label_es: "TEST SCRIPTURE REF ES", href: "https://www.vatican.va" },
    ],
    catechism_refs: [
      { label_en: "TEST CATECHISM REF EN", label_es: "TEST CATECHISM REF ES" },
    ],
    image: {
      src: "/brand/catholicprojects-crucifix.png",
      alt_en: "TEST IMAGE ALT EN",
      alt_es: "TEST IMAGE ALT ES",
      credit: "TEST ARTIST, Test Title, c. 1900",
      source_url: "https://commons.wikimedia.org",
      license: "public domain",
      license_url: "https://creativecommons.org/publicdomain/mark/1.0/",
    },
    date_published: "2026-12-26T00:51:11.000Z",
    date_modified: "2026-12-26T04:40:09.000Z",
    en: {
      name: "TEST SAINT DEMO",
      title: "TEST ROLE EN",
      feast: "TEST FEAST DAY EN",
      patronage: "TEST PATRONAGE EN",
      summary: "TEST SUMMARY EN. Placeholder only.",
      prayer: "TEST SHORT PRAYER EN.",
      seoTitle: "TEST SEO TITLE EN",
      seoDescription: "TEST SEO DESCRIPTION EN. Placeholder only.",
      quote: "TEST QUOTE TEXT EN.",
      bio: [
        "TEST BIO PARAGRAPH ONE EN. Placeholder story text for the template demo.",
        "TEST BIO PARAGRAPH TWO EN. Placeholder story text for the template demo.",
        "TEST BIO PARAGRAPH THREE EN. Placeholder story text for the template demo.",
      ],
    },
    es: {
      name: "SANTO DE PRUEBA",
      title: "TEST ROLE ES",
      feast: "TEST FEAST DAY ES",
      patronage: "TEST PATRONAGE ES",
      summary: "TEST SUMMARY ES. Solo texto de prueba.",
      prayer: "TEST SHORT PRAYER ES.",
      seoTitle: "TEST SEO TITLE ES",
      seoDescription: "TEST SEO DESCRIPTION ES. Solo texto de prueba.",
      quote: "TEST QUOTE TEXT ES.",
      bio: [
        "TEST BIO PARAGRAPH ONE ES. Texto de prueba para la plantilla.",
        "TEST BIO PARAGRAPH TWO ES. Texto de prueba para la plantilla.",
        "TEST BIO PARAGRAPH THREE ES. Texto de prueba para la plantilla.",
      ],
    },
  };
}

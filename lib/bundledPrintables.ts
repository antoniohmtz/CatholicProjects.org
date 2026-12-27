import type { ResourceLang, ResourceRecord, ResourceVariant } from "./resources";

type BundledPrayer = {
  slug: string;
  title_en: string;
  title_es: string;
  description_en: string;
  description_es: string;
  sort_order: number;
};

const PRAYERS: BundledPrayer[] = [
  {
    slug: "the-hail-mary",
    title_en: "The Hail Mary",
    title_es: "El Ave María",
    description_en: "A simple bilingual sheet for praying the Hail Mary at home, in class, and before Our Lady.",
    description_es: "Una hoja bilingüe sencilla para rezar el Ave María en casa, en clase y ante Nuestra Señora.",
    sort_order: 1,
  },
  {
    slug: "the-lords-prayer",
    title_en: "The Lord's Prayer",
    title_es: "El Padre Nuestro",
    description_en: "Learn and pray the Our Father with a clear Color Cover and a calm B&W Activity page.",
    description_es: "Aprende y reza el Padre Nuestro con una portada a color y una página de actividad en blanco y negro.",
    sort_order: 2,
  },
  {
    slug: "the-glory-be",
    title_en: "The Glory Be",
    title_es: "El Gloria al Padre",
    description_en: "A short doxology sheet for children and families learning to praise the Holy Trinity.",
    description_es: "Una hoja breve de la doxología para niños y familias que aprenden a alabar a la Santísima Trinidad.",
    sort_order: 3,
  },
  {
    slug: "guardian-angel-prayer",
    title_en: "Guardian Angel Prayer",
    title_es: "Oración al Ángel de la Guarda",
    description_en: "A gentle prayer pack for asking your Guardian Angel to light, guard, rule, and guide you.",
    description_es: "Un paquete de oración sencillo para pedir al Ángel de la Guarda que te ilumine, guarde, rija y gobierne.",
    sort_order: 4,
  },
  {
    slug: "act-of-contrition",
    title_en: "Act of Contrition",
    title_es: "Acto de Contrición",
    description_en: "A bilingual Act of Contrition for First Reconciliation, examination of conscience, and daily conversion.",
    description_es: "Un Acto de Contrición bilingüe para la Primera Reconciliación, el examen de conciencia y la conversión diaria.",
    sort_order: 5,
  },
  {
    slug: "grace-before-meals",
    title_en: "Grace Before Meals",
    title_es: "Bendición de los Alimentos",
    description_en: "A thankful table blessing for parish, school, and home, ready to print in Color or B&W.",
    description_es: "Una bendición de la mesa agradecida para la parroquia, la escuela y el hogar, lista para imprimir a color o en B/N.",
    sort_order: 6,
  },
  {
    slug: "prayer-to-st-michael",
    title_en: "Prayer to St. Michael",
    title_es: "Oración a San Miguel Arcángel",
    description_en: "Pray with St. Michael the Archangel for protection, courage, and fidelity to Christ.",
    description_es: "Reza con san Miguel Arcángel pidiendo protección, valentía y fidelidad a Cristo.",
    sort_order: 7,
  },
  {
    slug: "the-apostles-creed",
    title_en: "The Apostles' Creed",
    title_es: "El Credo de los Apóstoles",
    description_en: "A clear bilingual Creed sheet for teaching the essentials of the Catholic faith.",
    description_es: "Una hoja bilingüe clara del Credo para enseñar lo esencial de la fe católica.",
    sort_order: 8,
  },
];

export function bundledPdfFilename(slug: string, lang: ResourceLang, variant: ResourceVariant) {
  return `prayers_${slug}_${lang}_${variant}.pdf`;
}

function bundledPreviewPath(slug: string, lang: ResourceLang, variant: ResourceVariant) {
  return `/resources/prayers/prayers_${slug}_${lang}_${variant}.webp`;
}

function bundledPdfPath(slug: string, lang: ResourceLang, variant: ResourceVariant) {
  return `bundled:${bundledPdfFilename(slug, lang, variant)}`;
}

function toBundledRecord(prayer: BundledPrayer): ResourceRecord {
  return {
    id: `bundled-${prayer.slug}`,
    slug: prayer.slug,
    category: "prayers",
    title_en: prayer.title_en,
    title_es: prayer.title_es,
    description_en: prayer.description_en,
    description_es: prayer.description_es,
    grade_range: "K–8",
    resource_type: "worksheet",
    en_color_pdf_path: bundledPdfPath(prayer.slug, "en", "color"),
    en_bw_pdf_path: bundledPdfPath(prayer.slug, "en", "bw"),
    es_color_pdf_path: bundledPdfPath(prayer.slug, "es", "color"),
    es_bw_pdf_path: bundledPdfPath(prayer.slug, "es", "bw"),
    en_color_preview_path: bundledPreviewPath(prayer.slug, "en", "color"),
    en_bw_preview_path: bundledPreviewPath(prayer.slug, "en", "bw"),
    es_color_preview_path: bundledPreviewPath(prayer.slug, "es", "color"),
    es_bw_preview_path: bundledPreviewPath(prayer.slug, "es", "bw"),
    status: "published",
    sort_order: prayer.sort_order,
    created_by: null,
    created_at: null,
    updated_at: null,
  };
}

export const BUNDLED_PRINTABLES: ResourceRecord[] = PRAYERS.map(toBundledRecord);

export function findBundledPrintable(slug: string) {
  const clean = slug.trim();
  if (!clean || clean.includes("/") || clean.includes("\\") || clean.includes("..")) return null;
  return BUNDLED_PRINTABLES.find((item) => item.slug === clean) || null;
}

export function isBundledPdfPath(path: string | null | undefined) {
  return Boolean(path && path.startsWith("bundled:"));
}

export function mergePublishedWithBundled(published: ResourceRecord[]): ResourceRecord[] {
  const bySlug = new Map<string, ResourceRecord>();

  for (const item of BUNDLED_PRINTABLES) {
    bySlug.set(item.slug, item);
  }
  for (const item of published) {
    bySlug.set(item.slug, item);
  }

  const ordered: ResourceRecord[] = [];
  const seen = new Set<string>();

  for (const bundled of BUNDLED_PRINTABLES) {
    const item = bySlug.get(bundled.slug);
    if (!item) continue;
    ordered.push(item);
    seen.add(item.slug);
  }

  for (const item of published) {
    if (seen.has(item.slug)) continue;
    ordered.push(item);
    seen.add(item.slug);
  }

  return ordered;
}

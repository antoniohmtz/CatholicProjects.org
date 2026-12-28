import type { ResourceLang, ResourceRecord, ResourceVariant } from "./resources";

type BundledPrayer = {
  slug: string;
  title_en: string;
  title_es: string;
  description_en: string;
  description_es: string;
  grade_range: string;
  sort_order: number;
};

const PRAYERS: BundledPrayer[] = [
  {
    slug: "the-hail-mary",
    title_en: "The Hail Mary",
    title_es: "El Ave María",
    description_en:
      "The Hail Mary, prayed line by line with children. Great for First Communion classes and family prayer at home.",
    description_es:
      "El Ave María, rezada línea por línea con los niños. Ideal para clases de Primera Comunión y la oración en familia.",
    grade_range: "K–6",
    sort_order: 1,
  },
  {
    slug: "the-lords-prayer",
    title_en: "The Lord's Prayer",
    title_es: "El Padre Nuestro",
    description_en:
      "The Our Father, practiced one petition at a time. Great for catechism class, Mass prep, and family prayer.",
    description_es:
      "El Padre Nuestro, practicado petición por petición. Ideal para el catecismo, la preparación a la Misa y la oración en familia.",
    grade_range: "K–6",
    sort_order: 2,
  },
  {
    slug: "the-glory-be",
    title_en: "The Glory Be",
    title_es: "El Gloria al Padre",
    description_en:
      "The Glory Be, a short prayer of praise to the Holy Trinity. Great for younger catechism classes and the Rosary at home.",
    description_es:
      "El Gloria al Padre, una oración breve de alabanza a la Santísima Trinidad. Ideal para catecismo de los más pequeños y el Rosario en casa.",
    grade_range: "K–5",
    sort_order: 3,
  },
  {
    slug: "guardian-angel-prayer",
    title_en: "Guardian Angel Prayer",
    title_es: "Oración al Ángel de la Guarda",
    description_en:
      "The Guardian Angel prayer for morning and bedtime. Great for young children in catechism class and at home.",
    description_es:
      "La oración al Ángel de la Guarda para la mañana y la noche. Ideal para los niños pequeños en el catecismo y en casa.",
    grade_range: "K–4",
    sort_order: 4,
  },
  {
    slug: "act-of-contrition",
    title_en: "Act of Contrition",
    title_es: "Acto de Contrición",
    description_en:
      "The Act of Contrition for asking God's forgiveness. Great for Confession (Reconciliation) prep and catechism class.",
    description_es:
      "El Acto de Contrición para pedir perdón a Dios. Ideal para la preparación a la Confesión (Reconciliación) y el catecismo.",
    grade_range: "2–6",
    sort_order: 5,
  },
  {
    slug: "grace-before-meals",
    title_en: "Grace Before Meals",
    title_es: "Bendición de los Alimentos",
    description_en:
      "A short Grace Before Meals to thank God at the table. Great for catechism class, Catholic school, and family meals.",
    description_es:
      "Una breve bendición de los alimentos para dar gracias a Dios en la mesa. Ideal para el catecismo, la escuela católica y las comidas en familia.",
    grade_range: "K–5",
    sort_order: 6,
  },
  {
    slug: "prayer-to-st-michael",
    title_en: "Prayer to St. Michael",
    title_es: "Oración a San Miguel Arcángel",
    description_en:
      "The Prayer to St. Michael, asking his protection. Great for older catechism classes, Confirmation prep, and home.",
    description_es:
      "La Oración a San Miguel Arcángel, pidiendo su protección. Ideal para catecismo de mayores, Confirmación y el hogar.",
    grade_range: "3–8",
    sort_order: 7,
  },
  {
    slug: "the-apostles-creed",
    title_en: "The Apostles' Creed",
    title_es: "El Credo de los Apóstoles",
    description_en:
      "The Apostles' Creed, the essentials of the Catholic faith. Great for catechism class and First Communion prep.",
    description_es:
      "El Credo de los Apóstoles, lo esencial de la fe católica. Ideal para el catecismo y la preparación a la Primera Comunión.",
    grade_range: "2–8",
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
    grade_range: prayer.grade_range,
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

function filled(value: string | null | undefined) {
  return Boolean(value && value.trim());
}

/** Keep uploaded files and slugs, but restore catalog titles and any missing copy. */
export function applyBundledCatalogCopy(record: ResourceRecord, catalog: ResourceRecord): ResourceRecord {
  return {
    ...record,
    title_en: catalog.title_en,
    title_es: catalog.title_es,
    description_en: filled(record.description_en) ? record.description_en : catalog.description_en,
    description_es: filled(record.description_es) ? record.description_es : catalog.description_es,
    grade_range: filled(record.grade_range) ? record.grade_range : catalog.grade_range,
  };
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
    ordered.push(item === bundled ? item : applyBundledCatalogCopy(item, bundled));
    seen.add(item.slug);
  }

  for (const item of published) {
    if (seen.has(item.slug)) continue;
    ordered.push(item);
    seen.add(item.slug);
  }

  return ordered;
}

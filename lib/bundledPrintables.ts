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
      "Learn and pray the Hail Mary with children in Grades K–6. Color and Black & White US Letter PDFs in English and Spanish for CCD, Faith Formation, and home.",
    description_es:
      "Aprende y reza el Ave María con niños de Grados K–6. PDF tamaño carta a color y en blanco y negro, en inglés y español, para catequesis, Formación en la Fe y el hogar.",
    grade_range: "K–6",
    sort_order: 1,
  },
  {
    slug: "the-lords-prayer",
    title_en: "The Lord's Prayer",
    title_es: "El Padre Nuestro",
    description_en:
      "Practice the Our Father with children in Grades K–6. Color and Black & White US Letter PDFs in English and Spanish for CCD, Mass prep, and family prayer.",
    description_es:
      "Practica el Padre Nuestro con niños de Grados K–6. PDF tamaño carta a color y en blanco y negro, en inglés y español, para catequesis, la Misa y la oración en familia.",
    grade_range: "K–6",
    sort_order: 2,
  },
  {
    slug: "the-glory-be",
    title_en: "The Glory Be",
    title_es: "El Gloria al Padre",
    description_en:
      "Teach the Glory Be to children in Grades K–5 as they learn to praise the Holy Trinity. Color and Black & White US Letter PDFs in English and Spanish for CCD and home.",
    description_es:
      "Enseña el Gloria al Padre a niños de Grados K–5 mientras aprenden a alabar a la Santísima Trinidad. PDF tamaño carta a color y en blanco y negro, en inglés y español.",
    grade_range: "K–5",
    sort_order: 3,
  },
  {
    slug: "guardian-angel-prayer",
    title_en: "Guardian Angel Prayer",
    title_es: "Oración al Ángel de la Guarda",
    description_en:
      "A gentle Guardian Angel prayer for children in Grades K–4. Color and Black & White US Letter PDFs in English and Spanish for morning prayer, CCD, and bedtime at home.",
    description_es:
      "Una oración sencilla al Ángel de la Guarda para niños de Grados K–4. PDF tamaño carta a color y en blanco y negro, en inglés y español, para la mañana, la catequesis y la noche.",
    grade_range: "K–4",
    sort_order: 4,
  },
  {
    slug: "act-of-contrition",
    title_en: "Act of Contrition",
    title_es: "Acto de Contrición",
    description_en:
      "Practice the Act of Contrition with children in Grades 2–6 for First Reconciliation. Color and Black & White US Letter PDFs in English and Spanish for CCD and home.",
    description_es:
      "Practica el Acto de Contrición con niños de Grados 2–6 para la Primera Reconciliación. PDF tamaño carta a color y en blanco y negro, en inglés y español.",
    grade_range: "2–6",
    sort_order: 5,
  },
  {
    slug: "grace-before-meals",
    title_en: "Grace Before Meals",
    title_es: "Bendición de los Alimentos",
    description_en:
      "A short Grace Before Meals for children in Grades K–5. Color and Black & White US Letter PDFs in English and Spanish for CCD, Catholic school, and the family table.",
    description_es:
      "Una bendición breve de los alimentos para niños de Grados K–5. PDF tamaño carta a color y en blanco y negro, en inglés y español, para catequesis, escuela católica y la mesa familiar.",
    grade_range: "K–5",
    sort_order: 6,
  },
  {
    slug: "prayer-to-st-michael",
    title_en: "Prayer to St. Michael",
    title_es: "Oración a San Miguel Arcángel",
    description_en:
      "Pray the Prayer to St. Michael with students in Grades 3–8. Color and Black & White US Letter PDFs in English and Spanish for CCD, Confirmation prep, and home.",
    description_es:
      "Reza la Oración a San Miguel Arcángel con alumnos de Grados 3–8. PDF tamaño carta a color y en blanco y negro, en inglés y español, para catequesis, Confirmación y el hogar.",
    grade_range: "3–8",
    sort_order: 7,
  },
  {
    slug: "the-apostles-creed",
    title_en: "The Apostles' Creed",
    title_es: "El Credo de los Apóstoles",
    description_en:
      "Teach the Apostles' Creed to children in Grades 2–8. Color and Black & White US Letter PDFs in English and Spanish for CCD, First Communion prep, and home.",
    description_es:
      "Enseña el Credo de los Apóstoles a niños de Grados 2–8. PDF tamaño carta a color y en blanco y negro, en inglés y español, para catequesis, Primera Comunión y el hogar.",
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

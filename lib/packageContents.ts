import {
  RESOURCE_SLOTS,
  isReferenceSheet,
  pdfColumn,
  resourceHasLang,
  resourceHasVariant,
  storedResourceDescription,
  type ResourceLang,
  type ResourceRecord,
  type ResourceSlot,
} from "./resources";

export type PackageContentsOptions = {
  pageCount?: number;
  extraPageCount?: number;
};

const SLOT_LABELS: Record<ResourceSlot, { en: string; es: string }> = {
  "en-color": { en: "English Color PDF", es: "PDF a color en inglés" },
  "en-bw": { en: "English B&W PDF", es: "PDF en blanco y negro en inglés" },
  "es-color": { en: "Spanish Color PDF", es: "PDF a color en español" },
  "es-bw": { en: "Spanish B&W PDF", es: "PDF en blanco y negro en español" },
};

function descriptionBlob(resource: ResourceRecord) {
  return `${resource.description_en || ""} ${resource.description_es || ""} ${resource.slug}`.toLowerCase();
}

export function printableLooksLikeStorybook(resource: ResourceRecord) {
  const blob = descriptionBlob(resource);
  return /storybook|mini-storybook|minilibro|foldable|folding|plegable|doblar/.test(blob);
}

export function printableHasFoldingGuide(resource: ResourceRecord) {
  const blob = descriptionBlob(resource);
  return /folding|foldable|page 2|página 2|pagina 2|doblar|plegable|instrucc/.test(blob);
}

function filledSlots(resource: ResourceRecord) {
  return RESOURCE_SLOTS.filter((slot) => Boolean(resource[pdfColumn(slot)]));
}

export function printablePageCount(resource: ResourceRecord, options: PackageContentsOptions = {}) {
  if (options.pageCount && options.pageCount > 0) return options.pageCount;
  if (printableLooksLikeStorybook(resource) || printableHasFoldingGuide(resource)) return 2;
  return 1;
}

export function printablePackageNote(
  resource: ResourceRecord,
  lang: ResourceLang,
  options: PackageContentsOptions = {},
) {
  const pages = printablePageCount(resource, options);
  const storybook = printableLooksLikeStorybook(resource);
  const folding = printableHasFoldingGuide(resource) || pages > 1;
  const bilingual = resourceHasLang(resource, "en") && resourceHasLang(resource, "es");
  const hasColor =
    resourceHasVariant(resource, "en", "color") || resourceHasVariant(resource, "es", "color");
  const hasBw = resourceHasVariant(resource, "en", "bw") || resourceHasVariant(resource, "es", "bw");
  const reference = isReferenceSheet(resource);

  if (lang === "es") {
    const first = storybook
      ? folding
        ? "Minilibro imprimible + guía paso a paso para doblarlo."
        : "Minilibro imprimible para armar y leer."
      : reference
        ? "Hoja de referencia lista para catequesis y el hogar."
        : "Hoja de trabajo lista para catequesis y el hogar.";
    const versions = [
      hasColor && hasBw ? "PDF tamaño carta a color y B/N" : hasColor ? "PDF tamaño carta a color" : "PDF tamaño carta",
      bilingual ? "en inglés y español" : resourceHasLang(resource, "es") ? "en español" : "en inglés",
      pages > 1 ? `${pages} páginas por archivo` : "",
    ]
      .filter(Boolean)
      .join(", ");
    return `${first} ${versions}.`;
  }

  const first = storybook
    ? folding
      ? "Printable storybook sheet + step-by-step folding instructions."
      : "Printable mini-storybook sheet to fold and read."
    : reference
      ? "Reference sheet ready for CCD, Faith Formation, and home."
      : "Worksheet ready for CCD, Faith Formation, and home.";
  const versions = [
    hasColor && hasBw ? "Color & B&W US Letter PDFs" : hasColor ? "Color US Letter PDF" : "US Letter PDF",
    bilingual ? "in English & Spanish" : resourceHasLang(resource, "es") ? "in Spanish" : "in English",
    pages > 1 ? `${pages} pages in each file` : "",
  ]
    .filter(Boolean)
    .join(", ");
  return `${first} ${versions}.`;
}

export function printableIncludedItems(
  resource: ResourceRecord,
  lang: ResourceLang,
  options: PackageContentsOptions = {},
) {
  const items = filledSlots(resource).map((slot) => SLOT_LABELS[slot][lang]);
  const pages = printablePageCount(resource, options);
  const storybook = printableLooksLikeStorybook(resource);
  const folding = printableHasFoldingGuide(resource) || (options.extraPageCount || 0) > 0 || pages > 1;

  if (storybook) {
    items.unshift(
      lang === "es" ? "Hoja del minilibro para armar y leer" : "Printable storybook sheet to fold and read",
    );
  }
  if (folding) {
    items.push(
      lang === "es"
        ? "Guía paso a paso para doblar (página 2)"
        : "Step-by-step folding instructions (page 2)",
    );
  } else if (pages > 1) {
    items.push(lang === "es" ? `${pages} páginas en cada PDF` : `${pages} pages in each PDF`);
  }

  if (!items.length) {
    items.push(
      lang === "es"
        ? "PDF tamaño carta a color y en blanco y negro"
        : "Color and B&W US Letter PDFs",
    );
  }

  items.push(
    lang === "es"
      ? "Gratis para imprimir en la parroquia y en casa"
      : "Free for parish and family printing",
  );
  return items;
}

export function printablePackageSummaryFallback(resource: ResourceRecord, lang: ResourceLang) {
  return storedResourceDescription(resource, lang);
}

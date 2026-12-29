import {
  RESOURCE_SLOTS,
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
  "en-color": { en: "English Color Version PDF", es: "PDF a color en inglés" },
  "en-bw": { en: "English Coloring Page PDF", es: "PDF para colorear en inglés" },
  "es-color": { en: "Spanish Color Version PDF", es: "PDF a color en español" },
  "es-bw": { en: "Spanish Coloring Page PDF", es: "PDF para colorear en español" },
};

function slugOf(resource: ResourceRecord) {
  return resource.slug.trim().toLowerCase();
}

/** Storybooks are identified only by the `-storybook-wks` slug suffix. */
export function printableLooksLikeStorybook(resource: ResourceRecord) {
  return slugOf(resource).endsWith("-storybook-wks");
}

export function printableHasFoldingGuide(resource: ResourceRecord) {
  return printableLooksLikeStorybook(resource);
}

function filledSlots(resource: ResourceRecord) {
  return RESOURCE_SLOTS.filter((slot) => Boolean(resource[pdfColumn(slot)]));
}

export function printablePageCount(resource: ResourceRecord, options: PackageContentsOptions = {}) {
  if (options.pageCount && options.pageCount > 0) return options.pageCount;
  if (printableLooksLikeStorybook(resource)) return 2;
  return 1;
}

export function printablePackageNote(
  resource: ResourceRecord,
  lang: ResourceLang,
  options: PackageContentsOptions = {},
) {
  const pages = printablePageCount(resource, options);
  const storybook = printableLooksLikeStorybook(resource);
  const folding = storybook;
  const bilingual = resourceHasLang(resource, "en") && resourceHasLang(resource, "es");
  const hasColor =
    resourceHasVariant(resource, "en", "color") || resourceHasVariant(resource, "es", "color");
  const hasBw = resourceHasVariant(resource, "en", "bw") || resourceHasVariant(resource, "es", "bw");
  const reference = slugOf(resource).endsWith("-ref");

  if (lang === "es") {
    const first = storybook
      ? folding
        ? "Librito para doblar y colorear + guía paso a paso para doblarlo."
        : "Librito para doblar y colorear, listo para armar y leer."
      : reference
        ? "Hoja para aprender, lista para el catecismo y el hogar."
        : "Hoja lista para el catecismo y el hogar.";
    const versions = [
      hasColor && hasBw ? "Listo para imprimir, a color y para colorear" : hasColor ? "Listo para imprimir, a color" : "Listo para imprimir",
      bilingual ? "en inglés y español" : resourceHasLang(resource, "es") ? "en español" : "en inglés",
      pages > 1 ? `${pages} páginas por archivo` : "",
    ]
      .filter(Boolean)
      .join(", ");
    return `${first} ${versions}.`;
  }

  const first = storybook
    ? folding
      ? "Fold-and-Color Saint Book + step-by-step folding instructions."
      : "Fold-and-Color Saint Book to fold and read."
    : reference
      ? "Learn About It sheet ready for catechism class and home."
      : "Worksheet ready for catechism class and home.";
  const versions = [
    hasColor && hasBw ? "Ready to print, Color Version and Coloring Page" : hasColor ? "Ready to print, Color Version" : "Ready to print",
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
  const folding = storybook && (printableHasFoldingGuide(resource) || pages > 1);

  if (storybook) {
    items.unshift(
      lang === "es" ? "Librito para doblar y colorear" : "Fold-and-Color Saint Book to fold and read",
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
        ? "Listo para imprimir, a color y para colorear"
        : "Ready to print, Color Version and Coloring Page",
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

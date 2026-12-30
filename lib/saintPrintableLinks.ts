import { SAINTS, getSaint, saintPath, saintSlug, type Saint } from "../app/catholic-saint-stories/_lib/saints";
import { printableCategoryPath } from "./printablePaths";
import { displayResourceTitle, librarySheetKind, libraryTypeLabel } from "./printableKind";
import { printableDetailPath } from "./publicPrintables";
import { resourcePreviewUrl, type ResourceLang, type ResourceRecord } from "./resources";

/**
 * Match published saint sheets to a story page from the saint slug and the
 * printable slug stem. Never match by substring: "francisco" must not attach
 * Fátima sheets to St. Francis of Assisi.
 */
const PRINTABLE_SHEET_SUFFIXES = [
  "-storybook-wks",
  "-coloring-wks",
  "-stand-up-wks",
  "-ref",
  "-wks",
] as const;

const KIND_ORDER = ["reference", "coloring", "storybook", "other"] as const;

export type SaintPrintableLink = {
  slug: string;
  href: string;
  label: string;
  kind: (typeof KIND_ORDER)[number];
  previewUrl: string;
  alt: string;
  freeLabel: string;
};

export type SaintWorksheetFallback = {
  href: string;
  label: string;
};

export type SaintWorksheetBlock = {
  heading: string;
  subline: string;
  links: SaintPrintableLink[];
  fallback: SaintWorksheetFallback | null;
};

export function printableStemFromSlug(slug: string) {
  const clean = slug.trim().toLowerCase();
  for (const suffix of PRINTABLE_SHEET_SUFFIXES) {
    if (clean.endsWith(suffix) && clean.length > suffix.length) {
      return clean.slice(0, -suffix.length);
    }
  }
  return clean;
}

export function saintPrintableStems(saint: Saint) {
  const slug = saint.slug.trim().toLowerCase();
  return [slug, `st-${slug}`, `sts-${slug}`, `saint-${slug}`];
}

export function saintMatchesPrintableStem(saint: Saint, stem: string) {
  return saintPrintableStems(saint).includes(stem.trim().toLowerCase());
}

export function saintForPrintableSlug(slug: string): Saint | null {
  const stem = printableStemFromSlug(slug);
  const matches = SAINTS.filter((saint) => saintMatchesPrintableStem(saint, stem));
  return matches.length === 1 ? matches[0] : null;
}

function spanishSaintKind(saint: Saint): "santo" | "santa" | "santos" {
  const name = saint.es.name.trim();
  if (/^santos\b/i.test(name) || /\by\b/i.test(name)) return "santos";
  if (/^santa\b/i.test(name) || /^nuestra señora\b/i.test(name) || /^santa maría\b/i.test(name)) return "santa";
  return "santo";
}

export function saintPrintableHeading(lang: ResourceLang, saint?: Saint | null) {
  if (lang !== "es") return "Free worksheets for this saint";
  const kind = saint ? spanishSaintKind(saint) : "santo";
  if (kind === "santa") return "Hojas gratis de esta santa";
  if (kind === "santos") return "Hojas gratis de estos santos";
  return "Hojas gratis de este santo";
}

export function saintPrintableSubline(lang: ResourceLang) {
  return lang === "es" ? "Imprímelas para el catecismo o la casa." : "Print them for catechism class or home.";
}

export function saintPrintableFreeLabel(lang: ResourceLang) {
  return lang === "es" ? "PDF gratis" : "Free PDF";
}

export function saintStoryReadLabel(lang: ResourceLang, saint: Saint) {
  if (lang === "es") return `Lee la vida de ${saint.es.name}`;
  const name = saint.en.name.replace(/^Saint /, "St. ").replace(/^Saints /, "Sts. ");
  if (/^(St\.|Sts\.)\s/.test(name)) return `Read ${name}'s life`;
  return `Read the life of ${saint.en.name}`;
}

export function saintWorksheetFallback(lang: ResourceLang): SaintWorksheetFallback {
  return {
    href: printableCategoryPath(lang, "saints"),
    label: lang === "es" ? "Ver hojas de vidas de los santos" : "See Lives of the Saints worksheets",
  };
}

export function saintPrintablePreviewPath(resource: ResourceRecord, lang: ResourceLang) {
  const stored = lang === "es" ? resource.es_color_preview_path : resource.en_color_preview_path;
  if (stored?.trim()) return stored.trim();
  return `${resource.slug}/${resource.slug}-${lang}-color.png`;
}

export function saintPrintablePreviewAlt(
  lang: ResourceLang,
  saint: Saint,
  kind: (typeof KIND_ORDER)[number],
) {
  const name = saint[lang].name;
  if (lang === "es") {
    if (kind === "coloring") return `Vista previa de ${name} para colorear`;
    if (kind === "storybook") return `Vista previa del librito de ${name}`;
    return `Vista previa de ${name} para aprender`;
  }
  if (kind === "coloring") return `${name} coloring page preview`;
  if (kind === "storybook") return `${name} Fold-and-Color Saint Book preview`;
  return `${name} Learn About It preview`;
}

function sheetKind(resource: ResourceRecord): (typeof KIND_ORDER)[number] {
  const kind = librarySheetKind(resource);
  if (kind === "reference" || kind === "coloring" || kind === "storybook") return kind;
  return "other";
}

function sheetLabel(resource: ResourceRecord, lang: ResourceLang) {
  const kind = sheetKind(resource);
  if (kind === "other") return displayResourceTitle(resource, lang);
  return libraryTypeLabel(resource, lang);
}

function publishedSaintSheets(published: ResourceRecord[]) {
  return published.filter((item) => item.status === "published" && item.category === "saints");
}

function linksForSaint(saint: Saint, lang: ResourceLang, published: ResourceRecord[]): SaintPrintableLink[] {
  const stems = new Set(saintPrintableStems(saint));
  const matches = publishedSaintSheets(published).filter((item) => stems.has(printableStemFromSlug(item.slug)));
  matches.sort((a, b) => KIND_ORDER.indexOf(sheetKind(a)) - KIND_ORDER.indexOf(sheetKind(b)));
  return matches.map((resource) => {
    const kind = sheetKind(resource);
    return {
      slug: resource.slug,
      href: printableDetailPath(lang, "saints", resource.slug),
      label: sheetLabel(resource, lang),
      kind,
      previewUrl: resourcePreviewUrl(resource, saintPrintablePreviewPath(resource, lang)),
      alt: saintPrintablePreviewAlt(lang, saint, kind),
      freeLabel: saintPrintableFreeLabel(lang),
    };
  });
}

/** Live published sheets for a story saint, in Learn About It / Coloring / Storybook order. */
export function publishedPrintableLinksForSaint(
  saint: Saint,
  lang: ResourceLang,
  published: ResourceRecord[],
): { heading: string; subline: string; links: SaintPrintableLink[] } | null {
  if (!getSaint(saint.slug)) return null;
  const links = linksForSaint(saint, lang, published);
  if (!links.length) return null;
  return {
    heading: saintPrintableHeading(lang, saint),
    subline: saintPrintableSubline(lang),
    links,
  };
}

/** Always returns a visible block: this saint's sheets, or the related saints category. */
export function saintWorksheetBlockForSaint(
  saint: Saint,
  lang: ResourceLang,
  published: ResourceRecord[],
): SaintWorksheetBlock {
  const links = getSaint(saint.slug) ? linksForSaint(saint, lang, published) : [];
  if (links.length) {
    return {
      heading: saintPrintableHeading(lang, saint),
      subline: saintPrintableSubline(lang),
      links,
      fallback: null,
    };
  }
  const fallback = saintWorksheetFallback(lang);
  return {
    heading: saintPrintableHeading(lang, saint),
    subline:
      lang === "es"
        ? "Todavía no hay una hoja propia para esta vida. Mientras tanto, puedes usar las hojas de vidas de los santos."
        : "This life does not have a worksheet of its own yet. Meanwhile, you can use the Lives of the Saints worksheets.",
    links: [],
    fallback,
  };
}

export type SaintStoryBackLink = {
  href: string;
  label: string;
};

/** Back-link from a printable to the saint story, only when that story page exists. */
export function saintStoryBackLinkForPrintable(printableSlug: string, lang: ResourceLang): SaintStoryBackLink | null {
  const saint = saintForPrintableSlug(printableSlug);
  if (!saint) return null;
  return {
    href: saintPath(lang, saintSlug(saint, lang)),
    label: saintStoryReadLabel(lang, saint),
  };
}

export function expectedPrintableSlug(stem: string, kind: "reference" | "coloring" | "storybook") {
  if (kind === "reference") return `${stem}-ref`;
  if (kind === "coloring") return `${stem}-coloring-wks`;
  return `${stem}-storybook-wks`;
}

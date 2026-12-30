import { getSaint, saintPath, saintSlug, type Saint } from "../app/catholic-saint-stories/_lib/saints";
import { libraryTypeLabel } from "./printableKind";
import { printableDetailPath } from "./publicPrintables";
import { previewPublicUrl, type ResourceLang, type ResourceRecord } from "./resources";

/**
 * Explicit story-slug → printable-stem table.
 * Never match by substring: "francisco" must not attach Fátima sheets to St. Francis of Assisi.
 * Saints without a Catholic Saint Stories page stay listed so a later story page can light up.
 */
export type SaintPrintableMapEntry = {
  storySlug: string;
  printableStem: string;
  /** Spanish heading form: este santo / esta santa / estos santos */
  esHeading: "santo" | "santa" | "santos";
  watchName: { en: string; es: string };
};

export const SAINT_PRINTABLE_MAP: readonly SaintPrintableMapEntry[] = [
  {
    storySlug: "francis-of-assisi",
    printableStem: "st-francis-of-assisi",
    esHeading: "santo",
    watchName: { en: "St. Francis of Assisi", es: "San Francisco de Asís" },
  },
  {
    storySlug: "anthony-of-padua",
    printableStem: "st-anthony-of-padua",
    esHeading: "santo",
    watchName: { en: "St. Anthony of Padua", es: "San Antonio de Padua" },
  },
  {
    storySlug: "juan-diego",
    printableStem: "st-juan-diego",
    esHeading: "santo",
    watchName: { en: "St. Juan Diego", es: "San Juan Diego" },
  },
  {
    storySlug: "rita-of-cascia",
    printableStem: "st-rita-of-cascia",
    esHeading: "santa",
    watchName: { en: "St. Rita of Cascia", es: "Santa Rita de Casia" },
  },
  {
    storySlug: "tarcisius",
    printableStem: "st-tarcisius",
    esHeading: "santo",
    watchName: { en: "St. Tarcisius", es: "San Tarsicio" },
  },
  {
    storySlug: "augustine",
    printableStem: "st-augustine",
    esHeading: "santo",
    watchName: { en: "St. Augustine", es: "San Agustín" },
  },
  {
    storySlug: "john-bosco",
    printableStem: "st-john-bosco",
    esHeading: "santo",
    watchName: { en: "St. John Bosco", es: "San Juan Bosco" },
  },
  {
    storySlug: "francisco-and-jacinta-marto",
    printableStem: "sts-francisco-and-jacinta-marto",
    esHeading: "santos",
    watchName: { en: "Sts. Francisco and Jacinta Marto", es: "San Francisco y Santa Jacinta Marto" },
  },
];

const PRINTABLE_SHEET_SUFFIXES = [
  { suffix: "-ref", kind: "reference" as const },
  { suffix: "-coloring-wks", kind: "coloring" as const },
  { suffix: "-storybook-wks", kind: "storybook" as const },
];

const KIND_ORDER = ["reference", "coloring", "storybook"] as const;

export type SaintPrintableLink = {
  slug: string;
  href: string;
  label: string;
  kind: (typeof KIND_ORDER)[number];
  previewUrl: string;
  alt: string;
  freeLabel: string;
};

export function saintPrintableHeading(lang: ResourceLang, entry: SaintPrintableMapEntry) {
  if (lang === "es") {
    if (entry.esHeading === "santa") return "Hojas gratis de esta santa";
    if (entry.esHeading === "santos") return "Hojas gratis de estos santos";
    return "Hojas gratis de este santo";
  }
  return "Printables for this saint";
}

export function saintPrintableSubline(lang: ResourceLang) {
  return lang === "es" ? "Imprímelas para el catecismo o la casa." : "Print them for catechism class or home.";
}

export function saintPrintableFreeLabel(lang: ResourceLang) {
  return lang === "es" ? "PDF gratis" : "Free PDF";
}

export function saintStoryReadLabel(lang: ResourceLang, entry: SaintPrintableMapEntry) {
  return lang === "es" ? `Lee la historia de ${entry.watchName.es}` : `Read the story of ${entry.watchName.en}`;
}

export function saintPrintablePreviewPath(resource: ResourceRecord, lang: ResourceLang) {
  const stored = lang === "es" ? resource.es_color_preview_path : resource.en_color_preview_path;
  if (stored?.trim()) return stored.trim();
  return `${resource.slug}/${resource.slug}-${lang}-color.png`;
}

export function saintPrintablePreviewAlt(
  lang: ResourceLang,
  entry: SaintPrintableMapEntry,
  kind: (typeof KIND_ORDER)[number],
) {
  const name = entry.watchName[lang];
  if (lang === "es") {
    if (kind === "coloring") return `Vista previa de ${name} para colorear`;
    if (kind === "storybook") return `Vista previa del librito de ${name}`;
    return `Vista previa de ${name} para aprender`;
  }
  if (kind === "coloring") return `${name} coloring page preview`;
  if (kind === "storybook") return `${name} Fold-and-Color Saint Book preview`;
  return `${name} Learn About It preview`;
}

export function mapEntryForStorySlug(slug: string): SaintPrintableMapEntry | null {
  const clean = slug.trim();
  return SAINT_PRINTABLE_MAP.find((entry) => entry.storySlug === clean) ?? null;
}

export function expectedPrintableSlug(stem: string, kind: (typeof KIND_ORDER)[number]) {
  const suffix = PRINTABLE_SHEET_SUFFIXES.find((item) => item.kind === kind)?.suffix;
  return suffix ? `${stem}${suffix}` : stem;
}

/** Exact slug match against the mapped stem + known sheet suffixes. */
export function mapEntryForPrintableSlug(slug: string): SaintPrintableMapEntry | null {
  const clean = slug.trim().toLowerCase();
  for (const entry of SAINT_PRINTABLE_MAP) {
    for (const sheet of PRINTABLE_SHEET_SUFFIXES) {
      if (clean === `${entry.printableStem}${sheet.suffix}`) return entry;
    }
  }
  return null;
}

export function printableKindForMappedSlug(slug: string): (typeof KIND_ORDER)[number] | null {
  const clean = slug.trim().toLowerCase();
  const entry = mapEntryForPrintableSlug(clean);
  if (!entry) return null;
  for (const sheet of PRINTABLE_SHEET_SUFFIXES) {
    if (clean === `${entry.printableStem}${sheet.suffix}`) return sheet.kind;
  }
  return null;
}

function publishedBySlug(published: ResourceRecord[]) {
  return new Map(published.filter((item) => item.status === "published").map((item) => [item.slug, item]));
}

function linksForSlugs(
  slugs: string[],
  lang: ResourceLang,
  published: ResourceRecord[],
  entry: SaintPrintableMapEntry | null,
): SaintPrintableLink[] {
  const bySlug = publishedBySlug(published);
  const links: SaintPrintableLink[] = [];
  for (const slug of slugs) {
    const resource = bySlug.get(slug);
    if (!resource || resource.category !== "saints") continue;
    const kind = printableKindForMappedSlug(slug) ?? "reference";
    links.push({
      slug,
      href: printableDetailPath(lang, "saints", slug),
      label: libraryTypeLabel(resource, lang),
      kind,
      previewUrl: previewPublicUrl(saintPrintablePreviewPath(resource, lang)),
      alt: entry ? saintPrintablePreviewAlt(lang, entry, kind) : resource.title_en,
      freeLabel: saintPrintableFreeLabel(lang),
    });
  }
  return links;
}

/** Live published sheets for a story saint, in Learn About It / Coloring / Storybook order. */
export function publishedPrintableLinksForSaint(
  saint: Saint,
  lang: ResourceLang,
  published: ResourceRecord[],
): { heading: string; subline: string; links: SaintPrintableLink[] } | null {
  if (saint.printables?.length) {
    const entry = mapEntryForStorySlug(saint.slug) ?? mapEntryForPrintableSlug(saint.printables[0]);
    const links = linksForSlugs(saint.printables, lang, published, entry);
    if (!links.length) return null;
    return {
      heading: entry ? saintPrintableHeading(lang, entry) : lang === "es" ? "Hojas gratis de este santo" : "Printables for this saint",
      subline: saintPrintableSubline(lang),
      links,
    };
  }
  const entry = mapEntryForStorySlug(saint.slug);
  if (!entry) return null;
  if (!getSaint(saint.slug)) return null;

  const bySlug = publishedBySlug(published);
  const links: SaintPrintableLink[] = [];
  for (const kind of KIND_ORDER) {
    const slug = expectedPrintableSlug(entry.printableStem, kind);
    const resource = bySlug.get(slug);
    if (!resource || resource.category !== "saints") continue;
    links.push({
      slug,
      href: printableDetailPath(lang, "saints", slug),
      label: libraryTypeLabel(resource, lang),
      kind,
      previewUrl: previewPublicUrl(saintPrintablePreviewPath(resource, lang)),
      alt: saintPrintablePreviewAlt(lang, entry, kind),
      freeLabel: saintPrintableFreeLabel(lang),
    });
  }
  if (!links.length) return null;
  return {
    heading: saintPrintableHeading(lang, entry),
    subline: saintPrintableSubline(lang),
    links,
  };
}

export type SaintStoryBackLink = {
  href: string;
  label: string;
};

const EXTRA_PRINTABLE_STORY_LINKS: Record<string, SaintPrintableMapEntry> = {
  "st-joseph-stand-up-wks": {
    storySlug: "joseph",
    printableStem: "st-joseph-stand-up",
    esHeading: "santo",
    watchName: { en: "St. Joseph", es: "San José" },
  },
};

/** Back-link from a printable to the saint story, only when that story page exists. */
export function saintStoryBackLinkForPrintable(printableSlug: string, lang: ResourceLang): SaintStoryBackLink | null {
  const clean = printableSlug.trim().toLowerCase();
  const entry = mapEntryForPrintableSlug(clean) ?? EXTRA_PRINTABLE_STORY_LINKS[clean] ?? null;
  if (!entry) return null;
  const saint = getSaint(entry.storySlug);
  if (!saint) return null;
  return {
    href: saintPath(lang, saintSlug(saint, lang)),
    label: saintStoryReadLabel(lang, entry),
  };
}

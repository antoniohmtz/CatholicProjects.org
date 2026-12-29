import { catalogSheetDescription, twoSentenceDescription } from "./sheetCopy";
import {
  resourceTitle,
  type ResourceLang,
  type ResourceRecord,
} from "./resources";

export type LibrarySheetKind = "storybook" | "reference" | "coloring" | "prayer" | "other";

export type LibraryNeedId = "first-communion" | "confession" | "prayers" | "saints" | "altar-servers";

export const LIBRARY_NEEDS: Array<{ id: LibraryNeedId; en: string; es: string }> = [
  { id: "first-communion", en: "First Communion", es: "Primera Comunión" },
  { id: "confession", en: "Confession", es: "Confesión" },
  { id: "prayers", en: "Learn the Prayers", es: "Aprender las oraciones" },
  { id: "saints", en: "Saints", es: "Santos" },
  { id: "altar-servers", en: "Altar Servers", es: "Monaguillos" },
];

const STORYBOOK_TITLE_SUFFIX_EN = /\s+Printable Worksheet\s*$/i;
const STORYBOOK_TITLE_PREFIX_ES = /^(?:Hoja de Trabajo|Hoja de trabajo)\s*:\s*/i;

function slugOf(resource: ResourceRecord) {
  return resource.slug.trim().toLowerCase();
}

/** Sheet kind comes from the slug suffix, never from category plus resource_type or description words. */
export function librarySheetKind(resource: ResourceRecord): LibrarySheetKind {
  const slug = slugOf(resource);
  if (slug.endsWith("-storybook-wks")) return "storybook";
  if (slug.endsWith("-coloring-wks")) return "coloring";
  if (slug.endsWith("-ref")) return "reference";
  if (resource.category === "prayers") return "prayer";
  return "other";
}

export function printableLooksLikeColoring(resource: ResourceRecord) {
  return librarySheetKind(resource) === "coloring";
}

export function libraryTypeLabel(resource: ResourceRecord, lang: ResourceLang) {
  const kind = librarySheetKind(resource);
  if (kind === "storybook") return lang === "es" ? "Librito para doblar y colorear" : "Fold-and-Color Saint Book";
  if (kind === "reference") return lang === "es" ? "Para aprender" : "Learn About It";
  if (kind === "coloring") return lang === "es" ? "Para colorear" : "Coloring Page";
  if (kind === "prayer") return lang === "es" ? "Oración" : "Prayer";
  return lang === "es" ? "Hoja" : "Worksheet";
}

export function visitorFacingTitleText(value: string, lang: ResourceLang) {
  let title = value.trim();
  title = title.replace(STORYBOOK_TITLE_SUFFIX_EN, "").replace(STORYBOOK_TITLE_PREFIX_ES, "").trim();
  title = title.replace(/\bMini-Storybooks?\b/gi, (match) =>
    /s$/i.test(match) ? "Fold-and-Color Saint Books" : "Fold-and-Color Saint Book",
  );
  title = title.replace(/\bColoring Sheets?\b/gi, (match) => (/s$/i.test(match) ? "Coloring Pages" : "Coloring Page"));
  title = title.replace(/\bReference Sheets?\b/gi, (match) => (/s$/i.test(match) ? "Learn About It" : "Learn About It"));

  if (lang === "es") {
    title = title
      .replace(/mini[\s-]*storybooks?/gi, "Librito para doblar y colorear")
      .replace(/mini[\s-]*libros?/gi, "Librito para doblar y colorear")
      .replace(/mini[\s-]*historias?/gi, "Librito para doblar y colorear")
      .replace(/hojas? para colorear/gi, "Para colorear")
      .replace(/dibujos? para colorear(?: de)?/gi, "Para colorear")
      .replace(/^Librito para doblar y colorear:\s*/i, "")
      .replace(/^Para colorear:\s*/i, "");
    if (/^librito para doblar y colorear$/i.test(title) === false && /librito para doblar y colorear/i.test(title) === false) {
      // keep saint name titles as stored after prefix cleanup
    }
  }

  if (/reconciliation|reconciliaci[oó]n/i.test(title) && !/confession|confesi[oó]n/i.test(title)) {
    return lang === "es" ? "Confesión (Reconciliación)" : "Confession (Reconciliation)";
  }

  return title.replace(/\s{2,}/g, " ").trim();
}

export function displayResourceTitle(resource: ResourceRecord, lang: ResourceLang) {
  const raw = resourceTitle(resource, lang).trim();
  let title = visitorFacingTitleText(raw, lang);
  const kind = librarySheetKind(resource);

  if (resource.slug === "nativity-storybook-wks") {
    return lang === "es" ? "Librito de la Navidad para colorear" : "Nativity Mini Book for Kids";
  }

  if (kind === "other") {
    return resourceTitle(resource, lang).trim();
  }

  if (kind === "storybook") {
    if (resource.category === "saints") {
      if (lang === "en" && !/fold-and-color saint book/i.test(title)) {
        title = `${title.replace(/\s+Fold-and-Color Saint Book$/i, "")} Fold-and-Color Saint Book`.replace(
          /^The Story of (.+) Fold-and-Color Saint Book$/i,
          "The Story of $1 Fold-and-Color Saint Book",
        );
      }
      if (lang === "en" && /^The Story of .+\bBook$/i.test(title)) {
        title = title.replace(/^The Story of /i, "");
      }
      if (lang === "es") {
        const saint = spanishSaintName(resource);
        title = saint ? `Librito para doblar y colorear: ${saint}` : `Librito para doblar y colorear: ${title}`;
      }
    } else if (lang === "es") {
      title = title.replace(/^Librito para doblar y colorear:\s*/i, "").trim() || title;
    }
  }

  if (kind === "coloring") {
    if (lang === "en") title = title.replace(/\s+Coloring Page$/i, "") + " Coloring Page";
    if (lang === "es") {
      const saint = spanishSaintName(resource);
      title = saint ? `Para colorear: ${saint}` : title;
    }
  }

  return title.replace(/\s{2,}/g, " ").trim();
}

/** Canonical Spanish names for sheets whose slug stem is an exact match. */
const SPANISH_SAINT_SLUG_STEMS: Array<{ stem: string; name: string }> = [
  { stem: "st-tarcisius", name: "San Tarsicio" },
  { stem: "st-augustine", name: "San Agustín" },
  { stem: "st-francis-of-assisi", name: "San Francisco de Asís" },
];

const SAINT_TITLE_PREFIX_ES =
  /^(?:(?:librito para doblar y colorear|hoja para colorear|para colorear|la historia de|historia de)\s*:?\s*)+/i;
const SAINT_TITLE_PREFIX_EN = /^(?:the story of\s+)/i;
const SAINT_TITLE_SUFFIX_EN =
  /\s+(?:fold-and-color saint book|coloring (?:page|sheet)|mini-storybook|printable worksheet)$/i;

function slugMatchesSaintStem(slug: string, stem: string) {
  const clean = slug.trim().toLowerCase();
  return clean === stem || clean.startsWith(`${stem}-`);
}

/** Saint name taken from the record title, after sheet-type prefixes and suffixes are removed. */
export function saintNameFromRecord(resource: ResourceRecord, lang: ResourceLang) {
  const raw = (lang === "es" ? resource.title_es?.trim() : "") || resource.title_en.trim();
  let name = visitorFacingTitleText(raw, lang);
  if (lang === "es") {
    name = name.replace(SAINT_TITLE_PREFIX_ES, "");
  } else {
    name = name.replace(SAINT_TITLE_PREFIX_EN, "").replace(SAINT_TITLE_SUFFIX_EN, "");
  }
  return name.replace(/\s{2,}/g, " ").trim();
}

export function spanishSaintName(resource: ResourceRecord) {
  const slug = resource.slug.trim().toLowerCase();
  for (const entry of SPANISH_SAINT_SLUG_STEMS) {
    if (slugMatchesSaintStem(slug, entry.stem)) return entry.name;
  }
  if (resource.category !== "saints") return "";
  return saintNameFromRecord(resource, "es");
}

export function firstSentence(text: string) {
  const value = text.trim();
  if (!value) return "";

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (char !== "." && char !== "!" && char !== "?") continue;
    const next = value[index + 1];
    if (next && next !== " " && next !== '"' && next !== "'" && next !== "”" && next !== "’") continue;
    const before = value.slice(0, index + 1);
    if (char === "." && /\b(?:St|Sta|Ste|Mr|Mrs|Ms|Dr|Fr|Sr|Jr|Mt|Rev|cf|etc)\.$/i.test(before)) continue;
    return before.trim();
  }

  return value;
}

export function sheetDescription(resource: ResourceRecord, lang: ResourceLang, fallback: string) {
  return catalogSheetDescription(resource.slug, lang) || twoSentenceDescription(fallback);
}

export function libraryCardDescription(resource: ResourceRecord, lang: ResourceLang, description: string) {
  return sheetDescription(resource, lang, description);
}

export function compareLibraryOrder(a: ResourceRecord, b: ResourceRecord) {
  const storyDelta = Number(librarySheetKind(b) === "storybook") - Number(librarySheetKind(a) === "storybook");
  if (storyDelta) return storyDelta;
  if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
  return a.title_en.localeCompare(b.title_en);
}

export function classroomCopyForSheet(resource: ResourceRecord, lang: ResourceLang) {
  const kind = librarySheetKind(resource);
  if (kind === "storybook") {
    return lang === "es"
      ? "Imprime por una sola cara al 100%. Dobla uno antes como ejemplo. Deja que los niños lo coloreen, lo doblen y luego cuenten la historia a un compañero."
      : "Print one-sided at 100%. Fold one ahead of time as a sample. Let students color it, fold it, and then retell the story to a partner.";
  }
  if (kind === "reference") {
    return lang === "es"
      ? "Léanla juntos, conversen sobre ella y envíenla a casa en la carpeta."
      : "Read it together, talk about it, and send it home in the folder.";
  }
  if (kind === "coloring") {
    return lang === "es"
      ? "Cuenta la historia del santo mientras los niños colorean."
      : "Tell the saint's story while students color.";
  }
  return null;
}

export function isLibraryNeedId(value: string | null | undefined): value is LibraryNeedId {
  return LIBRARY_NEEDS.some((need) => need.id === value);
}

export function sheetMatchesNeed(resource: ResourceRecord, need: LibraryNeedId) {
  const blob = `${resource.slug} ${resource.title_en} ${resource.title_es ?? ""} ${resource.description_en ?? ""} ${resource.description_es ?? ""} ${catalogSheetDescription(resource.slug, "en")} ${catalogSheetDescription(resource.slug, "es")}`.toLowerCase();
  if (need === "prayers") return resource.category === "prayers";
  if (need === "saints") return resource.category === "saints";
  if (need === "altar-servers") return /tarcisius|tarsicio|altar server|monaguillo/.test(blob);
  if (need === "confession") return /reconciliation|confession|contrition|reconciliaci|confesi[oó]n|contrici/.test(blob);
  return /communion|comuni[oó]n|hail mary|ave mar|lord.?s prayer|our father|padre nuestro|glory be|gloria al padre|apostles|credo|tarcisius|tarsicio|eucharist|eucarist/.test(
    blob,
  );
}

export function availableLibraryNeeds(printables: ResourceRecord[]) {
  return LIBRARY_NEEDS.filter((need) => printables.some((item) => sheetMatchesNeed(item, need.id)));
}

export function seoSaintOrTopicName(resource: ResourceRecord, lang: ResourceLang) {
  if (lang === "es") {
    const saint = spanishSaintName(resource);
    if (saint) return saint;
    if (/reconciliation|reconciliaci/i.test(`${resource.slug} ${resource.title_en} ${resource.title_es ?? ""}`)) {
      return "Confesión (Reconciliación)";
    }
    return displayResourceTitle(resource, "es");
  }
  if (/reconciliation/i.test(`${resource.slug} ${resource.title_en}`)) return "Confession (Reconciliation)";
  return resource.title_en.replace(/\s+Mini-Storybook$/i, "").replace(/\s+Coloring (Sheet|Page)$/i, "").trim();
}

import { SAINTS, type Saint, type SaintSource } from "./saints";
import { SAINT_EDITORIAL } from "./saintEditorial";
import { SAINT_STORY_EXTRAS } from "./saintStoryExtras";
import {
  parseSaintStoryFields,
  type SaintStoryFields,
  type SaintStorySource,
} from "./saintStorySchema";
import { SAINT_TEMPLATE_DEMO, saintTemplateDemoRecord } from "./saintTemplateDemo";

const REQUIRED_COPY = ["name", "title", "feast", "patronage", "summary", "prayer", "seoTitle", "seoDescription"] as const;

export type LoadedSaint = Saint & {
  storySources: SaintStorySource[];
};

function fail(message: string): never {
  throw new Error(`Saint loader: ${message}`);
}

function assertCopy(saint: Saint, lang: "en" | "es") {
  const copy = saint[lang];
  if (!copy || typeof copy !== "object") fail(`${saint.slug}.${lang} is missing`);
  for (const key of REQUIRED_COPY) {
    if (typeof copy[key] !== "string" || !copy[key].trim()) fail(`${saint.slug}.${lang}.${key} is required`);
  }
  if (!Array.isArray(copy.bio) || copy.bio.length === 0 || copy.bio.some((line) => typeof line !== "string" || !line.trim())) {
    fail(`${saint.slug}.${lang}.bio must be a non-empty string array`);
  }
}

function fieldsFromSaint(saint: Saint): SaintStoryFields {
  const {
    slug: _slug,
    slugEs: _slugEs,
    related: _related,
    videos: _videos,
    sources: _sources,
    aliases: _aliases,
    en: _en,
    es: _es,
    ...rest
  } = saint;
  return rest;
}

function normalizeLegacySources(sources: SaintSource[]): SaintStorySource[] {
  return sources.map((source) => ({
    name_en: source.name,
    name_es: source.name,
    url: source.href,
  }));
}

export function mergeSaintStoryFields(saint: Saint, extras: SaintStoryFields = {}): SaintStoryFields {
  const fromRecord = parseSaintStoryFields(fieldsFromSaint(saint), `${saint.slug}.record`);
  const fromExtras = parseSaintStoryFields(extras, `${saint.slug}.extras`);
  return parseSaintStoryFields({ ...fromRecord, ...fromExtras }, `${saint.slug}.merged`);
}

export function loadSaintRecord(saint: Saint, extras: SaintStoryFields = SAINT_STORY_EXTRAS[saint.slug] ?? {}): LoadedSaint {
  if (!saint.slug?.trim()) fail("slug is required");
  if (!Array.isArray(saint.related)) fail(`${saint.slug}.related must be an array`);
  if (!Array.isArray(saint.videos)) fail(`${saint.slug}.videos must be an array`);
  if (!Array.isArray(saint.sources)) fail(`${saint.slug}.sources must be an array`);
  assertCopy(saint, "en");
  assertCopy(saint, "es");
  const fields = mergeSaintStoryFields(saint, extras);
  const { sources: upgradedSources, ...restFields } = fields;
  return {
    ...saint,
    ...restFields,
    storySources: upgradedSources?.length ? upgradedSources : normalizeLegacySources(saint.sources),
    related_saints: restFields.related_saints ?? saint.related,
  };
}

let cached: LoadedSaint[] | null = null;

export function loadAllSaints(): LoadedSaint[] {
  if (cached) return cached;
  const loaded = SAINTS.map((saint) => loadSaintRecord(saint));
  const slugs = new Set<string>();
  for (const saint of loaded) {
    if (slugs.has(saint.slug)) fail(`duplicate slug ${saint.slug}`);
    slugs.add(saint.slug);
    if (saint.slugEs) {
      if (slugs.has(saint.slugEs)) fail(`duplicate Spanish slug ${saint.slugEs}`);
      slugs.add(saint.slugEs);
    }
  }
  cached = loaded;
  return loaded;
}

export function saintsSortedByName(lang: "en" | "es"): LoadedSaint[] {
  return [...loadAllSaints()].sort((a, b) => a[lang].name.localeCompare(b[lang].name, lang === "es" ? "es" : "en"));
}

/** Hub order: liturgical feast date from January to December, then English name. Same order in both languages. */
export function saintsSortedByFeast(): LoadedSaint[] {
  return [...loadAllSaints()].sort((a, b) => {
    const aMonth = SAINT_EDITORIAL[a.slug]?.feastMonth ?? 99;
    const bMonth = SAINT_EDITORIAL[b.slug]?.feastMonth ?? 99;
    if (aMonth !== bMonth) return aMonth - bMonth;
    const aDay = SAINT_EDITORIAL[a.slug]?.feastDay ?? 99;
    const bDay = SAINT_EDITORIAL[b.slug]?.feastDay ?? 99;
    if (aDay !== bDay) return aDay - bDay;
    return a.en.name.localeCompare(b.en.name, "en");
  });
}

export function loadSaint(slug: string): LoadedSaint | undefined {
  const live = loadAllSaints().find((saint) => saint.slug === slug || saint.slugEs === slug);
  if (live) return live;
  if (SAINT_TEMPLATE_DEMO && (slug === "template-demo" || slug === "demo-plantilla")) {
    return loadSaintRecord(saintTemplateDemoRecord(), {
      sources: [
        {
          name_en: "TEST SOURCE NAME EN",
          name_es: "TEST SOURCE NAME ES",
          url: "https://www.catholicprojects.org",
        },
      ],
    });
  }
  return undefined;
}

export function saintSourcesForPage(saint: LoadedSaint | Saint): SaintStorySource[] {
  if ("storySources" in saint && Array.isArray(saint.storySources) && saint.storySources.length) {
    return saint.storySources;
  }
  const fields = mergeSaintStoryFields(saint, SAINT_STORY_EXTRAS[saint.slug] ?? {});
  if (fields.sources?.length) return fields.sources;
  return normalizeLegacySources(saint.sources);
}

export function resetSaintLoaderCache() {
  cached = null;
}

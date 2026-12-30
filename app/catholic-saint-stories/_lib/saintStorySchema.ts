/* Typed optional fields for Catholic Saint Stories pages.
   Content for these slots is researched separately. Empty or missing values
   must render nothing. Do not invent saint facts here. */

export type SaintLocalizedText = {
  en: string;
  es: string;
  note_en?: string;
  note_es?: string;
};

export type SaintQuickFacts = {
  feast?: SaintLocalizedText;
  apparitions?: SaintLocalizedText;
  nature?: SaintLocalizedText;
  born?: SaintLocalizedText;
  died?: SaintLocalizedText;
  canonized?: SaintLocalizedText;
  beatified?: SaintLocalizedText;
  patron_of?: SaintLocalizedText | SaintLocalizedText[];
  symbols?: SaintLocalizedText;
};

export type SaintPrayerBlock = {
  type: string;
  text_en: string;
  text_es: string;
  source: string;
  title_en?: string;
  title_es?: string;
};

export type SaintFaqItem = {
  q_en: string;
  a_en: string;
  q_es: string;
  a_es: string;
};

export type SaintReel = {
  url: string;
  status: string;
  url_en?: string | null;
  url_es?: string | null;
  status_es?: string;
  caption_en?: string;
  caption_es?: string;
};

export type SaintImage = {
  src: string;
  alt_en: string;
  alt_es: string;
  credit: string;
  credit_en?: string;
  credit_es?: string;
  source_url: string;
  license: string;
  license_url: string;
  focal_point?: string;
  object_position?: string;
  object_fit?: "cover" | "contain";
  aspect_ratio?: string;
  max_width_px?: number;
};

export type SaintStorySource = {
  name_en: string;
  name_es: string;
  url?: string;
  url_es?: string;
  key?: string;
};

export type SaintRef = {
  label_en: string;
  label_es: string;
  href?: string;
  href_es?: string;
  why_en?: string;
  why_es?: string;
};

/** Optional upgrade fields. Every key may be omitted. */
export type SaintStoryFields = {
  quote_label_en?: string;
  quote_label_es?: string;
  quote_en?: string;
  quote_es?: string;
  quote_speaker?: string;
  answer_en?: string;
  answer_es?: string;
  quick_facts?: SaintQuickFacts;
  prayer?: SaintPrayerBlock;
  faq?: SaintFaqItem[];
  kids_summary_en?: string;
  kids_summary_es?: string;
  reel?: SaintReel;
  related_saints?: string[];
  printables?: string[];
  scripture_refs?: SaintRef[];
  catechism_refs?: SaintRef[];
  image?: SaintImage;
  sources?: SaintStorySource[];
  title_en?: string;
  title_es?: string;
  date_published?: string;
  date_modified?: string;
};

export const SAINT_STORY_JSON_SCHEMA = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://www.catholicprojects.org/schemas/saint-story-fields.json",
  title: "SaintStoryFields",
  type: "object",
  additionalProperties: false,
  properties: {
    quote_label_en: { type: "string", minLength: 1 },
    quote_label_es: { type: "string", minLength: 1 },
    quote_en: { type: "string", minLength: 1 },
    quote_es: { type: "string", minLength: 1 },
    quote_speaker: { type: "string", minLength: 1 },
    answer_en: { type: "string", minLength: 1 },
    answer_es: { type: "string", minLength: 1 },
    quick_facts: {
      type: "object",
      additionalProperties: false,
      properties: {
        feast: { $ref: "#/$defs/localized" },
        apparitions: { $ref: "#/$defs/localized" },
        nature: { $ref: "#/$defs/localized" },
        born: { $ref: "#/$defs/localized" },
        died: { $ref: "#/$defs/localized" },
        canonized: { $ref: "#/$defs/localized" },
        patron_of: {
          oneOf: [
            { $ref: "#/$defs/localized" },
            { type: "array", minItems: 1, items: { $ref: "#/$defs/localized" } },
          ],
        },
        symbols: { $ref: "#/$defs/localized" },
      },
    },
    prayer: {
      type: "object",
      additionalProperties: false,
      required: ["type", "text_en", "text_es", "source"],
      properties: {
        type: { type: "string", minLength: 1 },
        text_en: { type: "string", minLength: 1 },
        text_es: { type: "string", minLength: 1 },
        source: { type: "string", minLength: 1 },
      },
    },
    faq: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["q_en", "a_en", "q_es", "a_es"],
        properties: {
          q_en: { type: "string", minLength: 1 },
          a_en: { type: "string", minLength: 1 },
          q_es: { type: "string", minLength: 1 },
          a_es: { type: "string", minLength: 1 },
        },
      },
    },
    kids_summary_en: { type: "string", minLength: 1 },
    kids_summary_es: { type: "string", minLength: 1 },
    reel: {
      type: "object",
      additionalProperties: false,
      required: ["url", "status"],
      properties: {
        url: { type: "string", minLength: 1 },
        status: { type: "string", minLength: 1 },
      },
    },
    related_saints: { type: "array", items: { type: "string", minLength: 1 } },
    printables: { type: "array", items: { type: "string", minLength: 1 } },
    scripture_refs: { type: "array", items: { $ref: "#/$defs/ref" } },
    catechism_refs: { type: "array", items: { $ref: "#/$defs/ref" } },
    image: {
      type: "object",
      additionalProperties: false,
      required: ["src", "alt_en", "alt_es", "credit", "source_url", "license", "license_url"],
      properties: {
        src: { type: "string", minLength: 1 },
        alt_en: { type: "string", minLength: 1 },
        alt_es: { type: "string", minLength: 1 },
        credit: { type: "string", minLength: 1 },
        credit_en: { type: "string", minLength: 1 },
        credit_es: { type: "string", minLength: 1 },
        source_url: { type: "string", minLength: 1 },
        license: { type: "string", minLength: 1 },
        license_url: { type: "string", minLength: 1 },
        focal_point: { type: "string", minLength: 1 },
        object_position: { type: "string", minLength: 1 },
        object_fit: { type: "string", enum: ["cover", "contain"] },
        aspect_ratio: { type: "string", minLength: 1 },
        max_width_px: { type: "number" },
      },
    },
    sources: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["name_en", "name_es"],
        properties: {
          name_en: { type: "string", minLength: 1 },
          name_es: { type: "string", minLength: 1 },
          url: { type: "string", minLength: 1 },
        },
      },
    },
    title_en: { type: "string", minLength: 1 },
    title_es: { type: "string", minLength: 1 },
    date_published: { type: "string", minLength: 1 },
    date_modified: { type: "string", minLength: 1 },
  },
  $defs: {
    localized: {
      type: "object",
      additionalProperties: false,
      required: ["en", "es"],
      properties: {
        en: { type: "string", minLength: 1 },
        es: { type: "string", minLength: 1 },
      },
    },
    ref: {
      type: "object",
      additionalProperties: false,
      required: ["label_en", "label_es"],
      properties: {
        label_en: { type: "string", minLength: 1 },
        label_es: { type: "string", minLength: 1 },
        href: { type: "string", minLength: 1 },
      },
    },
  },
} as const;

export const QUICK_FACT_KEYS = ["feast", "apparitions", "nature", "born", "died", "canonized", "beatified", "patron_of", "symbols"] as const;
export type QuickFactKey = (typeof QUICK_FACT_KEYS)[number];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}(?:[Tt ][\d:.+-Z]+)?$/;

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function localizedText(value: SaintLocalizedText | undefined, lang: "en" | "es"): string | null {
  if (!value) return null;
  const text = value[lang];
  return isNonEmptyString(text) ? text.trim() : null;
}

function fail(path: string, message: string): never {
  throw new Error(`Saint story fields: ${path} ${message}`);
}

function expectString(value: unknown, path: string) {
  if (!isNonEmptyString(value)) fail(path, "must be a non-empty string");
  return value.trim();
}

function expectLocalized(value: unknown, path: string): SaintLocalizedText {
  if (!value || typeof value !== "object") fail(path, "must be an object with en and es");
  const record = value as Record<string, unknown>;
  const localized: SaintLocalizedText = {
    en: expectString(record.en, `${path}.en`),
    es: expectString(record.es, `${path}.es`),
  };
  if (record.note_en != null) localized.note_en = expectString(record.note_en, `${path}.note_en`);
  if (record.note_es != null) localized.note_es = expectString(record.note_es, `${path}.note_es`);
  return localized;
}

function expectOptionalLocalized(value: unknown, path: string): SaintLocalizedText | undefined {
  if (value == null) return undefined;
  return expectLocalized(value, path);
}

function expectRef(value: unknown, path: string): SaintRef {
  if (!value || typeof value !== "object") fail(path, "must be an object");
  const record = value as Record<string, unknown>;
  const ref: SaintRef = {
    label_en: expectString(record.label_en, `${path}.label_en`),
    label_es: expectString(record.label_es, `${path}.label_es`),
  };
  if (record.href != null) ref.href = expectString(record.href, `${path}.href`);
  if (record.href_es != null) ref.href_es = expectString(record.href_es, `${path}.href_es`);
  if (record.why_en != null) ref.why_en = expectString(record.why_en, `${path}.why_en`);
  if (record.why_es != null) ref.why_es = expectString(record.why_es, `${path}.why_es`);
  return ref;
}

function expectStringArray(value: unknown, path: string): string[] {
  if (!Array.isArray(value)) fail(path, "must be an array of strings");
  return value.map((item, index) => expectString(item, `${path}[${index}]`));
}

/** Validate optional upgrade fields. Unknown keys are rejected. Empty objects become undefined. */
export function parseSaintStoryFields(input: unknown, path = "fields"): SaintStoryFields {
  if (input == null) return {};
  if (typeof input !== "object" || Array.isArray(input)) fail(path, "must be an object");
  const raw = input as Record<string, unknown>;
  const allowed = new Set(Object.keys(SAINT_STORY_JSON_SCHEMA.properties));
  for (const key of Object.keys(raw)) {
    if (!allowed.has(key)) fail(`${path}.${key}`, "is not a supported field");
  }

  const fields: SaintStoryFields = {};

  if (raw.quote_label_en != null) fields.quote_label_en = expectString(raw.quote_label_en, `${path}.quote_label_en`);
  if (raw.quote_label_es != null) fields.quote_label_es = expectString(raw.quote_label_es, `${path}.quote_label_es`);
  if (raw.quote_en != null) fields.quote_en = expectString(raw.quote_en, `${path}.quote_en`);
  if (raw.quote_es != null) fields.quote_es = expectString(raw.quote_es, `${path}.quote_es`);
  if (raw.quote_speaker != null) fields.quote_speaker = expectString(raw.quote_speaker, `${path}.quote_speaker`);
  if (raw.answer_en != null) fields.answer_en = expectString(raw.answer_en, `${path}.answer_en`);
  if (raw.answer_es != null) fields.answer_es = expectString(raw.answer_es, `${path}.answer_es`);
  if (raw.kids_summary_en != null) fields.kids_summary_en = expectString(raw.kids_summary_en, `${path}.kids_summary_en`);
  if (raw.kids_summary_es != null) fields.kids_summary_es = expectString(raw.kids_summary_es, `${path}.kids_summary_es`);
  if (raw.title_en != null) fields.title_en = expectString(raw.title_en, `${path}.title_en`);
  if (raw.title_es != null) fields.title_es = expectString(raw.title_es, `${path}.title_es`);

  if (raw.date_published != null) {
    const value = expectString(raw.date_published, `${path}.date_published`);
    if (!ISO_DATE.test(value)) fail(`${path}.date_published`, "must be an ISO date");
    fields.date_published = value;
  }
  if (raw.date_modified != null) {
    const value = expectString(raw.date_modified, `${path}.date_modified`);
    if (!ISO_DATE.test(value)) fail(`${path}.date_modified`, "must be an ISO date");
    fields.date_modified = value;
  }

  if (raw.quick_facts != null) {
    if (typeof raw.quick_facts !== "object" || Array.isArray(raw.quick_facts)) {
      fail(`${path}.quick_facts`, "must be an object");
    }
    const factsRaw = raw.quick_facts as Record<string, unknown>;
    for (const key of Object.keys(factsRaw)) {
      if (!QUICK_FACT_KEYS.includes(key as QuickFactKey)) fail(`${path}.quick_facts.${key}`, "is not a supported fact");
    }
    const facts: SaintQuickFacts = {};
    for (const key of QUICK_FACT_KEYS) {
      if (key === "patron_of" && Array.isArray(factsRaw[key])) {
        const items = factsRaw[key].map((item, index) =>
          expectLocalized(item, `${path}.quick_facts.patron_of[${index}]`),
        );
        if (items.length) facts.patron_of = items;
        continue;
      }
      const parsed = expectOptionalLocalized(factsRaw[key], `${path}.quick_facts.${key}`);
      if (parsed) facts[key] = parsed;
    }
    if (Object.keys(facts).length) fields.quick_facts = facts;
  }

  if (raw.prayer != null) {
    if (typeof raw.prayer !== "object" || Array.isArray(raw.prayer)) fail(`${path}.prayer`, "must be an object");
    const prayer = raw.prayer as Record<string, unknown>;
    fields.prayer = {
      type: expectString(prayer.type, `${path}.prayer.type`),
      text_en: expectString(prayer.text_en, `${path}.prayer.text_en`),
      text_es: expectString(prayer.text_es, `${path}.prayer.text_es`),
      source: expectString(prayer.source, `${path}.prayer.source`),
    };
    if (prayer.title_en != null) fields.prayer.title_en = expectString(prayer.title_en, `${path}.prayer.title_en`);
    if (prayer.title_es != null) fields.prayer.title_es = expectString(prayer.title_es, `${path}.prayer.title_es`);
  }

  if (raw.faq != null) {
    if (!Array.isArray(raw.faq)) fail(`${path}.faq`, "must be an array");
    const faq = raw.faq.map((item, index) => {
      if (!item || typeof item !== "object") fail(`${path}.faq[${index}]`, "must be an object");
      const row = item as Record<string, unknown>;
      return {
        q_en: expectString(row.q_en, `${path}.faq[${index}].q_en`),
        a_en: expectString(row.a_en, `${path}.faq[${index}].a_en`),
        q_es: expectString(row.q_es, `${path}.faq[${index}].q_es`),
        a_es: expectString(row.a_es, `${path}.faq[${index}].a_es`),
      };
    });
    if (faq.length) fields.faq = faq;
  }

  if (raw.reel != null) {
    if (typeof raw.reel !== "object" || Array.isArray(raw.reel)) fail(`${path}.reel`, "must be an object");
    const reel = raw.reel as Record<string, unknown>;
    const reelFields: SaintReel = {
      url: isNonEmptyString(reel.url) ? reel.url.trim() : "",
      status: expectString(reel.status, `${path}.reel.status`),
    };
    if (reel.url_en === null) reelFields.url_en = null;
    else if (reel.url_en != null) reelFields.url_en = expectString(reel.url_en, `${path}.reel.url_en`);
    if (reel.url_es === null) reelFields.url_es = null;
    else if (reel.url_es != null) reelFields.url_es = expectString(reel.url_es, `${path}.reel.url_es`);
    if (reel.status_es != null) reelFields.status_es = expectString(reel.status_es, `${path}.reel.status_es`);
    if (reel.caption_en != null) reelFields.caption_en = expectString(reel.caption_en, `${path}.reel.caption_en`);
    if (reel.caption_es != null) reelFields.caption_es = expectString(reel.caption_es, `${path}.reel.caption_es`);
    if (!reelFields.url && !reelFields.url_en && !reelFields.url_es) fail(`${path}.reel.url`, "must be a non-empty string");
    if (!reelFields.url) reelFields.url = (reelFields.url_en || reelFields.url_es || "") as string;
    fields.reel = reelFields;
  }

  if (raw.related_saints != null) {
    const related = expectStringArray(raw.related_saints, `${path}.related_saints`);
    if (related.length) fields.related_saints = related;
  }
  if (raw.printables != null) {
    const printables = expectStringArray(raw.printables, `${path}.printables`);
    if (printables.length) fields.printables = printables;
  }

  if (raw.scripture_refs != null) {
    if (!Array.isArray(raw.scripture_refs)) fail(`${path}.scripture_refs`, "must be an array");
    const refs = raw.scripture_refs.map((item, index) => expectRef(item, `${path}.scripture_refs[${index}]`));
    if (refs.length) fields.scripture_refs = refs;
  }
  if (raw.catechism_refs != null) {
    if (!Array.isArray(raw.catechism_refs)) fail(`${path}.catechism_refs`, "must be an array");
    const refs = raw.catechism_refs.map((item, index) => expectRef(item, `${path}.catechism_refs[${index}]`));
    if (refs.length) fields.catechism_refs = refs;
  }

  if (raw.image != null) {
    if (typeof raw.image !== "object" || Array.isArray(raw.image)) fail(`${path}.image`, "must be an object");
    const image = raw.image as Record<string, unknown>;
    fields.image = {
      src: expectString(image.src, `${path}.image.src`),
      alt_en: expectString(image.alt_en, `${path}.image.alt_en`),
      alt_es: expectString(image.alt_es, `${path}.image.alt_es`),
      credit: expectString(image.credit, `${path}.image.credit`),
      source_url: expectString(image.source_url, `${path}.image.source_url`),
      license: expectString(image.license, `${path}.image.license`),
      license_url: expectString(image.license_url, `${path}.image.license_url`),
    };
    if (image.credit_en != null) fields.image.credit_en = expectString(image.credit_en, `${path}.image.credit_en`);
    if (image.credit_es != null) fields.image.credit_es = expectString(image.credit_es, `${path}.image.credit_es`);
    if (image.focal_point != null) fields.image.focal_point = expectString(image.focal_point, `${path}.image.focal_point`);
    if (image.object_position != null) fields.image.object_position = expectString(image.object_position, `${path}.image.object_position`);
    if (image.object_fit != null) {
      const fit = expectString(image.object_fit, `${path}.image.object_fit`);
      if (fit !== "cover" && fit !== "contain") fail(`${path}.image.object_fit`, "must be cover or contain");
      fields.image.object_fit = fit;
    }
    if (image.aspect_ratio != null) fields.image.aspect_ratio = expectString(image.aspect_ratio, `${path}.image.aspect_ratio`);
    if (image.max_width_px != null) {
      if (typeof image.max_width_px !== "number" || !Number.isFinite(image.max_width_px) || image.max_width_px <= 0) {
        fail(`${path}.image.max_width_px`, "must be a positive number");
      }
      fields.image.max_width_px = image.max_width_px;
    }
  }

  if (raw.sources != null) {
    if (!Array.isArray(raw.sources)) fail(`${path}.sources`, "must be an array");
    const sources = raw.sources.map((item, index) => {
      if (!item || typeof item !== "object") fail(`${path}.sources[${index}]`, "must be an object");
      const row = item as Record<string, unknown>;
      const source: SaintStorySource = {
        name_en: expectString(row.name_en, `${path}.sources[${index}].name_en`),
        name_es: expectString(row.name_es, `${path}.sources[${index}].name_es`),
      };
      if (row.url != null) source.url = expectString(row.url, `${path}.sources[${index}].url`);
      if (row.url_es != null) source.url_es = expectString(row.url_es, `${path}.sources[${index}].url_es`);
      if (row.key != null) source.key = expectString(row.key, `${path}.sources[${index}].key`);
      return source;
    });
    if (sources.length) fields.sources = sources;
  }

  return fields;
}

type FieldSource = Omit<SaintStoryFields, "sources">;

export function saintTitleOverride(fields: FieldSource, lang: "en" | "es"): string | null {
  const title = lang === "es" ? fields.title_es : fields.title_en;
  return isNonEmptyString(title) ? title.trim() : null;
}

export function saintAnswer(fields: FieldSource, lang: "en" | "es"): string | null {
  const answer = lang === "es" ? fields.answer_es : fields.answer_en;
  return isNonEmptyString(answer) ? answer.trim() : null;
}

export function saintQuoteLabel(fields: FieldSource, lang: "en" | "es"): string | null {
  const label = lang === "es" ? fields.quote_label_es : fields.quote_label_en;
  return isNonEmptyString(label) ? label.trim() : null;
}

export function saintKidsSummary(fields: FieldSource, lang: "en" | "es"): string | null {
  const summary = lang === "es" ? fields.kids_summary_es : fields.kids_summary_en;
  return isNonEmptyString(summary) ? summary.trim() : null;
}

export function saintFaqForLang(fields: FieldSource, lang: "en" | "es") {
  if (!fields.faq?.length) return [];
  return fields.faq
    .map((item) => ({
      q: lang === "es" ? item.q_es : item.q_en,
      a: lang === "es" ? item.a_es : item.a_en,
    }))
    .filter((item) => isNonEmptyString(item.q) && isNonEmptyString(item.a));
}

export function saintImageCredit(image: SaintImage | undefined, lang: "en" | "es"): string | null {
  if (!image) return null;
  const localized = lang === "es" ? image.credit_es : image.credit_en;
  if (isNonEmptyString(localized)) return localized.trim();
  return isNonEmptyString(image.credit) ? image.credit.trim() : null;
}

export function saintImageObjectPosition(image: SaintImage | undefined): string {
  if (isNonEmptyString(image?.object_position)) return image.object_position.trim();
  const focal = image?.focal_point ?? "";
  const match = focal.match(/(\d+(?:\.\d+)?)%\s*x,\s*(\d+(?:\.\d+)?)%\s*y/i);
  if (match) return `${match[1]}% ${match[2]}%`;
  return "50% 20%";
}

export function saintPrayerText(fields: FieldSource, lang: "en" | "es"): string | null {
  if (!fields.prayer) return null;
  const text = lang === "es" ? fields.prayer.text_es : fields.prayer.text_en;
  return isNonEmptyString(text) ? text.trim() : null;
}

export function reelForLang(reel: SaintReel | undefined, lang: "en" | "es") {
  if (!reel) return null;
  const status = lang === "es" ? (reel.status_es ?? reel.status) : reel.status;
  const url = lang === "es"
    ? (reel.url_es === undefined ? reel.url : reel.url_es)
    : (reel.url_en === undefined ? reel.url : reel.url_en);
  if (status !== "ok" || !isNonEmptyString(url)) return null;
  return {
    url,
    caption: lang === "es" ? reel.caption_es ?? null : reel.caption_en ?? null,
  };
}

export function reelIsEmbeddable(reel: SaintReel | undefined): reel is SaintReel {
  return Boolean(reelForLang(reel, "en") || reelForLang(reel, "es"));
}

export function youtubeIdFromUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id || null;
    }
    if (host === "youtube.com" || host === "youtube-nocookie.com" || host === "m.youtube.com") {
      if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");
      const parts = parsed.pathname.split("/").filter(Boolean);
      if ((parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "v") && parts[1]) return parts[1];
    }
  } catch {
    return null;
  }
  return null;
}

function patronagePhrase(item: string, note: string | null) {
  if (!note) return item;
  const cleaned = note.replace(/\.$/, "").trim();
  if (!cleaned) return item;
  const phrase = cleaned.charAt(0).toLocaleLowerCase() + cleaned.slice(1);
  return `${item}: ${phrase}`;
}

export function patronageLines(patron: SaintQuickFacts["patron_of"], lang: "en" | "es") {
  const items = Array.isArray(patron) ? patron : patron ? [patron] : [];
  return items.flatMap((item) => {
    const value = localizedText(item, lang);
    if (!value) return [];
    const note = lang === "es" ? item.note_es : item.note_en;
    return [patronagePhrase(value, isNonEmptyString(note) ? note.trim() : null)];
  });
}

export type VisibleQuickFact = {
  key: (typeof QUICK_FACT_KEYS)[number];
  value: string;
  note: string | null;
  lines?: string[];
};

export function visibleQuickFacts(facts: SaintQuickFacts | undefined, lang: "en" | "es"): VisibleQuickFact[] {
  if (!facts) return [];
  return QUICK_FACT_KEYS.flatMap((key): VisibleQuickFact[] => {
    if (key === "patron_of") {
      const lines = patronageLines(facts.patron_of, lang);
      return lines.length ? [{ key, value: lines.join(" "), note: null, lines }] : [];
    }
    const fact = facts[key];
    const value = localizedText(fact, lang);
    const note = lang === "es" ? fact?.note_es : fact?.note_en;
    return value ? [{ key, value, note: isNonEmptyString(note) ? note.trim() : null }] : [];
  });
}

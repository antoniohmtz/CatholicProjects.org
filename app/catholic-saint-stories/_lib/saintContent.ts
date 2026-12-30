import content from "./saintPagesContent.json";
import images from "./saintImages.json";
import type { SaintStoryFields, SaintLocalizedText, SaintRef, SaintStorySource, SaintImage } from "./saintStorySchema";
import { saintImageObjectPosition } from "./saintStorySchema";

type Fact = {
  en: string;
  es: string;
  note_en?: string;
  note_es?: string;
};

type ContentSaint = {
  slug_en: string;
  title_en: string;
  title_es: string;
  answer_en: string;
  answer_es: string;
  quick_facts?: Record<string, Fact | Fact[]>;
  quote: null | {
    text_en: string;
    text_es: string;
    speaker?: string;
    label_en: string;
    label_es: string;
  };
  prayer?: {
    type: string;
    title_en?: string;
    title_es?: string;
    text_en: string;
    text_es: string;
    source: string;
  };
  faq?: Array<{ q_en: string; a_en: string; q_es: string; a_es: string }>;
  kids_summary_en?: string;
  kids_summary_es?: string;
  reel?: {
    url?: string | null;
    url_en?: string | null;
    url_es?: string | null;
    status: string;
    status_es?: string;
    caption_en?: string;
    caption_es?: string;
  } | null;
  related_saints?: string[];
  printables?: string[];
  scripture_refs?: Array<{
    ref_en: string;
    ref_es: string;
    url?: string | null;
    url_es?: string | null;
    why_en?: string;
    why_es?: string;
  }>;
  catechism_refs?: Array<{
    ref_en: string;
    ref_es: string;
    url?: string | null;
    url_es?: string | null;
    why_en?: string;
    why_es?: string;
  }>;
  image: null | {
    source: string;
    url?: string;
    kind?: string;
  };
  sources?: Array<{
    key: string;
    name_en: string;
    name_es: string;
    url?: string;
    url_es?: string;
  }>;
};

function factValue(fact: Fact): SaintLocalizedText {
  const value: SaintLocalizedText = { en: fact.en, es: fact.es };
  if (fact.note_en) value.note_en = fact.note_en;
  if (fact.note_es) value.note_es = fact.note_es;
  return value;
}

function joinFacts(facts: Fact[]): SaintLocalizedText {
  const value: SaintLocalizedText = {
    en: facts.map((fact) => fact.en).join("; "),
    es: facts.map((fact) => fact.es).join("; "),
  };
  const notesEn = facts.map((fact) => fact.note_en).filter(Boolean);
  const notesEs = facts.map((fact) => fact.note_es).filter(Boolean);
  if (notesEn.length) value.note_en = notesEn.join(" ");
  if (notesEs.length) value.note_es = notesEs.join(" ");
  return value;
}

type ImageRecord = {
  slug: string;
  status: string;
  alt_en?: string;
  alt_es?: string;
  file_page_url?: string;
  license?: string;
  license_url?: string;
  focal_point?: string;
  credit_en?: string | null;
  credit_es?: string | null;
};

/** Thérèse stays on the no-image hero while provenance is rechecked. */
const IMAGE_HOLD = new Set(["therese-of-lisieux", "francis-of-assisi-fallback"]);

/** Focal points after the stored files were cropped for the hero. */
const CROPPED_OBJECT_POSITION: Record<string, string> = {
  "francis-of-assisi": "24% 27%",
  "anthony-of-padua": "62% 22%",
  genesius: "49% 24%",
};

function approvedImage(slug: string): SaintImage | undefined {
  if (IMAGE_HOLD.has(slug)) return undefined;
  const record = (images as ImageRecord[]).find((item) => item.slug === slug);
  if (!record || record.status !== "found") return undefined;
  if (!record.alt_en || !record.alt_es || !record.file_page_url || !record.license || !record.license_url) return undefined;
  if (!record.credit_en || !record.credit_es) return undefined;
  const image: SaintImage = {
    src: `/saints/art/${slug}.jpg`,
    alt_en: record.alt_en,
    alt_es: record.alt_es,
    credit: record.credit_en,
    credit_en: record.credit_en,
    credit_es: record.credit_es,
    source_url: record.file_page_url,
    license: record.license,
    license_url: record.license_url,
  };
  if (record.focal_point) image.focal_point = record.focal_point;
  image.object_position = CROPPED_OBJECT_POSITION[slug] ?? saintImageObjectPosition(image);
  if (slug === "our-lady-of-guadalupe") {
    image.object_fit = "contain";
    image.aspect_ratio = "2 / 3";
  }
  if (slug === "genesius") {
    image.object_fit = "contain";
    image.aspect_ratio = "1 / 2";
  }
  // The only public-domain photograph of Saint Charbel is 419px wide.
  // Keep the portrait at or below that width so the browser never enlarges it.
  if (slug === "charbel-makhlouf") image.max_width_px = 209;
  if (slug === "dominic") {
    image.object_fit = "contain";
    image.aspect_ratio = "538 / 1119";
    image.max_width_px = 240;
  }
  return image;
}

function mapRefs(
  refs: ContentSaint["scripture_refs"],
): SaintRef[] | undefined {
  if (!refs?.length) return undefined;
  return refs.map((ref) => {
    const mapped: SaintRef = { label_en: ref.ref_en, label_es: ref.ref_es };
    if (ref.url) mapped.href = ref.url;
    if (ref.url_es) mapped.href_es = ref.url_es;
    if (ref.why_en) mapped.why_en = ref.why_en;
    if (ref.why_es) mapped.why_es = ref.why_es;
    return mapped;
  });
}

export function saintContentExtras(): Record<string, SaintStoryFields> {
  const extras: Record<string, SaintStoryFields> = {};
  for (const saint of content as ContentSaint[]) {
    const fields: SaintStoryFields = {
      title_en: saint.title_en,
      title_es: saint.title_es,
      answer_en: saint.answer_en,
      answer_es: saint.answer_es,
      kids_summary_en: saint.kids_summary_en,
      kids_summary_es: saint.kids_summary_es,
      related_saints: saint.related_saints,
      printables: saint.printables,
      date_modified: "2026-12-29",
    };

    if (saint.quick_facts) {
      const facts: NonNullable<SaintStoryFields["quick_facts"]> = {};
      const feast = saint.quick_facts.feast_day;
      if (feast && !Array.isArray(feast)) facts.feast = factValue(feast);
      for (const key of ["apparitions", "nature", "born", "died", "canonized", "beatified"] as const) {
        const fact = saint.quick_facts[key];
        if (fact && !Array.isArray(fact)) facts[key] = factValue(fact);
      }
      const patrons = saint.quick_facts.patron_of;
      if (Array.isArray(patrons) && patrons.length) facts.patron_of = patrons.map(factValue);
      else if (patrons && !Array.isArray(patrons)) facts.patron_of = factValue(patrons);
      const symbols = saint.quick_facts.symbols;
      if (Array.isArray(symbols) && symbols.length) facts.symbols = joinFacts(symbols);
      else if (symbols && !Array.isArray(symbols)) facts.symbols = factValue(symbols);
      if (Object.keys(facts).length) fields.quick_facts = facts;
    }

    if (saint.quote) {
      fields.quote_en = saint.quote.text_en;
      fields.quote_es = saint.quote.text_es;
      fields.quote_label_en = saint.quote.label_en;
      fields.quote_label_es = saint.quote.label_es;
      if (saint.quote.speaker) fields.quote_speaker = saint.quote.speaker;
    }

    if (saint.prayer) {
      fields.prayer = {
        type: saint.prayer.type,
        text_en: saint.prayer.text_en,
        text_es: saint.prayer.text_es,
        source: saint.prayer.source,
      };
      if (saint.prayer.title_en) fields.prayer.title_en = saint.prayer.title_en;
      if (saint.prayer.title_es) fields.prayer.title_es = saint.prayer.title_es;
    }

    if (saint.faq?.length) fields.faq = saint.faq;
    if (saint.reel) {
      fields.reel = {
        url: saint.reel.url || saint.reel.url_en || saint.reel.url_es || "",
        status: saint.reel.status,
        url_en: saint.reel.url_en ?? null,
        url_es: saint.reel.url_es ?? null,
        status_es: saint.reel.status_es,
        caption_en: saint.reel.caption_en,
        caption_es: saint.reel.caption_es,
      };
    }

    const scripture = mapRefs(saint.scripture_refs);
    const catechism = mapRefs(saint.catechism_refs);
    if (scripture) fields.scripture_refs = scripture;
    if (catechism) fields.catechism_refs = catechism;

    if (saint.sources?.length) {
      fields.sources = saint.sources.map((source) => {
        const mapped: SaintStorySource = {
          key: source.key,
          name_en: source.name_en,
          name_es: source.name_es,
        };
        if (source.url) mapped.url = source.url;
        if (source.url_es) mapped.url_es = source.url_es;
        return mapped;
      });
    }

    const image = approvedImage(saint.slug_en);
    if (image) fields.image = image;

    extras[saint.slug_en] = fields;
  }
  return extras;
}

import content from "./saintPagesContent.json";
import type { SaintStoryFields, SaintLocalizedText, SaintRef, SaintStorySource } from "./saintStorySchema";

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

function commonsSrc(url: string | undefined) {
  if (!url) return null;
  const marker = "/wiki/File:";
  const index = url.indexOf(marker);
  if (index === -1) return null;
  const file = decodeURIComponent(url.slice(index + marker.length));
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`;
}

function youtubeThumb(url: string | undefined) {
  if (!url) return null;
  const id = url.split("/shorts/")[1]?.split(/[?#]/)[0];
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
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
      for (const key of ["born", "died", "canonized", "beatified"] as const) {
        const fact = saint.quick_facts[key];
        if (fact && !Array.isArray(fact)) facts[key] = factValue(fact);
      }
      for (const key of ["patron_of", "symbols"] as const) {
        const fact = saint.quick_facts[key];
        if (Array.isArray(fact) && fact.length) facts[key] = joinFacts(fact);
        else if (fact && !Array.isArray(fact)) facts[key] = factValue(fact);
      }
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

    if (saint.image) {
      let src: string | null = null;
      let printableSlug: string | undefined;
      if (saint.image.kind === "public_domain") src = commonsSrc(saint.image.url);
      if (saint.image.kind === "reel_art") src = youtubeThumb(saint.image.url);
      if (saint.image.kind === "printable_art") {
        printableSlug = saint.printables?.find((slug) => slug.endsWith("-ref"));
        if (printableSlug) {
          src = `https://lxmmuwyhcbhdghziqgjr.supabase.co/storage/v1/object/public/printable-previews/${printableSlug}/${printableSlug}-en-color.png`;
        }
      }
      if (src) {
        const credit = saint.image.kind === "printable_art"
          ? "CatholicProjects.org printable art"
          : saint.image.source;
        fields.image = { src, credit, kind: saint.image.kind };
        if (printableSlug) fields.image.printable_slug = printableSlug;
      }
    }

    extras[saint.slug_en] = fields;
  }
  return extras;
}

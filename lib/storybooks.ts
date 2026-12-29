import type { ResourceLang, ResourceRecord } from "./resources";
import stFrancisStory from "./storybooks/st-francis-of-assisi-storybook-wks.json";

export type StorybookPage = {
  heading: string;
  text: string;
  refs: string[];
};

export type StorybookBack = {
  quote: string;
  quote_lines: string[];
  quote_attribution: string;
  prayer: string;
  my_prayer_title: string;
  my_prayer_prompt: string;
  credit: string;
};

export type StorybookStoryData = {
  en: StorybookPage[];
  es: StorybookPage[];
  back: Record<ResourceLang, StorybookBack>;
  sources: Record<ResourceLang, string>;
};

export type StorybookPageCopy = {
  story: StorybookStoryData;
  relatedSlugs: string[];
  seoTitle: Record<ResourceLang, string>;
};

/**
 * Per-slug fold-and-color storybooks. Add a JSON file under lib/storybooks/
 * and one entry here to give another book the same crawlable story + related links.
 */
const STORYBOOK_PAGES: Record<string, StorybookPageCopy> = {
  "st-francis-of-assisi-storybook-wks": {
    story: stFrancisStory as StorybookStoryData,
    relatedSlugs: [
      "st-francis-of-assisi-ref",
      "st-francis-of-assisi-coloring-wks",
      "nativity-story-wheel-wks",
      "nativity-storybook-wks",
      "nativity-pop-up-scene-wks",
    ],
    seoTitle: {
      en: "St. Francis of Assisi Mini Book for Kids: Free Printable",
      es: "San Francisco de Asís para colorear: minilibro gratis (PDF)",
    },
  },
};

export function getStorybookPageCopy(slug: string): StorybookPageCopy | null {
  return STORYBOOK_PAGES[slug] ?? null;
}

export function getStorybookStory(slug: string): StorybookStoryData | null {
  return getStorybookPageCopy(slug)?.story ?? null;
}

export function relatedPrintableSlugs(slug: string): string[] {
  return getStorybookPageCopy(slug)?.relatedSlugs ?? [];
}

export function storybookSeoTitle(slug: string, lang: ResourceLang): string {
  return getStorybookPageCopy(slug)?.seoTitle[lang] ?? "";
}

/** Keep only published sheets, in the curated slug order. Unpublished slugs stay listed and appear later. */
export function resolveRelatedPrintables(slugs: string[], published: ResourceRecord[]): ResourceRecord[] {
  if (!slugs.length) return [];
  const bySlug = new Map(published.map((item) => [item.slug, item]));
  const related: ResourceRecord[] = [];
  const seen = new Set<string>();
  for (const slug of slugs) {
    const item = bySlug.get(slug);
    if (!item || item.status !== "published" || seen.has(item.slug)) continue;
    related.push(item);
    seen.add(item.slug);
  }
  return related;
}

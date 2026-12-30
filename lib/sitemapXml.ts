import {
  absoluteUrl,
  getPublishedPrintables,
  printableDetailPath,
  printableHubPath,
  printableLanguageAlternates,
  printablePreviewUrls,
} from "./publicPrintables";
import { RESOURCE_CATEGORIES } from "./resources";
import { coloringCollectionAlternates } from "./coloringCollection";
import { latestSitemapDate, sitemapDate, SITEMAP_DATES } from "./sitemapDates";
import { SITE, PATHS } from "../app/catholic-saint-stories/_lib/seo";
import { SAINTS, SAINT_PATHS, saintPath } from "../app/catholic-saint-stories/_lib/saints";
import { SAINT_OG_PORTRAITS } from "../app/catholic-saint-stories/_lib/saintOgPortraits";
import { CALENDAR_PATHS, calendarHasFeastData } from "../app/catholic-saint-stories/_lib/saintCalendar";

export const SITEMAP_INDEX_PATHS = [
  "/sitemap-pages.xml",
  "/sitemap-printables.xml",
  "/sitemap-saints.xml",
] as const;

type SitemapUrl = {
  loc: string;
  lastModified: Date;
  changeFrequency: string;
  priority: number;
  languages: Record<string, string>;
  images?: string[];
};

function xmlEscape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isoDate(value: Date) {
  return value.toISOString();
}

function languageLinks(languages: Record<string, string>) {
  return Object.entries(languages)
    .map(
      ([hreflang, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${xmlEscape(hreflang)}" href="${xmlEscape(href)}" />`,
    )
    .join("\n");
}

function imageEntries(images: string[] | undefined) {
  if (!images?.length) return "";
  return images
    .filter(Boolean)
    .map((src) => `    <image:image>\n      <image:loc>${xmlEscape(src)}</image:loc>\n    </image:image>`)
    .join("\n");
}

export function renderSitemapIndex() {
  const body = SITEMAP_INDEX_PATHS.map(
    (path) => `  <sitemap>\n    <loc>${xmlEscape(`${SITE}${path}`)}</loc>\n  </sitemap>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}

export function renderUrlset(entries: SitemapUrl[]) {
  const urls = entries
    .map((entry) => {
      const images = imageEntries(entry.images);
      return [
        "  <url>",
        `    <loc>${xmlEscape(entry.loc)}</loc>`,
        languageLinks(entry.languages),
        `    <lastmod>${isoDate(entry.lastModified)}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority.toFixed(2)}</priority>`,
        images,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
}

function pair(
  en: string,
  es: string,
  lastModified: Date,
  changeFrequency: string,
  priority: number,
  images?: { en?: string[]; es?: string[] },
): SitemapUrl[] {
  const languages = { en, es, "x-default": en };
  return [
    { loc: en, lastModified, changeFrequency, priority, languages, images: images?.en },
    { loc: es, lastModified, changeFrequency, priority, languages, images: images?.es },
  ];
}

export async function pagesSitemapEntries(): Promise<SitemapUrl[]> {
  const homeModified = sitemapDate(null, SITEMAP_DATES.home);
  const privacyModified = sitemapDate(null, SITEMAP_DATES.privacy);
  const supportModified = sitemapDate(null, SITEMAP_DATES.saintSupport);
  return [
    ...pair(`${SITE}/`, `${SITE}/es`, homeModified, "weekly", 1),
    ...pair(`${SITE}/privacy`, `${SITE}/es/privacidad`, privacyModified, "yearly", 0.3),
    ...pair(`${SITE}${PATHS.en}`, `${SITE}${PATHS.es}`, supportModified, "weekly", 0.9),
  ];
}

function coverImages(resource: Parameters<typeof printablePreviewUrls>[0], lang: "en" | "es") {
  const preview = printablePreviewUrls(resource, lang).color;
  if (!preview) return [];
  const url = preview.startsWith("http") ? preview : absoluteUrl(preview);
  return [url];
}

export async function printablesSitemapEntries(): Promise<SitemapUrl[]> {
  const printables = await getPublishedPrintables();
  const hubModified = latestSitemapDate(
    printables.map((item) => item.updated_at || item.created_at),
    SITEMAP_DATES.printablesHub,
  );
  const entries: SitemapUrl[] = pair(
    absoluteUrl(printableHubPath("en")),
    absoluteUrl(printableHubPath("es")),
    hubModified,
    "weekly",
    0.95,
  );

  const coloringAlts = coloringCollectionAlternates();
  entries.push(
    ...pair(absoluteUrl(coloringAlts.en), absoluteUrl(coloringAlts.es), hubModified, "weekly", 0.92),
  );

  for (const category of RESOURCE_CATEGORIES) {
    const alts = printableLanguageAlternates(category);
    const categoryModified = latestSitemapDate(
      printables.filter((item) => item.category === category).map((item) => item.updated_at || item.created_at),
      SITEMAP_DATES.printablesHub,
    );
    entries.push(
      ...pair(absoluteUrl(alts.en), absoluteUrl(alts.es), categoryModified, "weekly", 0.9),
    );
  }

  for (const item of printables) {
    const alts = printableLanguageAlternates(item.category, item.slug);
    const printableModified = sitemapDate(item.updated_at || item.created_at, SITEMAP_DATES.printablesHub);
    entries.push(
      ...pair(
        absoluteUrl(printableDetailPath("en", item.category, item.slug)),
        absoluteUrl(printableDetailPath("es", item.category, item.slug)),
        printableModified,
        "weekly",
        0.85,
        { en: coverImages(item, "en"), es: coverImages(item, "es") },
      ),
    );
  }

  return entries;
}

function saintImages(slug: string) {
  const portrait = SAINT_OG_PORTRAITS[slug];
  if (!portrait?.file) return [];
  return [`${SITE}/og-art/${portrait.file}`];
}

export async function saintsSitemapEntries(): Promise<SitemapUrl[]> {
  const storiesModified = sitemapDate(null, SITEMAP_DATES.saintStories);
  const entries: SitemapUrl[] = pair(
    `${SITE}${SAINT_PATHS.en}`,
    `${SITE}${SAINT_PATHS.es}`,
    storiesModified,
    "weekly",
    0.8,
  );

  if (calendarHasFeastData()) {
    entries.push(
      ...pair(
        `${SITE}${CALENDAR_PATHS.en}`,
        `${SITE}${CALENDAR_PATHS.es}`,
        storiesModified,
        "weekly",
        0.7,
      ),
    );
  }

  for (const saint of SAINTS) {
    const images = saintImages(saint.slug);
    entries.push(
      ...pair(
        `${SITE}${saintPath("en", saint.slug)}`,
        `${SITE}${saintPath("es", saint.slug)}`,
        storiesModified,
        "monthly",
        0.7,
        images.length ? { en: images, es: images } : undefined,
      ),
    );
  }
  return entries;
}

export function sitemapXmlResponse(xml: string) {
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}

import type { MetadataRoute } from "next";
import {
  absoluteUrl,
  getPublishedPrintables,
  printableCategoryPath,
  printableDetailPath,
  printableHubAlternates,
  printableHubPath,
  printableLanguageAlternates,
} from "../lib/publicPrintables";
import { RESOURCE_CATEGORIES } from "../lib/resources";
import { latestSitemapDate, sitemapDate, SITEMAP_DATES } from "../lib/sitemapDates";
import { SITE, PATHS } from "./catholic-saint-stories/_lib/seo";
import { SAINTS, SAINT_PATHS, saintPath } from "./catholic-saint-stories/_lib/saints";
import { CALENDAR_PATHS, calendarHasFeastData } from "./catholic-saint-stories/_lib/saintCalendar";

export const revalidate = 60;

function printableLastModified(item: { updated_at: string | null; created_at: string | null }) {
  return sitemapDate(item.updated_at || item.created_at, SITEMAP_DATES.printablesHub);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supportLanguages = { en: `${SITE}${PATHS.en}`, es: `${SITE}${PATHS.es}` };
  const indexLanguages = { en: `${SITE}${SAINT_PATHS.en}`, es: `${SITE}${SAINT_PATHS.es}` };
  const homeModified = sitemapDate(null, SITEMAP_DATES.home);
  const privacyModified = sitemapDate(null, SITEMAP_DATES.privacy);
  const storiesModified = sitemapDate(null, SITEMAP_DATES.saintStories);
  const supportModified = sitemapDate(null, SITEMAP_DATES.saintSupport);

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/`,
      lastModified: homeModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { en: `${SITE}/`, es: `${SITE}/es`, "x-default": `${SITE}/` } },
    },
    {
      url: `${SITE}/es`,
      lastModified: homeModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { en: `${SITE}/`, es: `${SITE}/es`, "x-default": `${SITE}/` } },
    },
    {
      url: `${SITE}/privacy`,
      lastModified: privacyModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: { languages: { en: `${SITE}/privacy`, es: `${SITE}/es/privacidad`, "x-default": `${SITE}/privacy` } },
    },
    {
      url: `${SITE}/es/privacidad`,
      lastModified: privacyModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: { languages: { en: `${SITE}/privacy`, es: `${SITE}/es/privacidad`, "x-default": `${SITE}/privacy` } },
    },
  ];

  const printables = await getPublishedPrintables();
  const hubModified = latestSitemapDate(
    printables.map((item) => item.updated_at || item.created_at),
    SITEMAP_DATES.printablesHub,
  );
  const hubAlts = printableHubAlternates();
  entries.push(
    {
      url: absoluteUrl(printableHubPath("en")),
      lastModified: hubModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: absoluteUrl(hubAlts.en),
          es: absoluteUrl(hubAlts.es),
          "x-default": absoluteUrl(hubAlts["x-default"]),
        },
      },
    },
    {
      url: absoluteUrl(printableHubPath("es")),
      lastModified: hubModified,
      changeFrequency: "weekly",
      priority: 0.95,
      alternates: {
        languages: {
          en: absoluteUrl(hubAlts.en),
          es: absoluteUrl(hubAlts.es),
          "x-default": absoluteUrl(hubAlts["x-default"]),
        },
      },
    },
  );

  for (const category of RESOURCE_CATEGORIES) {
    const alts = printableLanguageAlternates(category);
    const categoryModified = latestSitemapDate(
      printables.filter((item) => item.category === category).map((item) => item.updated_at || item.created_at),
      SITEMAP_DATES.printablesHub,
    );
    entries.push(
      {
        url: absoluteUrl(printableCategoryPath("en", category)),
        lastModified: categoryModified,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: {
          languages: {
            en: absoluteUrl(alts.en),
            es: absoluteUrl(alts.es),
            "x-default": absoluteUrl(alts["x-default"]),
          },
        },
      },
      {
        url: absoluteUrl(printableCategoryPath("es", category)),
        lastModified: categoryModified,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: {
          languages: {
            en: absoluteUrl(alts.en),
            es: absoluteUrl(alts.es),
            "x-default": absoluteUrl(alts["x-default"]),
          },
        },
      },
    );
  }

  for (const item of printables) {
    const alts = printableLanguageAlternates(item.category, item.slug);
    const printableModified = printableLastModified(item);
    entries.push(
      {
        url: absoluteUrl(printableDetailPath("en", item.category, item.slug)),
        lastModified: printableModified,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: {
          languages: {
            en: absoluteUrl(alts.en),
            es: absoluteUrl(alts.es),
            "x-default": absoluteUrl(alts["x-default"]),
          },
        },
      },
      {
        url: absoluteUrl(printableDetailPath("es", item.category, item.slug)),
        lastModified: printableModified,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: {
          languages: {
            en: absoluteUrl(alts.en),
            es: absoluteUrl(alts.es),
            "x-default": absoluteUrl(alts["x-default"]),
          },
        },
      },
    );
  }

  entries.push(
    { url: `${SITE}${PATHS.en}`, lastModified: supportModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: supportLanguages } },
    { url: `${SITE}${PATHS.es}`, lastModified: supportModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: supportLanguages } },
    { url: `${SITE}${SAINT_PATHS.en}`, lastModified: storiesModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    { url: `${SITE}${SAINT_PATHS.es}`, lastModified: storiesModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    ...(calendarHasFeastData()
      ? [
          {
            url: `${SITE}${CALENDAR_PATHS.en}`,
            lastModified: storiesModified,
            changeFrequency: "weekly" as const,
            priority: 0.7,
            alternates: { languages: { en: `${SITE}${CALENDAR_PATHS.en}`, es: `${SITE}${CALENDAR_PATHS.es}` } },
          },
          {
            url: `${SITE}${CALENDAR_PATHS.es}`,
            lastModified: storiesModified,
            changeFrequency: "weekly" as const,
            priority: 0.7,
            alternates: { languages: { en: `${SITE}${CALENDAR_PATHS.en}`, es: `${SITE}${CALENDAR_PATHS.es}` } },
          },
        ]
      : []),
    ...SAINTS.flatMap((saint) => {
      const languages = { en: `${SITE}${saintPath("en", saint.slug)}`, es: `${SITE}${saintPath("es", saint.slug)}` };
      return [
        { url: languages.en, lastModified: storiesModified, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages } },
        { url: languages.es, lastModified: storiesModified, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages } },
      ];
    }),
  );

  return entries;
}

import type { MetadataRoute } from "next";
import { PORTAL_LIBRARY_LAUNCHED } from "../lib/portal";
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
import { SITE, PATHS } from "./catholic-saint-stories/_lib/seo";
import { SAINTS, SAINT_PATHS, saintPath } from "./catholic-saint-stories/_lib/saints";
import { CALENDAR_PATHS, calendarHasFeastData } from "./catholic-saint-stories/_lib/saintCalendar";

export const revalidate = 60;

function printableLastModified(
  item: { updated_at: string | null; created_at: string | null },
  fallback: Date,
) {
  for (const value of [item.updated_at, item.created_at]) {
    if (!value) continue;
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date;
  }
  return fallback;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const supportLanguages = { en: `${SITE}${PATHS.en}`, es: `${SITE}${PATHS.es}` };
  const indexLanguages = { en: `${SITE}${SAINT_PATHS.en}`, es: `${SITE}${SAINT_PATHS.es}` };
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { en: `${SITE}/`, es: `${SITE}/es`, "x-default": `${SITE}/` } },
    },
    {
      url: `${SITE}/es`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { en: `${SITE}/`, es: `${SITE}/es`, "x-default": `${SITE}/` } },
    },
    {
      url: `${SITE}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: { languages: { en: `${SITE}/privacy`, es: `${SITE}/es/privacidad`, "x-default": `${SITE}/privacy` } },
    },
    {
      url: `${SITE}/es/privacidad`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: { languages: { en: `${SITE}/privacy`, es: `${SITE}/es/privacidad`, "x-default": `${SITE}/privacy` } },
    },
  ];

  if (PORTAL_LIBRARY_LAUNCHED) {
    entries.push(
      {
        url: `${SITE}/resources`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: { languages: { en: `${SITE}/resources`, es: `${SITE}/resources`, "x-default": `${SITE}/resources` } },
      },
      {
        url: `${SITE}/resources/st-augustine-mini-stand-up-saint`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            en: `${SITE}/resources/st-augustine-mini-stand-up-saint`,
            es: `${SITE}/resources/st-augustine-mini-stand-up-saint`,
            "x-default": `${SITE}/resources/st-augustine-mini-stand-up-saint`,
          },
        },
      },
      ...[
        "/resources/st-joseph-worksheet",
        "/resources/mary-mother-of-god-worksheet",
        "/resources/our-lady-of-guadalupe-worksheet",
      ].map((path) => ({
        url: `${SITE}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: {
          languages: {
            en: `${SITE}${path}`,
            es: `${SITE}${path}`,
            "x-default": `${SITE}${path}`,
          },
        },
      })),
    );
  }

  const printables = await getPublishedPrintables();
  const hubAlts = printableHubAlternates();
  entries.push(
    {
      url: absoluteUrl(printableHubPath("en")),
      lastModified,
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
      lastModified,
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
    entries.push(
      {
        url: absoluteUrl(printableCategoryPath("en", category)),
        lastModified,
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
        lastModified,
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
    const printableModified = printableLastModified(item, lastModified);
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
    { url: `${SITE}${PATHS.en}`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: supportLanguages } },
    { url: `${SITE}${PATHS.es}`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: supportLanguages } },
    { url: `${SITE}/catholic-saint-stories`, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    { url: `${SITE}${SAINT_PATHS.en}`, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    { url: `${SITE}${SAINT_PATHS.es}`, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    ...(calendarHasFeastData()
      ? [
          {
            url: `${SITE}${CALENDAR_PATHS.en}`,
            lastModified,
            changeFrequency: "weekly" as const,
            priority: 0.7,
            alternates: { languages: { en: `${SITE}${CALENDAR_PATHS.en}`, es: `${SITE}${CALENDAR_PATHS.es}` } },
          },
          {
            url: `${SITE}${CALENDAR_PATHS.es}`,
            lastModified,
            changeFrequency: "weekly" as const,
            priority: 0.7,
            alternates: { languages: { en: `${SITE}${CALENDAR_PATHS.en}`, es: `${SITE}${CALENDAR_PATHS.es}` } },
          },
        ]
      : []),
    ...SAINTS.flatMap((saint) => {
      const languages = { en: `${SITE}${saintPath("en", saint.slug)}`, es: `${SITE}${saintPath("es", saint.slug)}` };
      return [
        { url: languages.en, lastModified, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages } },
        { url: languages.es, lastModified, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages } },
      ];
    }),
  );

  return entries;
}

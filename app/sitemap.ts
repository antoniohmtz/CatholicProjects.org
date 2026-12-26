import type { MetadataRoute } from "next";
import { PORTAL_LIBRARY_LAUNCHED } from "../lib/portal";
import { SITE, PATHS } from "./catholic-saint-stories/_lib/seo";
import { SAINTS, SAINT_PATHS, saintPath } from "./catholic-saint-stories/_lib/saints";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const supportLanguages = { en: `${SITE}${PATHS.en}`, es: `${SITE}${PATHS.es}` };
  const indexLanguages = { en: `${SITE}${SAINT_PATHS.en}`, es: `${SITE}${SAINT_PATHS.es}` };
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: { en: `${SITE}/`, es: `${SITE}/`, "x-default": `${SITE}/` } },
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

  entries.push(
    { url: `${SITE}${PATHS.en}`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: supportLanguages } },
    { url: `${SITE}${PATHS.es}`, lastModified, changeFrequency: "weekly", priority: 0.9, alternates: { languages: supportLanguages } },
    { url: `${SITE}/catholic-saint-stories`, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    { url: `${SITE}${SAINT_PATHS.en}`, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
    { url: `${SITE}${SAINT_PATHS.es}`, lastModified, changeFrequency: "weekly", priority: 0.8, alternates: { languages: indexLanguages } },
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

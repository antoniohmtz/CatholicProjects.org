/** Fixed content dates for sitemap lastmod. These are page-change dates, not build time. */
export const SITEMAP_DATES = {
  home: "2026-12-29",
  privacy: "2026-12-28",
  printablesHub: "2026-12-29",
  saintStories: "2026-12-29",
  saintSupport: "2026-12-25",
} as const;

export function sitemapDate(value: string | null | undefined, fallback: string) {
  if (!value) return new Date(`${fallback}T00:00:00.000Z`);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return new Date(`${fallback}T00:00:00.000Z`);
  return date;
}

export function latestSitemapDate(values: Array<string | null | undefined>, fallback: string) {
  let latest = 0;
  for (const value of values) {
    if (!value) continue;
    const time = Date.parse(value);
    if (!Number.isNaN(time) && time > latest) latest = time;
  }
  return latest ? new Date(latest) : sitemapDate(null, fallback);
}

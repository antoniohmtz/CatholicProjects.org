import { PATHS } from "../app/catholic-saint-stories/_lib/seo";
import { getSaint, SAINT_PATHS, saintPath } from "../app/catholic-saint-stories/_lib/saints";

export type SiteLang = "en" | "es";

export function isSpanishPath(pathname: string) {
  return pathname.includes("/santos") || pathname.includes("/apoyo");
}

export function languageSwitchHref(pathname: string, next: SiteLang): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/catholic-saint-stories") {
    return next === "es" ? SAINT_PATHS.es : SAINT_PATHS.en;
  }
  if (path === PATHS.en || path === PATHS.es) return PATHS[next];
  if (path === SAINT_PATHS.en || path === SAINT_PATHS.es) return SAINT_PATHS[next];

  const saintMatch = path.match(/^\/catholic-saint-stories\/(saints|santos)\/([^/]+)$/);
  if (saintMatch) {
    const saint = getSaint(decodeURIComponent(saintMatch[2]));
    if (saint) return saintPath(next, saint.slug);
  }

  return null;
}

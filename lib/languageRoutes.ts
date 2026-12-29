import { PATHS } from "../app/catholic-saint-stories/_lib/seo";
import { getSaint, SAINT_PATHS, saintPath } from "../app/catholic-saint-stories/_lib/saints";
import { CALENDAR_PATHS } from "../app/catholic-saint-stories/_lib/saintCalendar";
import {
  categoryFromEsSlug,
  isResourceCategorySlug,
  printableCategoryPath,
  printableDetailPath,
  printableHubPath,
} from "./publicPrintables";

export type SiteLang = "en" | "es";

export function homePath(lang: SiteLang) {
  return lang === "es" ? "/es" : "/";
}

export function isSpanishPath(pathname: string) {
  return (
    pathname.includes("/santos") ||
    pathname.includes("/calendario") ||
    pathname.includes("/apoyo") ||
    pathname === "/es" ||
    pathname.startsWith("/es/")
  );
}

export function langFromPath(pathname: string): SiteLang {
  return isSpanishPath(pathname) ? "es" : "en";
}

export function languageSwitchHref(pathname: string, next: SiteLang): string {
  const path = pathname.replace(/\/+$/, "") || "/";

  if (path === "/" || path === "/es") {
    return homePath(next);
  }

  if (path === "/privacy" || path === "/es/privacidad") {
    return next === "es" ? "/es/privacidad" : "/privacy";
  }

  if (path === "/catholic-saint-stories") {
    return next === "es" ? SAINT_PATHS.es : SAINT_PATHS.en;
  }
  if (path === PATHS.en || path === PATHS.es) return PATHS[next];
  if (path === SAINT_PATHS.en || path === SAINT_PATHS.es) return SAINT_PATHS[next];
  if (path === CALENDAR_PATHS.en || path === CALENDAR_PATHS.es) return CALENDAR_PATHS[next];

  const saintMatch = path.match(/^\/catholic-saint-stories\/(saints|santos)\/([^/]+)$/);
  if (saintMatch) {
    const saint = getSaint(decodeURIComponent(saintMatch[2]));
    if (saint) return saintPath(next, saint.slug);
  }

  if (path === "/printables" || path === "/es/imprimibles") {
    return printableHubPath(next);
  }

  const enCategoryMatch = path.match(/^\/printables\/([^/]+)$/);
  if (enCategoryMatch && isResourceCategorySlug(enCategoryMatch[1])) {
    return printableCategoryPath(next, enCategoryMatch[1]);
  }

  const esCategoryMatch = path.match(/^\/es\/imprimibles\/([^/]+)$/);
  if (esCategoryMatch) {
    const category = categoryFromEsSlug(esCategoryMatch[1]);
    if (category) return printableCategoryPath(next, category);
  }

  const enDetailMatch = path.match(/^\/printables\/([^/]+)\/([^/]+)$/);
  if (enDetailMatch && isResourceCategorySlug(enDetailMatch[1])) {
    return printableDetailPath(next, enDetailMatch[1], decodeURIComponent(enDetailMatch[2]));
  }

  const esDetailMatch = path.match(/^\/es\/imprimibles\/([^/]+)\/([^/]+)$/);
  if (esDetailMatch) {
    const category = categoryFromEsSlug(esDetailMatch[1]);
    if (category) {
      return printableDetailPath(next, category, decodeURIComponent(esDetailMatch[2]));
    }
  }

  return homePath(next);
}

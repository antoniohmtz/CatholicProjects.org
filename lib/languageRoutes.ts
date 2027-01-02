import { PATHS } from "../app/catholic-saint-stories/_lib/seo";
import { saintLanguageSwitchPath } from "./saintRouteSlugs";
import {
  categoryFromEsSlug,
  isResourceCategorySlug,
  printableCategoryPath,
  printableDetailPath,
  printableHubPath,
  COLORING_COLLECTION_EN,
  COLORING_COLLECTION_ES,
  coloringCollectionPath,
} from "./printablePaths";

const SAINT_PATHS = {
  en: "/catholic-saint-stories/saints",
  es: "/catholic-saint-stories/santos",
} as const;

const CALENDAR_PATHS = {
  en: "/catholic-saint-stories/calendar",
  es: "/catholic-saint-stories/calendario",
} as const;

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

  if (path === "/portal/login" || path === "/es/portal/login") {
    return next === "es" ? "/es/portal/login" : "/portal/login";
  }

  if (path === "/portal/set-password" || path === "/es/portal/set-password") {
    return next === "es" ? "/es/portal/set-password" : "/portal/set-password";
  }

  if (path === "/catholic-saint-stories") {
    return next === "es" ? SAINT_PATHS.es : SAINT_PATHS.en;
  }
  if (path === PATHS.en || path === PATHS.es) return PATHS[next];
  if (path === SAINT_PATHS.en || path === SAINT_PATHS.es) return SAINT_PATHS[next];
  if (path === CALENDAR_PATHS.en || path === CALENDAR_PATHS.es) return CALENDAR_PATHS[next];

  const saintMatch = path.match(/^\/catholic-saint-stories\/(saints|santos)\/([^/]+)$/);
  if (saintMatch) {
    const switched = saintLanguageSwitchPath(decodeURIComponent(saintMatch[2]), next);
    if (switched) return switched;
  }

  if (path === "/printables" || path === "/es/imprimibles") {
    return printableHubPath(next);
  }

  if (path === COLORING_COLLECTION_EN || path === COLORING_COLLECTION_ES) {
    return coloringCollectionPath(next);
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

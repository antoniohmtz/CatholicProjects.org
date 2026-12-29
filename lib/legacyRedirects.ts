/** Permanent redirects for old public URLs. Exact paths only. */
export const CANONICAL_HOST = "www.catholicprojects.org";
export const APP_HOST = "app.catholicprojects.org";

export const LEGACY_PATH_REDIRECTS: ReadonlyArray<{ source: string; destination: string }> = [
  { source: "/resources", destination: "/printables" },
  { source: "/resources/st-augustine-mini-stand-up-saint", destination: "/printables/saints/st-augustine-coloring-wks" },
  { source: "/resources/st-joseph-worksheet", destination: "/printables/saints" },
  { source: "/resources/mary-mother-of-god-worksheet", destination: "/printables/saints" },
  { source: "/resources/our-lady-of-guadalupe-worksheet", destination: "/printables/saints" },
  { source: "/catholic-saint-stories", destination: "/catholic-saint-stories/saints" },
  { source: "/about-us", destination: "/#mission" },
];

export function normalizePathname(pathname: string) {
  if (!pathname) return "/";
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function legacyRedirectDestination(pathname: string) {
  const clean = normalizePathname(pathname);
  return LEGACY_PATH_REDIRECTS.find((entry) => entry.source === clean)?.destination ?? null;
}

export function isAppHost(host: string | null | undefined) {
  const value = (host || "").split(":")[0]?.trim().toLowerCase();
  return value === APP_HOST;
}

export function canonicalAppRedirectUrl(pathname: string, search = "") {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `https://${CANONICAL_HOST}${path}${search}`;
}

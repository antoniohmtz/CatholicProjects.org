import { safeNextPath } from "./portal";
import type { ResourceLang, ResourceVariant } from "./resources";

const PENDING_KEY = "cp-pending-download";
const OPT_IN_KEY = "cp-weekly-email-opt-in";

export type PendingDownload = {
  path: string;
  slug: string;
  lang: ResourceLang;
  variant: ResourceVariant;
};

function isVariant(value: unknown): value is ResourceVariant {
  return value === "color" || value === "bw";
}

function isLang(value: unknown): value is ResourceLang {
  return value === "en" || value === "es";
}

export function downloadReturnPath(path: string, variant: ResourceVariant) {
  const safe = safeNextPath(path.split("?")[0] || path, path);
  const params = new URLSearchParams();
  params.set("download", variant);
  return `${safe}?${params.toString()}`;
}

export function readDownloadVariant(value: string | null | undefined): ResourceVariant | null {
  return isVariant(value) ? value : null;
}

export function rememberPendingDownload(pending: PendingDownload) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
}

export function readPendingDownload(): PendingDownload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingDownload>;
    if (!parsed.path || !parsed.slug || !isLang(parsed.lang) || !isVariant(parsed.variant)) return null;
    return {
      path: safeNextPath(parsed.path.split("?")[0] || parsed.path, parsed.path),
      slug: parsed.slug,
      lang: parsed.lang,
      variant: parsed.variant,
    };
  } catch {
    return null;
  }
}

export function clearPendingDownload() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(PENDING_KEY);
}

export function rememberWeeklyEmailOptIn(optedIn: boolean) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(OPT_IN_KEY, optedIn ? "1" : "0");
}

export function takeWeeklyEmailOptIn(): boolean | null {
  if (typeof window === "undefined") return null;
  const stored = window.sessionStorage.getItem(OPT_IN_KEY);
  window.sessionStorage.removeItem(OPT_IN_KEY);
  if (stored === "1") return true;
  if (stored === "0") return false;
  return null;
}

export type SiteEventType =
  | "page_view"
  | "click"
  | "preview_view"
  | "download_click"
  | "auth_prompt_shown"
  | "auth_method_selected"
  | "signup_complete"
  | "pdf_download_complete";

export type SiteTrackPayload = {
  event_type: SiteEventType;
  path: string;
  label: string | null;
  referrer_host: string | null;
  lang: "en" | "es";
};

const BOT_RE = /bot|crawl|spider|slurp|facebookexternalhit|preview|lighthouse|headless|pingdom|monitor/i;
const SHARE_RE = /^(share|copy link|copied!?|compartir|copiar enlace|¡copiado!)$/i;

export function isAdminPath(path: string) {
  return path === "/portal/admin" || path.startsWith("/portal/admin/");
}

export function isBotClient() {
  if (typeof navigator === "undefined") return true;
  if (navigator.webdriver) return true;
  return BOT_RE.test(navigator.userAgent || "");
}

export function isBotUserAgent(value: string | null) {
  return BOT_RE.test(value || "");
}

export function cleanTrackPath(value: unknown) {
  if (typeof value !== "string") return "";
  const path = value.trim().split("?")[0].split("#")[0];
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("://")) return "";
  return path.slice(0, 240);
}

export function cleanTrackLabel(value: unknown) {
  if (typeof value !== "string") return null;
  const label = value.replace(/\s+/g, " ").trim().slice(0, 80);
  return label || null;
}

export function cleanReferrerHost(value: unknown) {
  if (typeof value !== "string") return null;
  const host = value.trim().toLowerCase().replace(/^www\./, "");
  if (!host || host.includes("/") || host.includes(" ")) return null;
  return host.slice(0, 120);
}

export function referrerHostFromDocument() {
  if (typeof document === "undefined" || !document.referrer) return null;
  try {
    const url = new URL(document.referrer);
    if (url.hostname === window.location.hostname) return null;
    return cleanReferrerHost(url.hostname);
  } catch {
    return null;
  }
}

export function isShareControl(node: Element | null) {
  if (!node) return false;
  if (node.closest("[data-track-skip]")) return true;
  const text = (node.textContent || "").replace(/\s+/g, " ").trim();
  return SHARE_RE.test(text);
}

export function sendSiteEvent(payload: SiteTrackPayload) {
  if (typeof window === "undefined") return;
  if (isAdminPath(payload.path) || isBotClient()) return;

  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/track", blob)) return;
    }
  } catch {
    // Fall through to fetch.
  }

  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {
    // Tracking must never interrupt browsing.
  });
}

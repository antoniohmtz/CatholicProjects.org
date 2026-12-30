import { track } from "@vercel/analytics";
import { sendSiteEvent, type SiteEventType } from "./siteTrack";

export const FUNNEL_EVENTS = [
  "preview_view",
  "download_click",
  "auth_prompt_shown",
  "auth_method_selected",
  "signup_complete",
  "pdf_download_complete",
] as const;

export type FunnelEvent = (typeof FUNNEL_EVENTS)[number];

export function isFunnelEvent(value: string): value is FunnelEvent {
  return (FUNNEL_EVENTS as readonly string[]).includes(value);
}

export function trackFunnel({
  event,
  path,
  lang,
  label = null,
}: {
  event: FunnelEvent;
  path: string;
  lang: "en" | "es";
  label?: string | null;
}) {
  try {
    track(event, {
      lang,
      ...(label ? { label } : {}),
    });
  } catch {
    // Analytics must never interrupt the page.
  }

  sendSiteEvent({
    event_type: event as SiteEventType,
    path,
    label,
    referrer_host: null,
    lang,
  });
}

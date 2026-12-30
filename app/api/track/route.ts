import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isMissingRelation } from "../../../lib/parishForms";
import {
  cleanReferrerHost,
  cleanTrackLabel,
  cleanTrackPath,
  isAdminPath,
  isBotUserAgent,
} from "../../../lib/siteTrack";
import { getSupabaseServer, getSupabaseService } from "../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

const TYPES = new Set([
  "page_view",
  "click",
  "preview_view",
  "download_click",
  "auth_prompt_shown",
  "auth_method_selected",
  "signup_complete",
  "pdf_download_complete",
]);
const LABELED = new Set(["click", "download_click", "auth_method_selected"]);
const LANGS = new Set(["en", "es"]);

type SiteEventInsert = {
  event_type: string;
  path: string;
  label: string | null;
  referrer_host: string | null;
  lang: string | null;
};

function ok(stored: boolean, reason?: string) {
  return NextResponse.json(
    { ok: true, stored, ...(reason ? { reason } : {}) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

async function insertSiteEvent(client: SupabaseClient, row: SiteEventInsert) {
  return client.from("site_events").insert(row);
}

export async function POST(request: Request) {
  if (isBotUserAgent(request.headers.get("user-agent"))) {
    return ok(false, "ignored");
  }

  let body: unknown;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return ok(false, "invalid_json");
  }

  const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const eventType = typeof payload.event_type === "string" ? payload.event_type : "";
  const path = cleanTrackPath(payload.path);
  const label = cleanTrackLabel(payload.label);
  const referrerHost = cleanReferrerHost(payload.referrer_host);
  const lang = typeof payload.lang === "string" && LANGS.has(payload.lang) ? payload.lang : null;

  if (!TYPES.has(eventType) || !path || isAdminPath(path) || (LABELED.has(eventType) && !label)) {
    return ok(false, "ignored");
  }

  const row: SiteEventInsert = {
    event_type: eventType,
    path,
    label,
    referrer_host: referrerHost,
    lang,
  };

  try {
    const service = getSupabaseService();
    if (service) {
      const { error } = await insertSiteEvent(service, row);
      if (!error) return ok(true);
      if (isMissingRelation(error)) return ok(false, "unavailable");
    }

    const anon = getSupabaseServer();
    if (!anon) return ok(false, "unconfigured");

    const { error } = await insertSiteEvent(anon, row);
    if (!error) return ok(true);
    if (isMissingRelation(error)) return ok(false, "unavailable");
    return ok(false, "unavailable");
  } catch {
    return ok(false, "unavailable");
  }
}

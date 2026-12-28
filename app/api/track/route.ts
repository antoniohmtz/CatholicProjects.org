import { NextResponse } from "next/server";
import { isMissingRelation } from "../../../lib/parishForms";
import {
  cleanReferrerHost,
  cleanTrackLabel,
  cleanTrackPath,
  isAdminPath,
  isBotUserAgent,
} from "../../../lib/siteTrack";
import { getSupabaseService } from "../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

const TYPES = new Set(["page_view", "click"]);
const LANGS = new Set(["en", "es"]);

function ok(stored: boolean, reason?: string) {
  return NextResponse.json(
    { ok: true, stored, ...(reason ? { reason } : {}) },
    { headers: { "Cache-Control": "no-store" } },
  );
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
  const label = eventType === "click" ? cleanTrackLabel(payload.label) : null;
  const referrerHost = cleanReferrerHost(payload.referrer_host);
  const lang = typeof payload.lang === "string" && LANGS.has(payload.lang) ? payload.lang : null;

  if (!TYPES.has(eventType) || !path || isAdminPath(path) || (eventType === "click" && !label)) {
    return ok(false, "ignored");
  }

  try {
    const supabase = getSupabaseService();
    if (!supabase) return ok(false, "unconfigured");

    const { error } = await supabase.from("site_events").insert({
      event_type: eventType,
      path,
      label,
      referrer_host: referrerHost,
      lang,
    });

    if (!error) return ok(true);
    if (isMissingRelation(error)) return ok(false, "unavailable");
    return ok(false, "unavailable");
  } catch {
    return ok(false, "unavailable");
  }
}

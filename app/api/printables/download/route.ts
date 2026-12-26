import { NextResponse } from "next/server";
import { cleanText, isMissingRelation, isValidEmail, normalizeEmail } from "../../../../lib/parishForms";
import { getSupabaseUserServer } from "../../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

const ACTIONS = new Set(["print", "download"]);
const LANGUAGES = new Set(["en", "es"]);

function bearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: true, stored: false, reason: "invalid_json" });
  }

  const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const slug = cleanText(payload.resource_slug, 120);
  const title = cleanText(payload.resource_title, 180) || null;
  const action = typeof payload.action_type === "string" ? payload.action_type : "";
  const language = typeof payload.language === "string" ? payload.language : null;

  if (!slug || !ACTIONS.has(action) || (language && !LANGUAGES.has(language))) {
    return NextResponse.json({ ok: true, stored: false, reason: "invalid_input" });
  }

  const token = bearerToken(request);
  const supabase = getSupabaseUserServer(token);
  if (!supabase) {
    return NextResponse.json({ ok: true, stored: false, reason: "unconfigured" });
  }

  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  const user = userData?.user;
  if (userError || !user) {
    return NextResponse.json({ ok: true, stored: false, reason: "unsigned" });
  }

  const email = normalizeEmail(user.email);
  const { error } = await supabase.from("printable_downloads").insert({
    user_id: user.id,
    email: email && isValidEmail(email) ? email : user.email || null,
    resource_slug: slug,
    resource_title: title,
    action_type: action,
    language,
  });

  if (!error) {
    return NextResponse.json({ ok: true, stored: true });
  }

  if (isMissingRelation(error) || error.code === "PGRST301" || error.message?.toLowerCase().includes("jwt")) {
    return NextResponse.json({ ok: true, stored: false, reason: "unavailable" });
  }

  return NextResponse.json({ ok: true, stored: false, reason: "unavailable" });
}

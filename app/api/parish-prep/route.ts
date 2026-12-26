import { NextResponse } from "next/server";
import {
  cleanText,
  isParishLanguage,
  isParishRole,
  isMissingRelation,
  isValidEmail,
  normalizeEmail,
} from "../../../lib/parishForms";
import { getSupabaseServer } from "../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const email = normalizeEmail(payload.email);
  const language = payload.language ?? "en";
  const roleRaw = payload.role == null || payload.role === "" ? null : payload.role;

  if (!isValidEmail(email) || !isParishLanguage(language) || (roleRaw !== null && !isParishRole(roleRaw))) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }

  const supabase = getSupabaseServer();
  if (!supabase) {
    return NextResponse.json({ ok: true, stored: false, reason: "unconfigured" });
  }

  const { error } = await supabase.from("parish_prep_subscribers").insert({
    email,
    role: roleRaw,
    language: cleanText(language, 8),
  });

  if (!error) {
    return NextResponse.json({ ok: true, stored: true });
  }

  if (error.code === "23505") {
    return NextResponse.json({ ok: true, stored: true, reason: "already_subscribed" });
  }

  if (isMissingRelation(error) || error.code === "PGRST301" || error.message?.toLowerCase().includes("jwt")) {
    return NextResponse.json({ ok: true, stored: false, reason: "unavailable" });
  }

  return NextResponse.json({ ok: true, stored: false, reason: "unavailable" });
}

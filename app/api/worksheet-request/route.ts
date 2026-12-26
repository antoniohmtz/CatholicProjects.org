import { NextResponse } from "next/server";
import {
  cleanText,
  isMissingRelation,
  isValidEmail,
  normalizeEmail,
} from "../../../lib/parishForms";
import { getSupabaseServer } from "../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

const GRADES = new Set(["k2", "g35", "g68", "all"]);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const topic = cleanText(payload.topic, 160);
  const gradeLevel = cleanText(payload.gradeLevel, 24);
  const emailRaw = payload.email == null || payload.email === "" ? "" : normalizeEmail(payload.email);

  if (!topic || !GRADES.has(gradeLevel) || (emailRaw && !isValidEmail(emailRaw))) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }

  const supabase = getSupabaseServer();
  if (!supabase) {
    return NextResponse.json({ ok: true, stored: false, reason: "unconfigured" });
  }

  const { error } = await supabase.from("worksheet_requests").insert({
    topic,
    grade_level: gradeLevel,
    email: emailRaw || null,
  });

  if (!error) {
    return NextResponse.json({ ok: true, stored: true });
  }

  if (isMissingRelation(error) || error.code === "PGRST301" || error.message?.toLowerCase().includes("jwt")) {
    return NextResponse.json({ ok: true, stored: false, reason: "unavailable" });
  }

  return NextResponse.json({ ok: true, stored: false, reason: "unavailable" });
}

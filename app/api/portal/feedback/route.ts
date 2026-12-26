import { NextResponse } from "next/server";
import { cleanText, isMissingRelation, isValidEmail, normalizeEmail } from "../../../../lib/parishForms";
import {
  isPortalFeedbackCategory,
  isPortalFeedbackStatus,
  readPortalProfile,
} from "../../../../lib/portal";
import { getSupabaseUserServer } from "../../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

function bearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || "";
}

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

async function signedInClient(request: Request) {
  const token = bearerToken(request);
  const supabase = getSupabaseUserServer(token);
  if (!supabase) return { error: "unconfigured" as const };
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return { error: "unsigned" as const };
  return { supabase, user: data.user };
}

export async function GET(request: Request) {
  const auth = await signedInClient(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.error === "unsigned" ? 401 : 503 });
  }

  const { data, error } = await auth.supabase
    .from("feedback_messages")
    .select("id, category, subject, message, status, created_at")
    .eq("user_id", auth.user.id)
    .order("created_at", { ascending: false });

  if (error) {
    if (isMissingRelation(error)) {
      return NextResponse.json({ ok: false, error: "unavailable", messages: [] }, { status: 503 });
    }
    return NextResponse.json({ ok: false, error: "unavailable", messages: [] }, { status: 503 });
  }

  const messages = (data || []).map((row) => ({
    id: row.id,
    category: isPortalFeedbackCategory(row.category) ? row.category : "general",
    subject: asText(row.subject),
    message: asText(row.message),
    status: isPortalFeedbackStatus(row.status) ? row.status : "new",
    created_at: row.created_at,
  }));

  return NextResponse.json({ ok: true, messages });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const category = typeof payload.category === "string" ? payload.category : "";
  const subject = cleanText(payload.subject, 160);
  const message = typeof payload.message === "string" ? payload.message.replace(/\s+/g, " ").trim().slice(0, 4000) : "";

  if (!isPortalFeedbackCategory(category) || !subject || !message) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }

  const auth = await signedInClient(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.error === "unsigned" ? 401 : 503 });
  }

  const meta = readPortalProfile(auth.user);
  let fullName = meta.full_name;
  let parishName = meta.parish_name;
  let city = meta.city;

  const { data: profile, error: profileError } = await auth.supabase
    .from("profiles")
    .select("full_name, parish_name, city, title")
    .eq("id", auth.user.id)
    .maybeSingle();

  if (!profileError && profile) {
    fullName = asText(profile.full_name) || fullName;
    parishName = asText(profile.parish_name) || parishName;
    city = asText(profile.city) || city;
  }

  const email = normalizeEmail(auth.user.email);
  const { error } = await auth.supabase.from("feedback_messages").insert({
    user_id: auth.user.id,
    email: email && isValidEmail(email) ? email : auth.user.email || null,
    full_name: fullName || null,
    parish_name: parishName || null,
    city: city || null,
    category,
    subject,
    message,
    status: "new",
  });

  if (!error) {
    return NextResponse.json({ ok: true, stored: true });
  }

  if (isMissingRelation(error)) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
}

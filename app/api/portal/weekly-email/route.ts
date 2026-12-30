import { NextResponse } from "next/server";
import { isMissingRelation } from "../../../../lib/parishForms";
import { getSupabaseUserServer } from "../../../../lib/supabaseServer";

export const dynamic = "force-dynamic";

function bearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || "";
}

function isMissingColumn(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = (error.message || "").toLowerCase();
  return (
    error.code === "PGRST204" ||
    error.code === "42703" ||
    (message.includes("column") && (message.includes("does not exist") || message.includes("schema cache")))
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const optedIn = Boolean(body && typeof body === "object" && (body as { opted_in?: unknown }).opted_in === true);
  const token = bearerToken(request);
  if (!token) {
    return NextResponse.json({ ok: false, error: "unsigned" }, { status: 401 });
  }
  const supabase = getSupabaseUserServer(token);
  if (!supabase) {
    return NextResponse.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  const { data, error } = await supabase.auth.getUser(token);
  const user = data.user;
  if (error || !user) {
    return NextResponse.json({ ok: false, error: "unsigned" }, { status: 401 });
  }

  const stamped = optedIn ? new Date().toISOString() : null;
  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      weekly_liturgical_email: optedIn,
      weekly_liturgical_email_at: stamped,
    })
    .eq("id", user.id);

  if (profileError && !isMissingRelation(profileError) && !isMissingColumn(profileError)) {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  const { error: metaError } = await supabase.auth.updateUser({
    data: { weekly_liturgical_email: optedIn },
  });

  if (metaError && profileError) {
    return NextResponse.json({ ok: true, stored: false });
  }

  return NextResponse.json({ ok: true, stored: true });
}

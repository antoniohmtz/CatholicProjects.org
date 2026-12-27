import { NextResponse } from "next/server";
import { getSignedInAuth } from "../../../../../lib/portalServerAuth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const auth = await getSignedInAuth(request);
  if (!auth) {
    return NextResponse.json({ ok: false, error: "unsigned" }, { status: 401 });
  }
  if (!auth.admin) {
    return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  }
  return NextResponse.json({ ok: true, admin: true });
}

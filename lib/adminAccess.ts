import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSignedInAuth, type SignedInAuth } from "./portalServerAuth";
import { getSupabaseService } from "./supabaseServer";

export type AdminServiceAccess = {
  auth: SignedInAuth;
  service: SupabaseClient;
};

function adminJson(body: unknown, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

export function adminResponse(body: unknown, status = 200) {
  return adminJson(body, status);
}

/**
 * Verify a signed-in admin, then return the service-role client.
 * Production admin identity lives on profiles.account_role, not profiles.role.
 */
export async function requireAdminService(
  request: Request,
): Promise<AdminServiceAccess | NextResponse> {
  const auth = await getSignedInAuth(request);
  if (!auth) {
    return adminJson({ ok: false, error: "unsigned" }, 401);
  }
  if (!auth.admin) {
    return adminJson({ ok: false, error: "forbidden" }, 403);
  }

  const service = getSupabaseService();
  if (!service) {
    return adminJson({ ok: false, error: "unconfigured" }, 503);
  }

  return { auth, service };
}

export function isAdminAccess(
  value: AdminServiceAccess | NextResponse,
): value is AdminServiceAccess {
  return !(value instanceof NextResponse);
}

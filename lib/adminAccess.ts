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

async function serviceCanReadAdminProfile(service: SupabaseClient, userId: string) {
  const probe = await service.from("profiles").select("id").eq("id", userId).maybeSingle();
  return !probe.error && Boolean(probe.data?.id);
}

/**
 * Verify a signed-in admin, then return a client that can read admin data.
 * Prefer a working service-role client. If that key is missing or cannot read
 * profiles, fall back to the signed-in admin session so Supabase RLS can apply.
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
  if (service) {
    try {
      if (await serviceCanReadAdminProfile(service, auth.user.id)) {
        return { auth, service };
      }
    } catch {
      // Fall through to the signed-in admin session.
    }
  }

  return { auth, service: auth.supabase };
}

export function isAdminAccess(
  value: AdminServiceAccess | NextResponse,
): value is AdminServiceAccess {
  return !(value instanceof NextResponse);
}

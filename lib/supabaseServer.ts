import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./supabaseConfig";

export function getSupabaseServer(): SupabaseClient | null {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabaseUserServer(accessToken: string): SupabaseClient | null {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured || !accessToken) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}

export function getSupabaseService(): SupabaseClient | null {
  const { url, configured } = getSupabasePublicConfig();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";
  if (!configured || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

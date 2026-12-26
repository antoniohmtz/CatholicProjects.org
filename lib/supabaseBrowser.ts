import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicConfig } from "./supabaseConfig";

let browserClient: SupabaseClient | null | undefined;

export function getSupabaseBrowser(): SupabaseClient | null {
  if (typeof window === "undefined") return null;
  if (browserClient !== undefined) return browserClient;

  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) {
    browserClient = null;
    return null;
  }

  browserClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: "pkce",
    },
  });
  // detectSessionInUrl consumes the one-time PKCE ?code= as soon as the client
  // is created. AuthCallback must subscribe to onAuthStateChange first and
  // treat a later exchangeCodeForSession error as success if a session exists.
  return browserClient;
}

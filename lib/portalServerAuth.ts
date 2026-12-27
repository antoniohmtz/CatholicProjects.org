import type { User } from "@supabase/supabase-js";
import { requestAccessToken } from "./portalAuth";
import { getSupabaseUserServer } from "./supabaseServer";

export type SignedInAuth = {
  token: string;
  user: User;
  supabase: NonNullable<ReturnType<typeof getSupabaseUserServer>>;
  admin: boolean;
};

export async function getSignedInAuth(request: Request): Promise<SignedInAuth | null> {
  const token = requestAccessToken(request);
  const supabase = getSupabaseUserServer(token);
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("account_role")
    .eq("id", data.user.id)
    .maybeSingle();

  return {
    token,
    user: data.user,
    supabase,
    admin: profile?.account_role === "admin",
  };
}

export async function getSignedInAuthFromToken(token: string): Promise<SignedInAuth | null> {
  const headers = new Headers();
  if (token) headers.set("authorization", `Bearer ${token}`);
  return getSignedInAuth(new Request("https://catholicprojects.local/auth", { headers }));
}
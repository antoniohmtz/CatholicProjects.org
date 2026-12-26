import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isMissingRelation } from "./parishForms";
import {
  isPortalGradeGroup,
  mapLegacyTitle,
  mapPreferredLanguage,
  readPortalProfile,
  type PortalGradeGroup,
  type PortalProfileData,
  type PortalProfileLanguage,
  type PortalTitle,
} from "./portal";

export type MemberProfileRecord = PortalProfileData & {
  id: string;
  email: string;
  account_role: "member" | "admin";
};

export type MemberProfileLoad = {
  profile: MemberProfileRecord;
  tableAvailable: boolean;
};

function emptyRecord(user: User): MemberProfileRecord {
  const fromMeta = readPortalProfile(user);
  return {
    id: user.id,
    email: user.email || "",
    account_role: "member",
    ...fromMeta,
  };
}

function asText(value: unknown) {
  return typeof value === "string" ? value : "";
}

function fromRow(user: User, row: Record<string, unknown>): MemberProfileRecord {
  const fallback = emptyRecord(user);
  const title = mapLegacyTitle(row.title) || fallback.title;
  const grade = isPortalGradeGroup(row.grade_level) ? row.grade_level : fallback.grade_level;
  const language = mapPreferredLanguage(row.preferred_language) || fallback.preferred_language;
  return {
    id: user.id,
    email: asText(row.email) || fallback.email,
    full_name: asText(row.full_name) || fallback.full_name,
    title,
    role: title,
    parish_name: asText(row.parish_name) || fallback.parish_name,
    city: asText(row.city) || fallback.city,
    state_region: asText(row.state_region) || fallback.state_region,
    grade_level: grade,
    preferred_language: language,
    account_role: row.account_role === "admin" ? "admin" : "member",
    onboarding_completed: row.onboarding_completed === true || fallback.onboarding_completed,
  };
}

export async function loadMemberProfile(
  supabase: SupabaseClient,
  user: User,
): Promise<MemberProfileLoad> {
  const fallback = emptyRecord(user);
  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();

  if (error) {
    return { profile: fallback, tableAvailable: !isMissingRelation(error) };
  }

  if (!data) {
    return { profile: fallback, tableAvailable: true };
  }

  return { profile: fromRow(user, data as Record<string, unknown>), tableAvailable: true };
}

export type MemberProfileInput = {
  full_name: string;
  title: PortalTitle | "";
  parish_name: string;
  city: string;
  state_region: string;
  grade_level: PortalGradeGroup | "";
  preferred_language: PortalProfileLanguage | "";
  onboarding_completed: boolean;
};

function metadataPayload(input: MemberProfileInput) {
  return {
    full_name: input.full_name.trim(),
    title: input.title,
    role: input.title,
    parish_name: input.parish_name.trim(),
    city: input.city.trim(),
    state_region: input.state_region.trim(),
    grade_level: input.grade_level,
    preferred_language: input.preferred_language || "en",
    onboarding_completed: input.onboarding_completed,
  };
}

export async function saveMemberProfile(
  supabase: SupabaseClient,
  user: User,
  input: MemberProfileInput,
): Promise<{ ok: true; tableAvailable: boolean } | { ok: false; error: string; tableAvailable: boolean }> {
  const payload = metadataPayload(input);
  let tableAvailable = true;

  const { error: tableError } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email: user.email || null,
      full_name: payload.full_name || null,
      title: payload.title || null,
      parish_name: payload.parish_name || null,
      city: payload.city || null,
      state_region: payload.state_region || null,
      grade_level: payload.grade_level || null,
      preferred_language: payload.preferred_language,
      onboarding_completed: payload.onboarding_completed,
    },
    { onConflict: "id" },
  );

  if (tableError) {
    if (isMissingRelation(tableError)) {
      tableAvailable = false;
    } else {
      return { ok: false, error: tableError.message, tableAvailable: true };
    }
  }

  const { error: authError } = await supabase.auth.updateUser({ data: payload });
  if (authError) {
    return { ok: false, error: authError.message, tableAvailable };
  }

  return { ok: true, tableAvailable };
}

export async function markOnboardingComplete(
  supabase: SupabaseClient,
  user: User,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const current = await loadMemberProfile(supabase, user);
  const result = await saveMemberProfile(supabase, user, {
    full_name: current.profile.full_name,
    title: current.profile.title,
    parish_name: current.profile.parish_name,
    city: current.profile.city,
    state_region: current.profile.state_region,
    grade_level: current.profile.grade_level,
    preferred_language: current.profile.preferred_language,
    onboarding_completed: true,
  });
  if (!result.ok) return result;
  return { ok: true };
}

export async function needsPortalOnboarding(supabase: SupabaseClient, user: User) {
  const { profile } = await loadMemberProfile(supabase, user);
  return !profile.onboarding_completed;
}

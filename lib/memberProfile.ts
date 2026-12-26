import type { SupabaseClient, User } from "@supabase/supabase-js";
import { isMissingRelation } from "./parishForms";
import {
  isPortalFaithBackground,
  isPortalGradeGroup,
  isPortalHowHeard,
  isPortalPrimaryInterest,
  mapLegacyTitle,
  mapPreferredLanguage,
  readPortalProfile,
  type PortalFaithBackground,
  type PortalGradeGroup,
  type PortalHowHeard,
  type PortalPrimaryInterest,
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

async function withTimeout<T>(promise: PromiseLike<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      Promise.resolve(promise),
      new Promise<T>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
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
    country: asText(row.country) || fallback.country,
    grade_level: grade,
    faith_background: isPortalFaithBackground(row.faith_background)
      ? row.faith_background
      : fallback.faith_background,
    how_heard: isPortalHowHeard(row.how_heard) ? row.how_heard : fallback.how_heard,
    primary_interest: isPortalPrimaryInterest(row.primary_interest)
      ? row.primary_interest
      : fallback.primary_interest,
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
  let data: Record<string, unknown> | null = null;
  let error: { code?: string; message?: string } | null = null;

  try {
    const result = await withTimeout(
      supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      4000,
    );
    data = (result.data as Record<string, unknown> | null) || null;
    error = result.error;
  } catch {
    return { profile: fallback, tableAvailable: false };
  }

  if (error) {
    return { profile: fallback, tableAvailable: !isMissingRelation(error) };
  }

  if (!data) {
    return { profile: fallback, tableAvailable: true };
  }

  return { profile: fromRow(user, data), tableAvailable: true };
}

export type MemberProfileInput = {
  full_name: string;
  title: PortalTitle | "";
  parish_name: string;
  city: string;
  state_region: string;
  country: string;
  grade_level: PortalGradeGroup | "";
  faith_background: PortalFaithBackground | "";
  how_heard: PortalHowHeard | "";
  primary_interest: PortalPrimaryInterest | "";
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
    country: input.country.trim(),
    grade_level: input.grade_level,
    faith_background: input.faith_background,
    how_heard: input.how_heard,
    primary_interest: input.primary_interest,
    preferred_language: input.preferred_language || "en",
    onboarding_completed: input.onboarding_completed,
  };
}

function coreRow(user: User, payload: ReturnType<typeof metadataPayload>) {
  return {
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
  };
}

export async function saveMemberProfile(
  supabase: SupabaseClient,
  user: User,
  input: MemberProfileInput,
): Promise<{ ok: true; tableAvailable: boolean } | { ok: false; error: string; tableAvailable: boolean }> {
  const payload = metadataPayload(input);
  let tableAvailable = true;

  const fullRow = {
    ...coreRow(user, payload),
    country: payload.country || null,
    faith_background: payload.faith_background || null,
    how_heard: payload.how_heard || null,
    primary_interest: payload.primary_interest || null,
  };

  let { error: tableError } = await supabase.from("profiles").upsert(fullRow, { onConflict: "id" });

  if (tableError && isMissingColumn(tableError)) {
    const retry = await supabase.from("profiles").upsert(coreRow(user, payload), { onConflict: "id" });
    tableError = retry.error;
  }

  if (tableError) {
    if (isMissingRelation(tableError) || isMissingColumn(tableError)) {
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
    country: current.profile.country,
    grade_level: current.profile.grade_level,
    faith_background: current.profile.faith_background,
    how_heard: current.profile.how_heard,
    primary_interest: current.profile.primary_interest,
    preferred_language: current.profile.preferred_language,
    onboarding_completed: true,
  });
  if (result.ok === false) return result;
  return { ok: true };
}

export async function needsPortalOnboarding(supabase: SupabaseClient, user: User) {
  const { profile } = await loadMemberProfile(supabase, user);
  return !profile.onboarding_completed;
}

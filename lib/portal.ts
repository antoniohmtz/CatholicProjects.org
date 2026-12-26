export const PORTAL_HOME = "/portal";
export const PORTAL_PROFILE = "/portal/profile";
export const PORTAL_LOGIN = "/portal/login";
export const PORTAL_CALLBACK = "/auth/callback";
export const PORTAL_SUPPORT = "/catholic-saint-stories/support";
export const PORTAL_SAINT_STORIES = "/catholic-saint-stories";

/** Flip to true to reopen the signed-in printables library. */
export const PORTAL_LIBRARY_LAUNCHED = false;

const PORTAL_NEXT_KEY = "cp-portal-next";

export const PORTAL_ROLES = [
  "catechist",
  "parish_leader",
  "catholic_school_teacher",
  "parent_family",
] as const;

export type PortalRole = (typeof PORTAL_ROLES)[number];

export const PORTAL_ROLE_LABELS: Record<PortalRole, { en: string; es: string }> = {
  catechist: { en: "Catechist", es: "Catequista" },
  parish_leader: { en: "Parish Leader", es: "Líder parroquial" },
  catholic_school_teacher: { en: "Catholic School Teacher", es: "Maestro de escuela católica" },
  parent_family: { en: "Parent / Family", es: "Padre, madre o familia" },
};

export const PORTAL_PROFILE_ROLES = [
  "catechist",
  "parish_leader",
  "parent_homeschool",
  "volunteer",
  "other",
] as const;

export type PortalProfileRole = (typeof PORTAL_PROFILE_ROLES)[number];

export const PORTAL_PROFILE_ROLE_LABELS: Record<PortalProfileRole, { en: string; es: string }> = {
  catechist: { en: "Catechist / Religious Ed Teacher", es: "Catequista / maestro de educación religiosa" },
  parish_leader: { en: "Parish Leader / Coordinator", es: "Líder parroquial / coordinador" },
  parent_homeschool: { en: "Parent / Homeschool", es: "Padre, madre o educación en casa" },
  volunteer: { en: "Volunteer", es: "Voluntario" },
  other: { en: "Other", es: "Otro" },
};

export const PORTAL_GRADE_GROUPS = [
  "elementary",
  "middle",
  "confirmation",
  "family",
] as const;

export type PortalGradeGroup = (typeof PORTAL_GRADE_GROUPS)[number];

export const PORTAL_GRADE_LABELS: Record<PortalGradeGroup, { en: string; es: string }> = {
  elementary: { en: "Elementary K–5", es: "Primaria K–5" },
  middle: { en: "Middle School 6–8", es: "Secundaria 6–8" },
  confirmation: { en: "Confirmation / High School", es: "Confirmación / preparatoria" },
  family: { en: "Family / All Ages", es: "Familia / todas las edades" },
};

export const PORTAL_PREFERRED_LANGUAGES = ["en", "es", "both"] as const;

export type PortalPreferredLanguage = (typeof PORTAL_PREFERRED_LANGUAGES)[number];

export const PORTAL_LANGUAGE_LABELS: Record<PortalPreferredLanguage, { en: string; es: string }> = {
  en: { en: "English", es: "Inglés" },
  es: { en: "Español", es: "Español" },
  both: { en: "Both", es: "Ambos" },
};

export type PortalProfileData = {
  full_name: string;
  role: PortalProfileRole | "";
  parish_name: string;
  grade_level: PortalGradeGroup | "";
  preferred_language: PortalPreferredLanguage | "";
};

export function isPortalRole(value: unknown): value is PortalRole {
  return typeof value === "string" && (PORTAL_ROLES as readonly string[]).includes(value);
}

export function isPortalProfileRole(value: unknown): value is PortalProfileRole {
  return typeof value === "string" && (PORTAL_PROFILE_ROLES as readonly string[]).includes(value);
}

export function isPortalGradeGroup(value: unknown): value is PortalGradeGroup {
  return typeof value === "string" && (PORTAL_GRADE_GROUPS as readonly string[]).includes(value);
}

export function isPortalPreferredLanguage(value: unknown): value is PortalPreferredLanguage {
  return typeof value === "string" && (PORTAL_PREFERRED_LANGUAGES as readonly string[]).includes(value);
}

export function parishPrepRoleFromPortal(role: PortalRole | "" | null) {
  if (role === "catholic_school_teacher") return "teacher";
  if (role === "parent_family") return "parishioner";
  if (role === "catechist" || role === "parish_leader") return "catechist";
  return null;
}

export function portalCallbackUrl(nextPath = PORTAL_HOME) {
  const next = encodeURIComponent(safeNextPath(nextPath, PORTAL_HOME));
  return `${window.location.origin}${PORTAL_CALLBACK}?next=${next}`;
}

export function isResourcesPath(path: string) {
  return path === "/resources" || path.startsWith("/resources/");
}

export function safeNextPath(value: string | null | undefined, fallback = PORTAL_HOME) {
  if (!value) return fallback;
  let next = value.trim();
  try {
    next = decodeURIComponent(next);
  } catch {
    return fallback;
  }
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("://")) return fallback;
  if (next.startsWith("/portal/login") || next.startsWith("/login") || next.startsWith("/auth/")) {
    return fallback;
  }
  if (!PORTAL_LIBRARY_LAUNCHED && isResourcesPath(next.split("?")[0] || next)) {
    return PORTAL_HOME;
  }
  return next;
}

export function portalLoginHref(nextPath: string) {
  return `${PORTAL_LOGIN}?next=${encodeURIComponent(safeNextPath(nextPath))}`;
}

export function rememberPortalNext(path: string) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(PORTAL_NEXT_KEY, safeNextPath(path));
}

export function takePortalNext(fallback = PORTAL_HOME) {
  if (typeof window === "undefined") return fallback;
  const stored = window.sessionStorage.getItem(PORTAL_NEXT_KEY);
  window.sessionStorage.removeItem(PORTAL_NEXT_KEY);
  const params = new URLSearchParams(window.location.search);
  return safeNextPath(params.get("next") || stored, fallback);
}

type PortalUserLike = {
  email?: string | null;
  user_metadata?: Record<string, unknown> | null;
} | null;

export function portalDisplayName(user: PortalUserLike) {
  const meta = user?.user_metadata || {};
  const fullName = typeof meta.full_name === "string" ? meta.full_name.trim() : "";
  const name = typeof meta.name === "string" ? meta.name.trim() : "";
  return fullName || name || user?.email || "";
}

export function readPortalProfile(user: PortalUserLike): PortalProfileData {
  const meta = user?.user_metadata || {};
  return {
    full_name: typeof meta.full_name === "string" ? meta.full_name : typeof meta.name === "string" ? meta.name : "",
    role: isPortalProfileRole(meta.role) ? meta.role : "",
    parish_name: typeof meta.parish_name === "string" ? meta.parish_name : "",
    grade_level: isPortalGradeGroup(meta.grade_level) ? meta.grade_level : "",
    preferred_language: isPortalPreferredLanguage(meta.preferred_language) ? meta.preferred_language : "",
  };
}

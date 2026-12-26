export const PORTAL_HOME = "/portal";
export const PORTAL_PROFILE = "/portal/profile";
export const PORTAL_ONBOARDING = "/portal/onboarding";
export const PORTAL_FEEDBACK = "/portal/feedback";
export const PORTAL_LOGIN = "/portal/login";
export const PORTAL_CALLBACK = "/auth/callback";
export const PORTAL_SUPPORT = "/catholic-saint-stories/support";
export const PORTAL_SAINT_STORIES = "/catholic-saint-stories";

export const PORTAL_ONBOARDING_SKIP_KEY = "cp-portal-onboarding-skip";
export const PORTAL_ONBOARDING_SKIP_QUERY = "skip_onboarding";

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

export const PORTAL_TITLES = [
  "catechist",
  "dre_coordinator",
  "catholic_school_teacher",
  "clergy_religious",
  "parent_homeschool",
  "youth_minister",
  "volunteer",
  "parishioner",
  "other",
] as const;

export type PortalTitle = (typeof PORTAL_TITLES)[number];

export const PORTAL_TITLE_LABELS: Record<PortalTitle, { en: string; es: string }> = {
  catechist: { en: "Catechist / Faith Formation Teacher", es: "Catequista / maestro de formación en la fe" },
  dre_coordinator: { en: "Faith Formation Coordinator", es: "Coordinador de formación en la fe" },
  catholic_school_teacher: { en: "Catholic School Teacher", es: "Maestro de escuela católica" },
  clergy_religious: { en: "Priest / Deacon / Religious", es: "Sacerdote / diácono / religioso" },
  parent_homeschool: { en: "Parent / Homeschooler", es: "Padre, madre o educación en casa" },
  youth_minister: { en: "Youth Minister", es: "Ministro de jóvenes" },
  volunteer: { en: "Parish Volunteer", es: "Voluntario parroquial" },
  parishioner: { en: "Parishioner / Student", es: "Feligrés / estudiante" },
  other: { en: "Other", es: "Otro" },
};

/** @deprecated Use PORTAL_TITLES. Kept so older profile metadata still type-checks. */
export const PORTAL_PROFILE_ROLES = PORTAL_TITLES;
export type PortalProfileRole = PortalTitle;
export const PORTAL_PROFILE_ROLE_LABELS = PORTAL_TITLE_LABELS;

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

export const PORTAL_PROFILE_LANGUAGES = ["en", "es"] as const;

export type PortalProfileLanguage = (typeof PORTAL_PROFILE_LANGUAGES)[number];

export const PORTAL_LANGUAGE_LABELS: Record<PortalPreferredLanguage, { en: string; es: string }> = {
  en: { en: "English", es: "Inglés" },
  es: { en: "Español", es: "Español" },
  both: { en: "Both", es: "Ambos" },
};

export const PORTAL_PROFILE_LANGUAGE_LABELS: Record<PortalProfileLanguage, { en: string; es: string }> = {
  en: { en: "English", es: "Inglés" },
  es: { en: "Español", es: "Español" },
};

export const PORTAL_FEEDBACK_CATEGORIES = [
  "resource_request",
  "feedback",
  "general",
  "issue",
] as const;

export type PortalFeedbackCategory = (typeof PORTAL_FEEDBACK_CATEGORIES)[number];

export const PORTAL_FEEDBACK_CATEGORY_LABELS: Record<PortalFeedbackCategory, { en: string; es: string }> = {
  resource_request: { en: "Request a Resource", es: "Pedir un recurso" },
  feedback: { en: "Suggestion / Feedback", es: "Sugerencia / comentario" },
  general: { en: "General Question", es: "Pregunta general" },
  issue: { en: "Report an Issue", es: "Informar un problema" },
};

export const PORTAL_FEEDBACK_STATUSES = ["new", "reviewed", "resolved"] as const;

export type PortalFeedbackStatus = (typeof PORTAL_FEEDBACK_STATUSES)[number];

export const PORTAL_FEEDBACK_STATUS_LABELS: Record<PortalFeedbackStatus, { en: string; es: string }> = {
  new: { en: "Received", es: "Recibido" },
  reviewed: { en: "Reviewed", es: "Revisado" },
  resolved: { en: "Resolved", es: "Resuelto" },
};

export type PortalProfileData = {
  full_name: string;
  title: PortalTitle | "";
  role: PortalTitle | "";
  parish_name: string;
  city: string;
  state_region: string;
  grade_level: PortalGradeGroup | "";
  preferred_language: PortalProfileLanguage | "";
  onboarding_completed: boolean;
};

export function isPortalRole(value: unknown): value is PortalRole {
  return typeof value === "string" && (PORTAL_ROLES as readonly string[]).includes(value);
}

export function isPortalTitle(value: unknown): value is PortalTitle {
  return typeof value === "string" && (PORTAL_TITLES as readonly string[]).includes(value);
}

export function isPortalProfileRole(value: unknown): value is PortalProfileRole {
  return isPortalTitle(value);
}

export function isPortalProfileLanguage(value: unknown): value is PortalProfileLanguage {
  return typeof value === "string" && (PORTAL_PROFILE_LANGUAGES as readonly string[]).includes(value);
}

export function isPortalFeedbackCategory(value: unknown): value is PortalFeedbackCategory {
  return typeof value === "string" && (PORTAL_FEEDBACK_CATEGORIES as readonly string[]).includes(value);
}

export function isPortalFeedbackStatus(value: unknown): value is PortalFeedbackStatus {
  return typeof value === "string" && (PORTAL_FEEDBACK_STATUSES as readonly string[]).includes(value);
}

export function mapLegacyTitle(value: unknown): PortalTitle | "" {
  if (isPortalTitle(value)) return value;
  if (value === "parish_leader") return "dre_coordinator";
  if (value === "parent_family") return "parent_homeschool";
  if (value === "teacher") return "catholic_school_teacher";
  return "";
}

export function mapPreferredLanguage(value: unknown): PortalProfileLanguage | "" {
  if (isPortalProfileLanguage(value)) return value;
  if (value === "both") return "en";
  return "";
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
  window.sessionStorage.removeItem(PORTAL_NEXT_KEY);
  return fallback;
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

function metaString(meta: Record<string, unknown>, key: string) {
  return typeof meta[key] === "string" ? (meta[key] as string) : "";
}

export function readPortalProfile(user: PortalUserLike): PortalProfileData {
  const meta = user?.user_metadata || {};
  const title = mapLegacyTitle(meta.title) || mapLegacyTitle(meta.role);
  return {
    full_name: metaString(meta, "full_name") || metaString(meta, "name"),
    title,
    role: title,
    parish_name: metaString(meta, "parish_name"),
    city: metaString(meta, "city"),
    state_region: metaString(meta, "state_region"),
    grade_level: isPortalGradeGroup(meta.grade_level) ? meta.grade_level : "",
    preferred_language: mapPreferredLanguage(meta.preferred_language),
    onboarding_completed: meta.onboarding_completed === true,
  };
}

export function portalOnboardingSkipped() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get(PORTAL_ONBOARDING_SKIP_QUERY) === "1") {
    window.sessionStorage.setItem(PORTAL_ONBOARDING_SKIP_KEY, "1");
    return true;
  }
  return window.sessionStorage.getItem(PORTAL_ONBOARDING_SKIP_KEY) === "1";
}

export function rememberPortalOnboardingSkip() {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(PORTAL_ONBOARDING_SKIP_KEY, "1");
}

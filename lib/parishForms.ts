export const PARISH_ROLES = ["catechist", "parishioner", "teacher"] as const;
export const PARISH_LANGUAGES = ["en", "es", "both"] as const;

export type ParishRole = (typeof PARISH_ROLES)[number];
export type ParishLanguage = (typeof PARISH_LANGUAGES)[number];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: unknown) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string) {
  return value.length <= 160 && EMAIL_RE.test(value);
}

export function cleanText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function isParishRole(value: unknown): value is ParishRole {
  return typeof value === "string" && (PARISH_ROLES as readonly string[]).includes(value);
}

export function isParishLanguage(value: unknown): value is ParishLanguage {
  return typeof value === "string" && (PARISH_LANGUAGES as readonly string[]).includes(value);
}

export function isMissingRelation(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = (error.message || "").toLowerCase();
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    message.includes("does not exist") ||
    message.includes("could not find the table") ||
    message.includes("schema cache")
  );
}

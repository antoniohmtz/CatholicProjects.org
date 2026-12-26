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

export function isPortalRole(value: unknown): value is PortalRole {
  return typeof value === "string" && (PORTAL_ROLES as readonly string[]).includes(value);
}

export function parishPrepRoleFromPortal(role: PortalRole | "" | null) {
  if (role === "catholic_school_teacher") return "teacher";
  if (role === "parent_family") return "parishioner";
  if (role === "catechist" || role === "parish_leader") return "catechist";
  return null;
}

export function safeNextPath(value: string | null | undefined, fallback = "/resources") {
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
  return next;
}

export function portalLoginHref(nextPath: string) {
  return `/portal/login?next=${encodeURIComponent(safeNextPath(nextPath))}`;
}

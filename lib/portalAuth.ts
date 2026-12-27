export const PORTAL_ACCESS_COOKIE = "cp-sb-access";

export function bearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || "";
}

export function cookieToken(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  const parts = cookie.split(";");
  for (const part of parts) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === PORTAL_ACCESS_COOKIE) {
      try {
        return decodeURIComponent(rest.join("=").trim());
      } catch {
        return rest.join("=").trim();
      }
    }
  }
  return "";
}

export function requestAccessToken(request: Request) {
  return bearerToken(request) || cookieToken(request);
}

export function writePortalAccessCookie(token: string | null) {
  if (typeof document === "undefined") return;
  if (!token) {
    document.cookie = `${PORTAL_ACCESS_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${PORTAL_ACCESS_COOKIE}=${encodeURIComponent(token)}; path=/; max-age=604800; SameSite=Lax${secure}`;
}

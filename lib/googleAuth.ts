/** Hide the Google button only when the owner turns the flag off. */
export function isGoogleAuthEnabled() {
  const flag = (process.env.NEXT_PUBLIC_GOOGLE_AUTH_ENABLED || "").trim().toLowerCase();
  if (flag === "false" || flag === "0" || flag === "off") return false;
  return true;
}

import { readFileSync } from "node:fs";
import { AUTH_COPY, classifyAuthError, isExistingAccountSignup, isSetPasswordPath } from "../lib/accountAuth";
import { languageSwitchHref } from "../lib/languageRoutes";
import { portalLoginHref, portalSetPasswordPath, safeNextPath } from "../lib/portal";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const files = [
  "app/portal/login/PortalLogin.tsx",
  "components/printables/DownloadAuthPanel.tsx",
  "app/auth/callback/AuthCallback.tsx",
  "app/portal/set-password/SetPassword.tsx",
];

for (const file of files) {
  const source = readFileSync(file, "utf8");
  assert(!source.includes("signInWithOtp"), `${file} must not send a magic link`);
  assert(!source.includes("Email me a sign-in link"), `${file} must not show the magic-link button`);
  assert(!source.includes("Envíenme un enlace para entrar"), `${file} must not show the Spanish magic-link button`);
  assert(!source.includes("Parish Portal"), `${file} must not use Parish Portal`);
  assert(!source.includes("Portal parroquial"), `${file} must not use Portal parroquial`);
  assert(!source.includes("Parish dashboard"), `${file} must not use Parish dashboard`);
}

assert(AUTH_COPY.en.create === "Create free account", "English create button");
assert(AUTH_COPY.es.create === "Crear cuenta gratis", "Spanish create button");
assert(AUTH_COPY.es.signIn === "Iniciar sesión", "Spanish sign in");
assert(AUTH_COPY.es.forgot === "¿Olvidaste tu contraseña?", "Spanish forgot password");
assert(AUTH_COPY.es.checkTitle === "Revisa tu correo", "Spanish check email");
assert(AUTH_COPY.es.alwaysFree === "Siempre gratis.", "Spanish always free");
assert(classifyAuthError({ code: "invalid_credentials", message: "Invalid login credentials" }, "signin") === "badLogin", "wrong password");
assert(classifyAuthError({ message: "Email not confirmed" }, "signin") === "unconfirmed", "unconfirmed email");
assert(classifyAuthError({ message: "User already registered" }, "signup") === "exists", "existing account");
assert(isExistingAccountSignup({ identities: [] }), "empty identities means existing account");
assert(!isExistingAccountSignup({ identities: [{ id: "1" }] }), "identities present means new account");
assert(languageSwitchHref("/portal/login", "es") === "/es/portal/login", "login language switch to Spanish");
assert(languageSwitchHref("/es/portal/login", "en") === "/portal/login", "login language switch to English");
assert(portalLoginHref("/es/imprimibles") === "/es/portal/login?next=%2Fes%2Fimprimibles", "Spanish next uses Spanish login");
assert(portalSetPasswordPath("es") === "/es/portal/set-password", "Spanish set password path");
assert(isSetPasswordPath("/portal/set-password"), "set password path");
assert(safeNextPath("/portal/login") === "/portal", "login is not a valid next path");
assert(safeNextPath("/es/portal/login") === "/portal", "Spanish login is not a valid next path");

console.log("account auth checks passed");

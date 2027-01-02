import type { Lang } from "./useSiteLang";

export const PORTAL_SET_PASSWORD = "/portal/set-password";
export const PORTAL_SET_PASSWORD_ES = "/es/portal/set-password";
export const PORTAL_LOGIN_ES = "/es/portal/login";

export type AuthErrorKind =
  | "invalidEmail"
  | "shortPassword"
  | "badLogin"
  | "exists"
  | "unconfirmed"
  | "weakPassword"
  | "rateLimit"
  | "signupDisabled"
  | "missing"
  | "generic";

type AuthErrorLike = {
  message?: string;
  code?: string;
  status?: number;
} | null;

export function portalSetPasswordPath(lang: Lang) {
  return lang === "es" ? PORTAL_SET_PASSWORD_ES : PORTAL_SET_PASSWORD;
}

export function isSetPasswordPath(path: string) {
  const clean = path.split("?")[0] || path;
  return clean === PORTAL_SET_PASSWORD || clean === PORTAL_SET_PASSWORD_ES;
}

export function isPortalLoginPath(path: string) {
  const clean = path.split("?")[0] || path;
  return clean === "/portal/login" || clean === PORTAL_LOGIN_ES || clean === "/login";
}

export function langFromAccountPath(path: string): Lang {
  return path === "/es" || path.startsWith("/es/") ? "es" : "en";
}

export function classifyAuthError(error: AuthErrorLike, context: "signin" | "signup" | "reset" | "resend" | "update"): AuthErrorKind {
  if (!error) return "generic";
  const code = (error.code || "").toLowerCase();
  const message = (error.message || "").toLowerCase();

  if (code === "over_request_rate_limit" || code === "over_email_send_rate_limit" || message.includes("rate limit") || error.status === 429) {
    return "rateLimit";
  }
  if (code === "email_not_confirmed" || message.includes("email not confirmed") || message.includes("not confirmed")) {
    return "unconfirmed";
  }
  if (
    code === "user_already_exists" ||
    code === "email_exists" ||
    message.includes("already registered") ||
    message.includes("already been registered") ||
    message.includes("user already exists")
  ) {
    return "exists";
  }
  if (code === "weak_password" || message.includes("password should be") || message.includes("weak password") || message.includes("at least")) {
    return context === "signin" ? "badLogin" : "weakPassword";
  }
  if (code === "signup_disabled" || message.includes("signups not allowed") || message.includes("signup is disabled")) {
    return "signupDisabled";
  }
  if (
    context === "signin" &&
    (code === "invalid_credentials" || message.includes("invalid login") || message.includes("invalid credentials"))
  ) {
    return "badLogin";
  }
  if (context === "update" && (message.includes("password") || code === "same_password")) {
    return "weakPassword";
  }
  return "generic";
}

export function isExistingAccountSignup(user: { identities?: unknown[] | null } | null | undefined) {
  return Boolean(user && Array.isArray(user.identities) && user.identities.length === 0);
}

export const AUTH_COPY = {
  en: {
    language: "Language",
    mode: "Account",
    signInTab: "Sign in",
    createTab: "Create free account",
    signInTitle: "Sign in",
    createTitle: "Create a free account",
    resetTitle: "Forgot password?",
    resetLead: "Enter the email for your free account. We will send a link to choose a new password.",
    createLead: "Free Catholic worksheets in English and Spanish for catechists, parishes, and families.",
    signInLead: "Welcome back. Sign in to download clean Catholic worksheets.",
    email: "Email",
    password: "Password",
    passwordHint: "Use at least 8 characters.",
    showPassword: "Show",
    hidePassword: "Hide",
    showPasswordAria: "Show password",
    hidePasswordAria: "Hide password",
    forgot: "Forgot password?",
    sendReset: "Send reset link",
    cancelReset: "Back to sign in",
    signIn: "Sign in",
    create: "Create free account",
    google: "Continue with Google",
    optIn: "Send me a weekly note on the Church year. Optional.",
    or: "or",
    alwaysFree: "Always free.",
    haveAccount: "Already have an account? Sign in",
    needAccount: "New here? Create a free account",
    working: "Please wait…",
    checkTitle: "Check your email",
    checkLead: "We sent a message to",
    checkBody: "Open it and tap the button from Catholic Projects to confirm your free account.",
    checkDownload: "After you confirm, you will return here and the worksheet will be ready to download.",
    resend: "Resend email",
    resent: "A new confirmation email is on its way.",
    wrongEmail: "Wrong email? Go back",
    resetSentTitle: "Check your email",
    resetSent: "If that email has an account, a reset link is on its way. Open it and tap the button from Catholic Projects.",
    signedIn: "You are signed in. Opening your account…",
    missing: "Sign-in is being connected. Please try again shortly.",
    invalidEmail: "Please enter a valid email address.",
    shortPassword: "Please use a password of at least 8 characters.",
    badLogin: "That email or password did not match. Please try again.",
    exists: "That email already has an account.",
    existsAction: "Sign in",
    unconfirmed: "Please confirm your email before signing in.",
    unconfirmedAction: "Resend email",
    weakPassword: "Please choose a stronger password with at least 8 characters.",
    rateLimit: "Please wait a moment, then try again.",
    signupDisabled: "New accounts are paused for a moment. Please try again shortly.",
    generic: "Something went quiet on our side. Please try again.",
    setTitle: "Choose a new password",
    setLead: "Enter a new password for your free CatholicProjects.org account.",
    newPassword: "New password",
    savePassword: "Save password",
    saving: "Saving…",
    saved: "Your password is saved. Opening your account…",
    resetExpired: "This reset link is invalid or has expired. Request a new one from the sign-in page.",
    requestNewReset: "Request a new reset link",
  },
  es: {
    language: "Idioma",
    mode: "Cuenta",
    signInTab: "Iniciar sesión",
    createTab: "Crear cuenta gratis",
    signInTitle: "Iniciar sesión",
    createTitle: "Crear una cuenta gratis",
    resetTitle: "¿Olvidaste tu contraseña?",
    resetLead: "Escribe el correo de tu cuenta gratis. Te enviaremos un enlace para elegir una contraseña nueva.",
    createLead: "Hojas católicas gratis en español e inglés para catequistas, parroquias y familias.",
    signInLead: "Qué bueno verte de nuevo. Inicia sesión para descargar las hojas católicas limpias.",
    email: "Correo electrónico",
    password: "Contraseña",
    passwordHint: "Usa al menos 8 caracteres.",
    showPassword: "Mostrar",
    hidePassword: "Ocultar",
    showPasswordAria: "Mostrar contraseña",
    hidePasswordAria: "Ocultar contraseña",
    forgot: "¿Olvidaste tu contraseña?",
    sendReset: "Enviar enlace",
    cancelReset: "Volver a iniciar sesión",
    signIn: "Iniciar sesión",
    create: "Crear cuenta gratis",
    google: "Continuar con Google",
    optIn: "Envíenme una nota semanal sobre el año de la Iglesia. Opcional.",
    or: "o",
    alwaysFree: "Siempre gratis.",
    haveAccount: "¿Ya tienes una cuenta? Inicia sesión",
    needAccount: "¿Eres nuevo? Crea una cuenta gratis",
    working: "Espera un momento…",
    checkTitle: "Revisa tu correo",
    checkLead: "Enviamos un mensaje a",
    checkBody: "Ábrelo y pulsa el botón de Catholic Projects para confirmar tu cuenta gratis.",
    checkDownload: "Al confirmar, volverás aquí y la hoja quedará lista para descargar.",
    resend: "Reenviar correo",
    resent: "Ya va en camino un nuevo correo de confirmación.",
    wrongEmail: "¿Correo incorrecto? Volver",
    resetSentTitle: "Revisa tu correo",
    resetSent: "Si ese correo tiene una cuenta, el enlace para restablecerla ya va en camino. Ábrelo y pulsa el botón de Catholic Projects.",
    signedIn: "Ya iniciaste sesión. Abriendo tu cuenta…",
    missing: "El inicio de sesión se está conectando. Inténtalo de nuevo en un momento.",
    invalidEmail: "Escribe un correo electrónico válido.",
    shortPassword: "Usa una contraseña de al menos 8 caracteres.",
    badLogin: "Ese correo o esa contraseña no coinciden. Inténtalo de nuevo.",
    exists: "Ese correo ya tiene una cuenta.",
    existsAction: "Inicia sesión",
    unconfirmed: "Confirma tu correo antes de iniciar sesión.",
    unconfirmedAction: "Reenviar correo",
    weakPassword: "Elige una contraseña más segura, de al menos 8 caracteres.",
    rateLimit: "Espera un momento e inténtalo de nuevo.",
    signupDisabled: "Las cuentas nuevas están en pausa un momento. Inténtalo de nuevo en breve.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    setTitle: "Elige una contraseña nueva",
    setLead: "Escribe una contraseña nueva para tu cuenta gratuita de CatholicProjects.org.",
    newPassword: "Contraseña nueva",
    savePassword: "Guardar contraseña",
    saving: "Guardando…",
    saved: "Tu contraseña quedó guardada. Abriendo tu cuenta…",
    resetExpired: "Este enlace no es válido o ya venció. Pide uno nuevo desde la página de inicio de sesión.",
    requestNewReset: "Pedir un enlace nuevo",
  },
} as const;

export function authErrorText(kind: AuthErrorKind, lang: Lang) {
  const t = AUTH_COPY[lang];
  switch (kind) {
    case "invalidEmail":
      return t.invalidEmail;
    case "shortPassword":
      return t.shortPassword;
    case "badLogin":
      return t.badLogin;
    case "exists":
      return t.exists;
    case "unconfirmed":
      return t.unconfirmed;
    case "weakPassword":
      return t.weakPassword;
    case "rateLimit":
      return t.rateLimit;
    case "signupDisabled":
      return t.signupDisabled;
    case "missing":
      return t.missing;
    default:
      return t.generic;
  }
}

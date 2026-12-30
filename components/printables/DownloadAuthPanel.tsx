"use client";

import { FormEvent, useState } from "react";
import BusyLabel from "../BusyLabel";
import GoogleMark from "../GoogleMark";
import { isGoogleAuthEnabled } from "../../lib/googleAuth";
import { isValidEmail, normalizeEmail } from "../../lib/parishForms";
import { trackFunnel } from "../../lib/funnelTrack";
import {
  downloadReturnPath,
  rememberPendingDownload,
  rememberWeeklyEmailOptIn,
  type PendingDownload,
} from "../../lib/pendingDownload";
import { portalCallbackUrl, rememberPortalNext } from "../../lib/portal";
import { writePortalAccessCookie } from "../../lib/portalAuth";
import { saveWeeklyEmailOptIn } from "../../lib/weeklyEmail";
import { getSupabaseBrowser } from "../../lib/supabaseBrowser";
import type { ResourceLang } from "../../lib/resources";
import styles from "./printables.module.css";

const COPY = {
  en: {
    title: "Free account",
    lead: "Every worksheet, English and Spanish, color and coloring versions.",
    google: "Continue with Google",
    or: "or",
    email: "Email",
    magic: "Email me a sign-in link",
    magicSent: "Check your email for the sign-in link. After you open it, this worksheet will be ready to download.",
    passwordToggle: "Use a password instead",
    hidePasswordForm: "Use a sign-in link instead",
    password: "Password",
    showPassword: "Show",
    hidePassword: "Hide",
    create: "Create free account",
    signIn: "Sign in",
    haveAccount: "Already have an account? Sign in",
    needAccount: "Need an account? Create one free",
    optIn: "Send me a weekly note on the Church year. Optional.",
    working: "Please wait…",
    confirm: "Check your email to confirm your free account. After you confirm, this worksheet will be ready to download.",
    close: "Not now",
    missing: "Sign-in is being connected. Please try again shortly.",
    invalidEmail: "Please enter a valid email address.",
    shortPassword: "Please use a password of at least 8 characters.",
    badLogin: "That email or password did not match. Please try again.",
    exists: "That email already has an account. Please sign in.",
    generic: "Something went quiet on our side. Please try again.",
  },
  es: {
    title: "Cuenta gratis",
    lead: "Todas las hojas, en inglés y en español, a color y para colorear.",
    google: "Continuar con Google",
    or: "o",
    email: "Correo electrónico",
    magic: "Envíenme un enlace para entrar",
    magicSent: "Revisa tu correo para el enlace de acceso. Al abrirlo, esta hoja quedará lista para descargar.",
    passwordToggle: "Usar una contraseña",
    hidePasswordForm: "Usar un enlace de acceso",
    password: "Contraseña",
    showPassword: "Mostrar",
    hidePassword: "Ocultar",
    create: "Crear cuenta gratis",
    signIn: "Iniciar sesión",
    haveAccount: "¿Ya tienes cuenta? Inicia sesión",
    needAccount: "¿Necesitas una cuenta? Créala gratis",
    optIn: "Envíenme una nota semanal sobre el año de la Iglesia. Opcional.",
    working: "Espera un momento…",
    confirm: "Revisa tu correo para confirmar tu cuenta gratuita. Al confirmar, esta hoja quedará lista para descargar.",
    close: "Ahora no",
    missing: "El inicio de sesión se está conectando. Inténtalo de nuevo en un momento.",
    invalidEmail: "Escribe un correo electrónico válido.",
    shortPassword: "Usa una contraseña de al menos 8 caracteres.",
    badLogin: "Ese correo o esa contraseña no coinciden. Inténtalo de nuevo.",
    exists: "Ese correo ya tiene una cuenta. Inicia sesión.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
  },
} as const;

type Mode = "create" | "signin";

type Props = {
  lang: ResourceLang;
  pending: PendingDownload;
  onClose: () => void;
  onSignedIn: () => void;
};

export default function DownloadAuthPanel({ lang, pending, onClose, onSignedIn }: Props) {
  const t = COPY[lang];
  const googleEnabled = isGoogleAuthEnabled();
  const [mode, setMode] = useState<Mode>("create");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [usePassword, setUsePassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [optIn, setOptIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const returnPath = downloadReturnPath(pending.path, pending.variant);

  const persistIntent = () => {
    rememberPendingDownload(pending);
    rememberWeeklyEmailOptIn(optIn);
    rememberPortalNext(returnPath);
  };

  const finishSignedIn = async (isNewAccount: boolean) => {
    if (isNewAccount || optIn) {
      await saveWeeklyEmailOptIn(optIn);
    }
    if (isNewAccount) {
      trackFunnel({
        event: "signup_complete",
        path: pending.path,
        lang,
        label: pending.variant,
      });
    }
    onSignedIn();
  };

  async function continueWithGoogle() {
    setError("");
    setNotice("");
    trackFunnel({ event: "auth_method_selected", path: pending.path, lang, label: "google" });
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError(t.missing);
      return;
    }
    persistIntent();
    setBusy(true);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: portalCallbackUrl(returnPath) },
    });
    if (oauthError) {
      setBusy(false);
      setError(oauthError.message || t.generic);
    }
  }

  async function sendMagicLink(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    const address = normalizeEmail(email);
    if (!isValidEmail(address)) {
      setError(t.invalidEmail);
      return;
    }
    trackFunnel({ event: "auth_method_selected", path: pending.path, lang, label: "magic" });
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError(t.missing);
      return;
    }
    persistIntent();
    setBusy(true);
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: address,
      options: {
        emailRedirectTo: portalCallbackUrl(returnPath),
        shouldCreateUser: true,
        data: { weekly_liturgical_email: optIn },
      },
    });
    setBusy(false);
    if (otpError) {
      setError(otpError.message || t.generic);
      return;
    }
    setNotice(t.magicSent);
  }

  async function submitPassword(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    const address = normalizeEmail(email);
    if (!isValidEmail(address)) {
      setError(t.invalidEmail);
      return;
    }
    if (password.length < 8) {
      setError(t.shortPassword);
      return;
    }
    trackFunnel({ event: "auth_method_selected", path: pending.path, lang, label: "password" });
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError(t.missing);
      return;
    }
    persistIntent();
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: address,
          password,
        });
        if (signInError) {
          setError(t.badLogin);
          return;
        }
        const session = (await supabase.auth.getSession()).data.session;
        writePortalAccessCookie(session?.access_token ?? null);
        await finishSignedIn(false);
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: address,
        password,
        options: {
          emailRedirectTo: portalCallbackUrl(returnPath),
          data: { weekly_liturgical_email: optIn },
        },
      });
      if (signUpError) {
        const message = signUpError.message.toLowerCase();
        setError(message.includes("already") ? t.exists : signUpError.message || t.generic);
        return;
      }
      if (data.session) {
        writePortalAccessCookie(data.session.access_token);
        await finishSignedIn(true);
        return;
      }
      setNotice(t.confirm);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.authPanel} role="dialog" aria-labelledby="download-auth-title" aria-modal="false">
      <h2 id="download-auth-title">{t.title}</h2>
      <p className={styles.authLead}>{t.lead}</p>

      <label className={styles.optIn}>
        <input
          type="checkbox"
          checked={optIn}
          onChange={(event) => setOptIn(event.target.checked)}
        />
        <span>{t.optIn}</span>
      </label>

      {googleEnabled ? (
        <button
          type="button"
          className={styles.googleBtn}
          onClick={continueWithGoogle}
          disabled={busy}
          aria-busy={busy}
          data-track="cta:Continue with Google"
        >
          <GoogleMark />
          {busy ? t.working : t.google}
        </button>
      ) : null}

      {googleEnabled ? (
        <p className={styles.authOr}>
          <span>{t.or}</span>
        </p>
      ) : null}

      {!usePassword ? (
        <form className={styles.authForm} onSubmit={sendMagicLink} aria-busy={busy}>
          <label className={styles.authField}>
            <span>{t.email}</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <button type="submit" className={styles.authSubmit} disabled={busy} aria-busy={busy}>
            {busy ? <BusyLabel label={t.working} /> : t.magic}
          </button>
        </form>
      ) : (
        <form className={styles.authForm} onSubmit={submitPassword} aria-busy={busy}>
          <label className={styles.authField}>
            <span>{t.email}</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className={styles.authField}>
            <span>{t.password}</span>
            <span className={styles.passwordWrap}>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete={mode === "create" ? "new-password" : "current-password"}
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className={styles.reveal}
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? t.hidePassword : t.showPassword}
              </button>
            </span>
          </label>
          <button type="submit" className={styles.authSubmit} disabled={busy} aria-busy={busy}>
            {busy ? <BusyLabel label={t.working} /> : mode === "create" ? t.create : t.signIn}
          </button>
        </form>
      )}

      <button
        type="button"
        className={styles.authSwitch}
        onClick={() => {
          setUsePassword((value) => !value);
          setError("");
          setNotice("");
        }}
      >
        {usePassword ? t.hidePasswordForm : t.passwordToggle}
      </button>

      {usePassword ? (
        <button
          type="button"
          className={styles.authSwitch}
          onClick={() => {
            setMode((value) => (value === "create" ? "signin" : "create"));
            setError("");
            setNotice("");
          }}
        >
          {mode === "create" ? t.haveAccount : t.needAccount}
        </button>
      ) : null}

      {notice ? (
        <p className={styles.authNotice} role="status">
          {notice}
        </p>
      ) : null}
      {error ? (
        <p className={styles.authError} role="alert">
          {error}
        </p>
      ) : null}

      <button type="button" className={styles.authClose} onClick={onClose}>
        {t.close}
      </button>
    </div>
  );
}

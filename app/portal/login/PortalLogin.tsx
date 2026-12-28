"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  PORTAL_HOME,
  portalCallbackUrl,
  rememberPortalNext,
  safeNextPath,
} from "../../../lib/portal";
import { isValidEmail, normalizeEmail } from "../../../lib/parishForms";
import { writePortalAccessCookie } from "../../../lib/portalAuth";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { useSiteLang, type Lang } from "../../../lib/useSiteLang";
import BusyLabel from "../../../components/BusyLabel";
import styles from "./portalLogin.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";
const LANG_KEY = "cp-lang";

const COPY = {
  en: {
    language: "Language",
    mode: "Account",
    signInTab: "Sign in",
    createTab: "Create free account",
    signInTitle: "Sign in",
    createTitle: "Create a free account",
    resetTitle: "Reset password",
    subtitle: "Free Catholic printables for catechists, parishes, and families.",
    email: "Email",
    password: "Password",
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
    or: "or",
    working: "Please wait…",
    confirm: "Check your email to confirm your free account.",
    resetSent: "If that email has an account, a reset link is on its way.",
    signedIn: "You are signed in. Opening your account…",
    missing: "Sign-in is being connected. Please try again shortly.",
    invalidEmail: "Please enter a valid email address.",
    shortPassword: "Please use a password of at least 8 characters.",
    badLogin: "That email or password did not match. Please try again.",
    exists: "That email already has an account. Please sign in.",
    generic: "Something went quiet on our side. Please try again.",
  },
  es: {
    language: "Idioma",
    mode: "Cuenta",
    signInTab: "Iniciar sesión",
    createTab: "Crear cuenta gratis",
    signInTitle: "Iniciar sesión",
    createTitle: "Crear una cuenta gratis",
    resetTitle: "Restablecer contraseña",
    subtitle: "Materiales católicos gratuitos para imprimir, para catequistas, parroquias y familias.",
    email: "Correo electrónico",
    password: "Contraseña",
    showPassword: "Mostrar",
    hidePassword: "Ocultar",
    showPasswordAria: "Mostrar contraseña",
    hidePasswordAria: "Ocultar contraseña",
    forgot: "¿Olvidaste la contraseña?",
    sendReset: "Enviar enlace",
    cancelReset: "Volver a iniciar sesión",
    signIn: "Iniciar sesión",
    create: "Crear cuenta gratis",
    google: "Continuar con Google",
    or: "o",
    working: "Espera un momento…",
    confirm: "Revisa tu correo para confirmar tu cuenta gratuita.",
    resetSent: "Si ese correo tiene una cuenta, el enlace de restablecimiento ya va en camino.",
    signedIn: "Ya iniciaste sesión. Abriendo tu cuenta…",
    missing: "El inicio de sesión se está conectando. Inténtalo de nuevo en un momento.",
    invalidEmail: "Escribe un correo electrónico válido.",
    shortPassword: "Usa una contraseña de al menos 8 caracteres.",
    badLogin: "Ese correo o esa contraseña no coinciden. Inténtalo de nuevo.",
    exists: "Ese correo ya tiene una cuenta. Inicia sesión.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
  },
} as const;

type Tab = "signin" | "create";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1C3.4 21.3 7.4 24 12 24z" />
      <path fill="#FBBC05" d="M5.4 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.6.4-2.4V6.5H1.4C.5 8.2 0 10.1 0 12s.5 3.8 1.4 5.5l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.4 0 3.4 2.7 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8z" />
    </svg>
  );
}

export default function PortalLogin() {
  const siteLang = useSiteLang();
  const [lang, setLang] = useState<Lang>(siteLang);
  const t = COPY[lang];
  const [tab, setTab] = useState<Tab>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [nextPath, setNextPath] = useState(PORTAL_HOME);

  useEffect(() => {
    setLang(siteLang);
  }, [siteLang]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = safeNextPath(params.get("next"));
    setNextPath(next);
    rememberPortalNext(next);
    if (params.get("tab") === "create") setTab("create");
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        writePortalAccessCookie(data.session.access_token);
        setNotice(COPY[lang].signedIn);
        window.location.replace(safeNextPath(new URLSearchParams(window.location.search).get("next"), PORTAL_HOME));
      }
    });
  }, [lang]);

  const chooseLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    window.dispatchEvent(new CustomEvent("cp-lang", { detail: next }));
    document.documentElement.lang = next;
  };

  const redirectTo = useMemo(() => {
    if (typeof window === "undefined") return "";
    return portalCallbackUrl(nextPath);
  }, [nextPath]);

  const formTitle = resetMode ? t.resetTitle : tab === "create" ? t.createTitle : t.signInTitle;

  async function continueWithGoogle() {
    setError("");
    setNotice("");
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError(t.missing);
      return;
    }
    setBusy(true);
    const next = safeNextPath(new URLSearchParams(window.location.search).get("next"), PORTAL_HOME);
    rememberPortalNext(next);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: portalCallbackUrl(next) },
    });
    if (oauthError) {
      setBusy(false);
      setError(oauthError.message || t.generic);
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");

    const address = normalizeEmail(email);
    if (!isValidEmail(address)) {
      setError(t.invalidEmail);
      return;
    }

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError(t.missing);
      return;
    }

    setBusy(true);
    rememberPortalNext(nextPath);
    try {
      if (resetMode) {
        rememberPortalNext(nextPath);
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(address, {
          redirectTo: portalCallbackUrl(nextPath),
        });
        if (resetError) {
          setError(resetError.message || t.generic);
          return;
        }
        setNotice(t.resetSent);
        return;
      }

      if (password.length < 8) {
        setError(t.shortPassword);
        return;
      }

      if (tab === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: address,
          password,
        });
        if (signInError) {
          setError(t.badLogin);
          return;
        }
        setNotice(t.signedIn);
        const session = (await supabase.auth.getSession()).data.session;
        writePortalAccessCookie(session?.access_token ?? null);
        window.location.replace(nextPath);
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: address,
        password,
        options: {
          emailRedirectTo: redirectTo || portalCallbackUrl(nextPath),
        },
      });

      if (signUpError) {
        const message = signUpError.message.toLowerCase();
        setError(message.includes("already") ? t.exists : signUpError.message || t.generic);
        return;
      }

      if (data.session) {
        writePortalAccessCookie(data.session.access_token);
        setNotice(t.signedIn);
        window.location.replace(nextPath);
        return;
      }

      setNotice(t.confirm);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link href="/" className={styles.brand}>
          <Image src={CROSS} alt="" width={48} height={48} priority className={styles.cross} />
          <span>
            CatholicProjects<span className={styles.gold}>.org</span>
          </span>
        </Link>
        <div className={styles.lang} role="group" aria-label={t.language}>
          <button
            type="button"
            className={lang === "en" ? styles.langOn : styles.langBtn}
            aria-pressed={lang === "en"}
            onClick={() => chooseLang("en")}
          >
            EN
          </button>
          <span aria-hidden="true">|</span>
          <button
            type="button"
            className={lang === "es" ? styles.langOn : styles.langBtn}
            aria-pressed={lang === "es"}
            onClick={() => chooseLang("es")}
          >
            ES
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="portal-form-title">
          {!resetMode ? (
            <div className={styles.tabs} role="tablist" aria-label={t.mode}>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "signin"}
                className={tab === "signin" ? styles.tabOn : styles.tab}
                onClick={() => {
                  setTab("signin");
                  setResetMode(false);
                  setError("");
                  setNotice("");
                }}
              >
                {t.signInTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "create"}
                className={tab === "create" ? styles.tabOn : styles.tab}
                onClick={() => {
                  setTab("create");
                  setResetMode(false);
                  setError("");
                  setNotice("");
                }}
              >
                {t.createTab}
              </button>
            </div>
          ) : null}

          <h1 id="portal-form-title" className={styles.title}>
            {formTitle}
          </h1>
          <p className={styles.subtitle}>{t.subtitle}</p>

          <form className={styles.form} onSubmit={onSubmit} aria-busy={busy}>
            <label className={styles.field}>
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

            {!resetMode ? (
              <label className={styles.field}>
                <span>{t.password}</span>
                <span className={styles.passwordWrap}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete={tab === "create" ? "new-password" : "current-password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <button
                    type="button"
                    className={styles.reveal}
                    aria-label={showPassword ? t.hidePasswordAria : t.showPasswordAria}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? t.hidePassword : t.showPassword}
                  </button>
                </span>
              </label>
            ) : null}

            {tab === "signin" && !resetMode ? (
              <button
                type="button"
                className={styles.forgot}
                onClick={() => {
                  setResetMode(true);
                  setError("");
                  setNotice("");
                }}
              >
                {t.forgot}
              </button>
            ) : null}

            <button type="submit" className={styles.submit} disabled={busy} aria-busy={busy}>
              {busy ? <BusyLabel label={t.working} /> : resetMode ? t.sendReset : tab === "create" ? t.create : t.signIn}
            </button>

            {resetMode ? (
              <button
                type="button"
                className={styles.forgot}
                onClick={() => {
                  setResetMode(false);
                  setError("");
                  setNotice("");
                }}
              >
                {t.cancelReset}
              </button>
            ) : null}
          </form>

          {!resetMode ? (
            <>
              <p className={styles.or}>
                <span>{t.or}</span>
              </p>
              <button type="button" className={styles.google} onClick={continueWithGoogle} disabled={busy} aria-busy={busy}>
                <GoogleMark />
                {busy ? t.working : t.google}
              </button>
            </>
          ) : null}

          {notice ? (
            <p className={styles.notice} role="status">
              {notice}
            </p>
          ) : null}
          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}

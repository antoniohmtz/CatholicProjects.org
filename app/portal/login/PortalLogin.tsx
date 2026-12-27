"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  PORTAL_ROLES,
  PORTAL_ROLE_LABELS,
  parishPrepRoleFromPortal,
  PORTAL_HOME,
  rememberPortalNext,
  safeNextPath,
  type PortalRole,
} from "../../../lib/portal";
import { isValidEmail, normalizeEmail } from "../../../lib/parishForms";
import { writePortalAccessCookie } from "../../../lib/portalAuth";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { useSiteLang, type Lang } from "../../../lib/useSiteLang";
import styles from "./portalLogin.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";
const LANG_KEY = "cp-lang";

const COPY = {
  en: {
    kicker: "Launching Soon",
    title: "Wave 1 of the free library is launching soon.",
    lead: "Create a free account now to become a Founding Member. You will be notified first when Wave 1 of the free Catholic printable library opens, and you can request the exact printables you need for your class or family.",
    points: [
      "Wave 1 of the free Catholic printable library is launching soon",
      "Founding Members are notified first when the library opens",
      "Ask for the printables your class, parish, or family needs",
    ],
    google: "Continue with Google",
    or: "or use email",
    signInTab: "Sign in",
    createTab: "Create free account",
    email: "Email",
    password: "Password",
    forgot: "Forgot password?",
    sendReset: "Send reset link",
    cancelReset: "Back to sign in",
    role: "I am a (optional)",
    roleNone: "Choose if you wish",
    thursday: "Also send me the free Thursday Parish Prep email",
    signIn: "Sign in",
    create: "Create free account",
    working: "Please wait…",
    home: "Back to CatholicProjects.org",
    saints: "Explore Catholic Saint Stories today",
    confirm: "Check your email to confirm your free account",
    resetSent: "If that email has an account, a reset link is on its way.",
    signedIn: "You are signed in. Opening your account…",
    missing: "Sign-in is being connected. Please try again shortly.",
    invalidEmail: "Please enter a valid email address.",
    shortPassword: "Please use a password of at least 8 characters.",
    badLogin: "That email or password did not match. Please try again.",
    exists: "That email already has an account. Please sign in.",
    generic: "Something went quiet on our side. Please try again.",
    language: "Language",
  },
  es: {
    kicker: "Próximamente",
    title: "La Oleada 1 de la biblioteca gratuita se abrirá pronto.",
    lead: "Crea ahora una cuenta gratuita para ser miembro fundador. Te avisaremos primero cuando se abra la Oleada 1 de la biblioteca católica gratuita, y podrás pedir las hojas exactas que necesitas para tu clase o tu familia.",
    points: [
      "La Oleada 1 de la biblioteca católica gratuita se abrirá pronto",
      "Los miembros fundadores reciben el aviso primero",
      "Pide las hojas que necesita tu clase, parroquia o familia",
    ],
    google: "Continuar con Google",
    or: "o usa tu correo",
    signInTab: "Iniciar sesión",
    createTab: "Crear cuenta gratuita",
    email: "Correo electrónico",
    password: "Contraseña",
    forgot: "¿Olvidaste la contraseña?",
    sendReset: "Enviar enlace",
    cancelReset: "Volver a iniciar sesión",
    role: "Soy (opcional)",
    roleNone: "Elige si lo deseas",
    thursday: "También quiero recibir el correo gratuito de Preparación parroquial del jueves",
    signIn: "Iniciar sesión",
    create: "Crear cuenta gratuita",
    working: "Espera un momento…",
    home: "Volver a CatholicProjects.org",
    saints: "Explora hoy Catholic Saint Stories",
    confirm: "Revisa tu correo para confirmar tu cuenta gratuita",
    resetSent: "Si ese correo tiene una cuenta, el enlace de restablecimiento ya va en camino.",
    signedIn: "Ya iniciaste sesión. Abriendo tu cuenta…",
    missing: "El inicio de sesión se está conectando. Inténtalo de nuevo en un momento.",
    invalidEmail: "Escribe un correo electrónico válido.",
    shortPassword: "Usa una contraseña de al menos 8 caracteres.",
    badLogin: "Ese correo o esa contraseña no coinciden. Inténtalo de nuevo.",
    exists: "Ese correo ya tiene una cuenta. Inicia sesión.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    language: "Idioma",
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
  const [role, setRole] = useState<PortalRole | "">("");
  const [thursday, setThursday] = useState(false);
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
    return `${window.location.origin}/auth/callback?next=%2Fportal`;
  }, []);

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
      options: { redirectTo: `${window.location.origin}/auth/callback?next=%2Fportal` },
    });
    if (oauthError) {
      setBusy(false);
      setError(oauthError.message || t.generic);
    }
  }

  async function maybeJoinThursday(address: string) {
    if (!thursday) return;
    try {
      await fetch("/api/parish-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: address,
          role: parishPrepRoleFromPortal(role),
          language: lang,
        }),
      });
    } catch {
      // Thursday Prep is optional and must never block account creation.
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
          redirectTo: `${window.location.origin}/auth/callback?next=%2Fportal`,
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
          emailRedirectTo: redirectTo || `${window.location.origin}/auth/callback?next=%2Fportal`,
          data: role ? { role } : undefined,
        },
      });

      if (signUpError) {
        const message = signUpError.message.toLowerCase();
        setError(message.includes("already") ? t.exists : signUpError.message || t.generic);
        return;
      }

      await maybeJoinThursday(address);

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
          <Image src={CROSS} alt="" width={72} height={72} priority className={styles.cross} />
          <span>
            CatholicProjects<span className={styles.gold}>.org</span>
          </span>
        </Link>
        <div className={styles.lang} role="group" aria-label={t.language}>
          <button type="button" className={lang === "en" ? styles.langOn : styles.langBtn} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>
            EN
          </button>
          <span aria-hidden="true">|</span>
          <button type="button" className={lang === "es" ? styles.langOn : styles.langBtn} aria-pressed={lang === "es"} onClick={() => chooseLang("es")}>
            ES
          </button>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.panel} aria-labelledby="portal-value-title">
          <p className={styles.kicker}>{t.kicker}</p>
          <h1 id="portal-value-title">{t.title}</h1>
          <p className={styles.lead}>{t.lead}</p>
          <ul>
            {t.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className={styles.quietLinks}>
            <Link href="/">{t.home}</Link>
            <span aria-hidden="true"> · </span>
            <Link href={lang === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints"}>{t.saints}</Link>
          </p>
        </section>

        <section className={styles.card} aria-labelledby="portal-form-title">
          <h2 id="portal-form-title">{tab === "create" ? t.createTab : t.signInTab}</h2>

          <button type="button" className={styles.google} onClick={continueWithGoogle} disabled={busy}>
            <GoogleMark />
            {t.google}
          </button>

          <p className={styles.or}>
            <span>{t.or}</span>
          </p>

          <div className={styles.tabs} role="tablist" aria-label={t.kicker}>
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

          <form className={styles.form} onSubmit={onSubmit}>
            <label>
              {t.email}
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>

            {!resetMode ? (
              <label>
                {t.password}
                <input
                  type="password"
                  name="password"
                  autoComplete={tab === "create" ? "new-password" : "current-password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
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

            {tab === "create" && !resetMode ? (
              <>
                <label>
                  {t.role}
                  <select name="role" value={role} onChange={(event) => setRole(event.target.value as PortalRole | "")}>
                    <option value="">{t.roleNone}</option>
                    {PORTAL_ROLES.map((item) => (
                      <option key={item} value={item}>
                        {PORTAL_ROLE_LABELS[item][lang]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={styles.check}>
                  <input type="checkbox" checked={thursday} onChange={(event) => setThursday(event.target.checked)} />
                  <span>{t.thursday}</span>
                </label>
              </>
            ) : null}

            <button type="submit" className={styles.submit} disabled={busy}>
              {busy ? t.working : resetMode ? t.sendReset : tab === "create" ? t.create : t.signIn}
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

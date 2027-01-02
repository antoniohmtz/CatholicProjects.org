"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import BusyLabel from "../BusyLabel";
import GoogleMark from "../GoogleMark";
import {
  AUTH_COPY,
  authErrorText,
  classifyAuthError,
  isExistingAccountSignup,
  type AuthErrorKind,
} from "../../lib/accountAuth";
import { isGoogleAuthEnabled } from "../../lib/googleAuth";
import { isValidEmail, normalizeEmail } from "../../lib/parishForms";
import { trackFunnel } from "../../lib/funnelTrack";
import {
  downloadReturnPath,
  rememberPendingDownload,
  rememberWeeklyEmailOptIn,
  type PendingDownload,
} from "../../lib/pendingDownload";
import { portalCallbackUrl, portalLoginPath, rememberPortalNext } from "../../lib/portal";
import { writePortalAccessCookie } from "../../lib/portalAuth";
import { saveWeeklyEmailOptIn } from "../../lib/weeklyEmail";
import { getSupabaseBrowser } from "../../lib/supabaseBrowser";
import type { ResourceLang, ResourceVariant } from "../../lib/resources";
import styles from "./printables.module.css";

const PANEL_COPY = {
  en: {
    back: "← Back",
    colorEyebrow: "Color Version PDF",
    bwEyebrow: "Coloring Page PDF",
    title: "Create your free account to download",
    signInTitle: "Sign in to download",
    lead: "Every worksheet, in English and Spanish.",
  },
  es: {
    back: "← Volver",
    colorEyebrow: "PDF a color",
    bwEyebrow: "PDF para colorear",
    title: "Crea tu cuenta gratis para descargar",
    signInTitle: "Inicia sesión para descargar",
    lead: "Todas las hojas, en español e inglés.",
  },
} as const;

type Mode = "create" | "signin";
type Screen = "form" | "checkEmail";

type Props = {
  lang: ResourceLang;
  pending: PendingDownload;
  onClose: () => void;
  onSignedIn: () => void;
};

function eyebrowFor(lang: ResourceLang, variant: ResourceVariant) {
  const t = PANEL_COPY[lang];
  return variant === "bw" ? t.bwEyebrow : t.colorEyebrow;
}

export default function DownloadAuthPanel({ lang, pending, onClose, onSignedIn }: Props) {
  const t = AUTH_COPY[lang];
  const panel = PANEL_COPY[lang];
  const googleEnabled = isGoogleAuthEnabled();
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [mode, setMode] = useState<Mode>("create");
  const [screen, setScreen] = useState<Screen>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [optIn, setOptIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorKind, setErrorKind] = useState<AuthErrorKind | "">("");
  const [notice, setNotice] = useState("");
  const [pendingEmail, setPendingEmail] = useState("");

  const returnPath = downloadReturnPath(pending.path, pending.variant);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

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

  const clearMessages = () => {
    setErrorKind("");
    setNotice("");
  };

  async function continueWithGoogle() {
    clearMessages();
    trackFunnel({ event: "auth_method_selected", path: pending.path, lang, label: "google" });
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setErrorKind("missing");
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
      setErrorKind(classifyAuthError(oauthError, "signin"));
    }
  }

  async function resendConfirmation(address = pendingEmail || normalizeEmail(email)) {
    clearMessages();
    if (!isValidEmail(address)) {
      setErrorKind("invalidEmail");
      return;
    }
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setErrorKind("missing");
      return;
    }
    persistIntent();
    setBusy(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: address,
      options: { emailRedirectTo: portalCallbackUrl(returnPath) },
    });
    setBusy(false);
    if (error) {
      setErrorKind(classifyAuthError(error, "resend"));
      return;
    }
    setNotice(t.resent);
  }

  async function submitPassword(event: FormEvent) {
    event.preventDefault();
    clearMessages();
    const address = normalizeEmail(email);
    if (!isValidEmail(address)) {
      setErrorKind("invalidEmail");
      return;
    }
    if (password.length < 8) {
      setErrorKind("shortPassword");
      return;
    }
    trackFunnel({ event: "auth_method_selected", path: pending.path, lang, label: "password" });
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setErrorKind("missing");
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
          setErrorKind(classifyAuthError(signInError, "signin"));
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
        setErrorKind(classifyAuthError(signUpError, "signup"));
        return;
      }
      if (isExistingAccountSignup(data.user)) {
        setErrorKind("exists");
        return;
      }
      if (data.session) {
        writePortalAccessCookie(data.session.access_token);
        await finishSignedIn(true);
        return;
      }
      setPendingEmail(address);
      setScreen("checkEmail");
    } finally {
      setBusy(false);
    }
  }

  const forgotHref = `${portalLoginPath(lang)}?reset=1&next=${encodeURIComponent(returnPath)}`;

  return (
    <div className={styles.authPanel} role="region" aria-labelledby="download-auth-title">
      <button type="button" className={styles.authBack} data-auth-back="" onClick={onClose}>
        {panel.back}
      </button>
      <p className={styles.authEyebrow}>{eyebrowFor(lang, pending.variant)}</p>
      <h2 id="download-auth-title" ref={headingRef} tabIndex={-1}>
        {screen === "checkEmail" ? t.checkTitle : mode === "signin" ? panel.signInTitle : panel.title}
      </h2>

      {screen === "checkEmail" ? (
        <>
          <p className={styles.authLead}>{t.checkLead}</p>
          <p className={styles.authEmail}>{pendingEmail}</p>
          <p className={styles.authLead}>{t.checkBody}</p>
          <p className={styles.authLead}>{t.checkDownload}</p>
          <div className={styles.authQuietRow}>
            <button type="button" className={styles.authSwitch} onClick={() => resendConfirmation()} disabled={busy}>
              {busy ? t.working : t.resend}
            </button>
            <button
              type="button"
              className={styles.authSwitch}
              onClick={() => {
                setScreen("form");
                setMode("create");
                clearMessages();
              }}
            >
              {t.wrongEmail}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className={styles.authLead}>{panel.lead}</p>
          <p className={styles.authFree}>{t.alwaysFree}</p>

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
            <div className={styles.authField}>
              <span className={styles.authLabelRow}>
                <label htmlFor="download-password">{t.password}</label>
                {mode === "signin" ? (
                  <a className={styles.authForgot} href={forgotHref}>
                    {t.forgot}
                  </a>
                ) : null}
              </span>
              <span className={styles.passwordWrap}>
                <input
                  id="download-password"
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
                  aria-label={showPassword ? t.hidePasswordAria : t.showPasswordAria}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? t.hidePassword : t.showPassword}
                </button>
              </span>
            </div>
            {mode === "create" ? <p className={styles.authHint}>{t.passwordHint}</p> : null}
            <button type="submit" className={styles.authSubmit} disabled={busy} aria-busy={busy}>
              {busy ? <BusyLabel label={t.working} /> : mode === "create" ? t.create : t.signIn}
            </button>
          </form>

          {mode === "create" ? (
            <label className={styles.optIn}>
              <input
                type="checkbox"
                checked={optIn}
                onChange={(event) => setOptIn(event.target.checked)}
              />
              <span>{t.optIn}</span>
            </label>
          ) : null}

          <div className={styles.authQuietRow}>
            <button
              type="button"
              className={styles.authSwitch}
              onClick={() => {
                setMode((value) => (value === "create" ? "signin" : "create"));
                setPassword("");
                clearMessages();
              }}
            >
              {mode === "create" ? t.haveAccount : t.needAccount}
            </button>
          </div>
        </>
      )}

      {notice ? (
        <p className={styles.authNotice} role="status">
          {notice}
        </p>
      ) : null}
      {errorKind ? (
        <p className={styles.authError} role="alert">
          {authErrorText(errorKind, lang)}
          {errorKind === "exists" ? (
            <button
              type="button"
              className={styles.authErrorAction}
              onClick={() => {
                setMode("signin");
                setScreen("form");
                clearMessages();
              }}
            >
              {t.existsAction}
            </button>
          ) : null}
          {errorKind === "unconfirmed" ? (
            <button type="button" className={styles.authErrorAction} onClick={() => resendConfirmation()} disabled={busy}>
              {t.unconfirmedAction}
            </button>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}

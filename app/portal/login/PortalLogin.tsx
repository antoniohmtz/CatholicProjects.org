"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  AUTH_COPY,
  authErrorText,
  classifyAuthError,
  isExistingAccountSignup,
  portalSetPasswordPath,
  type AuthErrorKind,
} from "../../../lib/accountAuth";
import {
  PORTAL_HOME,
  langFromNextPath,
  portalCallbackUrl,
  rememberPortalNext,
  safeNextPath,
} from "../../../lib/portal";
import { isGoogleAuthEnabled } from "../../../lib/googleAuth";
import { isValidEmail, normalizeEmail } from "../../../lib/parishForms";
import { rememberWeeklyEmailOptIn } from "../../../lib/pendingDownload";
import { writePortalAccessCookie } from "../../../lib/portalAuth";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { saveWeeklyEmailOptIn } from "../../../lib/weeklyEmail";
import { languageSwitchHref } from "../../../lib/languageRoutes";
import { useSiteLang, type Lang } from "../../../lib/useSiteLang";
import BusyLabel from "../../../components/BusyLabel";
import GoogleMark from "../../../components/GoogleMark";
import styles from "../../../components/accountAuth.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";

type Tab = "signin" | "create";
type Screen = "form" | "reset" | "resetSent" | "checkEmail";

export default function PortalLogin() {
  const pathLang = useSiteLang();
  const googleEnabled = isGoogleAuthEnabled();
  const [tab, setTab] = useState<Tab>("signin");
  const [screen, setScreen] = useState<Screen>("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [optIn, setOptIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorKind, setErrorKind] = useState<AuthErrorKind | "">("");
  const [notice, setNotice] = useState("");
  const [nextPath, setNextPath] = useState(PORTAL_HOME);
  const [pendingEmail, setPendingEmail] = useState("");

  const lang: Lang = pathLang;
  const t = AUTH_COPY[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = safeNextPath(params.get("next"));
    setNextPath(next);
    rememberPortalNext(next);
    if (params.get("tab") === "create") setTab("create");
    if (params.get("reset") === "1") setScreen("reset");
  }, []);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        writePortalAccessCookie(data.session.access_token);
        setNotice(AUTH_COPY[lang].signedIn);
        window.location.replace(safeNextPath(new URLSearchParams(window.location.search).get("next"), PORTAL_HOME));
      }
    });
  }, [lang]);

  const chooseLang = (next: Lang) => {
    const destination = languageSwitchHref(window.location.pathname, next);
    const search = window.location.search || "";
    if (destination !== window.location.pathname) window.location.assign(`${destination}${search}`);
  };

  const redirectTo = useMemo(() => {
    if (typeof window === "undefined") return "";
    return portalCallbackUrl(nextPath);
  }, [nextPath]);

  const clearMessages = () => {
    setErrorKind("");
    setNotice("");
  };

  const switchTab = (next: Tab) => {
    setTab(next);
    setScreen("form");
    setPassword("");
    clearMessages();
  };

  async function continueWithGoogle() {
    clearMessages();
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setErrorKind("missing");
      return;
    }
    setBusy(true);
    const next = safeNextPath(new URLSearchParams(window.location.search).get("next"), PORTAL_HOME);
    rememberPortalNext(next);
    rememberWeeklyEmailOptIn(optIn);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: portalCallbackUrl(next) },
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
    setBusy(true);
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: address,
      options: { emailRedirectTo: redirectTo || portalCallbackUrl(nextPath) },
    });
    setBusy(false);
    if (error) {
      setErrorKind(classifyAuthError(error, "resend"));
      return;
    }
    setNotice(t.resent);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    clearMessages();

    const address = normalizeEmail(email);
    if (!isValidEmail(address)) {
      setErrorKind("invalidEmail");
      return;
    }

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setErrorKind("missing");
      return;
    }

    setBusy(true);
    rememberPortalNext(nextPath);
    rememberWeeklyEmailOptIn(optIn);
    try {
      if (screen === "reset") {
        const setPasswordPath = portalSetPasswordPath(langFromNextPath(nextPath) === "es" || lang === "es" ? "es" : "en");
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(address, {
          redirectTo: portalCallbackUrl(setPasswordPath),
        });
        if (resetError) {
          setErrorKind(classifyAuthError(resetError, "reset"));
          return;
        }
        setPendingEmail(address);
        setScreen("resetSent");
        return;
      }

      if (password.length < 8) {
        setErrorKind("shortPassword");
        return;
      }

      if (tab === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: address,
          password,
        });
        if (signInError) {
          setErrorKind(classifyAuthError(signInError, "signin"));
          return;
        }
        setNotice(t.signedIn);
        const session = (await supabase.auth.getSession()).data.session;
        writePortalAccessCookie(session?.access_token ?? null);
        if (optIn) await saveWeeklyEmailOptIn(true);
        window.location.replace(nextPath);
        return;
      }

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: address,
        password,
        options: {
          emailRedirectTo: redirectTo || portalCallbackUrl(nextPath),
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
        await saveWeeklyEmailOptIn(optIn);
        setNotice(t.signedIn);
        window.location.replace(nextPath);
        return;
      }

      setPendingEmail(address);
      setScreen("checkEmail");
    } finally {
      setBusy(false);
    }
  }

  const showTabs = screen === "form";
  const formTitle =
    screen === "reset" || screen === "resetSent"
      ? screen === "resetSent"
        ? t.resetSentTitle
        : t.resetTitle
      : screen === "checkEmail"
        ? t.checkTitle
        : tab === "create"
          ? t.createTitle
          : t.signInTitle;
  const formLead =
    screen === "reset"
      ? t.resetLead
      : screen === "checkEmail" || screen === "resetSent"
        ? ""
        : tab === "create"
          ? t.createLead
          : t.signInLead;

  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link href={lang === "es" ? "/es" : "/"} className={styles.brand}>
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
          {showTabs ? (
            <div className={styles.tabs} role="tablist" aria-label={t.mode}>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "signin"}
                className={tab === "signin" ? styles.tabOn : styles.tab}
                onClick={() => switchTab("signin")}
              >
                {t.signInTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "create"}
                className={tab === "create" ? styles.tabOn : styles.tab}
                onClick={() => switchTab("create")}
              >
                {t.createTab}
              </button>
            </div>
          ) : null}

          <h1 id="portal-form-title" className={styles.title}>
            {formTitle}
          </h1>
          {formLead ? <p className={styles.subtitle}>{formLead}</p> : null}

          {screen === "checkEmail" ? (
            <div>
              <p className={styles.checkBody}>{t.checkLead}</p>
              <p className={styles.checkEmail}>{pendingEmail}</p>
              <p className={styles.checkBody}>{t.checkBody}</p>
              <div className={styles.checkActions}>
                <button type="button" className={styles.textBtn} onClick={() => resendConfirmation()} disabled={busy}>
                  {busy ? t.working : t.resend}
                </button>
                <button
                  type="button"
                  className={styles.textBtn}
                  onClick={() => {
                    setScreen("form");
                    setTab("create");
                    clearMessages();
                  }}
                >
                  {t.wrongEmail}
                </button>
              </div>
              <p className={styles.free}>{t.alwaysFree}</p>
            </div>
          ) : null}

          {screen === "resetSent" ? (
            <div>
              <p className={styles.checkBody}>{t.resetSent}</p>
              <div className={styles.checkActions}>
                <button
                  type="button"
                  className={styles.textBtn}
                  onClick={() => {
                    setScreen("form");
                    setTab("signin");
                    clearMessages();
                  }}
                >
                  {t.cancelReset}
                </button>
              </div>
            </div>
          ) : null}

          {screen === "form" && googleEnabled ? (
            <>
              <button type="button" className={styles.google} onClick={continueWithGoogle} disabled={busy} aria-busy={busy}>
                <GoogleMark />
                {busy ? t.working : t.google}
              </button>
              <p className={styles.or}>
                <span>{t.or}</span>
              </p>
            </>
          ) : null}

          {screen === "form" || screen === "reset" ? (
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

              {screen === "form" ? (
                <>
                  <div className={styles.field}>
                    <span className={styles.labelRow}>
                      <label htmlFor="portal-password">{t.password}</label>
                      {tab === "signin" ? (
                        <button
                          type="button"
                          className={styles.forgot}
                          onClick={() => {
                            setScreen("reset");
                            clearMessages();
                          }}
                        >
                          {t.forgot}
                        </button>
                      ) : null}
                    </span>
                    <span className={styles.passwordWrap}>
                      <input
                        id="portal-password"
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
                  </div>
                  {tab === "create" ? <p className={styles.hint}>{t.passwordHint}</p> : null}
                </>
              ) : null}

              <button type="submit" className={styles.submit} disabled={busy} aria-busy={busy}>
                {busy ? <BusyLabel label={t.working} /> : screen === "reset" ? t.sendReset : tab === "create" ? t.create : t.signIn}
              </button>
            </form>
          ) : null}

          {screen === "form" && tab === "create" ? (
            <label className={styles.optIn}>
              <input type="checkbox" checked={optIn} onChange={(event) => setOptIn(event.target.checked)} />
              <span>{t.optIn}</span>
            </label>
          ) : null}

          {screen === "form" ? <p className={styles.free}>{t.alwaysFree}</p> : null}

          {screen === "form" ? (
            <p className={styles.switchRow}>
              <button
                type="button"
                className={styles.textBtn}
                onClick={() => switchTab(tab === "create" ? "signin" : "create")}
              >
                {tab === "create" ? t.haveAccount : t.needAccount}
              </button>
            </p>
          ) : null}

          {screen === "reset" ? (
            <p className={styles.switchRow}>
              <button
                type="button"
                className={styles.textBtn}
                onClick={() => {
                  setScreen("form");
                  setTab("signin");
                  clearMessages();
                }}
              >
                {t.cancelReset}
              </button>
            </p>
          ) : null}

          {notice ? (
            <p className={styles.notice} role="status">
              {notice}
            </p>
          ) : null}
          {errorKind ? (
            <p className={styles.error} role="alert">
              {authErrorText(errorKind, lang)}
              {errorKind === "exists" ? (
                <button
                  type="button"
                  className={styles.errorAction}
                  onClick={() => {
                    switchTab("signin");
                  }}
                >
                  {t.existsAction}
                </button>
              ) : null}
              {errorKind === "unconfirmed" ? (
                <button type="button" className={styles.errorAction} onClick={() => resendConfirmation()} disabled={busy}>
                  {t.unconfirmedAction}
                </button>
              ) : null}
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}

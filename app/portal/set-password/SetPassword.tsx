"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { AUTH_COPY, authErrorText, classifyAuthError, type AuthErrorKind } from "../../../lib/accountAuth";
import { PORTAL_HOME, portalLoginPath, takePortalNext } from "../../../lib/portal";
import { writePortalAccessCookie } from "../../../lib/portalAuth";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { languageSwitchHref } from "../../../lib/languageRoutes";
import { useSiteLang, type Lang } from "../../../lib/useSiteLang";
import BusyLabel from "../../../components/BusyLabel";
import styles from "../../../components/accountAuth.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";

export default function SetPassword() {
  const lang = useSiteLang();
  const t = AUTH_COPY[lang];
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [errorKind, setErrorKind] = useState<AuthErrorKind | "">("");
  const [notice, setNotice] = useState("");
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setReady(true);
      setExpired(true);
      return;
    }

    let cancelled = false;
    const mark = (session: unknown) => {
      if (cancelled) return;
      setHasSession(Boolean(session));
      setExpired(!session);
      setReady(true);
    };

    supabase.auth.getSession().then(({ data }) => mark(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) mark(session);
    });

    const timer = window.setTimeout(() => {
      supabase.auth.getSession().then(({ data }) => {
        if (!data.session) mark(null);
      });
    }, 2500);

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
      window.clearTimeout(timer);
    };
  }, []);

  const chooseLang = (next: Lang) => {
    const destination = languageSwitchHref(window.location.pathname, next);
    if (destination !== window.location.pathname) window.location.assign(destination);
  };

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setErrorKind("");
    setNotice("");
    if (password.length < 8) {
      setErrorKind("shortPassword");
      return;
    }
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setErrorKind("missing");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setBusy(false);
      setErrorKind(classifyAuthError(error, "update"));
      return;
    }
    setNotice(t.saved);
    const session = (await supabase.auth.getSession()).data.session;
    writePortalAccessCookie(session?.access_token ?? null);
    window.location.replace(takePortalNext(PORTAL_HOME));
  }

  const resetHref = `${portalLoginPath(lang)}?reset=1`;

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
        <section className={styles.card} aria-labelledby="set-password-title">
          <h1 id="set-password-title" className={styles.title}>
            {t.setTitle}
          </h1>
          <p className={styles.subtitle}>{expired ? t.resetExpired : t.setLead}</p>

          {!ready ? <p className={styles.checkBody}>{t.working}</p> : null}

          {ready && hasSession ? (
            <form className={styles.form} onSubmit={onSubmit} aria-busy={busy}>
              <label className={styles.field}>
                <span>{t.newPassword}</span>
                <span className={styles.passwordWrap}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    autoComplete="new-password"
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
              <p className={styles.hint}>{t.passwordHint}</p>
              <button type="submit" className={styles.submit} disabled={busy} aria-busy={busy}>
                {busy ? <BusyLabel label={t.saving} /> : t.savePassword}
              </button>
            </form>
          ) : null}

          {ready && expired ? (
            <p className={styles.switchRow}>
              <a className={styles.textBtn} href={resetHref}>
                {t.requestNewReset}
              </a>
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
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}

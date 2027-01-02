"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { EmailOtpType } from "@supabase/supabase-js";
import { isSetPasswordPath } from "../../../lib/accountAuth";
import { takeWeeklyEmailOptIn } from "../../../lib/pendingDownload";
import {
  PORTAL_HOME,
  langFromNextPath,
  portalLoginPath,
  portalSetPasswordPath,
  safeNextPath,
  takePortalNext,
} from "../../../lib/portal";
import { writePortalAccessCookie } from "../../../lib/portalAuth";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { saveWeeklyEmailOptIn } from "../../../lib/weeklyEmail";
import styles from "../../../components/accountAuth.module.css";

function readCallbackNext() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("next");
  if (raw) return safeNextPath(raw, PORTAL_HOME);
  const redirectTo = params.get("redirect_to");
  if (redirectTo) {
    try {
      const inner = new URL(redirectTo, window.location.origin).searchParams.get("next");
      if (inner) return safeNextPath(inner, PORTAL_HOME);
    } catch {}
  }
  return takePortalNext(PORTAL_HOME);
}

const CROSS = "/brand/catholicprojects-crucifix.png";
const GRACE_MS = 3000;
const EMAIL_LINK_TYPES: EmailOtpType[] = ["email", "signup", "recovery", "email_change", "invite", "magiclink"];

function readEmailLink() {
  const params = new URLSearchParams(window.location.search);
  const tokenHash = params.get("token_hash");
  const type = EMAIL_LINK_TYPES.find((value) => value === params.get("type"));
  return tokenHash && type ? { tokenHash, type } : null;
}

const COPY = {
  en: {
    working: "Finishing your sign-in…",
    missing: "Sign-in is not connected yet. Please try again shortly.",
    failed: "We could not finish signing you in. Please return to sign in and try again.",
    expired: "This link has expired or was already used. If you already confirmed your email, just sign in.",
    back: "Return to sign in",
  },
  es: {
    working: "Terminando tu inicio de sesión…",
    missing: "El inicio de sesión aún no está conectado. Inténtalo de nuevo en un momento.",
    failed: "No pudimos completar el ingreso. Vuelve al inicio de sesión e inténtalo de nuevo.",
    expired: "Este enlace venció o ya se usó. Si ya confirmaste tu correo, solo inicia sesión.",
    back: "Volver al inicio de sesión",
  },
} as const;

function isRecoveryUrl() {
  const params = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return hash.get("type") === "recovery" || params.get("type") === "recovery";
}

function callbackLang(next: string): "en" | "es" {
  if (isSetPasswordPath(next)) return next.startsWith("/es/") ? "es" : "en";
  return langFromNextPath(next);
}

export default function AuthCallback() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const t = COPY[lang];
  const [message, setMessage] = useState<string>(COPY.en.working);
  const [failed, setFailed] = useState(false);
  const [nextPath, setNextPath] = useState(PORTAL_HOME);

  useEffect(() => {
    let cancelled = false;
    let redirected = false;
    let recovered = isRecoveryUrl();
    const next = readCallbackNext();
    const emailLink = readEmailLink();
    let verifying = emailLink !== null;
    const resolvedLang = callbackLang(next);
    setLang(resolvedLang);
    setMessage(COPY[resolvedLang].working);
    setNextPath(next);

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setFailed(true);
      setMessage(COPY[resolvedLang].missing);
      return;
    }

    const go = (session: { access_token?: string } | null) => {
      if (cancelled || redirected || !session) return;
      if (recovered || isRecoveryUrl() || isSetPasswordPath(next)) {
        recovered = true;
        redirected = true;
        window.location.replace(isSetPasswordPath(next) ? next : portalSetPasswordPath(resolvedLang));
        return;
      }
      redirected = true;
      writePortalAccessCookie(session.access_token ?? null);
      const optIn = takeWeeklyEmailOptIn();
      const finish = () => window.location.replace(next);
      if (optIn !== null) {
        void saveWeeklyEmailOptIn(optIn).finally(finish);
        return;
      }
      finish();
    };

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (cancelled || verifying) return;
      if (event === "PASSWORD_RECOVERY") {
        recovered = true;
        if (session) go(session);
        return;
      }
      if ((event === "SIGNED_IN" || session) && session) go(session);
    });

    async function finish() {
      if (emailLink) {
        const { data, error } = await supabase.auth.verifyOtp({
          type: emailLink.type,
          token_hash: emailLink.tokenHash,
        });
        verifying = false;
        if (cancelled) return;
        if (!error && data.session) {
          go(data.session);
          return;
        }
        setFailed(true);
        setMessage(COPY[resolvedLang].expired);
        return;
      }

      const { data: existing } = await supabase.auth.getSession();
      if (cancelled) return;
      if (existing.session) {
        go(existing.session);
        if (redirected || recovered) return;
      }

      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code && !existing.session) {
        const { data: beforeExchange } = await supabase.auth.getSession();
        if (beforeExchange.session) {
          go(beforeExchange.session);
          if (redirected || recovered) return;
        } else {
          await supabase.auth.exchangeCodeForSession(code);
          if (cancelled) return;
          const { data: afterExchange } = await supabase.auth.getSession();
          if (afterExchange.session) {
            go(afterExchange.session);
            if (redirected || recovered) return;
          } else {
            const { data: retry } = await supabase.auth.getSession();
            if (retry.session) {
              go(retry.session);
              if (redirected || recovered) return;
            }
          }
        }
      }

      await new Promise((resolve) => window.setTimeout(resolve, GRACE_MS));
      if (cancelled || redirected) return;

      const { data: late } = await supabase.auth.getSession();
      if (late.session) {
        go(late.session);
        return;
      }

      if (recovered || isRecoveryUrl() || isSetPasswordPath(next)) {
        window.location.replace(isSetPasswordPath(next) ? next : portalSetPasswordPath(resolvedLang));
        return;
      }

      setFailed(true);
      setMessage(COPY[resolvedLang].failed);
    }

    finish();
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  const loginHref = `${portalLoginPath(lang)}?next=${encodeURIComponent(nextPath)}`;

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.card} style={{ textAlign: "center", marginTop: 48 }}>
          <Image
            src={CROSS}
            alt=""
            width={80}
            height={80}
            priority
            className={styles.cross}
            style={{ width: 56, height: 56, margin: "0 auto 16px" }}
          />
          <p className={styles.subtitle} style={{ marginBottom: 0 }}>
            {message}
          </p>
          {failed ? (
            <p className={styles.switchRow}>
              <a href={loginHref} className={styles.textBtn}>
                {t.back}
              </a>
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}

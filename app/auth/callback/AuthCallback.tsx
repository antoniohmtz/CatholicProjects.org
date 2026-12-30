"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { takeWeeklyEmailOptIn } from "../../../lib/pendingDownload";
import { PORTAL_HOME, safeNextPath, takePortalNext } from "../../../lib/portal";
import { writePortalAccessCookie } from "../../../lib/portalAuth";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { useSiteLang } from "../../../lib/useSiteLang";
import { saveWeeklyEmailOptIn } from "../../../lib/weeklyEmail";

function readCallbackNext() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("next");
  if (raw) return safeNextPath(raw, PORTAL_HOME);
  return takePortalNext(PORTAL_HOME);
}

const CROSS = "/brand/catholicprojects-crucifix.png";
const GRACE_MS = 3000;

const COPY = {
  en: {
    working: "Finishing your sign-in…",
    missing: "Sign-in is not connected yet. Please try again shortly.",
    failed: "We could not finish signing you in. Please return to sign in and try again.",
    back: "Return to sign in",
    recoverTitle: "Choose a new password",
    recoverLead: "Enter a new password for your free CatholicProjects.org account.",
    password: "New password",
    save: "Save password",
    saving: "Saving…",
    saved: "Your password is saved. Opening your account…",
  },
  es: {
    working: "Terminando tu inicio de sesión…",
    missing: "El inicio de sesión aún no está conectado. Inténtalo de nuevo en un momento.",
    failed: "No pudimos completar el ingreso. Vuelve al inicio de sesión e inténtalo de nuevo.",
    back: "Volver al inicio de sesión",
    recoverTitle: "Elige una contraseña nueva",
    recoverLead: "Escribe una contraseña nueva para tu cuenta gratuita de CatholicProjects.org.",
    password: "Nueva contraseña",
    save: "Guardar contraseña",
    saving: "Guardando…",
    saved: "Tu contraseña quedó guardada. Abriendo tu cuenta…",
  },
} as const;

function readAuthError() {
  const params = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return (
    params.get("error_description") ||
    hash.get("error_description") ||
    params.get("error") ||
    hash.get("error") ||
    ""
  );
}

function isRecoveryUrl() {
  const params = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  return hash.get("type") === "recovery" || params.get("type") === "recovery";
}

export default function AuthCallback() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [message, setMessage] = useState<string>(t.working);
  const [failed, setFailed] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [nextPath, setNextPath] = useState(PORTAL_HOME);

  useEffect(() => {
    let cancelled = false;
    let redirected = false;
    let recovered = isRecoveryUrl();
    const next = readCallbackNext();
    setNextPath(next);

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setFailed(true);
      setMessage(COPY[lang].missing);
      return;
    }

    const go = (session: { access_token?: string } | null) => {
      if (cancelled || redirected || !session) return;
      if (recovered || isRecoveryUrl()) {
        recovered = true;
        setRecovery(true);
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
      if (cancelled) return;
      if (event === "PASSWORD_RECOVERY") {
        recovered = true;
        setRecovery(true);
        return;
      }
      if ((event === "SIGNED_IN" || session) && session) go(session);
    });

    async function finish() {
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
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (cancelled) return;
          const { data: afterExchange } = await supabase.auth.getSession();
          if (afterExchange.session) {
            go(afterExchange.session);
            if (redirected || recovered) return;
          } else if (!error) {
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

      if (recovered || isRecoveryUrl()) {
        setRecovery(true);
        return;
      }

      const detail = readAuthError();
      setFailed(true);
      setMessage(detail ? `${COPY[lang].failed} ${detail}` : COPY[lang].failed);
    }

    finish();
    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, [lang]);

  async function onSavePassword(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setFailed(true);
      setMessage(t.missing);
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setSaving(false);
      setFailed(true);
      setMessage(error.message);
      return;
    }
    setMessage(t.saved);
    const session = (await supabase.auth.getSession()).data.session;
    writePortalAccessCookie(session?.access_token ?? null);
    window.location.replace(nextPath);
  }

  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        background: "#FFFFFF",
        color: "#1A1410",
        fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
        padding: 24,
      }}
    >
      <div style={{ width: "min(420px, 100%)", textAlign: "center" }}>
        <Image src={CROSS} alt="" width={80} height={80} priority style={{ width: 72, height: 72, objectFit: "contain" }} />
        {recovery ? (
          <form onSubmit={onSavePassword} style={{ marginTop: 20, textAlign: "left" }}>
            <h1 style={{ fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif', fontWeight: 600 }}>{t.recoverTitle}</h1>
            <p>{t.recoverLead}</p>
            <label style={{ display: "grid", gap: 6 }}>
              {t.password}
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                style={{ minHeight: 44, padding: "0 12px", border: "1px solid #E8E3DC" }}
              />
            </label>
            <button
              type="submit"
              disabled={saving}
              aria-busy={saving}
              style={{
                marginTop: 14,
                minHeight: 46,
                width: "100%",
                border: "1px solid #6E1926",
                background: "#6E1926",
                color: "#FFFFFF",
                fontWeight: 700,
                cursor: saving ? "wait" : "pointer",
                opacity: saving ? 0.78 : 1,
              }}
            >
              {saving ? t.saving : t.save}
            </button>
          </form>
        ) : (
          <>
            <p style={{ marginTop: 18, fontFamily: 'var(--font-cormorant), "Cormorant Garamond", Georgia, serif', fontSize: 22 }}>{message}</p>
            {failed ? (
              <p>
                <a href={`/portal/login?next=${encodeURIComponent(nextPath)}`} style={{ color: "#6E1926", fontWeight: 700 }}>
                  {t.back}
                </a>
              </p>
            ) : null}
          </>
        )}
      </div>
    </main>
  );
}

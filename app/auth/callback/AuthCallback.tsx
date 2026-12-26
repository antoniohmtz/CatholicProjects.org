"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { safeNextPath } from "../../../lib/portal";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { useSiteLang } from "../../../lib/useSiteLang";

const CROSS = "/brand/catholicprojects-crucifix.png";

const COPY = {
  en: {
    working: "Finishing your Parish Portal sign-in…",
    missing: "The Parish Portal is not connected yet. Please try again shortly.",
    failed: "We could not finish signing you in. Please return to the portal and try again.",
    back: "Return to Parish Portal",
    recoverTitle: "Choose a new password",
    recoverLead: "Enter a new password for your free Parish Portal account.",
    password: "New password",
    save: "Save password",
    saved: "Your password is saved. Opening the printables…",
  },
  es: {
    working: "Terminando tu ingreso al Portal parroquial…",
    missing: "El Portal parroquial aún no está conectado. Inténtalo de nuevo en un momento.",
    failed: "No pudimos completar el ingreso. Vuelve al portal e inténtalo de nuevo.",
    back: "Volver al Portal parroquial",
    recoverTitle: "Elige una contraseña nueva",
    recoverLead: "Escribe una contraseña nueva para tu cuenta gratuita del Portal parroquial.",
    password: "Nueva contraseña",
    save: "Guardar contraseña",
    saved: "Tu contraseña quedó guardada. Abriendo las hojas…",
  },
} as const;

export default function AuthCallback() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [message, setMessage] = useState<string>(t.working);
  const [failed, setFailed] = useState(false);
  const [recovery, setRecovery] = useState(false);
  const [password, setPassword] = useState("");
  const [nextPath, setNextPath] = useState("/resources");

  useEffect(() => {
    let cancelled = false;

    async function finish() {
      const params = new URLSearchParams(window.location.search);
      const next = safeNextPath(params.get("next"));
      setNextPath(next);

      const supabase = getSupabaseBrowser();
      if (!supabase) {
        if (!cancelled) {
          setFailed(true);
          setMessage(COPY[lang].missing);
        }
        return;
      }

      let recovered = false;
      const { data: listener } = supabase.auth.onAuthStateChange((event) => {
        if (event === "PASSWORD_RECOVERY" && !cancelled) {
          recovered = true;
          setRecovery(true);
        }
      });

      const code = params.get("code");
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error && !cancelled) {
          listener.subscription.unsubscribe();
          setFailed(true);
          setMessage(COPY[lang].failed);
          return;
        }
      } else {
        await supabase.auth.getSession();
      }

      const { data } = await supabase.auth.getSession();
      if (cancelled) {
        listener.subscription.unsubscribe();
        return;
      }

      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      if (recovered || hash.get("type") === "recovery" || params.get("type") === "recovery") {
        setRecovery(true);
        return;
      }

      listener.subscription.unsubscribe();

      if (data.session) {
        window.location.replace(next);
        return;
      }

      setFailed(true);
      setMessage(COPY[lang].failed);
    }

    finish();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  async function onSavePassword(event: FormEvent) {
    event.preventDefault();
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setFailed(true);
      setMessage(t.missing);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setFailed(true);
      setMessage(error.message);
      return;
    }
    setMessage(t.saved);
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
        fontFamily: '"DM Sans", system-ui, sans-serif',
        padding: 24,
      }}
    >
      <div style={{ width: "min(420px, 100%)", textAlign: "center" }}>
        <Image src={CROSS} alt="" width={80} height={80} priority style={{ width: 72, height: 72, objectFit: "contain" }} />
        {recovery ? (
          <form onSubmit={onSavePassword} style={{ marginTop: 20, textAlign: "left" }}>
            <h1 style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontWeight: 600 }}>{t.recoverTitle}</h1>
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
              style={{
                marginTop: 14,
                minHeight: 46,
                width: "100%",
                border: "1px solid #6E1926",
                background: "#6E1926",
                color: "#FFFFFF",
                fontWeight: 700,
              }}
            >
              {t.save}
            </button>
          </form>
        ) : (
          <>
            <p style={{ marginTop: 18, fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: 22 }}>{message}</p>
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

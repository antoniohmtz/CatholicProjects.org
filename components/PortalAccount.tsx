"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import type { Lang } from "../lib/useSiteLang";

const COPY = {
  en: { signIn: "Portal Sign In", signOut: "Sign out" },
  es: { signIn: "Entrar al portal", signOut: "Salir" },
} as const;

export default function PortalAccount({
  lang,
  variant = "bar",
  onNavigate,
}: {
  lang: Lang;
  variant?: "bar" | "sheet";
  onNavigate?: () => void;
}) {
  const t = COPY[lang];
  const [email, setEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setEmail(data.session?.user.email ?? null);
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user.email ?? null);
      setReady(true);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  async function signOut() {
    const supabase = getSupabaseBrowser();
    if (supabase) await supabase.auth.signOut();
    setEmail(null);
    onNavigate?.();
    if (window.location.pathname.startsWith("/resources")) {
      window.location.assign("/portal/login?next=/resources");
    }
  }

  if (!ready) {
    return variant === "sheet" ? null : <span className="cpn-portalGhost" aria-hidden="true" />;
  }

  if (!email) {
    return (
      <Link
        className={variant === "sheet" ? "cpn-sheetRow" : "cpn-portalLink"}
        href="/portal/login?next=/resources"
        onClick={onNavigate}
      >
        {t.signIn}
      </Link>
    );
  }

  return (
    <div className={variant === "sheet" ? "cpn-sheetAccount" : "cpn-account"}>
      <span className="cpn-accountEmail" title={email}>
        {email}
      </span>
      <button type="button" className="cpn-accountOut" onClick={signOut}>
        {t.signOut}
      </button>
    </div>
  );
}

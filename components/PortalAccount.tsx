"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED, portalLoginHref } from "../lib/portal";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import type { Lang } from "../lib/useSiteLang";

const PORTAL_NEXT = PORTAL_LIBRARY_LAUNCHED ? "/resources" : PORTAL_HOME;

const COPY = {
  en: { signIn: "Sign In", account: "Account", signOut: "Sign out" },
  es: { signIn: "Iniciar sesión", account: "Cuenta", signOut: "Salir" },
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
  const [signedIn, setSignedIn] = useState(false);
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
      setSignedIn(Boolean(data.session));
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session));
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
    setSignedIn(false);
    onNavigate?.();
    if (window.location.pathname.startsWith("/resources") || window.location.pathname.startsWith("/portal")) {
      window.location.assign(portalLoginHref(PORTAL_NEXT));
    }
  }

  if (!ready) {
    return variant === "sheet" ? null : <span className="cpn-portalGhost" aria-hidden="true" />;
  }

  if (!signedIn) {
    return (
      <Link
        className={variant === "sheet" ? "cpn-sheetRow" : "cpn-portalLink"}
        href={portalLoginHref(PORTAL_NEXT)}
        onClick={onNavigate}
      >
        {t.signIn}
      </Link>
    );
  }

  return (
    <div className={variant === "sheet" ? "cpn-sheetAccount" : "cpn-account"}>
      <Link className="cpn-accountLink" href={PORTAL_HOME} onClick={onNavigate}>
        {t.account}
      </Link>
      <button type="button" className="cpn-accountOut" onClick={signOut}>
        {t.signOut}
      </button>
    </div>
  );
}

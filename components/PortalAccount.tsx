"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED, portalLoginHref } from "../lib/portal";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import type { Lang } from "../lib/useSiteLang";

const PORTAL_NEXT = PORTAL_LIBRARY_LAUNCHED ? "/resources" : PORTAL_HOME;

const COPY = {
  en: { signIn: "Sign In", account: "My Account" },
  es: { signIn: "Iniciar sesión", account: "Mi cuenta" },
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

  if (!ready) {
    return variant === "sheet" ? null : <span className="cpn-portalGhost" aria-hidden="true" />;
  }

  if (!signedIn) {
    return (
      <Link
        className={variant === "sheet" ? "cpn-sheetRow" : "cpn-portalLink"}
        href={portalLoginHref(PORTAL_HOME, lang)}
        onClick={onNavigate}
      >
        {t.signIn}
      </Link>
    );
  }

  return (
    <Link
      className={variant === "sheet" ? "cpn-sheetRow" : "cpn-accountLink"}
      href={PORTAL_HOME}
      onClick={onNavigate}
    >
      {t.account}
    </Link>
  );
}

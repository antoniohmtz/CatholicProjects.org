"use client";

import { useEffect, useState, type ReactNode } from "react";
import { needsPortalOnboarding } from "../lib/memberProfile";
import {
  PORTAL_HOME,
  PORTAL_LIBRARY_LAUNCHED,
  PORTAL_ONBOARDING,
  isResourcesPath,
  portalLoginHref,
  portalOnboardingSkipped,
} from "../lib/portal";
import { writePortalAccessCookie } from "../lib/portalAuth";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import { useSiteLang } from "../lib/useSiteLang";
import LoadingMark from "./loading/LoadingMark";
import styles from "./loading/busy.module.css";

const COPY = {
  en: {
    loading: "Loading…",
    redirect: "Please sign in to continue.",
  },
  es: {
    loading: "Cargando…",
    redirect: "Inicia sesión para continuar.",
  },
} as const;

export default function PortalGate({ children }: { children: ReactNode }) {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [allowed, setAllowed] = useState(false);
  const [message, setMessage] = useState<string>(t.loading);

  useEffect(() => {
    setMessage(COPY[lang].loading);
  }, [lang]);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const path = window.location.pathname;
      const next = `${path}${window.location.search}`;

      if (!PORTAL_LIBRARY_LAUNCHED && isResourcesPath(path)) {
        window.location.replace(PORTAL_HOME);
        return;
      }

      const supabase = getSupabaseBrowser();

      if (!supabase) {
        writePortalAccessCookie(null);
        window.location.replace(portalLoginHref(next));
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (cancelled) return;

      if (data.session?.user) {
        writePortalAccessCookie(data.session.access_token);
        const onPortalHome = path === PORTAL_HOME || path === `${PORTAL_HOME}/`;
        if (onPortalHome && !portalOnboardingSkipped()) {
          const needsOnboarding = await needsPortalOnboarding(supabase, data.session.user);
          if (cancelled) return;
          if (needsOnboarding) {
            window.location.replace(PORTAL_ONBOARDING);
            return;
          }
        }
        setAllowed(true);
        return;
      }

      writePortalAccessCookie(null);
      setMessage(COPY[lang].redirect);
      window.location.replace(portalLoginHref(next));
    }

    check();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  if (allowed) return <>{children}</>;

  const waiting = message === t.loading;

  return (
    <div className={styles.gate} aria-busy={waiting} aria-live="polite">
      {waiting ? <LoadingMark label={t.loading} /> : <p role="status">{message}</p>}
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { PORTAL_HOME, PORTAL_LOGIN, portalLoginHref } from "../lib/portal";
import { writePortalAccessCookie } from "../lib/portalAuth";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import { useSiteLang } from "../lib/useSiteLang";
import styles from "./loading/busy.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";

const COPY = {
  en: {
    loading: "Loading…",
    redirect: "Opening your account…",
  },
  es: {
    loading: "Cargando…",
    redirect: "Abriendo tu cuenta…",
  },
} as const;

export default function AdminGate({ children }: { children: ReactNode }) {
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
      const next = `${window.location.pathname}${window.location.search}`;
      const supabase = getSupabaseBrowser();
      if (!supabase) {
        window.location.replace(portalLoginHref(next));
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (cancelled) return;
      const session = data.session;
      if (!session?.user) {
        writePortalAccessCookie(null);
        window.location.replace(portalLoginHref(next) || PORTAL_LOGIN);
        return;
      }

      writePortalAccessCookie(session.access_token);

      const response = await fetch("/api/portal/admin/access", {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (cancelled) return;

      if (response.status === 401) {
        writePortalAccessCookie(null);
        window.location.replace(portalLoginHref(next));
        return;
      }

      if (!response.ok) {
        setMessage(COPY[lang].redirect);
        window.location.replace(PORTAL_HOME);
        return;
      }

      setAllowed(true);
    }

    check().catch(() => {
      if (!cancelled) window.location.replace(PORTAL_HOME);
    });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  if (allowed) return <>{children}</>;

  return (
    <div className={styles.gate} aria-busy="true" aria-live="polite">
      <div>
        <Image src={CROSS} alt="" width={72} height={72} priority style={{ width: 64, height: 64, objectFit: "contain" }} />
        <p role="status">{message}</p>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { portalLoginHref } from "../lib/portal";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import { useSiteLang } from "../lib/useSiteLang";

const CROSS = "/brand/catholicprojects-crucifix.png";

const COPY = {
  en: {
    loading: "Opening the parish printables…",
    redirect: "Please sign in to open the free printables.",
  },
  es: {
    loading: "Abriendo las hojas parroquiales…",
    redirect: "Inicia sesión para abrir las hojas gratuitas.",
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
      const next = `${window.location.pathname}${window.location.search}`;
      const supabase = getSupabaseBrowser();

      if (!supabase) {
        window.location.replace(portalLoginHref(next));
        return;
      }

      const { data } = await supabase.auth.getSession();
      if (cancelled) return;

      if (data.session) {
        setAllowed(true);
        return;
      }

      setMessage(COPY[lang].redirect);
      window.location.replace(portalLoginHref(next));
    }

    check();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  if (allowed) return <>{children}</>;

  return (
    <div
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        background: "#FFFFFF",
        color: "#1A1410",
        fontFamily: 'Georgia, "Times New Roman", serif',
        padding: 24,
        textAlign: "center",
      }}
    >
      <div>
        <Image src={CROSS} alt="" width={72} height={72} priority style={{ width: 64, height: 64, objectFit: "contain" }} />
        <p style={{ margin: "16px 0 0", fontSize: 18 }}>{message}</p>
      </div>
    </div>
  );
}

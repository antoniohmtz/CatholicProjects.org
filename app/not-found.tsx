"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SiteNav from "../components/SiteNav";
import { isSpanishPath } from "../lib/languageRoutes";

const CROSS = "/brand/catholicprojects-crucifix.png";

const COPY = {
  en: {
    kicker: "Page not found",
    title: "This page is not here.",
    lead: "The address may have changed, or the page may have been taken down. You can return home or continue with the saint stories.",
    home: "Back to Home",
    saints: "Catholic Saint Stories",
    saintsHref: "/catholic-saint-stories/saints",
  },
  es: {
    kicker: "Página no encontrada",
    title: "Esta página no está aquí.",
    lead: "La dirección puede haber cambiado, o la página puede haberse retirado. Puedes volver al inicio o seguir con las historias de los santos.",
    home: "Volver al inicio",
    saints: "Historias de los santos",
    saintsHref: "/catholic-saint-stories/santos",
  },
} as const;

export default function NotFound() {
  const pathname = usePathname() || "/";
  const [lang, setLang] = useState<"en" | "es">(isSpanishPath(pathname) ? "es" : "en");
  const t = COPY[lang];

  useEffect(() => {
    const stored = window.localStorage.getItem("cp-lang");
    if (isSpanishPath(pathname) || stored === "es") setLang("es");
    else setLang("en");
  }, [pathname]);

  useEffect(() => {
    document.title = lang === "es" ? "Página no encontrada | CatholicProjects.org" : "Page not found | CatholicProjects.org";
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div style={{ minHeight: "100svh", background: "#FAF9F6", color: "#1A1410" }}>
      <SiteNav variant="site" />
      <main
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: "72px 24px 96px",
          textAlign: "center",
        }}
      >
        <Image src={CROSS} alt="" width={96} height={96} priority style={{ width: 72, height: 72, objectFit: "contain" }} />
        <p
          style={{
            margin: "22px 0 10px",
            color: "#9E7328",
            fontFamily: '"DM Sans", system-ui, sans-serif',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          {t.kicker}
        </p>
        <h1
          style={{
            margin: "0 0 16px",
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          {t.title}
        </h1>
        <p
          style={{
            margin: "0 auto 28px",
            maxWidth: 520,
            color: "#5F5348",
            fontFamily: '"DM Sans", system-ui, sans-serif',
            fontSize: 17,
            lineHeight: 1.7,
          }}
        >
          {t.lead}
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 46,
              padding: "0 18px",
              background: "#6E1926",
              color: "#FFFFFF",
              textDecoration: "none",
              fontFamily: '"DM Sans", system-ui, sans-serif',
              fontWeight: 700,
            }}
          >
            {t.home}
          </Link>
          <Link
            href={t.saintsHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: 46,
              padding: "0 18px",
              border: "1px solid #6E1926",
              color: "#6E1926",
              textDecoration: "none",
              fontFamily: '"DM Sans", system-ui, sans-serif',
              fontWeight: 700,
            }}
          >
            {t.saints}
          </Link>
        </div>
      </main>
    </div>
  );
}

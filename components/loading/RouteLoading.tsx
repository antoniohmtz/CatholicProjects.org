"use client";

import { usePathname } from "next/navigation";
import SiteNav from "../SiteNav";
import LoadingMark from "./LoadingMark";
import styles from "./busy.module.css";

const COPY = {
  en: { loading: "Loading…" },
  es: { loading: "Cargando…" },
} as const;

type Variant = "site" | "printables" | "printableDetail" | "portal" | "portalForm" | "resources";

function langFromPath(pathname: string | null, fallback: "en" | "es") {
  if (!pathname) return fallback;
  if (pathname === "/es" || pathname.startsWith("/es/") || pathname.includes("/santos") || pathname.includes("/apoyo")) {
    return "es";
  }
  return fallback;
}

export default function RouteLoading({
  lang,
  variant,
}: {
  lang: "en" | "es";
  variant: Variant;
}) {
  const pathname = usePathname();
  const resolved = langFromPath(pathname, lang);
  const t = COPY[resolved];
  const showNav = variant === "site" || variant === "printables" || variant === "printableDetail" || variant === "resources";

  return (
    <div className={styles.page}>
      {showNav ? <SiteNav /> : <div className={styles.portalHead} aria-hidden="true" />}
      <main className={styles.stage}>
        <LoadingMark label={t.loading} />
      </main>
    </div>
  );
}

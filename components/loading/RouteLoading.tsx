"use client";

import { usePathname } from "next/navigation";
import SiteNav from "../SiteNav";
import styles from "./busy.module.css";

const COPY = {
  en: { loading: "Loading…" },
  es: { loading: "Cargando…" },
} as const;

type Variant = "site" | "printables" | "printableDetail" | "portal" | "portalForm" | "resources";

function Cards({ count = 6 }: { count?: number }) {
  return (
    <div className={styles.grid} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className={styles.card}>
          <span className={`${styles.skel} ${styles.cover}`} />
          <span className={`${styles.skel} ${styles.line}`} />
          <span className={`${styles.skel} ${styles.lineWide}`} />
          <span className={`${styles.skel} ${styles.lineMid}`} />
        </div>
      ))}
    </div>
  );
}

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
    <div className={styles.page} aria-busy="true" aria-live="polite">
      {showNav ? <SiteNav /> : <div className={styles.portalHead} aria-hidden="true" />}
      <main className={styles.wrap}>
        <p className={styles.status} role="status">
          {t.loading}
        </p>

        {variant === "printableDetail" ? (
          <div className={styles.detail}>
            <span className={`${styles.skel} ${styles.sheet}`} />
            <div>
              <span className={`${styles.skel} ${styles.kicker}`} />
              <span className={`${styles.skel} ${styles.title}`} />
              <span className={`${styles.skel} ${styles.lede}`} />
              <span className={`${styles.skel} ${styles.ledeShort}`} />
              <span className={`${styles.skel} ${styles.cta}`} />
            </div>
          </div>
        ) : variant === "portalForm" ? (
          <div className={styles.form} aria-hidden="true">
            <span className={`${styles.skel} ${styles.kicker}`} />
            <span className={`${styles.skel} ${styles.title}`} />
            <span className={`${styles.skel} ${styles.field}`} />
            <span className={`${styles.skel} ${styles.field}`} />
            <span className={`${styles.skel} ${styles.field}`} />
            <span className={`${styles.skel} ${styles.cta}`} />
          </div>
        ) : (
          <>
            <span className={`${styles.skel} ${styles.kicker}`} aria-hidden="true" />
            <span className={`${styles.skel} ${styles.title}`} aria-hidden="true" />
            <span className={`${styles.skel} ${styles.lede}`} aria-hidden="true" />
            <span className={`${styles.skel} ${styles.ledeShort}`} aria-hidden="true" />
            {variant === "printables" || variant === "portal" || variant === "resources" ? (
              <div className={styles.pills} aria-hidden="true">
                {Array.from({ length: 6 }, (_, index) => (
                  <span key={index} className={`${styles.skel} ${styles.pill}`} />
                ))}
              </div>
            ) : null}
            <Cards count={variant === "site" ? 3 : 6} />
          </>
        )}
      </main>
    </div>
  );
}

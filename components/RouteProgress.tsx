"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./routeProgress.module.css";

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function internalDestination(anchor: HTMLAnchorElement) {
  if (anchor.target && anchor.target !== "_self") return null;
  if (anchor.hasAttribute("download")) return null;
  const raw = anchor.getAttribute("href");
  if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) {
    return null;
  }

  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return null;
    const next = `${url.pathname}${url.search}`;
    const current = `${window.location.pathname}${window.location.search}`;
    if (next === current) return null;
    return next;
  } catch {
    return null;
  }
}

export default function RouteProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? "";
  const [active, setActive] = useState(false);
  const [width, setWidth] = useState(0);
  const trickle = useRef<number | null>(null);
  const hide = useRef<number | null>(null);
  const safety = useRef<number | null>(null);
  const routeKey = `${pathname}?${search}`;
  const lastRoute = useRef(routeKey);

  const clearTimers = () => {
    if (trickle.current) window.clearInterval(trickle.current);
    if (hide.current) window.clearTimeout(hide.current);
    if (safety.current) window.clearTimeout(safety.current);
    trickle.current = null;
    hide.current = null;
    safety.current = null;
  };

  const finish = () => {
    clearTimers();
    setWidth(100);
    hide.current = window.setTimeout(() => {
      setActive(false);
      setWidth(0);
    }, 180);
  };

  const start = () => {
    clearTimers();
    setActive(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setWidth(reduceMotion ? 42 : 14);
    if (!reduceMotion) {
      trickle.current = window.setInterval(() => {
        setWidth((current) => {
          if (current >= 86) return current;
          return current + Math.max(1.2, (90 - current) * 0.08);
        });
      }, 220);
    }
    safety.current = window.setTimeout(() => finish(), 8000);
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || isModifiedClick(event)) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (!internalDestination(anchor)) return;
      start();
    };

    const onPopState = () => start();

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
    };
    // start/finish close over latest timers; listeners stay mounted for the session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (lastRoute.current === routeKey) return;
    lastRoute.current = routeKey;
    if (active) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  const lang = pathname?.startsWith("/es") || pathname?.includes("/santos") || pathname?.includes("/apoyo") ? "es" : "en";

  return (
    <div className={`${styles.track} ${active ? styles.trackOn : ""}`} aria-hidden={!active}>
      <div className={styles.bar} style={{ width: `${width}%` }} />
      {active ? (
        <span className={styles.srOnly} role="status">
          {lang === "es" ? "Cargando…" : "Loading…"}
        </span>
      ) : null}
    </div>
  );
}

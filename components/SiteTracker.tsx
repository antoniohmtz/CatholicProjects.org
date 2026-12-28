"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  cleanTrackLabel,
  isAdminPath,
  isBotClient,
  isShareControl,
  referrerHostFromDocument,
  sendSiteEvent,
} from "../lib/siteTrack";

function currentLang(pathname: string): "en" | "es" {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

function clickLabel(target: Element) {
  const marked = target.closest("[data-track]");
  if (marked) return cleanTrackLabel(marked.getAttribute("data-track"));

  const link = target.closest("a");
  const href = link?.getAttribute("href") || "";
  if (
    href.startsWith("/printables/") ||
    href.startsWith("/es/imprimibles/") ||
    href.startsWith("/resources/")
  ) {
    const path = href.split("?")[0];
    const parts = path.split("/").filter(Boolean);
    if (parts.length >= 3) return cleanTrackLabel(`sheet:${parts[parts.length - 1]}`);
  }

  return null;
}

export default function SiteTracker() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (isAdminPath(pathname) || isBotClient()) return;
    sendSiteEvent({
      event_type: "page_view",
      path: pathname,
      label: null,
      referrer_host: referrerHostFromDocument(),
      lang: currentLang(pathname),
    });
  }, [pathname]);

  useEffect(() => {
    if (isBotClient()) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (isShareControl(target)) return;
      const path = window.location.pathname || "/";
      if (isAdminPath(path)) return;
      const label = clickLabel(target);
      if (!label) return;
      sendSiteEvent({
        event_type: "click",
        path,
        label,
        referrer_host: referrerHostFromDocument(),
        lang: currentLang(path),
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

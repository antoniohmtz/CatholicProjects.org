"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import BusyLabel from "../BusyLabel";
import { trackFunnel } from "../../lib/funnelTrack";
import {
  clearPendingDownload,
  readDownloadVariant,
  readPendingDownload,
  rememberPendingDownload,
  takeWeeklyEmailOptIn,
  type PendingDownload,
} from "../../lib/pendingDownload";
import { writePortalAccessCookie } from "../../lib/portalAuth";
import { downloadPortalPdf } from "../../lib/portalPdfDownload";
import { saveWeeklyEmailOptIn } from "../../lib/weeklyEmail";
import {
  downloadHref,
  resourceHasVariant,
  type ResourceLang,
  type ResourceRecord,
  type ResourceVariant,
} from "../../lib/resources";
import { getSupabaseBrowser } from "../../lib/supabaseBrowser";
import DownloadAuthPanel from "./DownloadAuthPanel";
import styles from "./printables.module.css";

const COPY = {
  en: {
    color: "Download Color Version PDF",
    bw: "Download Coloring Page PDF",
    reassure: "Always free.",
    checking: "Checking your account…",
    downloading: "Downloading…",
    downloadFailed: "Could not download right now. Please try again.",
    ready: "Your download is ready",
    readyLead: "Tap the button to save the clean PDF.",
  },
  es: {
    color: "Descargar PDF a color",
    bw: "Descargar PDF para colorear",
    reassure: "Siempre gratis.",
    checking: "Comprobando tu cuenta…",
    downloading: "Descargando…",
    downloadFailed: "No se pudo descargar ahora. Inténtalo de nuevo.",
    ready: "Tu descarga está lista",
    readyLead: "Pulsa el botón para guardar el PDF limpio.",
  },
} as const;

type Props = {
  lang: ResourceLang;
  resource: ResourceRecord;
  returnPath: string;
};

export default function DiscoverDownloadCta({ lang, resource, returnPath }: Props) {
  const t = COPY[lang];
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [downloading, setDownloading] = useState<ResourceVariant | null>(null);
  const [downloadError, setDownloadError] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [pending, setPending] = useState<PendingDownload | null>(null);
  const [readyVariant, setReadyVariant] = useState<ResourceVariant | null>(null);
  const autoStarted = useRef(false);

  const path = returnPath.split("?")[0] || returnPath;

  useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setReady(true);
      return;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      writePortalAccessCookie(data.session?.access_token ?? null);
      setSignedIn(Boolean(data.session?.user));
      setReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      writePortalAccessCookie(session?.access_token ?? null);
      setSignedIn(Boolean(session?.user));
      setReady(true);
    });

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const hasColor = resourceHasVariant(resource, lang, "color");
  const hasBw = resourceHasVariant(resource, lang, "bw");

  const runDownload = useCallback(
    async (variant: ResourceVariant, fromAuto: boolean) => {
      setDownloadError("");
      setDownloading(variant);
      const href = downloadHref(resource.slug, lang, variant);
      try {
        await downloadPortalPdf(href, `${resource.slug}-${lang}-${variant}.pdf`);
        trackFunnel({
          event: "pdf_download_complete",
          path,
          lang,
          label: variant,
        });
        clearPendingDownload();
        setReadyVariant(null);
        setAuthOpen(false);
        if (typeof window !== "undefined") {
          const url = new URL(window.location.href);
          if (url.searchParams.has("download")) {
            url.searchParams.delete("download");
            window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
          }
        }
      } catch {
        if (fromAuto) {
          setReadyVariant(variant);
          window.setTimeout(() => {
            document.getElementById("download-ready-title")?.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 40);
        } else {
          setDownloadError(t.downloadFailed);
        }
      } finally {
        setDownloading(null);
      }
    },
    [lang, path, resource.slug, t.downloadFailed],
  );

  useEffect(() => {
    if (!ready || !signedIn || autoStarted.current) return;
    const params = new URLSearchParams(window.location.search);
    const fromQuery = readDownloadVariant(params.get("download"));
    const stored = readPendingDownload();
    const variant =
      fromQuery ||
      (stored && stored.slug === resource.slug && stored.lang === lang ? stored.variant : null);
    if (!variant) return;
    if (!resourceHasVariant(resource, lang, variant)) return;

    autoStarted.current = true;
    const optIn = takeWeeklyEmailOptIn();
    if (optIn !== null) {
      void saveWeeklyEmailOptIn(optIn);
    }
    if (stored) {
      trackFunnel({ event: "signup_complete", path, lang, label: variant });
    }

    void runDownload(variant, true);
  }, [lang, path, ready, resource, runDownload, signedIn]);

  const openAuth = (variant: ResourceVariant) => {
    const nextPending: PendingDownload = {
      path,
      slug: resource.slug,
      lang,
      variant,
    };
    rememberPendingDownload(nextPending);
    setPending(nextPending);
    setAuthOpen(true);
    trackFunnel({ event: "auth_prompt_shown", path, lang, label: variant });
    window.setTimeout(() => {
      document.querySelector("[data-auth-back]")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  const closeAuth = () => {
    setAuthOpen(false);
    window.setTimeout(() => {
      document.getElementById("download-actions")?.querySelector("button")?.focus();
    }, 40);
  };

  const onDownloadClick = (variant: ResourceVariant) => async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (downloading) return;
    trackFunnel({ event: "download_click", path, lang, label: variant });
    if (!signedIn) {
      openAuth(variant);
      return;
    }
    await runDownload(variant, false);
  };

  if (!ready) {
    return <p className={styles.reassure}>{t.checking}</p>;
  }

  if (authOpen && pending && !signedIn) {
    return (
      <div className={styles.downloadStack}>
        <DownloadAuthPanel
          lang={lang}
          pending={pending}
          onClose={closeAuth}
          onSignedIn={() => {
            setSignedIn(true);
            setAuthOpen(false);
            void runDownload(pending.variant, true);
          }}
        />
      </div>
    );
  }

  return (
    <div className={styles.downloadStack} id="download-actions">
      {readyVariant ? (
        <div className={styles.readyBox}>
          <p id="download-ready-title" className={styles.readyLead}>{t.readyLead}</p>
          <button
            type="button"
            className={styles.ctaPrimary}
            onClick={() => runDownload(readyVariant, false)}
            disabled={Boolean(downloading)}
            aria-busy={downloading === readyVariant}
          >
            {downloading === readyVariant ? <BusyLabel label={t.downloading} /> : t.ready}
          </button>
        </div>
      ) : null}

      {hasColor ? (
        <button
          type="button"
          className={`${readyVariant ? styles.ctaSecondaryBtn : styles.ctaPrimary} ${downloading === "color" ? styles.ctaBusy : ""}`}
          data-track="cta:Download Color Version PDF"
          onClick={onDownloadClick("color")}
          aria-busy={downloading === "color"}
          disabled={Boolean(downloading)}
        >
          {downloading === "color" ? <BusyLabel label={t.downloading} /> : t.color}
        </button>
      ) : null}
      {hasBw ? (
        <button
          type="button"
          className={`${hasColor || readyVariant ? styles.ctaSecondaryBtn : styles.ctaPrimary} ${downloading === "bw" ? styles.ctaBusy : ""}`}
          data-track="cta:Download Coloring Page PDF"
          onClick={onDownloadClick("bw")}
          aria-busy={downloading === "bw"}
          disabled={Boolean(downloading)}
        >
          {downloading === "bw" ? <BusyLabel label={t.downloading} /> : t.bw}
        </button>
      ) : null}

      {downloadError ? (
        <p className={styles.downloadError} role="alert">
          {downloadError}
        </p>
      ) : null}

      {!signedIn && !readyVariant ? <p className={styles.reassure}>{t.reassure}</p> : null}
    </div>
  );
}

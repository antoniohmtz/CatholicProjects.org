"use client";

import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import BusyLabel from "../BusyLabel";
import { portalLoginHref } from "../../lib/portal";
import { writePortalAccessCookie } from "../../lib/portalAuth";
import { downloadPortalPdf } from "../../lib/portalPdfDownload";
import {
  downloadHref,
  resourceHasVariant,
  type ResourceLang,
  type ResourceRecord,
  type ResourceVariant,
} from "../../lib/resources";
import { getSupabaseBrowser } from "../../lib/supabaseBrowser";
import styles from "./printables.module.css";

const COPY = {
  en: {
    download: "Sign up free to print",
    signIn: "Already have an account? Sign in to download",
    color: "Download Color Version PDF",
    bw: "Download Coloring Page PDF",
    reassure: "Free forever for catechists, parishes, and families. No credit card.",
    checking: "Checking your account…",
    downloading: "Downloading…",
    downloadFailed: "Could not download right now. Please try again.",
  },
  es: {
    download: "Regístrate gratis para imprimir",
    signIn: "¿Ya tienes cuenta? Inicia sesión para descargar",
    color: "Descargar PDF a color",
    bw: "Descargar PDF para colorear",
    reassure: "Gratis para siempre para catequistas, parroquias y familias. Sin tarjeta de crédito.",
    checking: "Comprobando tu cuenta…",
    downloading: "Descargando…",
    downloadFailed: "No se pudo descargar ahora. Inténtalo de nuevo.",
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
  const createAccountHref = `/portal/login?tab=create&next=${encodeURIComponent(returnPath)}`;
  const signInHref = portalLoginHref(returnPath);

  const startDownload = (variant: ResourceVariant) => async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (downloading) return;
    setDownloadError("");
    setDownloading(variant);
    const href = downloadHref(resource.slug, lang, variant);
    try {
      await downloadPortalPdf(href, `${resource.slug}-${lang}-${variant}.pdf`);
    } catch {
      setDownloadError(t.downloadFailed);
    } finally {
      setDownloading(null);
    }
  };

  if (!ready) {
    return <p className={styles.reassure}>{t.checking}</p>;
  }

  if (signedIn) {
    return (
      <div className={styles.downloadStack}>
        {hasColor ? (
          <a
            className={`${styles.ctaPrimary} ${downloading === "color" ? styles.ctaBusy : ""}`}
            href={downloadHref(resource.slug, lang, "color")}
            data-track="cta:Download Color Version PDF"
            onClick={startDownload("color")}
            aria-busy={downloading === "color"}
            aria-disabled={Boolean(downloading)}
          >
            {downloading === "color" ? <BusyLabel label={t.downloading} /> : t.color}
          </a>
        ) : null}
        {hasBw ? (
          <a
            className={`${hasColor ? styles.ctaSecondaryBtn : styles.ctaPrimary} ${downloading === "bw" ? styles.ctaBusy : ""}`}
            href={downloadHref(resource.slug, lang, "bw")}
            data-track="cta:Download Coloring Page PDF"
            onClick={startDownload("bw")}
            aria-busy={downloading === "bw"}
            aria-disabled={Boolean(downloading)}
          >
            {downloading === "bw" ? <BusyLabel label={t.downloading} /> : t.bw}
          </a>
        ) : null}
        {downloadError ? (
          <p className={styles.downloadError} role="alert">
            {downloadError}
          </p>
        ) : null}
        <p className={styles.reassure}>{t.reassure}</p>
      </div>
    );
  }

  return (
    <>
      <Link href={createAccountHref} className={styles.ctaPrimary} data-track="cta:Sign up free to print">
        {t.download}
      </Link>
      <Link href={signInHref} className={styles.ctaSecondary} data-track="cta:Sign in to download">
        {t.signIn}
      </Link>
      <p className={styles.reassure}>{t.reassure}</p>
    </>
  );
}

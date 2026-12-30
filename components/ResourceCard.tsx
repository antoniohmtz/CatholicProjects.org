"use client";

import { useEffect, useState, type MouseEvent } from "react";
import BusyLabel from "./BusyLabel";
import { downloadPortalPdf } from "../lib/portalPdfDownload";
import {
  RESOURCE_CATEGORY_ACCENTS,
  RESOURCE_CATEGORY_LABELS,
  downloadHref,
  makeSlot,
  preferredLang,
  previewColumn,
  resourcePreviewUrl,
  resourceHasLang,
  resourceHasVariant,
  resourceTypeLabel,
  type ResourceLang,
  type ResourceRecord,
  type ResourceVariant,
} from "../lib/resources";
import { printablePackageNote } from "../lib/packageContents";
import { displayResourceTitle } from "../lib/printableKind";
import StudioPreviewFrame from "./printables/StudioPreviewFrame";
import { usePreviewOrientation } from "./printables/usePreviewOrientation";
import styles from "./resourceCard.module.css";

const COPY = {
  en: {
    english: "EN",
    spanish: "ES",
    englishFull: "English",
    spanishFull: "Español",
    downloadBw: "Download Coloring Page",
    downloadPdf: "Download PDF",
    colorCover: "Color Version PDF",
    draft: "Draft",
    hoverHint: "Hover for B&W activity",
    tapHint: "Tap for B&W activity",
    colorCoverState: "Color Version",
    bwActivity: "Coloring Page",
    reveal: "Show the B&W activity sheet",
    hide: "Show the color cover",
    missing: "Preview coming soon",
    downloading: "Downloading…",
    downloadFailed: "Could not download right now. Please try again.",
  },
  es: {
    english: "EN",
    spanish: "ES",
    englishFull: "English",
    spanishFull: "Español",
    downloadBw: "Descargar actividad B&N",
    downloadPdf: "Descargar PDF",
    colorCover: "PDF a color",
    draft: "Borrador",
    hoverHint: "Pasa el cursor para la actividad B/N",
    tapHint: "Toca para la actividad B/N",
    colorCoverState: "A color",
    bwActivity: "Para colorear",
    reveal: "Mostrar la hoja de actividad en blanco y negro",
    hide: "Mostrar la portada a color",
    missing: "Vista previa próximamente",
    downloading: "Descargando…",
    downloadFailed: "No se pudo descargar ahora. Inténtalo de nuevo.",
  },
} as const;

function previewUrl(resource: ResourceRecord, lang: ResourceLang, variant: "color" | "bw") {
  return resourcePreviewUrl(resource, resource[previewColumn(makeSlot(lang, variant))]);
}

export default function ResourceCard({
  resource,
  lang,
  showDraftBadge = false,
}: {
  resource: ResourceRecord;
  lang: ResourceLang;
  showDraftBadge?: boolean;
}) {
  const t = COPY[lang];
  const [cardLang, setCardLang] = useState<ResourceLang>(() => preferredLang(resource, lang));
  const [revealed, setRevealed] = useState(false);
  const [hoverCapable, setHoverCapable] = useState(true);
  const [downloading, setDownloading] = useState<ResourceVariant | null>(null);
  const [downloadError, setDownloadError] = useState("");
  const colorOrient = usePreviewOrientation(`${resource.slug}-${cardLang}-color`);
  const bwOrient = usePreviewOrientation(`${resource.slug}-${cardLang}-bw`);

  useEffect(() => {
    setCardLang(preferredLang(resource, lang));
    setRevealed(false);
  }, [lang, resource]);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setHoverCapable(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const hasEn = resourceHasLang(resource, "en");
  const hasEs = resourceHasLang(resource, "es");
  const hasColor = resourceHasVariant(resource, cardLang, "color");
  const hasBw = resourceHasVariant(resource, cardLang, "bw");
  const colorPreview = previewUrl(resource, cardLang, "color");
  const bwPreview = previewUrl(resource, cardLang, "bw");
  const restUrl = colorPreview || bwPreview;
  const canReveal = Boolean(colorPreview && bwPreview);
  const showBw = canReveal && revealed;
  const title = displayResourceTitle(resource, cardLang);
  const packageNote = printablePackageNote(resource, cardLang);
  const primaryVariant = hasBw ? "bw" : "color";
  const canDownload = hasBw || hasColor;
  const orientation =
    showBw || !colorPreview
      ? bwOrient.orientation !== "pending"
        ? bwOrient.orientation
        : colorOrient.orientation
      : colorOrient.orientation !== "pending"
        ? colorOrient.orientation
        : bwOrient.orientation;

  const chooseLang = (next: ResourceLang) => {
    setCardLang(next);
    setRevealed(false);
  };

  const reveal = () => {
    if (canReveal) setRevealed(true);
  };

  const conceal = () => {
    if (hoverCapable) setRevealed(false);
  };

  const toggleReveal = () => {
    if (!canReveal || hoverCapable) return;
    setRevealed((current) => !current);
  };

  const startDownload = (variant: ResourceVariant) => async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (downloading) return;
    setDownloadError("");
    setDownloading(variant);
    const href = downloadHref(resource.slug, cardLang, variant);
    try {
      await downloadPortalPdf(href, `${resource.slug}-${cardLang}-${variant}.pdf`);
    } catch {
      setDownloadError(t.downloadFailed);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <article className={styles.card}>
      <div
        className={styles.coverBtn}
        onMouseEnter={reveal}
        onMouseLeave={conceal}
      >
        {showDraftBadge && resource.status !== "published" ? <span className={styles.draft}>{t.draft}</span> : null}
        <button
          type="button"
          className={styles.coverHit}
          onClick={toggleReveal}
          onFocus={reveal}
          onBlur={conceal}
          aria-label={canReveal ? (showBw ? t.hide : t.reveal) : title}
          aria-pressed={canReveal ? showBw : undefined}
          disabled={!canReveal}
        >
          <StudioPreviewFrame
            orientation={orientation}
            variant="card"
            className={`${styles.cover} ${showBw ? styles.coverBw : ""}`}
          >
            <span className={styles.coverMedia}>
              {restUrl ? (
                <>
                  <img
                    src={restUrl}
                    alt=""
                    className={styles.image}
                    ref={colorPreview ? colorOrient.setImageNode : bwOrient.setImageNode}
                    onLoad={colorPreview ? colorOrient.onLoad : bwOrient.onLoad}
                  />
                  {canReveal ? (
                    <img
                      src={bwPreview}
                      alt=""
                      className={styles.imageBw}
                      ref={bwOrient.setImageNode}
                      onLoad={bwOrient.onLoad}
                    />
                  ) : null}
                </>
              ) : (
                <span className={styles.placeholder}>{t.missing}</span>
              )}
              {canReveal ? (
                <span className={styles.statePill}>
                  {showBw ? t.bwActivity : hoverCapable ? t.hoverHint : t.tapHint}
                </span>
              ) : restUrl && colorPreview && !bwPreview ? (
                <span className={styles.statePill}>{t.colorCoverState}</span>
              ) : restUrl && bwPreview && !colorPreview ? (
                <span className={styles.statePill}>{t.bwActivity}</span>
              ) : null}
            </span>
          </StudioPreviewFrame>
        </button>
      </div>
      <div className={styles.body}>
        <p className={styles.category} style={{ color: RESOURCE_CATEGORY_ACCENTS[resource.category] }}>
          {RESOURCE_CATEGORY_LABELS[resource.category][cardLang]}
        </p>
        <p className={styles.resourceType}>{resourceTypeLabel(resource.resource_type, cardLang)}</p>
        <h3>{title}</h3>
        {packageNote ? <p className={styles.packageNote}>{packageNote}</p> : null}
        {hasEn && hasEs ? (
          <div className={styles.toggle} role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <button
              type="button"
              className={cardLang === "en" ? styles.pillOn : styles.pill}
              aria-pressed={cardLang === "en"}
              onClick={() => chooseLang("en")}
            >
              {t.english}
            </button>
            <button
              type="button"
              className={cardLang === "es" ? styles.pillOn : styles.pill}
              aria-pressed={cardLang === "es"}
              onClick={() => chooseLang("es")}
            >
              {t.spanish}
            </button>
          </div>
        ) : hasEn || hasEs ? (
          <p className={styles.langOnly}>{hasEs && !hasEn ? t.spanishFull : t.englishFull}</p>
        ) : null}
        {canDownload ? (
          <div className={styles.actions}>
            <a
              className={`${styles.download} ${downloading === primaryVariant ? styles.downloadBusy : ""}`}
              href={downloadHref(resource.slug, cardLang, primaryVariant)}
              onClick={startDownload(primaryVariant)}
              aria-busy={downloading === primaryVariant}
              aria-disabled={Boolean(downloading)}
            >
              {downloading === primaryVariant ? <BusyLabel label={t.downloading} /> : hasBw ? t.downloadBw : t.downloadPdf}
            </a>
            {hasColor && hasBw ? (
              <a
                className={`${styles.secondary} ${downloading === "color" ? styles.downloadBusy : ""}`}
                href={downloadHref(resource.slug, cardLang, "color")}
                onClick={startDownload("color")}
                aria-busy={downloading === "color"}
                aria-disabled={Boolean(downloading)}
              >
                {downloading === "color" ? <BusyLabel label={t.downloading} /> : t.colorCover}
              </a>
            ) : null}
          </div>
        ) : null}
        {downloadError ? (
          <p className={styles.downloadError} role="alert">
            {downloadError}
          </p>
        ) : null}
      </div>
    </article>
  );
}

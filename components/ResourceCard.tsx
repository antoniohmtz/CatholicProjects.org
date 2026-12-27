"use client";

import { useEffect, useMemo, useState } from "react";
import {
  RESOURCE_CATEGORY_ACCENTS,
  RESOURCE_CATEGORY_LABELS,
  downloadHref,
  makeSlot,
  preferredLang,
  preferredVariant,
  previewColumn,
  previewPublicUrl,
  resourceDescription,
  resourceHasLang,
  resourceHasVariant,
  resourceTitle,
  type ResourceLang,
  type ResourceRecord,
  type ResourceVariant,
} from "../lib/resources";
import styles from "./resourceCard.module.css";

const COPY = {
  en: {
    color: "Color",
    bw: "B&W",
    english: "English",
    spanish: "Español",
    download: "Download PDF",
    draft: "Draft",
    flip: "Switch Color and Black & White",
    missing: "Preview coming soon",
  },
  es: {
    color: "Color",
    bw: "B/N",
    english: "English",
    spanish: "Español",
    download: "Descargar PDF",
    draft: "Borrador",
    flip: "Cambiar entre color y blanco y negro",
    missing: "Vista previa próximamente",
  },
} as const;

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
  const [variant, setVariant] = useState<ResourceVariant>(() =>
    preferredVariant(resource, preferredLang(resource, lang), "color"),
  );

  useEffect(() => {
    const nextLang = preferredLang(resource, lang);
    setCardLang(nextLang);
    setVariant((current) => preferredVariant(resource, nextLang, current));
  }, [lang, resource]);

  const hasEn = resourceHasLang(resource, "en");
  const hasEs = resourceHasLang(resource, "es");
  const hasColor = resourceHasVariant(resource, cardLang, "color");
  const hasBw = resourceHasVariant(resource, cardLang, "bw");
  const activeVariant = preferredVariant(resource, cardLang, variant);
  const previewPath = resource[previewColumn(makeSlot(cardLang, activeVariant))];
  const previewUrl = previewPublicUrl(previewPath);
  const title = resourceTitle(resource, cardLang);
  const description = resourceDescription(resource, cardLang);
  const canFlip = hasColor && hasBw;

  const flip = () => {
    if (!canFlip) return;
    setVariant((current) => (current === "color" ? "bw" : "color"));
  };

  const chooseLang = (next: ResourceLang) => {
    setCardLang(next);
    setVariant((current) => preferredVariant(resource, next, current));
  };

  const pills = useMemo(
    () => (
      <div className={styles.pills}>
        {hasEn || hasEs ? (
          <div className={styles.toggle} role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <button
              type="button"
              className={cardLang === "en" ? styles.pillOn : styles.pill}
              aria-pressed={cardLang === "en"}
              disabled={!hasEn}
              onClick={() => chooseLang("en")}
            >
              {t.english}
            </button>
            <button
              type="button"
              className={cardLang === "es" ? styles.pillOn : styles.pill}
              aria-pressed={cardLang === "es"}
              disabled={!hasEs}
              onClick={() => chooseLang("es")}
            >
              {t.spanish}
            </button>
          </div>
        ) : null}
        {hasColor || hasBw ? (
          <div className={styles.toggle} role="group" aria-label={t.flip}>
            <button
              type="button"
              className={activeVariant === "color" ? styles.pillOn : styles.pill}
              aria-pressed={activeVariant === "color"}
              disabled={!hasColor}
              onClick={() => setVariant("color")}
            >
              {t.color}
            </button>
            <button
              type="button"
              className={activeVariant === "bw" ? styles.pillOn : styles.pill}
              aria-pressed={activeVariant === "bw"}
              disabled={!hasBw}
              onClick={() => setVariant("bw")}
            >
              {t.bw}
            </button>
          </div>
        ) : null}
      </div>
    ),
    [activeVariant, cardLang, hasBw, hasColor, hasEn, hasEs, lang, t.bw, t.color, t.english, t.flip, t.spanish],
  );

  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.coverBtn}
        onClick={flip}
        aria-label={canFlip ? t.flip : title}
        disabled={!canFlip}
      >
        {showDraftBadge && resource.status !== "published" ? <span className={styles.draft}>{t.draft}</span> : null}
        <span className={styles.cover}>
          {previewUrl ? (
            <img src={previewUrl} alt="" className={styles.image} />
          ) : (
            <span className={styles.placeholder}>{t.missing}</span>
          )}
        </span>
      </button>
      <div className={styles.body}>
        <p className={styles.category} style={{ color: RESOURCE_CATEGORY_ACCENTS[resource.category] }}>
          {RESOURCE_CATEGORY_LABELS[resource.category][lang]}
        </p>
        <h3>{title}</h3>
        {resource.grade_range ? <p className={styles.grade}>{resource.grade_range}</p> : null}
        {description ? <p className={styles.description}>{description}</p> : null}
        {pills}
        <a className={styles.download} href={downloadHref(resource.slug, cardLang, activeVariant)}>
          {t.download}
        </a>
      </div>
    </article>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categoryLabel, printableDetailPath } from "../../lib/printablePaths";
import { printablePreviewUrls } from "../../lib/printablePreviewUrls";
import {
  displayResourceTitle,
  libraryCardDescription,
  librarySheetKind,
  libraryTypeLabel,
  type LibrarySheetKind,
} from "../../lib/printableKind";
import { resourceDescription, type ResourceLang, type ResourceRecord } from "../../lib/resources";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import PrintableCardArt from "./PrintableCardArt";
import PrintablePreviewToggle from "./PrintablePreviewToggle";
import styles from "./printables.module.css";

const FILTERS: Array<{ id: "all" | LibrarySheetKind; en: string; es: string }> = [
  { id: "all", en: "All", es: "Todos" },
  { id: "storybook", en: "Fold-and-Color Saint Book", es: "Librito para doblar y colorear" },
  { id: "reference", en: "Learn About It", es: "Para aprender" },
  { id: "coloring", en: "Coloring Page", es: "Para colorear" },
  { id: "prayer", en: "Prayer", es: "Oración" },
];

type HubProps = {
  lang: ResourceLang;
  printables: ResourceRecord[];
  openLabel: string;
  lcpOrientation?: PreviewOrientation;
};

export function LibraryHubGrid({ lang, printables, openLabel, lcpOrientation = "pending" }: HubProps) {
  const [kind, setKind] = useState<"all" | LibrarySheetKind>("all");
  const visible = useMemo(
    () => (kind === "all" ? printables : printables.filter((item) => librarySheetKind(item) === kind)),
    [kind, printables],
  );

  return (
    <>
      <LibraryTypeFilters lang={lang} value={kind} onChange={setKind} />
      {visible.length ? (
        <ul className={styles.grid}>
          {visible.map((item, index) => {
            const title = displayResourceTitle(item, lang);
            const description = libraryCardDescription(item, lang, resourceDescription(item, lang));
            const preview = printablePreviewUrls(item, lang);
            const alt = lang === "es" ? `Vista previa de ${title}` : `${title} preview`;
            return (
              <li key={item.slug}>
                <Link href={printableDetailPath(lang, item.category, item.slug)} className={styles.card} data-track={`sheet:${item.slug}`}>
                  {preview.color ? (
                    <PrintableCardArt
                      src={preview.color}
                      alt={alt}
                      lang={lang}
                      priority={index === 0}
                      initialOrientation={index === 0 ? lcpOrientation : "pending"}
                      sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 400px"
                    />
                  ) : (
                    <div className={styles.cardArt}>
                      <span className={styles.previewFallback}>{title}</span>
                    </div>
                  )}
                  <p className={styles.cardBadge}>{categoryLabel(item.category, lang)}</p>
                  <p className={styles.cardType}>{libraryTypeLabel(item, lang)}</p>
                  <h2>{title}</h2>
                  {description ? <p className={styles.cardSummary}>{description}</p> : null}
                  <span className={styles.cardCta}>{openLabel} →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className={styles.comingSoon}>
          <strong>{lang === "es" ? "No hay hojas de este tipo todavía." : "No sheets of this type yet."}</strong>
        </div>
      )}
    </>
  );
}

type CategoryProps = {
  lang: ResourceLang;
  printables: ResourceRecord[];
  colorLabel: string;
  bwLabel: string;
  toggleLabel: string;
  openPrintable: string;
  lcpOrientation?: PreviewOrientation;
};

export function LibraryCategoryGrid({
  lang,
  printables,
  colorLabel,
  bwLabel,
  toggleLabel,
  openPrintable,
  lcpOrientation = "pending",
}: CategoryProps) {
  const [kind, setKind] = useState<"all" | LibrarySheetKind>("all");
  const visible = useMemo(
    () => (kind === "all" ? printables : printables.filter((item) => librarySheetKind(item) === kind)),
    [kind, printables],
  );

  return (
    <>
      <LibraryTypeFilters lang={lang} value={kind} onChange={setKind} />
      <ul className={styles.worksheetGrid}>
        {visible.map((item, index) => {
          const title = displayResourceTitle(item, lang);
          const description = libraryCardDescription(item, lang, resourceDescription(item, lang));
          const preview = printablePreviewUrls(item, lang);
          return (
            <li key={item.slug} className={styles.worksheetItem}>
              <PrintablePreviewToggle
                title={title}
                colorSrc={preview.color}
                bwSrc={preview.bw}
                colorLabel={colorLabel}
                bwLabel={bwLabel}
                toggleLabel={toggleLabel}
                lang={lang}
                size="card"
                priority={index === 0}
                initialOrientation={index === 0 ? lcpOrientation : "pending"}
              />
              <div className={styles.worksheetCopy}>
                <p className={styles.cardType}>{libraryTypeLabel(item, lang)}</p>
                <h3>
                  <Link href={printableDetailPath(lang, item.category, item.slug)} data-track={`sheet:${item.slug}`}>{title}</Link>
                </h3>
                {description ? <p className={styles.cardSummary}>{description}</p> : null}
                <Link href={printableDetailPath(lang, item.category, item.slug)} className={styles.cardCta} data-track={`sheet:${item.slug}`}>
                  {openPrintable} →
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function LibraryTypeFilters({
  lang,
  value,
  onChange,
}: {
  lang: ResourceLang;
  value: "all" | LibrarySheetKind;
  onChange: (next: "all" | LibrarySheetKind) => void;
}) {
  return (
    <div className={styles.typeFilters} role="group" aria-label={lang === "es" ? "Tipo de hoja" : "Sheet type"}>
      {FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={value === filter.id ? styles.typeFilterOn : styles.typeFilter}
          aria-pressed={value === filter.id}
          onClick={() => onChange(filter.id)}
        >
          {lang === "es" ? filter.es : filter.en}
        </button>
      ))}
    </div>
  );
}

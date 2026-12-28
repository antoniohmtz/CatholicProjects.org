"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { PrintablePreviewView } from "../../lib/printablePreviewGallery";
import type { ResourceLang } from "../../lib/resources";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import styles from "./printables.module.css";

type Props = {
  title: string;
  views: PrintablePreviewView[];
  lang: ResourceLang;
  priority?: boolean;
};

export default function PrintablePreviewGallery({ title, views, lang, priority = false }: Props) {
  const usable = useMemo(() => views.filter((view) => Boolean(view.src)), [views]);
  const [activeId, setActiveId] = useState(usable[0]?.id || "");
  const [landscapeIds, setLandscapeIds] = useState<Record<string, boolean>>({});
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveId(usable[0]?.id || "");
    setFailedIds({});
  }, [usable]);

  const visible = usable.filter((view) => !failedIds[view.id]);
  const active = visible.find((view) => view.id === activeId) || visible[0] || null;
  const landscape = Boolean(active && landscapeIds[active.id]);
  const showTabs = visible.length > 1;
  const toggleLabel = lang === "es" ? "Páginas y versiones de vista previa" : "Preview pages and versions";

  if (!active) {
    return (
      <div className={styles.sheetBlock}>
        <div className={styles.sheetFrame}>
          <span className={styles.previewFallback}>{title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.sheetBlock}>
      <div className={`${styles.sheetFrame} ${landscape ? styles.sheetFrameLandscape : ""}`}>
        <ProtectedWorksheetPreview lang={lang}>
          <Image
            key={active.id}
            src={active.src}
            alt={`${title} — ${lang === "es" ? active.labelEs : active.labelEn}`}
            fill
            sizes="(max-width: 900px) 90vw, 420px"
            draggable={false}
            className={`${styles.sheetLayer} ${styles.sheetProtected} ${styles.sheetLayerVisible}`}
            priority={priority}
            onLoadingComplete={(image) => {
              const isLandscape = image.naturalWidth > image.naturalHeight;
              setLandscapeIds((current) =>
                current[active.id] === isLandscape ? current : { ...current, [active.id]: isLandscape },
              );
            }}
            onError={() => {
              setFailedIds((current) => ({ ...current, [active.id]: true }));
            }}
          />
        </ProtectedWorksheetPreview>
      </div>
      {showTabs ? (
        <div className={styles.previewTabs} role="tablist" aria-label={toggleLabel}>
          {visible.map((view) => {
            const selected = view.id === active.id;
            const label = lang === "es" ? view.labelEs : view.labelEn;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={selected ? styles.previewTabOn : styles.previewTab}
                onClick={() => setActiveId(view.id)}
              >
                <span className={styles.previewTabThumb}>
                  <ProtectedWorksheetPreview lang={lang}>
                    <Image
                      src={view.src}
                      alt=""
                      fill
                      sizes="64px"
                      draggable={false}
                      className={`${styles.sheetProtected} ${styles.previewTabImage}`}
                      onError={() => {
                        setFailedIds((current) => ({ ...current, [view.id]: true }));
                      }}
                    />
                  </ProtectedWorksheetPreview>
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

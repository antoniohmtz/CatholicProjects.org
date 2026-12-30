"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { trackFunnel } from "../../lib/funnelTrack";
import type { PrintablePreviewView } from "../../lib/printablePreviewGallery";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import type { ResourceLang } from "../../lib/resources";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import StudioPreviewFrame from "./StudioPreviewFrame";
import { usePreviewOrientation } from "./usePreviewOrientation";
import styles from "./printables.module.css";

type Props = {
  title: string;
  views: PrintablePreviewView[];
  lang: ResourceLang;
  priority?: boolean;
  initialOrientation?: PreviewOrientation;
};

function GalleryThumb({
  view,
  lang,
  selected,
  label,
  alt,
  onSelect,
  onError,
}: {
  view: PrintablePreviewView;
  lang: ResourceLang;
  selected: boolean;
  label: string;
  alt: string;
  onSelect: () => void;
  onError: () => void;
}) {
  const { orientation, setImageNode, onLoad } = usePreviewOrientation(view.src);

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      aria-label={label}
      className={selected ? styles.previewThumbOn : styles.previewThumb}
      onClick={onSelect}
    >
      <StudioPreviewFrame orientation={orientation} variant="thumb">
        <ProtectedWorksheetPreview lang={lang}>
          <Image
            src={view.src}
            alt={alt}
            fill
            sizes="88px"
            loading="lazy"
            fetchPriority="low"
            draggable={false}
            className={`${styles.sheetProtected} ${styles.previewTabImage}`}
            ref={setImageNode}
            onLoad={onLoad}
            onError={onError}
          />
        </ProtectedWorksheetPreview>
      </StudioPreviewFrame>
    </button>
  );
}

export default function PrintablePreviewGallery({
  title,
  views,
  lang,
  priority = false,
  initialOrientation = "pending",
}: Props) {
  const usable = useMemo(() => views.filter((view) => Boolean(view.src)), [views]);
  const [activeId, setActiveId] = useState(usable[0]?.id || "");
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const thumbRailRef = useRef<HTMLDivElement | null>(null);
  const firstId = usable[0]?.id || "";
  const { orientation, setImageNode, onLoad } = usePreviewOrientation(
    activeId,
    priority && activeId === firstId ? initialOrientation : "pending",
  );
  const [stageOrientation, setStageOrientation] = useState(orientation);
  const previewTracked = useRef(false);

  useEffect(() => {
    setActiveId(usable[0]?.id || "");
    setFailedIds({});
  }, [usable]);

  useEffect(() => {
    if (previewTracked.current || !usable.length) return;
    previewTracked.current = true;
    const path = window.location.pathname || "/";
    trackFunnel({ event: "preview_view", path, lang });
  }, [lang, usable.length]);

  useEffect(() => {
    if (orientation !== "pending") setStageOrientation(orientation);
  }, [orientation]);

  const visible = usable.filter((view) => !failedIds[view.id]);
  const activeIndex = Math.max(
    0,
    visible.findIndex((view) => view.id === activeId),
  );
  const active = visible[activeIndex] || visible[0] || null;
  const showNav = visible.length > 1;
  const copy =
    lang === "es"
      ? {
          toggle: "Páginas y versiones de vista previa",
          prev: "Vista anterior",
          next: "Vista siguiente",
          of: "de",
        }
      : {
          toggle: "Preview pages and versions",
          prev: "Previous preview",
          next: "Next preview",
          of: "of",
        };

  const goTo = useCallback(
    (index: number) => {
      if (!visible.length) return;
      const nextIndex = (index + visible.length) % visible.length;
      setActiveId(visible[nextIndex].id);
    },
    [visible],
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!showNav) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, showNav]);

  useEffect(() => {
    const rail = thumbRailRef.current;
    if (!rail || !active) return;
    const selected = rail.querySelector<HTMLElement>(`[data-thumb-id="${active.id}"]`);
    selected?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !showNav) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const onStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!showNav) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  if (!active) {
    return (
      <div className={styles.sheetBlock}>
        <StudioPreviewFrame orientation="portrait" variant="detail">
          <span className={styles.previewFallback}>{title}</span>
        </StudioPreviewFrame>
      </div>
    );
  }

  const activeLabel = lang === "es" ? active.labelEs : active.labelEn;

  return (
    <div className={styles.gallery}>
      <div
        className={styles.galleryStage}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={onStageKeyDown}
        tabIndex={showNav ? 0 : undefined}
        aria-roledescription={showNav ? "carousel" : undefined}
        aria-label={copy.toggle}
      >
        {showNav ? (
          <button type="button" className={`${styles.galleryNav} ${styles.galleryNavPrev}`} onClick={goPrev} aria-label={copy.prev}>
            <span aria-hidden="true">‹</span>
          </button>
        ) : null}
        <StudioPreviewFrame orientation={stageOrientation === "pending" ? orientation : stageOrientation} variant="detail">
          <ProtectedWorksheetPreview lang={lang}>
            <Image
              key={active.id}
              src={active.src}
              alt={`${title} — ${activeLabel}`}
              fill
              sizes="(max-width: 900px) 92vw, 540px"
              draggable={false}
              className={`${styles.sheetLayer} ${styles.sheetProtected} ${styles.sheetLayerVisible}`}
              priority={priority}
              fetchPriority={priority ? "high" : "auto"}
              loading={priority ? "eager" : "lazy"}
              ref={setImageNode}
              onLoad={onLoad}
              onError={() => {
                setFailedIds((current) => ({ ...current, [active.id]: true }));
              }}
            />
          </ProtectedWorksheetPreview>
        </StudioPreviewFrame>
        {showNav ? (
          <button type="button" className={`${styles.galleryNav} ${styles.galleryNavNext}`} onClick={goNext} aria-label={copy.next}>
            <span aria-hidden="true">›</span>
          </button>
        ) : null}
      </div>
      <p className={styles.galleryCaption}>
        {activeLabel} · {activeIndex + 1} {copy.of} {visible.length}
      </p>
      {showNav ? (
        <div className={styles.previewThumbRail} role="tablist" aria-label={copy.toggle} ref={thumbRailRef}>
          {visible.map((view) => {
            const selected = view.id === active.id;
            const label = lang === "es" ? view.labelEs : view.labelEn;
            const alt =
              lang === "es" ? `Vista previa de ${title}, ${label}` : `${title} preview, ${label}`;
            return (
              <div key={view.id} data-thumb-id={view.id} className={styles.previewThumbItem}>
                <GalleryThumb
                  view={view}
                  lang={lang}
                  selected={selected}
                  label={label}
                  alt={alt}
                  onSelect={() => setActiveId(view.id)}
                  onError={() => {
                    setFailedIds((current) => ({ ...current, [view.id]: true }));
                  }}
                />
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

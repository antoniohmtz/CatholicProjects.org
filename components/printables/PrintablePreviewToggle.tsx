"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import styles from "./printables.module.css";

type Props = {
  title: string;
  colorSrc: string;
  bwSrc: string;
  colorLabel: string;
  bwLabel: string;
  toggleLabel: string;
  lang?: "en" | "es";
  priority?: boolean;
  size?: "hero" | "card";
};

export default function PrintablePreviewToggle({
  title,
  colorSrc,
  bwSrc,
  colorLabel,
  bwLabel,
  toggleLabel,
  lang = "en",
  priority = false,
  size = "hero",
}: Props) {
  const canFlip = Boolean(colorSrc && bwSrc && colorSrc !== bwSrc);
  const restSrc = colorSrc || bwSrc;
  const [pinned, setPinned] = useState<"color" | "bw" | null>(null);
  const [hovering, setHovering] = useState(false);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setPinned(null);
    setHovering(false);
  }, [colorSrc, bwSrc]);

  const showBw = canFlip && (pinned === "bw" || (pinned === null && hovering && canHover));
  const active = showBw ? "bw" : "color";
  const colorAlt = `${title} — ${colorLabel}`;
  const bwAlt = `${title} — ${bwLabel}`;
  const sizes =
    size === "hero" ? "(max-width: 900px) 90vw, 420px" : "(max-width: 640px) 90vw, 280px";

  return (
    <div className={styles.sheetBlock}>
      <div
        className={styles.sheetFrame}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {restSrc ? (
          <ProtectedWorksheetPreview lang={lang}>
            {colorSrc ? (
              <Image
                src={colorSrc}
                alt={showBw ? "" : colorAlt}
                fill
                sizes={sizes}
                draggable={false}
                className={`${styles.sheetLayer} ${styles.sheetProtected} ${showBw ? styles.sheetLayerHidden : styles.sheetLayerVisible}`}
                priority={priority}
              />
            ) : null}
            {bwSrc ? (
              <Image
                src={bwSrc}
                alt={showBw ? bwAlt : ""}
                fill
                sizes={sizes}
                draggable={false}
                className={`${styles.sheetLayer} ${styles.sheetProtected} ${showBw ? styles.sheetLayerVisible : styles.sheetLayerHidden}`}
                priority={priority}
              />
            ) : null}
          </ProtectedWorksheetPreview>
        ) : (
          <span className={styles.previewFallback}>{title}</span>
        )}
      </div>
      {canFlip ? (
        <div className={styles.previewToggle} role="group" aria-label={toggleLabel}>
          <button
            type="button"
            className={active === "color" ? styles.previewPillOn : styles.previewPill}
            aria-pressed={active === "color"}
            onClick={() => setPinned("color")}
          >
            {colorLabel}
          </button>
          <button
            type="button"
            className={active === "bw" ? styles.previewPillOn : styles.previewPill}
            aria-pressed={active === "bw"}
            onClick={() => setPinned("bw")}
          >
            {bwLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}

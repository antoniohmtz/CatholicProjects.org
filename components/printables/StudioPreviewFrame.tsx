"use client";

import type { ReactNode } from "react";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import styles from "./studioPreview.module.css";

type Variant = "card" | "thumb" | "hero" | "detail";

type Props = {
  orientation: PreviewOrientation;
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

export default function StudioPreviewFrame({
  orientation,
  children,
  className,
  variant = "card",
}: Props) {
  const landscape = orientation === "landscape";
  const portrait = orientation !== "landscape";
  const variantClass =
    variant === "thumb"
      ? styles.thumb
      : variant === "hero"
        ? styles.hero
        : variant === "detail"
          ? landscape
            ? styles.detailLandscape
            : styles.detailPortrait
          : "";

  return (
    <div
      className={`${styles.frame} ${landscape ? styles.landscape : styles.portrait} ${variantClass}${className ? ` ${className}` : ""}`}
      data-orientation={orientation}
    >
      {portrait ? <div className={styles.paper}>{children}</div> : children}
    </div>
  );
}

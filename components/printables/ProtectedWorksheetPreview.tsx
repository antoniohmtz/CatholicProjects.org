"use client";

import type { CSSProperties, ReactNode } from "react";
import styles from "./ProtectedWorksheetPreview.module.css";

type Lang = "en" | "es";

type Props = {
  lang?: Lang;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const WATERMARK = {
  en: "PREVIEW · CatholicProjects.org",
  es: "VISTA PREVIA · CatholicProjects.org",
} as const;

/**
 * Wraps public worksheet preview imagery so casual visitors cannot
 * right-click → "Open image in new tab" / "Save image as…".
 * Downloadable PDFs stay untouched and clean for signed-in members.
 */
export default function ProtectedWorksheetPreview({
  lang = "en",
  children,
  className,
  style,
}: Props) {
  const label = WATERMARK[lang];

  return (
    <div className={`${styles.root}${className ? ` ${className}` : ""}`} style={style}>
      <div className={styles.media}>{children}</div>
      <div
        className={styles.shield}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        aria-hidden="true"
      >
        <div className={styles.watermark}>
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={styles.stamp}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import StudioPreviewFrame from "./StudioPreviewFrame";
import { usePreviewOrientation } from "./usePreviewOrientation";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import styles from "./printables.module.css";

type Props = {
  src: string;
  alt: string;
  lang: "en" | "es";
  sizes?: string;
  priority?: boolean;
  initialOrientation?: PreviewOrientation;
};

export default function PrintableCardArt({
  src,
  alt,
  lang,
  sizes = "(max-width: 900px) 92vw, 400px",
  priority = false,
  initialOrientation = "pending",
}: Props) {
  const { orientation, setImageNode, onLoad } = usePreviewOrientation(src, priority ? initialOrientation : "pending");

  return (
    <StudioPreviewFrame orientation={orientation} variant="card">
      <ProtectedWorksheetPreview lang={lang}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={85}
          priority={priority}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          draggable={false}
          className={styles.sheetProtected}
          ref={setImageNode}
          onLoad={onLoad}
        />
      </ProtectedWorksheetPreview>
    </StudioPreviewFrame>
  );
}

"use client";

import Image from "next/image";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import StudioPreviewFrame from "./StudioPreviewFrame";
import { usePreviewOrientation } from "./usePreviewOrientation";
import styles from "./printables.module.css";

type Props = {
  src: string;
  alt: string;
  lang: "en" | "es";
  sizes?: string;
};

export default function PrintableCardArt({
  src,
  alt,
  lang,
  sizes = "(max-width: 900px) 92vw, 320px",
}: Props) {
  const { orientation, setImageNode, onLoad } = usePreviewOrientation(src);

  return (
    <StudioPreviewFrame orientation={orientation} variant="card">
      <ProtectedWorksheetPreview lang={lang}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          draggable={false}
          className={styles.sheetProtected}
          ref={setImageNode}
          onLoad={onLoad}
        />
      </ProtectedWorksheetPreview>
    </StudioPreviewFrame>
  );
}

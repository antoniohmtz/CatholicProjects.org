"use client";

import Image from "next/image";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import StudioPreviewFrame from "./StudioPreviewFrame";
import { usePreviewOrientation } from "./usePreviewOrientation";
import styles from "./printables.module.css";

type Props = {
  src: string;
  lang: "en" | "es";
  alt: string;
};

export default function RelatedPreviewThumb({ src, lang, alt }: Props) {
  const { orientation, setImageNode, onLoad } = usePreviewOrientation(src);

  return (
    <StudioPreviewFrame orientation={orientation} variant="thumb">
      <ProtectedWorksheetPreview lang={lang}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="88px"
          loading="lazy"
          fetchPriority="low"
          draggable={false}
          className={styles.sheetProtected}
          ref={setImageNode}
          onLoad={onLoad}
        />
      </ProtectedWorksheetPreview>
    </StudioPreviewFrame>
  );
}

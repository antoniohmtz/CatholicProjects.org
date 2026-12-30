"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { readPreviewOrientation, type PreviewOrientation } from "../../lib/previewOrientation";

export function usePreviewOrientation(resetKey?: string, initial: PreviewOrientation = "pending") {
  const [orientation, setOrientation] = useState<PreviewOrientation>(initial);
  const imageRef = useRef<HTMLImageElement | null>(null);

  const applyFromImage = useCallback((image: HTMLImageElement | null) => {
    if (!image) return;
    const next = readPreviewOrientation(image);
    if (next === "pending") return;
    setOrientation((current) => (current === next ? current : next));
  }, []);

  const setImageNode = useCallback(
    (node: HTMLImageElement | null) => {
      imageRef.current = node;
      if (node?.complete) applyFromImage(node);
    },
    [applyFromImage],
  );

  const onLoad = useCallback(
    (event: { currentTarget: HTMLImageElement }) => {
      applyFromImage(event.currentTarget);
    },
    [applyFromImage],
  );

  useLayoutEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth) {
      applyFromImage(image);
      return;
    }
    setOrientation(initial);
  }, [applyFromImage, initial, resetKey]);

  return { orientation, setImageNode, onLoad, imageRef };
}

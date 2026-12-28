export type PreviewOrientation = "pending" | "landscape" | "portrait";

export function readPreviewOrientation(
  image: { naturalWidth?: number; naturalHeight?: number } | null | undefined,
): PreviewOrientation {
  const width = image?.naturalWidth ?? 0;
  const height = image?.naturalHeight ?? 0;
  if (!width || !height) return "pending";
  return width > height ? "landscape" : "portrait";
}

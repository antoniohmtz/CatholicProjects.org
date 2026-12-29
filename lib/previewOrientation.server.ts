import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  dimensionsFromImageBytes,
  type PreviewOrientation,
} from "./previewOrientation";

const orientationCache = new Map<string, PreviewOrientation>();

function orientationFromDimensions(width: number, height: number): PreviewOrientation {
  return width > height ? "landscape" : "portrait";
}

async function readPreviewHeader(src: string): Promise<Uint8Array | null> {
  if (src.startsWith("/")) {
    try {
      const file = await readFile(join(process.cwd(), "public", src));
      return file.subarray(0, 128);
    } catch {
      return null;
    }
  }

  if (!/^https?:\/\//i.test(src)) return null;

  try {
    const response = await fetch(src, {
      headers: { Range: "bytes=0-127" },
      next: { revalidate: 86400 },
    });
    if (!response.ok && response.status !== 206) return null;
    return new Uint8Array(await response.arrayBuffer());
  } catch {
    return null;
  }
}

export async function previewOrientationFromSrc(src: string): Promise<PreviewOrientation> {
  const clean = src.trim();
  if (!clean) return "pending";
  const cached = orientationCache.get(clean);
  if (cached) return cached;

  const header = await readPreviewHeader(clean);
  const dimensions = header ? dimensionsFromImageBytes(header) : null;
  const orientation = dimensions ? orientationFromDimensions(dimensions.width, dimensions.height) : "pending";
  if (orientation !== "pending") orientationCache.set(clean, orientation);
  return orientation;
}

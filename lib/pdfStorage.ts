import {
  makeSlot,
  PDF_BUCKET,
  pdfStoragePath,
  type ResourceLang,
  type ResourceRecord,
  type ResourceVariant,
} from "./resources";

export function normalizePdfStoragePath(path: string | null | undefined) {
  const raw = typeof path === "string" ? path.trim() : "";
  if (!raw || raw.startsWith("bundled:")) return "";

  let clean = raw;
  try {
    if (/^https?:\/\//i.test(clean)) {
      const url = new URL(clean);
      clean = decodeURIComponent(url.pathname);
    }
  } catch {
    clean = raw;
  }

  clean = clean.replace(/^\/+/, "");
  const markers = [
    `/object/public/${PDF_BUCKET}/`,
    `/object/sign/${PDF_BUCKET}/`,
    `/object/authenticated/${PDF_BUCKET}/`,
    `/object/${PDF_BUCKET}/`,
    `${PDF_BUCKET}/`,
  ];
  for (const marker of markers) {
    const index = clean.toLowerCase().indexOf(marker);
    if (index >= 0) {
      clean = clean.slice(index + marker.length);
      break;
    }
  }

  return clean.replace(/^\/+/, "");
}

export function pdfDownloadCandidates(
  resource: ResourceRecord,
  lang: ResourceLang,
  variant: ResourceVariant,
  storedPath: string | null | undefined,
) {
  const candidates = [normalizePdfStoragePath(storedPath), pdfStoragePath(resource.slug, makeSlot(lang, variant))];
  return Array.from(new Set(candidates.filter(Boolean)));
}

export function isPdfBytes(bytes: Uint8Array | Buffer) {
  return bytes.length >= 5 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
}

export function pdfAttachmentName(slug: string, lang: ResourceLang, variant: ResourceVariant) {
  return `${slug}-${lang}-${variant}.pdf`;
}

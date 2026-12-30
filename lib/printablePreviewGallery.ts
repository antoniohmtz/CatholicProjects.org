import {
  PREVIEW_BUCKET,
  RESOURCE_SLOTS,
  extraPreviewStoragePath,
  parsePreviewFileName,
  previewColumn,
  resourcePreviewUrl,
  previewStoragePath,
  slotLang,
  slotVariant,
  type ResourceLang,
  type ResourceRecord,
  type ResourceSlot,
} from "./resources";
import { getSupabasePublicConfig } from "./supabaseConfig";

export type PrintablePreviewView = {
  id: string;
  src: string;
  labelEn: string;
  labelEs: string;
  slot: ResourceSlot;
  page: number;
  kind: "cover" | "page";
};

const SLOT_LABELS: Record<ResourceSlot, { en: string; es: string }> = {
  "en-color": { en: "English Color", es: "Inglés a color" },
  "en-bw": { en: "English B&W", es: "Inglés B/N" },
  "es-color": { en: "Spanish Color", es: "Español a color" },
  "es-bw": { en: "Spanish B&W", es: "Español B/N" },
};

function slotLabel(slot: ResourceSlot, page: number, extra: boolean) {
  const base = SLOT_LABELS[slot];
  if (!extra || page <= 1) {
    return {
      labelEn: page > 1 ? `${base.en} · Page ${page}` : base.en,
      labelEs: page > 1 ? `${base.es} · Página ${page}` : base.es,
    };
  }
  return {
    labelEn: `${base.en} · Page ${page}`,
    labelEs: `${base.es} · Página ${page}`,
  };
}

async function listPreviewFolder(slug: string): Promise<string[]> {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured || !slug) return [];
  try {
    const response = await fetch(`${url.replace(/\/+$/, "")}/storage/v1/object/list/${PREVIEW_BUCKET}`, {
      method: "POST",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prefix: slug, limit: 100 }),
      cache: "no-store",
    });
    if (!response.ok) return [];
    const rows = (await response.json()) as unknown;
    if (!Array.isArray(rows)) return [];
    return rows
      .map((row) => (row && typeof row === "object" && "name" in row ? String((row as { name: unknown }).name || "") : ""))
      .filter(Boolean);
  } catch {
    return [];
  }
}

function viewFromPath(
  resource: ResourceRecord,
  path: string,
  slot: ResourceSlot,
  page: number,
  extra: boolean,
): PrintablePreviewView | null {
  const src = resourcePreviewUrl(resource, path);
  if (!src) return null;
  const labels = slotLabel(slot, page, extra);
  return {
    id: `${slot}-p${page}${extra ? "-extra" : ""}`,
    src,
    ...labels,
    slot,
    page,
    kind: extra || page > 1 ? "page" : "cover",
  };
}

function languageRank(slot: ResourceSlot, lang: ResourceLang) {
  const slotLanguage = slotLang(slot);
  const variant = slotVariant(slot);
  const langScore = slotLanguage === lang ? 0 : 1;
  const variantScore = variant === "color" ? 0 : 1;
  return langScore * 10 + variantScore;
}

export async function loadPrintablePreviewGallery(
  resource: ResourceRecord,
  lang: ResourceLang,
): Promise<PrintablePreviewView[]> {
  const views: PrintablePreviewView[] = [];
  const seen = new Set<string>();

  for (const slot of RESOURCE_SLOTS) {
    const path = resource[previewColumn(slot)];
    if (!path) continue;
    const view = viewFromPath(resource, path, slot, 1, false);
    if (!view || seen.has(view.src)) continue;
    seen.add(view.src);
    views.push(view);
  }

  const listed = resource.slug && !resource.en_color_preview_path?.startsWith("/")
    ? await listPreviewFolder(resource.slug)
    : [];

  for (const name of listed) {
    const parsed = parsePreviewFileName(name);
    if (!parsed?.extra) continue;
    const path = `${resource.slug}/${name}`;
    const view = viewFromPath(resource, path, parsed.slot, parsed.page, true);
    if (!view || seen.has(view.src)) continue;
    seen.add(view.src);
    views.push(view);
  }

  views.sort((a, b) => {
    const rank = languageRank(a.slot, lang) - languageRank(b.slot, lang);
    if (rank !== 0) return rank;
    if (a.kind !== b.kind) return a.kind === "cover" ? -1 : 1;
    return a.page - b.page;
  });

  return views;
}

export function galleryPageCount(views: PrintablePreviewView[]) {
  return views.reduce((max, view) => Math.max(max, view.page), views.length ? 1 : 0);
}

export function fallbackPreviewPath(slug: string, slot: ResourceSlot) {
  return previewStoragePath(slug, slot, "webp");
}

export function fallbackExtraPreviewPath(slug: string, slot: ResourceSlot, page: number) {
  return extraPreviewStoragePath(slug, slot, page, "webp");
}

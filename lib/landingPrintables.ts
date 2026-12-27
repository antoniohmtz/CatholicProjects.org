import { mergePublishedWithBundled } from "./bundledPrintables";
import {
  RESOURCE_CATEGORY_LABELS,
  asResourceRecord,
  previewPublicUrl,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
} from "./resources";
import { getSupabaseServer, getSupabaseService } from "./supabaseServer";

export type LandingPrintable = {
  slug: string;
  category: ResourceCategory;
  categoryLabelEn: string;
  categoryLabelEs: string;
  titleEn: string;
  titleEs: string;
  descriptionEn: string;
  descriptionEs: string;
  preview_en_color_path: string;
  preview_en_bw_path: string;
  preview_es_color_path: string;
  preview_es_bw_path: string;
  coverEn: string;
  coverEs: string;
};

const LANDING_PRINTABLE_SELECT = [
  "slug",
  "category",
  "title_en",
  "title_es",
  "description_en",
  "description_es",
  "en_color_preview_path",
  "en_bw_preview_path",
  "es_color_preview_path",
  "es_bw_preview_path",
  "status",
  "sort_order",
  "created_at",
].join(", ");

function firstPreviewUrl(paths: Array<string | null | undefined>) {
  for (const path of paths) {
    const url = previewPublicUrl(path);
    if (url) return url;
  }
  return "";
}

export function landingCoverUrl(resource: ResourceRecord, lang: ResourceLang) {
  const paths =
    lang === "es"
      ? [
          resource.es_color_preview_path,
          resource.es_bw_preview_path,
          resource.en_color_preview_path,
          resource.en_bw_preview_path,
        ]
      : [
          resource.en_color_preview_path,
          resource.en_bw_preview_path,
          resource.es_color_preview_path,
          resource.es_bw_preview_path,
        ];

  return firstPreviewUrl(paths);
}

export function toLandingPrintable(resource: ResourceRecord): LandingPrintable {
  return {
    slug: resource.slug,
    category: resource.category,
    categoryLabelEn: RESOURCE_CATEGORY_LABELS[resource.category].en,
    categoryLabelEs: RESOURCE_CATEGORY_LABELS[resource.category].es,
    titleEn: resource.title_en,
    titleEs: resource.title_es?.trim() || resource.title_en,
    descriptionEn: resource.description_en?.trim() || "",
    descriptionEs: resource.description_es?.trim() || resource.description_en?.trim() || "",
    preview_en_color_path: previewPublicUrl(resource.en_color_preview_path),
    preview_en_bw_path: previewPublicUrl(resource.en_bw_preview_path),
    preview_es_color_path: previewPublicUrl(resource.es_color_preview_path),
    preview_es_bw_path: previewPublicUrl(resource.es_bw_preview_path),
    coverEn: landingCoverUrl(resource, "en"),
    coverEs: landingCoverUrl(resource, "es"),
  };
}

export function withLandingPreviewUrls(item: LandingPrintable): LandingPrintable {
  return {
    ...item,
    preview_en_color_path: previewPublicUrl(item.preview_en_color_path) || item.preview_en_color_path,
    preview_en_bw_path: previewPublicUrl(item.preview_en_bw_path) || item.preview_en_bw_path,
    preview_es_color_path: previewPublicUrl(item.preview_es_color_path) || item.preview_es_color_path,
    preview_es_bw_path: previewPublicUrl(item.preview_es_bw_path) || item.preview_es_bw_path,
  };
}

async function loadPublishedResources(): Promise<ResourceRecord[]> {
  const supabase = getSupabaseService() ?? getSupabaseServer();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("resources")
    .select(LANDING_PRINTABLE_SELECT)
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data
    .map((row) => asResourceRecord(row as unknown as Record<string, unknown>))
    .filter((row): row is ResourceRecord => Boolean(row));
}

export async function getLandingPrintables(limit = 3): Promise<LandingPrintable[]> {
  const published = await loadPublishedResources();
  return mergePublishedWithBundled(published).slice(0, limit).map(toLandingPrintable);
}

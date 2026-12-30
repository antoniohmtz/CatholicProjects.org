import {
  RESOURCE_CATEGORY_LABELS,
  resourcePreviewUrl,
  resourceDescription,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
} from "./resources";
import { getPublishedPrintables, selectLandingCarouselPrintables, selectLandingShowcasePrintables } from "./publicPrintables";
import { displayResourceTitle, libraryTypeLabel } from "./printableKind";
import { LANDING_FEATURED_WORKSHEET } from "./landingFeaturedWorksheet";

export type LandingPrintable = {
  slug: string;
  category: ResourceCategory;
  categoryLabelEn: string;
  categoryLabelEs: string;
  resourceType: string;
  resourceTypeLabelEn: string;
  resourceTypeLabelEs: string;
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
  featured?: boolean;
};

function firstPreviewUrl(resource: ResourceRecord, paths: Array<string | null | undefined>) {
  for (const path of paths) {
    const url = resourcePreviewUrl(resource, path);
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

  return firstPreviewUrl(resource, paths);
}

export function toLandingPrintable(resource: ResourceRecord): LandingPrintable {
  return {
    slug: resource.slug,
    category: resource.category,
    categoryLabelEn: RESOURCE_CATEGORY_LABELS[resource.category].en,
    categoryLabelEs: RESOURCE_CATEGORY_LABELS[resource.category].es,
    resourceType: resource.resource_type,
    resourceTypeLabelEn: libraryTypeLabel(resource, "en"),
    resourceTypeLabelEs: libraryTypeLabel(resource, "es"),
    titleEn: displayResourceTitle(resource, "en"),
    titleEs: displayResourceTitle(resource, "es"),
    descriptionEn: resourceDescription(resource, "en"),
    descriptionEs: resourceDescription(resource, "es"),
    preview_en_color_path: resourcePreviewUrl(resource, resource.en_color_preview_path),
    preview_en_bw_path: resourcePreviewUrl(resource, resource.en_bw_preview_path),
    preview_es_color_path: resourcePreviewUrl(resource, resource.es_color_preview_path),
    preview_es_bw_path: resourcePreviewUrl(resource, resource.es_bw_preview_path),
    coverEn: landingCoverUrl(resource, "en"),
    coverEs: landingCoverUrl(resource, "es"),
  };
}

export function withLandingPreviewUrls(item: LandingPrintable): LandingPrintable {
  return {
    ...item,
    preview_en_color_path: resourcePreviewUrl({ updated_at: null, created_at: null }, item.preview_en_color_path) || item.preview_en_color_path,
    preview_en_bw_path: resourcePreviewUrl({ updated_at: null, created_at: null }, item.preview_en_bw_path) || item.preview_en_bw_path,
    preview_es_color_path: resourcePreviewUrl({ updated_at: null, created_at: null }, item.preview_es_color_path) || item.preview_es_color_path,
    preview_es_bw_path: resourcePreviewUrl({ updated_at: null, created_at: null }, item.preview_es_bw_path) || item.preview_es_bw_path,
  };
}

export async function getLandingPrintables(limit = 6): Promise<LandingPrintable[]> {
  const published = await getPublishedPrintables();
  return selectLandingShowcasePrintables(published, limit).map(toLandingPrintable);
}

export async function getLandingFeaturedWorksheet(): Promise<LandingPrintable | null> {
  const published = await getPublishedPrintables();
  const featured = published.find(
    (item) => item.slug === LANDING_FEATURED_WORKSHEET.slug && item.status === "published",
  );
  return featured ? toLandingPrintable(featured) : null;
}

export async function getLandingCarouselPrintables(): Promise<LandingPrintable[]> {
  const published = await getPublishedPrintables();
  return selectLandingCarouselPrintables(published).map(toLandingPrintable);
}

export function mapLandingPrintablePreviews(item: LandingPrintable): LandingPrintable {
  const mapped = withLandingPreviewUrls(item);
  return {
    ...mapped,
    preview_en_color_path: mapped.preview_en_color_path,
    preview_en_bw_path: mapped.preview_en_bw_path,
    preview_es_color_path: mapped.preview_es_color_path,
    preview_es_bw_path: mapped.preview_es_bw_path,
  };
}

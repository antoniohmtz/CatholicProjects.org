import { getSupabasePublicConfig } from "./supabaseConfig";
import { catalogSheetDescription, twoSentenceDescription } from "./sheetCopy";

export const RESOURCE_CATEGORIES = [
  "prayers",
  "mass",
  "sacraments",
  "saints",
  "bible-stories",
  "advent-christmas",
  "lent-easter",
  "liturgical-year",
] as const;

export type ResourceCategory = (typeof RESOURCE_CATEGORIES)[number];

export const RESOURCE_STATUSES = ["draft", "published", "archived"] as const;

export type ResourceStatus = (typeof RESOURCE_STATUSES)[number];

export const RESOURCE_LANGS = ["en", "es"] as const;

export type ResourceLang = (typeof RESOURCE_LANGS)[number];

export const RESOURCE_VARIANTS = ["color", "bw"] as const;

export type ResourceVariant = (typeof RESOURCE_VARIANTS)[number];

export const RESOURCE_TYPES = ["worksheet", "reference"] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export const RESOURCE_TYPE_LABELS: Record<ResourceType, { en: string; es: string }> = {
  worksheet: { en: "Worksheet", es: "Hoja de trabajo" },
  reference: { en: "Learn About It", es: "Para aprender" },
};

export const RESOURCE_SLOTS = [
  "en-color",
  "en-bw",
  "es-color",
  "es-bw",
] as const;

export type ResourceSlot = (typeof RESOURCE_SLOTS)[number];

export const PDF_BUCKET = "printable-pdfs";
export const PREVIEW_BUCKET = "printable-previews";
export const MAX_PDF_BYTES = 25 * 1024 * 1024;
export const MAX_PREVIEW_BYTES = 5 * 1024 * 1024;
export const PREVIEW_WIDTH = 900;
export const MAX_PREVIEW_PAGES = 8;

export const RESOURCE_CATEGORY_LABELS: Record<ResourceCategory, { en: string; es: string }> = {
  prayers: { en: "Catholic Prayers", es: "Oraciones Católicas" },
  mass: { en: "The Mass", es: "La Santa Misa" },
  sacraments: { en: "The Sacraments", es: "Los Sacramentos" },
  saints: { en: "Lives of the Saints", es: "Vidas de los Santos" },
  "bible-stories": { en: "Bible Stories", es: "Historias bíblicas" },
  "advent-christmas": { en: "Advent & Christmas", es: "Adviento y Navidad" },
  "lent-easter": { en: "Lent & Easter", es: "Cuaresma y Pascua" },
  "liturgical-year": { en: "The Liturgical Year", es: "El Año Litúrgico" },
};

export const RESOURCE_CATEGORY_ACCENTS: Record<ResourceCategory, string> = {
  prayers: "#5B2333",
  mass: "#5E1721",
  sacraments: "#6F511A",
  saints: "#4D192B",
  "bible-stories": "#8A5A33",
  "advent-christmas": "#1C3A2B",
  "lent-easter": "#3D2054",
  "liturgical-year": "#1B2B3C",
};

export type ResourceRecord = {
  id: string;
  slug: string;
  category: ResourceCategory;
  title_en: string;
  title_es: string | null;
  description_en: string | null;
  description_es: string | null;
  grade_range: string | null;
  resource_type: string;
  en_color_pdf_path: string | null;
  en_bw_pdf_path: string | null;
  es_color_pdf_path: string | null;
  es_bw_pdf_path: string | null;
  en_color_preview_path: string | null;
  en_bw_preview_path: string | null;
  es_color_preview_path: string | null;
  es_bw_preview_path: string | null;
  status: ResourceStatus;
  sort_order: number;
  created_by: string | null;
  created_at: string | null;
  updated_at: string | null;
};

export function isResourceCategory(value: unknown): value is ResourceCategory {
  return typeof value === "string" && (RESOURCE_CATEGORIES as readonly string[]).includes(value);
}

export function isResourceStatus(value: unknown): value is ResourceStatus {
  return typeof value === "string" && (RESOURCE_STATUSES as readonly string[]).includes(value);
}

export function isResourceLang(value: unknown): value is ResourceLang {
  return value === "en" || value === "es";
}

export function isResourceVariant(value: unknown): value is ResourceVariant {
  return value === "color" || value === "bw";
}

export function isResourceType(value: unknown): value is ResourceType {
  return typeof value === "string" && (RESOURCE_TYPES as readonly string[]).includes(value);
}

export function canonicalResourceType(value: string | null | undefined): ResourceType | null {
  const raw = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!raw) return null;
  const normalized = raw.replace(/[\s-]+/g, "_");
  if (normalized === "worksheet" || normalized === "wks" || normalized === "worksheets") return "worksheet";
  if (
    normalized === "reference" ||
    normalized === "ref" ||
    normalized === "reference_sheet" ||
    normalized === "referencesheet"
  ) {
    return "reference";
  }
  return isResourceType(normalized) ? normalized : null;
}

function titleCaseResourceType(value: string) {
  return value
    .trim()
    .replace(/[_-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function resourceTypeLabel(type: string | null | undefined, lang: ResourceLang) {
  const raw = typeof type === "string" ? type.trim() : "";
  if (!raw) return RESOURCE_TYPE_LABELS.worksheet[lang];
  const canonical = canonicalResourceType(raw);
  if (canonical) return RESOURCE_TYPE_LABELS[canonical][lang];
  return titleCaseResourceType(raw) || RESOURCE_TYPE_LABELS.worksheet[lang];
}

export function slugWithoutResourceType(slug: string) {
  return slug.replace(/-(ref|wks)$/i, "");
}

export function titleFromResourceSlug(slug: string) {
  return titleFromSlug(slugWithoutResourceType(slug));
}

export function isResourceSlot(value: unknown): value is ResourceSlot {
  return typeof value === "string" && (RESOURCE_SLOTS as readonly string[]).includes(value);
}

export function slotLang(slot: ResourceSlot): ResourceLang {
  return slot.startsWith("es-") ? "es" : "en";
}

export function slotVariant(slot: ResourceSlot): ResourceVariant {
  return slot.endsWith("-bw") ? "bw" : "color";
}

export function makeSlot(lang: ResourceLang, variant: ResourceVariant): ResourceSlot {
  return `${lang}-${variant}`;
}

export function pdfColumn(slot: ResourceSlot) {
  return `${slot.replace("-", "_")}_pdf_path` as
    | "en_color_pdf_path"
    | "en_bw_pdf_path"
    | "es_color_pdf_path"
    | "es_bw_pdf_path";
}

export function previewColumn(slot: ResourceSlot) {
  return `${slot.replace("-", "_")}_preview_path` as
    | "en_color_preview_path"
    | "en_bw_preview_path"
    | "es_color_preview_path"
    | "es_bw_preview_path";
}

export function pdfStoragePath(slug: string, slot: ResourceSlot) {
  return `${slug}/${slug}-${slot}.pdf`;
}

export function previewStoragePath(slug: string, slot: ResourceSlot, ext: "webp" | "png" | "jpg" = "webp") {
  return `${slug}/${slug}-${slot}.${ext}`;
}

export function extraPreviewStoragePath(
  slug: string,
  slot: ResourceSlot,
  page: number,
  ext: "webp" | "png" | "jpg" = "webp",
) {
  return `${slug}/${slug}-${slot}-p${page}.${ext}`;
}

export function extraPreviewFileName(slot: ResourceSlot, page: number, ext: "webp" | "png" | "jpg" = "webp") {
  return `${slot}-p${page}.${ext}`;
}

const EXTRA_PREVIEW_NAME = /^(.*)-(en|es)-(color|bw)-p(\d+)\.(webp|png|jpe?g)$/i;
const PRIMARY_PREVIEW_NAME = /^(.*)-(en|es)-(color|bw)\.(webp|png|jpe?g)$/i;

export function parsePreviewFileName(filename: string): {
  slot: ResourceSlot;
  page: number;
  extra: boolean;
} | null {
  const name = filename.replace(/^.*\//, "");
  const extra = name.match(EXTRA_PREVIEW_NAME);
  if (extra) {
    const slot = makeSlot(extra[2].toLowerCase() as ResourceLang, extra[3].toLowerCase() as ResourceVariant);
    const page = Number.parseInt(extra[4], 10);
    if (!isResourceSlot(slot) || !Number.isFinite(page) || page < 1) return null;
    return { slot, page, extra: true };
  }
  const primary = name.match(PRIMARY_PREVIEW_NAME);
  if (!primary) return null;
  const slot = makeSlot(primary[2].toLowerCase() as ResourceLang, primary[3].toLowerCase() as ResourceVariant);
  if (!isResourceSlot(slot)) return null;
  return { slot, page: 1, extra: false };
}

export function slugifyResource(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\.zip$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function previewCacheVersion(
  resource: Pick<ResourceRecord, "updated_at" | "created_at"> | null | undefined,
) {
  const stamp = Date.parse(resource?.updated_at || resource?.created_at || "");
  return Number.isFinite(stamp) && stamp > 0 ? String(Math.trunc(stamp)) : "";
}

function appendPreviewCacheVersion(url: string, version?: string | null) {
  if (!url || !version) return url;
  if (url.startsWith("blob:") || url.startsWith("data:")) return url;
  if (/[?&]v=/.test(url)) return url;
  return `${url}${url.includes("?") ? "&" : "?"}v=${encodeURIComponent(version)}`;
}

export function previewPublicUrl(path: string | null | undefined, version?: string | null) {
  if (!path) return "";
  if (path.startsWith("blob:") || path.startsWith("data:")) return path;
  if (path.startsWith("/") || path.startsWith("http://") || path.startsWith("https://")) {
    return appendPreviewCacheVersion(path, version);
  }
  const { url, configured } = getSupabasePublicConfig();
  if (!configured) return "";
  const clean = path.replace(/^\/+/, "");
  return appendPreviewCacheVersion(
    `${url.replace(/\/+$/, "")}/storage/v1/object/public/${PREVIEW_BUCKET}/${clean}`,
    version,
  );
}

export function resourcePreviewUrl(
  resource: Pick<ResourceRecord, "updated_at" | "created_at">,
  path: string | null | undefined,
) {
  return previewPublicUrl(path, previewCacheVersion(resource));
}

export function resourceTitle(resource: ResourceRecord, lang: ResourceLang) {
  if (lang === "es" && resource.title_es?.trim()) return resource.title_es.trim();
  return resource.title_en;
}

export function cleanGradeRange(gradeRange: string | null | undefined) {
  return gradeRange?.trim().replace(/^(grades?|grados?)\s+/i, "").trim() || "";
}

export function gradeRangeTag(gradeRange: string | null | undefined, lang: ResourceLang) {
  const cleaned = cleanGradeRange(gradeRange);
  if (!cleaned) return lang === "es" ? "Grados K–8" : "Grades K–8";
  return lang === "es" ? `Grados ${cleaned}` : `Grades ${cleaned}`;
}

function gradePhrase(gradeRange: string | null | undefined, lang: ResourceLang) {
  const cleaned = cleanGradeRange(gradeRange);
  if (!cleaned) return "";
  return lang === "es" ? ` para grados ${cleaned}` : ` for Grades ${cleaned}`;
}

export function isReferenceSheet(resource: ResourceRecord) {
  const type = resource.resource_type.trim().toLowerCase();
  return type === "reference" || type === "reference_sheet" || type.includes("reference");
}

/** Natural EN/ES copy when a sheet has no stored description. */
export function fallbackResourceDescription(resource: ResourceRecord, lang: ResourceLang) {
  const title = resourceTitle(resource, lang);
  const category = RESOURCE_CATEGORY_LABELS[resource.category][lang];
  const grade = gradePhrase(resource.grade_range, lang);
  const reference = isReferenceSheet(resource);

  if (lang === "es") {
    if (reference) {
      return `${title}: una hoja para aprender sobre ${category}${grade}. Ideal para catequistas, maestros y familias.`;
    }
    return `${title}: una hoja de ${category}${grade}. Ideal para el catecismo y el hogar.`;
  }

  if (reference) {
    return `${title}: a sheet to learn about ${category}${grade}. Great for catechists, teachers, and families.`;
  }
  return `${title}: a ${category} worksheet${grade}. Great for catechism class and home.`;
}

/** Stored details.json copy only. Empty when neither language has a description. */
export function storedResourceDescription(resource: ResourceRecord, lang: ResourceLang) {
  if (lang === "es" && resource.description_es?.trim()) return resource.description_es.trim();
  if (lang === "en" && resource.description_en?.trim()) return resource.description_en.trim();
  if (resource.description_en?.trim()) return resource.description_en.trim();
  if (resource.description_es?.trim()) return resource.description_es.trim();
  return "";
}

export function resourceDescription(resource: ResourceRecord, lang: ResourceLang) {
  const stored = storedResourceDescription(resource, lang);
  if (stored) return twoSentenceDescription(stored);
  const catalog = catalogSheetDescription(resource.slug, lang);
  if (catalog) return catalog;
  return fallbackResourceDescription(resource, lang);
}

export function resourceHasLang(resource: ResourceRecord, lang: ResourceLang) {
  return Boolean(
    resource[pdfColumn(makeSlot(lang, "color"))] || resource[pdfColumn(makeSlot(lang, "bw"))],
  );
}

export function resourceHasVariant(resource: ResourceRecord, lang: ResourceLang, variant: ResourceVariant) {
  return Boolean(resource[pdfColumn(makeSlot(lang, variant))]);
}

export function preferredLang(resource: ResourceRecord, siteLang: ResourceLang): ResourceLang {
  if (resourceHasLang(resource, siteLang)) return siteLang;
  if (resourceHasLang(resource, siteLang === "en" ? "es" : "en")) {
    return siteLang === "en" ? "es" : "en";
  }
  return siteLang;
}

export function preferredVariant(
  resource: ResourceRecord,
  lang: ResourceLang,
  variant: ResourceVariant,
): ResourceVariant {
  if (resourceHasVariant(resource, lang, variant)) return variant;
  const other = variant === "color" ? "bw" : "color";
  if (resourceHasVariant(resource, lang, other)) return other;
  return variant;
}

export function downloadHref(slug: string, lang: ResourceLang, variant: ResourceVariant) {
  const params = new URLSearchParams({ lang, variant });
  return `/api/portal/resources/${encodeURIComponent(slug)}/download?${params.toString()}`;
}

export function asResourceRecord(row: Record<string, unknown> | null | undefined): ResourceRecord | null {
  if (!row || typeof row.slug !== "string" || typeof row.title_en !== "string") return null;
  if (!isResourceCategory(row.category) || !isResourceStatus(row.status)) return null;
  const text = (value: unknown) => (typeof value === "string" && value.trim() ? value : null);
  return {
    id: typeof row.id === "string" ? row.id : "",
    slug: row.slug,
    category: row.category,
    title_en: row.title_en,
    title_es: text(row.title_es),
    description_en: text(row.description_en),
    description_es: text(row.description_es),
    grade_range: text(row.grade_range),
    resource_type: typeof row.resource_type === "string" && row.resource_type.trim() ? row.resource_type : "worksheet",
    en_color_pdf_path: text(row.en_color_pdf_path),
    en_bw_pdf_path: text(row.en_bw_pdf_path),
    es_color_pdf_path: text(row.es_color_pdf_path),
    es_bw_pdf_path: text(row.es_bw_pdf_path),
    en_color_preview_path: text(row.en_color_preview_path),
    en_bw_preview_path: text(row.en_bw_preview_path),
    es_color_preview_path: text(row.es_color_preview_path),
    es_bw_preview_path: text(row.es_bw_preview_path),
    status: row.status,
    sort_order: typeof row.sort_order === "number" ? row.sort_order : 0,
    created_by: text(row.created_by),
    created_at: text(row.created_at),
    updated_at: text(row.updated_at),
  };
}

export function resourcePdfPaths(resource: ResourceRecord) {
  return RESOURCE_SLOTS.map((slot) => resource[pdfColumn(slot)]).filter((path): path is string => Boolean(path));
}

export function resourcePreviewPaths(resource: ResourceRecord) {
  return RESOURCE_SLOTS.map((slot) => resource[previewColumn(slot)]).filter((path): path is string => Boolean(path));
}

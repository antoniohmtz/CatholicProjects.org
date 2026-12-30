import JSZip from "jszip";
import {
  isResourceCategory,
  isResourceSlot,
  makeSlot,
  slugifyResource,
  titleFromResourceSlug,
  type ResourceCategory,
  type ResourceLang,
  type ResourceSlot,
  type ResourceType,
  type ResourceVariant,
} from "./resources";

export type PackagePdf = {
  slot: ResourceSlot;
  file: File;
  sourceName: string;
};

export type PackageCover = {
  file: File;
  sourceName: string;
  kind: "slot" | "lang" | "generic";
  slot?: ResourceSlot;
  lang?: ResourceLang;
};

export type PackageExtraPreview = {
  slot: ResourceSlot;
  page: number;
  file: File;
  sourceName: string;
};

export type PackageDetailsFile = "details.json" | "meta.json";

export type PackageDetails = {
  slug?: string;
  category?: ResourceCategory;
  resourceType?: ResourceType;
  titleEn?: string;
  titleEs?: string;
  gradeRange?: string;
  descriptionEn?: string;
  descriptionEs?: string;
};

export type ParsedPackage = {
  slug: string;
  titleEn: string;
  titleEs?: string;
  descriptionEn?: string;
  descriptionEs?: string;
  gradeRange?: string;
  category: ResourceCategory | null;
  resourceType: ResourceType | null;
  files: PackagePdf[];
  covers: PackageCover[];
  extraPreviews: PackageExtraPreview[];
  details?: PackageDetails;
  detailsFile?: PackageDetailsFile;
  detailsLoaded?: boolean;
  detailsUnreadable?: boolean;
};

const CATEGORY_PREFIXES: { prefix: string; category: ResourceCategory; alias?: boolean }[] = [
  { prefix: "advent-christmas", category: "advent-christmas" },
  { prefix: "advent_christmas", category: "advent-christmas" },
  { prefix: "liturgical-year", category: "liturgical-year" },
  { prefix: "liturgical_year", category: "liturgical-year" },
  { prefix: "lent-easter", category: "lent-easter" },
  { prefix: "lent_easter", category: "lent-easter" },
  { prefix: "bible-stories", category: "bible-stories" },
  { prefix: "bible_stories", category: "bible-stories" },
  { prefix: "historias-biblicas", category: "bible-stories" },
  { prefix: "historias_biblicas", category: "bible-stories" },
  { prefix: "sacraments", category: "sacraments" },
  { prefix: "prayers", category: "prayers" },
  { prefix: "saints", category: "saints" },
  { prefix: "advent", category: "advent-christmas", alias: true },
  { prefix: "liturgical", category: "liturgical-year", alias: true },
  { prefix: "mass", category: "mass" },
  { prefix: "lent", category: "lent-easter", alias: true },
];

const LANG_TOKEN = "en|es";
const VARIANT_TOKEN = "color|colour|bw|b&w|black[-_ ]?and[-_ ]?white";
const SEP = "[-_]+";
const LANG_THEN_VARIANT = new RegExp(`^(.*?)(?:${SEP})(${LANG_TOKEN})(?:${SEP})(${VARIANT_TOKEN})$`, "i");
const VARIANT_THEN_LANG = new RegExp(`^(.*?)(?:${SEP})(${VARIANT_TOKEN})(?:${SEP})(${LANG_TOKEN})$`, "i");
const LANG_ONLY = new RegExp(`^(.*?)(?:${SEP})(${LANG_TOKEN})$`, "i");
const COVER_SUFFIX = /[-_]+cover$/i;
const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;
const PDF_EXT = /\.pdf$/i;
const ZIP_EXT = /\.zip$/i;
const RESOURCE_TYPE_TOKEN = "(?:^|[-_])(ref|wks)(?=$|[-_])";

function resourceTypeTokenPattern() {
  return new RegExp(RESOURCE_TYPE_TOKEN, "gi");
}

function basename(path: string) {
  const parts = path.replace(/\\/g, "/").split("/").filter(Boolean);
  return parts[parts.length - 1] || path;
}

function pathParts(path: string) {
  return path.replace(/\\/g, "/").split("/").filter(Boolean);
}

function stemFromFilename(filename: string) {
  return basename(filename).replace(/\.[^.]+$/, "");
}

function normalizeToken(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/b\s*&\s*w/g, "bw")
    .replace(/black[-_ ]?and[-_ ]?white/g, "bw")
    .replace(/colour/g, "color");
}

function asLang(value: string): ResourceLang | null {
  const token = value.toLowerCase();
  return token === "en" || token === "es" ? token : null;
}

function asVariant(value: string): ResourceVariant | null {
  const token = normalizeToken(value);
  if (token === "color") return "color";
  if (token === "bw") return "bw";
  return null;
}

export function mimeFromFilename(filename: string) {
  const name = basename(filename).toLowerCase();
  if (name.endsWith(".pdf")) return "application/pdf";
  if (name.endsWith(".png")) return "image/png";
  if (name.endsWith(".webp")) return "image/webp";
  if (name.endsWith(".jpg") || name.endsWith(".jpeg")) return "image/jpeg";
  if (name.endsWith(".zip")) return "application/zip";
  return "";
}

export function isPdfFilename(filename: string) {
  return PDF_EXT.test(basename(filename));
}

export function isCoverFilename(filename: string) {
  return IMAGE_EXT.test(basename(filename));
}

export function isZipFilename(filename: string) {
  return ZIP_EXT.test(basename(filename));
}

export function detailsFileKind(filename: string): PackageDetailsFile | null {
  const name = basename(filename).toLowerCase();
  if (name === "details.json") return "details.json";
  if (name === "meta.json") return "meta.json";
  return null;
}

export function isDetailsFilename(filename: string) {
  return Boolean(detailsFileKind(filename));
}

export function categoryFromName(value: string): ResourceCategory | null {
  const raw = value.trim().toLowerCase().replace(/\.zip$/i, "");
  if (!raw) return null;
  const slug = slugifyResource(raw);
  if (isResourceCategory(slug)) return slug;
  for (const entry of CATEGORY_PREFIXES) {
    if (raw === entry.prefix || slug === slugifyResource(entry.prefix)) return entry.category;
  }
  return null;
}

export function stripCategoryPrefix(value: string): { category: ResourceCategory | null; rest: string } {
  const stem = value.trim();
  const lower = stem.toLowerCase();
  for (const entry of CATEGORY_PREFIXES) {
    const prefix = entry.prefix.toLowerCase();
    const underscored = lower.startsWith(`${prefix}_`);
    const hyphenated = !entry.alias && lower.startsWith(`${prefix}-`);
    if (underscored || hyphenated) {
      return { category: entry.category, rest: stem.slice(prefix.length + 1) };
    }
  }
  return { category: null, rest: stem };
}

function parseLangVariant(stem: string): { base: string; lang: ResourceLang; variant: ResourceVariant } | null {
  const langFirst = stem.match(LANG_THEN_VARIANT);
  if (langFirst) {
    const lang = asLang(langFirst[2]);
    const variant = asVariant(langFirst[3]);
    if (lang && variant) return { base: langFirst[1], lang, variant };
  }
  const variantFirst = stem.match(VARIANT_THEN_LANG);
  if (variantFirst) {
    const variant = asVariant(variantFirst[2]);
    const lang = asLang(variantFirst[3]);
    if (lang && variant) return { base: variantFirst[1], lang, variant };
  }
  return null;
}

function identityFromStem(stem: string) {
  const stripped = stripCategoryPrefix(stem);
  return {
    category: stripped.category,
    rest: stripped.rest,
  };
}

function detectResourceTypeToken(value: string): "ref" | "wks" | null {
  const matches = Array.from(value.toLowerCase().matchAll(resourceTypeTokenPattern()));
  if (!matches.length) return null;
  const token = matches[matches.length - 1]?.[1];
  return token === "ref" || token === "wks" ? token : null;
}

function stripResourceTypeTokens(value: string) {
  return value
    .replace(resourceTypeTokenPattern(), "")
    .replace(/[-_]{2,}/g, (sep) => sep[0] || "-")
    .replace(/^[-_]+|[-_]+$/g, "");
}

function resourceTypeFromToken(token: "ref" | "wks" | null): ResourceType | null {
  if (token === "ref") return "reference";
  if (token === "wks") return "worksheet";
  return null;
}

function resourceTypeSuffix(type: ResourceType | null) {
  if (type === "reference") return "ref";
  if (type === "worksheet") return "wks";
  return "";
}

function withResourceTypeSlug(slug: string, type: ResourceType | null) {
  const base = slugifyResource(slug.replace(/-(ref|wks)$/i, ""));
  const suffix = resourceTypeSuffix(type);
  if (!base) return suffix;
  return suffix ? `${base}-${suffix}` : base;
}

export function resourceTypeFromFilename(filename: string): ResourceType | null {
  const stem = stemFromFilename(filename).replace(COVER_SUFFIX, "");
  const { rest } = identityFromStem(stem);
  return resourceTypeFromToken(detectResourceTypeToken(rest) || detectResourceTypeToken(stem));
}

function identityWithoutType(filename: string) {
  const stem = stemFromFilename(filename);
  const identity = identityFromStem(stem);
  const typeToken = detectResourceTypeToken(identity.rest) || detectResourceTypeToken(stem);
  return {
    ...identity,
    rest: stripResourceTypeTokens(identity.rest),
    resourceType: resourceTypeFromToken(typeToken),
  };
}

export function slotFromFilename(filename: string): ResourceSlot | null {
  if (!isPdfFilename(filename)) return null;
  const { rest } = identityWithoutType(filename);
  const parsed = parseLangVariant(rest);
  if (!parsed) return null;
  const slot = makeSlot(parsed.lang, parsed.variant);
  return isResourceSlot(slot) ? slot : null;
}

export function prefixFromFilename(filename: string) {
  const { rest, resourceType } = identityWithoutType(filename);
  const withoutCover = rest.replace(COVER_SUFFIX, "");
  const parsed = parseLangVariant(withoutCover);
  const base = parsed?.base
    ? slugifyResource(parsed.base)
    : slugifyResource(withoutCover.match(LANG_ONLY)?.[1] || withoutCover);
  return withResourceTypeSlug(base, resourceType);
}

export function extraPreviewFromFilename(filename: string): { slot: ResourceSlot; page: number } | null {
  if (!isCoverFilename(filename)) return null;
  const stem = stemFromFilename(filename);
  const match = stem.match(/^(.*?)(?:[-_]+)(?:p|page)[-_]?(\d+)$/i);
  if (!match) return null;
  const page = Number.parseInt(match[2], 10);
  if (!Number.isFinite(page) || page < 2) return null;
  const slot = slotFromFilename(`${match[1]}.pdf`);
  return slot ? { slot, page } : null;
}

export function coverFromFilename(filename: string): Omit<PackageCover, "file" | "sourceName"> | null {
  if (!isCoverFilename(filename)) return null;
  const stem = stemFromFilename(filename);
  if (!COVER_SUFFIX.test(stem) && !/cover$/i.test(stem)) return null;
  const { rest } = identityWithoutType(filename);
  if (!COVER_SUFFIX.test(rest) && rest.toLowerCase() !== "cover") return null;
  const withoutCover = rest.replace(COVER_SUFFIX, "").replace(/^cover$/i, "");
  if (!withoutCover) return { kind: "generic" };

  const slotted = parseLangVariant(withoutCover);
  if (slotted) {
    return { kind: "slot", slot: makeSlot(slotted.lang, slotted.variant), lang: slotted.lang };
  }

  const langOnly = withoutCover.match(LANG_ONLY);
  const lang = langOnly ? asLang(langOnly[2]) : null;
  if (lang && langOnly?.[1]) return { kind: "lang", lang };
  if (lang && !langOnly?.[1]) return { kind: "lang", lang };

  return { kind: "generic" };
}

function firstCategory(values: Array<ResourceCategory | null | undefined>) {
  return values.find((value): value is ResourceCategory => Boolean(value)) || null;
}

function firstSlug(values: Array<string | null | undefined>) {
  return values.find((value) => Boolean(value && !categoryFromName(value))) || "";
}

function firstResourceType(values: Array<ResourceType | null | undefined>) {
  return values.find((value): value is ResourceType => value === "reference" || value === "worksheet") || null;
}

function trimmedText(value: unknown): string | undefined {
  if (typeof value === "number" && Number.isFinite(value)) {
    const text = String(value).trim();
    return text || undefined;
  }
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text || undefined;
}

function categoryFromDetails(value: unknown): ResourceCategory | undefined {
  const text = trimmedText(value);
  if (!text) return undefined;
  if (isResourceCategory(text)) return text;
  const lower = text.toLowerCase();
  if (isResourceCategory(lower)) return lower;
  return categoryFromName(text) || undefined;
}

function resourceTypeFromDetails(value: unknown): ResourceType | undefined {
  const text = trimmedText(value)?.toLowerCase();
  if (!text) return undefined;
  if (text === "reference" || text === "ref") return "reference";
  if (text === "worksheet" || text === "wks") return "worksheet";
  return undefined;
}

function slugFromDetails(value: unknown): string | undefined {
  const text = trimmedText(value);
  if (!text) return undefined;
  const slug = slugifyResource(text);
  return slug || undefined;
}

export function parsePackageDetailsText(raw: string): { ok: boolean; details: PackageDetails } {
  const text = raw.replace(/^\uFEFF/, "").trim();
  if (!text) return { ok: false, details: {} };
  try {
    const parsed = JSON.parse(text) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false, details: {} };
    }
    const record = parsed as Record<string, unknown>;
    const details: PackageDetails = {};
    const slug = slugFromDetails(record.slug);
    const category = categoryFromDetails(record.category);
    const resourceType = resourceTypeFromDetails(record.resource_type);
    const titleEn = trimmedText(record.title_en);
    const titleEs = trimmedText(record.title_es);
    const gradeRange = trimmedText(record.grade_range);
    const descriptionEn = trimmedText(record.description_en);
    const descriptionEs = trimmedText(record.description_es);
    if (slug) details.slug = slug;
    if (category) details.category = category;
    if (resourceType) details.resourceType = resourceType;
    if (titleEn) details.titleEn = titleEn;
    if (titleEs) details.titleEs = titleEs;
    if (gradeRange) details.gradeRange = gradeRange;
    if (descriptionEn) details.descriptionEn = descriptionEn;
    if (descriptionEs) details.descriptionEs = descriptionEs;
    return { ok: true, details };
  } catch {
    return { ok: false, details: {} };
  }
}

export function applyPackageDetails(
  parsed: ParsedPackage,
  details: PackageDetails | null,
  options: { source?: PackageDetailsFile; unreadable?: boolean } = {},
): ParsedPackage {
  if (options.unreadable) {
    return {
      ...parsed,
      detailsFile: options.source,
      detailsLoaded: false,
      detailsUnreadable: true,
    };
  }
  if (!details) return parsed;

  const resourceType = details.resourceType || parsed.resourceType;
  const slugSource = details.slug || parsed.slug;
  const slug = slugSource
    ? withResourceTypeSlug(slugSource, resourceType || resourceTypeFromToken(detectResourceTypeToken(slugSource)))
    : "";
  return {
    ...parsed,
    slug,
    titleEn: details.titleEn || parsed.titleEn || (slug ? titleFromResourceSlug(slug) : ""),
    titleEs: details.titleEs || parsed.titleEs,
    descriptionEn: details.descriptionEn || parsed.descriptionEn,
    descriptionEs: details.descriptionEs || parsed.descriptionEs,
    gradeRange: details.gradeRange || parsed.gradeRange,
    category: details.category || parsed.category,
    resourceType,
    details,
    detailsFile: options.source,
    detailsLoaded: true,
    detailsUnreadable: false,
  };
}

function isIgnoredZipEntry(name: string) {
  const normalized = name.replace(/\\/g, "/");
  if (normalized.startsWith("__MACOSX/") || /(^|\/)__MACOSX\//.test(normalized)) return true;
  return pathParts(normalized).some((part) => part.startsWith("."));
}

function zipDetailsCandidate(name: string): { file: PackageDetailsFile; depth: number } | null {
  if (isIgnoredZipEntry(name)) return null;
  const parts = pathParts(name);
  if (parts.length < 1 || parts.length > 2) return null;
  const file = detailsFileKind(parts[parts.length - 1] || "");
  if (!file) return null;
  return { file, depth: parts.length };
}

function pickZipDetailsEntry(entries: { name: string; async: (type: "string") => Promise<string> }[]) {
  let best: { entry: (typeof entries)[number]; file: PackageDetailsFile; depth: number } | null = null;
  for (const entry of entries) {
    const candidate = zipDetailsCandidate(entry.name);
    if (!candidate) continue;
    if (!best) {
      best = { entry, ...candidate };
      continue;
    }
    const detailsWins = candidate.file === "details.json" && best.file !== "details.json";
    const sameFileShallower = candidate.file === best.file && candidate.depth < best.depth;
    if (detailsWins || sameFileShallower) best = { entry, ...candidate };
  }
  return best;
}

function pickDroppedDetailsFile(files: File[]) {
  const details = files.find((file) => detailsFileKind(file.name) === "details.json");
  if (details) return details;
  return files.find((file) => detailsFileKind(file.name) === "meta.json") || null;
}

async function mergeDetailsFromText(
  parsed: ParsedPackage,
  text: string,
  source: PackageDetailsFile,
): Promise<ParsedPackage> {
  const parsedDetails = parsePackageDetailsText(text);
  if (!parsedDetails.ok) return applyPackageDetails(parsed, null, { source, unreadable: true });
  return applyPackageDetails(parsed, parsedDetails.details, { source });
}

export function parseDroppedFiles(files: File[], fallbackSlug = "", fallbackCategory: ResourceCategory | null = null): ParsedPackage {
  const mapped: PackagePdf[] = [];
  const covers: PackageCover[] = [];
  const extraPreviews: PackageExtraPreview[] = [];
  const prefixes: string[] = [];
  const categories: Array<ResourceCategory | null> = [fallbackCategory];
  const resourceTypes: Array<ResourceType | null> = [];

  for (const file of files) {
    const category = stripCategoryPrefix(stemFromFilename(file.name)).category;
    if (category) categories.push(category);
    resourceTypes.push(resourceTypeFromFilename(file.name));

    if (isPdfFilename(file.name) || file.type === "application/pdf") {
      const slot = slotFromFilename(file.name);
      if (!slot) continue;
      mapped.push({ slot, file, sourceName: file.name });
      const prefix = prefixFromFilename(file.name);
      if (prefix) prefixes.push(prefix);
      continue;
    }

    const extra = extraPreviewFromFilename(file.name);
    if (extra) {
      extraPreviews.push({ ...extra, file, sourceName: file.name });
      const prefix = prefixFromFilename(`${file.name.replace(/\.[^.]+$/, "")}.pdf`);
      if (prefix) prefixes.push(prefix);
      continue;
    }

    const cover = coverFromFilename(file.name);
    if (!cover) continue;
    covers.push({ ...cover, file, sourceName: file.name });
    const prefix = prefixFromFilename(file.name);
    if (prefix) prefixes.push(prefix);
  }

  const resourceType = firstResourceType(resourceTypes);
  const rawSlug = firstSlug([prefixes[0], slugifyResource(fallbackSlug)]) || prefixes[0] || slugifyResource(fallbackSlug);
  const slug = rawSlug ? withResourceTypeSlug(rawSlug, resourceType || resourceTypeFromToken(detectResourceTypeToken(rawSlug))) : "";
  return {
    slug,
    titleEn: slug ? titleFromResourceSlug(slug) : "",
    category: firstCategory(categories),
    resourceType,
    files: mapped,
    covers,
    extraPreviews,
  };
}

export function parsePdfFiles(files: File[], fallbackSlug = ""): ParsedPackage {
  return parseDroppedFiles(files, fallbackSlug);
}

export async function parseDroppedPackage(
  files: File[],
  fallbackSlug = "",
  fallbackCategory: ResourceCategory | null = null,
): Promise<ParsedPackage> {
  const parsed = parseDroppedFiles(files, fallbackSlug, fallbackCategory);
  const detailsFile = pickDroppedDetailsFile(files);
  if (!detailsFile) return parsed;
  const source = detailsFileKind(detailsFile.name) || "details.json";
  try {
    return await mergeDetailsFromText(parsed, await detailsFile.text(), source);
  } catch {
    return applyPackageDetails(parsed, null, { source, unreadable: true });
  }
}

function zipEntryFile(name: string, blob: Blob) {
  const type = mimeFromFilename(name) || blob.type;
  return new File([blob], basename(name), { type });
}

export async function parseZipPackage(file: File): Promise<ParsedPackage> {
  const zip = await JSZip.loadAsync(file);
  const dropped: File[] = [];
  const topFolders = new Set<string>();
  const nestedFolders = new Set<string>();

  const entries = Object.values(zip.files).filter((entry) => !entry.dir);
  for (const entry of entries) {
    const name = entry.name.replace(/\\/g, "/");
    if (name.startsWith("__MACOSX/") || basename(name).startsWith(".")) continue;
    if (!isPdfFilename(name) && !isCoverFilename(name)) continue;
    const blob = await entry.async("blob");
    dropped.push(zipEntryFile(name, blob));
    const parts = pathParts(name);
    if (parts.length > 1) topFolders.add(parts[0]);
    if (parts.length > 2) nestedFolders.add(parts[1]);
  }

  const zipIdentity = identityFromStem(stemFromFilename(file.name));
  const folderCategory = firstCategory(Array.from(topFolders).map((folder) => categoryFromName(folder)));
  const zipCategory = zipIdentity.category || categoryFromName(stemFromFilename(file.name));
  const folderSlug = firstSlug([
    ...Array.from(nestedFolders).map((folder) => slugifyResource(stripCategoryPrefix(folder).rest || folder)),
    ...Array.from(topFolders)
      .filter((folder) => !categoryFromName(folder))
      .map((folder) => slugifyResource(stripCategoryPrefix(folder).rest || folder)),
  ]);
  const zipSlug = slugifyResource(zipIdentity.rest);
  const parsed = parseDroppedFiles(dropped, folderSlug || zipSlug, folderCategory || zipCategory);
  const zipType = resourceTypeFromFilename(file.name);
  const resourceType = parsed.resourceType || zipType;
  const slugSource = parsed.slug || folderSlug || zipSlug;
  const slug = slugSource ? withResourceTypeSlug(slugSource, resourceType || resourceTypeFromToken(detectResourceTypeToken(slugSource))) : "";
  const result: ParsedPackage = {
    ...parsed,
    category: parsed.category || folderCategory || zipCategory,
    resourceType,
    slug,
    titleEn: parsed.titleEn || (slug ? titleFromResourceSlug(slug) : ""),
  };

  const detailsEntry = pickZipDetailsEntry(entries);
  if (!detailsEntry) return result;
  try {
    return await mergeDetailsFromText(result, await detailsEntry.entry.async("string"), detailsEntry.file);
  } catch {
    return applyPackageDetails(result, null, { source: detailsEntry.file, unreadable: true });
  }
}

export function coverForSlot(
  slot: ResourceSlot,
  covers: PackageCover[],
  options: { hasPdf: boolean } = { hasPdf: true },
): PackageCover | null {
  const slotCover = covers.find((cover) => cover.kind === "slot" && cover.slot === slot);
  if (slotCover) return slotCover;

  // A PDF for this slot is the source of truth. Never copy a generic or
  // language-only cover onto B&W, Spanish, or any slot that can be rendered.
  if (options.hasPdf) return null;

  const lang: ResourceLang = slot.startsWith("es-") ? "es" : "en";
  const variant: ResourceVariant = slot.endsWith("-bw") ? "bw" : "color";
  const langCover = covers.find((cover) => cover.kind === "lang" && cover.lang === lang);
  if (variant === "color" && langCover) return langCover;

  if (slot === "en-color") {
    const generic = covers.find((cover) => cover.kind === "generic");
    if (generic) return generic;
  }

  return null;
}

export function previewSourceForSlot(
  slot: ResourceSlot,
  covers: PackageCover[],
  hasPdf: boolean,
): { kind: "cover"; cover: PackageCover } | { kind: "pdf" } | { kind: "none" } {
  const cover = coverForSlot(slot, covers, { hasPdf });
  if (cover) return { kind: "cover", cover };
  if (hasPdf) return { kind: "pdf" };
  return { kind: "none" };
}

export function shouldRenderPreviewFromPdfOnSave(coverOverride: boolean, hasPdfFile: boolean) {
  return hasPdfFile && !coverOverride;
}

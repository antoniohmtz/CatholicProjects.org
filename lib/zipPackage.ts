import JSZip from "jszip";
import {
  isResourceSlot,
  slugifyResource,
  titleFromSlug,
  type ResourceSlot,
} from "./resources";

export type PackagePdf = {
  slot: ResourceSlot;
  file: File;
  sourceName: string;
};

export type ParsedPackage = {
  slug: string;
  titleEn: string;
  files: PackagePdf[];
};

const SLOT_SUFFIX = /-(en|es)-(color|bw)\.pdf$/i;

function basename(path: string) {
  const parts = path.replace(/\\/g, "/").split("/").filter(Boolean);
  return parts[parts.length - 1] || path;
}

function folderName(path: string) {
  const parts = path.replace(/\\/g, "/").split("/").filter(Boolean);
  return parts.length > 1 ? parts[0] : "";
}

export function slotFromFilename(filename: string): ResourceSlot | null {
  const match = basename(filename).match(SLOT_SUFFIX);
  if (!match) return null;
  const slot = `${match[1].toLowerCase()}-${match[2].toLowerCase()}`;
  return isResourceSlot(slot) ? slot : null;
}

export function prefixFromFilename(filename: string) {
  const base = basename(filename).replace(/\.pdf$/i, "");
  return slugifyResource(base.replace(SLOT_SUFFIX, ""));
}

export function parsePdfFiles(files: File[], fallbackSlug = ""): ParsedPackage {
  const mapped: PackagePdf[] = [];
  const prefixes: string[] = [];

  for (const file of files) {
    const slot = slotFromFilename(file.name);
    if (!slot) continue;
    mapped.push({ slot, file, sourceName: file.name });
    const prefix = prefixFromFilename(file.name);
    if (prefix) prefixes.push(prefix);
  }

  const slug = slugifyResource(fallbackSlug) || prefixes[0] || "";
  return {
    slug,
    titleEn: slug ? titleFromSlug(slug) : "",
    files: mapped,
  };
}

export async function parseZipPackage(file: File): Promise<ParsedPackage> {
  const zip = await JSZip.loadAsync(file);
  const pdfs: File[] = [];
  const folders = new Set<string>();

  const entries = Object.values(zip.files).filter((entry) => !entry.dir);
  for (const entry of entries) {
    const name = entry.name.replace(/\\/g, "/");
    if (name.startsWith("__MACOSX/") || basename(name).startsWith(".")) continue;
    if (!/\.pdf$/i.test(name)) continue;
    const blob = await entry.async("blob");
    pdfs.push(new File([blob], basename(name), { type: "application/pdf" }));
    const folder = folderName(name);
    if (folder) folders.add(folder);
  }

  const zipSlug = slugifyResource(file.name);
  const folderSlug = folders.size === 1 ? slugifyResource(Array.from(folders)[0]) : "";
  return parsePdfFiles(pdfs, folderSlug || zipSlug);
}

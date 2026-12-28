import { findBundledPrintable } from "./bundledPrintables";
import {
  categoryFromEsSlug,
  isResourceCategorySlug,
} from "./publicPrintables";
import type { ResourceCategory } from "./resources";
import { getSupabasePublicConfig } from "./supabaseConfig";

const EN_DETAIL = /^\/printables\/([^/]+)\/([^/]+)\/?$/;
const ES_DETAIL = /^\/es\/imprimibles\/([^/]+)\/([^/]+)\/?$/;

export type PrintableDetailMatch =
  | { kind: "skip" }
  | { kind: "invalid" }
  | { kind: "detail"; category: ResourceCategory; slug: string };

function decodeSegment(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function cleanSlug(value: string) {
  const slug = value.trim();
  if (!slug || slug.includes("/") || slug.includes("\\") || slug.includes("..")) return null;
  return slug;
}

/** Parse English and Spanish printable detail URLs for a pre-render existence check. */
export function parsePrintableDetailPath(pathname: string): PrintableDetailMatch {
  const en = pathname.match(EN_DETAIL);
  const es = pathname.match(ES_DETAIL);
  if (!en && !es) return { kind: "skip" };

  const rawCategory = decodeSegment((en ?? es)![1]);
  const slug = cleanSlug(decodeSegment((en ?? es)![2]));
  const category = en
    ? isResourceCategorySlug(rawCategory)
      ? rawCategory
      : null
    : categoryFromEsSlug(rawCategory);

  if (!category || !slug) return { kind: "invalid" };
  return { kind: "detail", category, slug };
}

async function publishedDbCategory(slug: string): Promise<ResourceCategory | null | "unknown"> {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) return null;

  try {
    const endpoint = new URL("/rest/v1/resources", url);
    endpoint.searchParams.set("select", "slug,category,status");
    endpoint.searchParams.set("slug", `eq.${slug}`);
    endpoint.searchParams.set("status", "eq.published");
    endpoint.searchParams.set("limit", "1");

    const response = await fetch(endpoint, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      cache: "no-store",
    });
    if (!response.ok) return "unknown";

    const rows = (await response.json()) as Array<{ category?: unknown; status?: unknown }>;
    const row = Array.isArray(rows) ? rows[0] : null;
    if (!row) return null;
    return isResourceCategorySlug(String(row.category ?? "")) ? (row.category as ResourceCategory) : null;
  } catch {
    return "unknown";
  }
}

/**
 * True when the public detail page should render.
 * "unknown" means the lookup failed, so the page should decide.
 */
export async function publishedPrintableDetailExists(
  category: ResourceCategory,
  slug: string,
): Promise<boolean | "unknown"> {
  const dbCategory = await publishedDbCategory(slug);
  if (dbCategory === "unknown") return "unknown";
  if (dbCategory) return dbCategory === category;

  const bundled = findBundledPrintable(slug);
  return Boolean(bundled && bundled.category === category);
}

import { SITE } from "./siteSeo";

/** Public IndexNow key. Hosted at /<INDEXNOW_KEY>.txt */
export const INDEXNOW_KEY = "06ffac9142d7cf3e18315fc8b50e2026";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
export const INDEXNOW_HOST = new URL(SITE).host;
export const INDEXNOW_KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_MAX_URLS = 10_000;
export const INDEXNOW_TIMEOUT_MS = 8_000;

export type IndexNowPayload = {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
};

export function indexNowPayload(urlList: string[]): IndexNowPayload {
  const unique = Array.from(new Set(urlList.map((url) => url.trim()).filter(Boolean))).slice(0, INDEXNOW_MAX_URLS);
  return {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: unique,
  };
}

export async function pingIndexNow(urlList: string[]): Promise<{ ok: boolean; status?: number; error?: string }> {
  const payload = indexNowPayload(urlList);
  if (!payload.urlList.length) return { ok: true };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), INDEXNOW_TIMEOUT_MS);
  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      return { ok: false, status: response.status, error: `IndexNow responded ${response.status}` };
    }
    return { ok: true, status: response.status };
  } catch (caught) {
    const error = caught instanceof Error ? caught.message : "IndexNow request failed";
    return { ok: false, error };
  } finally {
    clearTimeout(timer);
  }
}

export function printableIndexNowUrls(category: string, slug: string) {
  const cleanCategory = category.trim();
  const cleanSlug = slug.trim();
  if (!cleanCategory || !cleanSlug) return [];
  return [
    `${SITE}/printables/${encodeURIComponent(cleanCategory)}/${encodeURIComponent(cleanSlug)}`,
    `${SITE}/es/imprimibles/${esCategorySegment(cleanCategory)}/${encodeURIComponent(cleanSlug)}`,
  ];
}

function esCategorySegment(category: string) {
  const map: Record<string, string> = {
    prayers: "oraciones",
    mass: "la-misa",
    sacraments: "sacramentos",
    saints: "santos",
    "bible-stories": "historias-biblicas",
    "advent-christmas": "adviento-navidad",
    "lent-easter": "cuaresma-pascua",
    "liturgical-year": "ano-liturgico",
  };
  return map[category] ?? category;
}

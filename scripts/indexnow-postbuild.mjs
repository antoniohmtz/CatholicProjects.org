/**
 * Production-only IndexNow ping after `next build`.
 * Plain Node so Vercel builds do not depend on TypeScript loaders.
 * Never fails the build: missing env, network errors, and timeouts are logged.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const SITE = "https://www.catholicprojects.org";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const TIMEOUT_MS = 8000;
const MAX_URLS = 10000;

const CATEGORY_ES = {
  prayers: "oraciones",
  mass: "la-misa",
  sacraments: "sacramentos",
  saints: "santos",
  "bible-stories": "historias-biblicas",
  "advent-christmas": "adviento-navidad",
  "lent-easter": "cuaresma-pascua",
  "liturgical-year": "ano-liturgico",
};

function readIndexNowKey() {
  const source = readFileSync(resolve("lib/indexnow.ts"), "utf8");
  const match = source.match(/export const INDEXNOW_KEY = "([0-9a-f]{32})"/);
  if (!match) throw new Error("INDEXNOW_KEY missing from lib/indexnow.ts");
  return match[1];
}

function saintPaths() {
  const source = readFileSync(resolve("app/catholic-saint-stories/_lib/saints.ts"), "utf8");
  const saintsBlock = source.slice(source.indexOf("export const SAINTS"));
  const entries = [];
  const recordRe = /\{\s*slug:\s*"([^"]+)"([\s\S]*?)(?=\n  \{|\n\];)/g;
  let match;
  while ((match = recordRe.exec(saintsBlock))) {
    const slug = match[1];
    const slugEs = match[2].match(/slugEs:\s*"([^"]+)"/)?.[1] || slug;
    entries.push({ slug, slugEs });
  }
  return entries;
}

async function publishedPrintables() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return [];

  const endpoint = new URL("/rest/v1/resources", url);
  endpoint.searchParams.set("select", "slug,category,status");
  endpoint.searchParams.set("status", "eq.published");

  const response = await fetch(endpoint, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!response.ok) return [];
  const rows = await response.json();
  return Array.isArray(rows) ? rows.filter((row) => row?.slug && row?.category && row.status === "published") : [];
}

async function liveSitemapUrls() {
  try {
    const response = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) return [];
    const xml = await response.text();
    return Array.from(xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)).map((item) => item[1]);
  } catch {
    return [];
  }
}

async function reconstructedSitemapUrls() {
  const urls = [
    `${SITE}/`,
    `${SITE}/es`,
    `${SITE}/privacy`,
    `${SITE}/es/privacidad`,
    `${SITE}/resources`,
    `${SITE}/resources/st-augustine-mini-stand-up-saint`,
    `${SITE}/resources/st-joseph-worksheet`,
    `${SITE}/resources/mary-mother-of-god-worksheet`,
    `${SITE}/resources/our-lady-of-guadalupe-worksheet`,
    `${SITE}/printables`,
    `${SITE}/es/imprimibles`,
    `${SITE}/printables/catholic-coloring-pages`,
    `${SITE}/es/imprimibles/dibujos-catolicos-para-colorear`,
    `${SITE}/catholic-saint-stories/support`,
    `${SITE}/catholic-saint-stories/apoyo`,
    `${SITE}/catholic-saint-stories`,
    `${SITE}/catholic-saint-stories/saints`,
    `${SITE}/catholic-saint-stories/santos`,
  ];

  for (const category of Object.keys(CATEGORY_ES)) {
    urls.push(`${SITE}/printables/${category}`);
    urls.push(`${SITE}/es/imprimibles/${CATEGORY_ES[category]}`);
  }

  for (const item of await publishedPrintables()) {
    urls.push(`${SITE}/printables/${item.category}/${item.slug}`);
    const esCategory = CATEGORY_ES[item.category] || item.category;
    urls.push(`${SITE}/es/imprimibles/${esCategory}/${item.slug}`);
  }

  for (const saint of saintPaths()) {
    urls.push(`${SITE}/catholic-saint-stories/saints/${saint.slug}`);
    urls.push(`${SITE}/catholic-saint-stories/santos/${saint.slugEs}`);
  }

  return urls;
}

async function sitemapUrls() {
  const reconstructed = await reconstructedSitemapUrls();
  const live = await liveSitemapUrls();
  return Array.from(new Set([...reconstructed, ...live]));
}

async function ping(urlList, key) {
  const unique = Array.from(new Set(urlList.filter(Boolean))).slice(0, MAX_URLS);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "www.catholicprojects.org",
        key,
        keyLocation: `${SITE}/${key}.txt`,
        urlList: unique,
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.log(`[indexnow] postbuild ping failed: IndexNow responded ${response.status}`);
      return;
    }
    console.log(`[indexnow] postbuild ping ok (${response.status}) for ${unique.length} URLs`);
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  if (process.env.VERCEL_ENV !== "production") {
    console.log("[indexnow] skip postbuild ping (VERCEL_ENV is not production)");
    return;
  }

  try {
    const key = readIndexNowKey();
    const urls = await sitemapUrls();
    console.log(`[indexnow] pinging ${urls.length} sitemap URLs`);
    await ping(urls, key);
  } catch (caught) {
    const message = caught instanceof Error ? caught.message : "unknown error";
    console.log(`[indexnow] postbuild ping failed: ${message}`);
  }
}

await main();

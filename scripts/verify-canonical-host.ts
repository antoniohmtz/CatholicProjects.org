import { readFileSync } from "node:fs";
import { SITE } from "../lib/siteSeo";
import { ORGANIZATION_SAME_AS, buildHomeJsonLd } from "../lib/siteSeo";
import { renderSitemapIndex, SITEMAP_INDEX_PATHS } from "../lib/sitemapXml";
import { canonicalAppRedirectUrl } from "../lib/legacyRedirects";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const BAD_HOST = /https?:\/\/(?:app\.catholicprojects\.org|(?:www\.)?catholicprojects\.org\.vercel\.app|catholic-projects-org\.vercel\.app|catholicprojects\.org(?![\w.-]))/i;

assert(SITE === "https://www.catholicprojects.org", "SITE must be the www host");

const home = JSON.stringify(buildHomeJsonLd("en"));
const homeEs = JSON.stringify(buildHomeJsonLd("es"));
assert(!BAD_HOST.test(home), "EN home JSON-LD must stay on www");
assert(!BAD_HOST.test(homeEs), "ES home JSON-LD must stay on www");
assert(!home.includes("SearchAction"), "home JSON-LD must not advertise a missing site search");
assert(home.includes("https://www.facebook.com/profile.php?id=61592672761916"), "Organization sameAs must use the Facebook profile id URL");
assert(!home.includes("facebook.com/catholicsaintstories"), "Organization sameAs must not use facebook.com/catholicsaintstories");
assert(ORGANIZATION_SAME_AS.length === 4, "Organization sameAs should list the four public profiles");

const indexXml = renderSitemapIndex();
assert(indexXml.includes("<sitemapindex"), "sitemap.xml must be an index");
for (const path of SITEMAP_INDEX_PATHS) {
  assert(indexXml.includes(`https://www.catholicprojects.org${path}`), `index must list ${path} on www`);
}
assert(!BAD_HOST.test(indexXml), "sitemap index must stay on www");

assert(
  canonicalAppRedirectUrl("/printables") === "https://www.catholicprojects.org/printables",
  "app host redirects must land on www",
);

const robots = readFileSync(new URL("../app/robots.ts", import.meta.url), "utf8");
assert(robots.includes("SITE}/sitemap.xml"), "robots must point at the sitemap index");
assert(!robots.includes("app.catholicprojects.org"), "robots must not mention the app host");

console.log("canonical host checks passed");

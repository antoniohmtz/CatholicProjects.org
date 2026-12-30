import { loadAllSaints } from "../app/catholic-saint-stories/_lib/saintStoryLoader";
import { buildSaintIndexJsonLd, buildSaintIndexMetadata, buildSaintJsonLd, buildSaintMetadata } from "../app/catholic-saint-stories/_lib/saintSeo";
import { saintPageTitle } from "../app/catholic-saint-stories/_lib/saintStoryView";
import { saintPath, saintSlug } from "../app/catholic-saint-stories/_lib/saints";
import { SITE } from "../app/catholic-saint-stories/_lib/seo";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const NO_IMAGE = new Set([
  "carlo-acutis",
  "padre-pio",
  "therese-of-lisieux",
  "john-bosco",
  "valentine",
  "patrick",
  "benedict",
  "faustina",
  "catherine-of-siena",
  "our-lady-of-fatima",
  "joan-of-arc",
  "anne-and-joachim",
  "rose-of-lima",
  "teresa-of-calcutta",
  "martin-de-porres",
  "tarcisius",
  "juan-diego",
  "peter-and-paul",
  "kateri",
]);
const saints = loadAllSaints();
assert(saints.length === 44, "expected 44 saints");

const titles = new Set<string>();
const descriptions = new Set<string>();

for (const lang of ["en", "es"] as const) {
  const hub = buildSaintIndexMetadata(lang);
  const hubLd = buildSaintIndexJsonLd(lang);
  const hubGraph = hubLd["@graph"] as Array<Record<string, unknown>>;
  assert(hub.alternates?.canonical === `${SITE}${lang === "en" ? "/catholic-saint-stories/saints" : "/catholic-saint-stories/santos"}`, `${lang} hub canonical`);
  const hubTitle = hub.title && typeof hub.title === "object" && "absolute" in hub.title ? String(hub.title.absolute) : "";
  assert(hubTitle === (lang === "en" ? "Lives of the Saints | CatholicProjects.org" : "Vidas de los santos | CatholicProjects.org"), `${lang} hub title`);
  assert(!/video|film|story|stories|historia/i.test(`${hubTitle} ${hub.description ?? ""}`), `${lang} hub metadata stays free of video language`);
  assert(hub.openGraph && "siteName" in hub.openGraph && hub.openGraph.siteName === "CatholicProjects.org", `${lang} hub og:site_name`);
  assert(hubGraph.some((node) => node["@type"] === "BreadcrumbList"), `${lang} hub BreadcrumbList`);
  assert(!JSON.stringify(hubLd).includes("VideoObject"), `${lang} hub JSON-LD has no VideoObject`);
  assert(!/short saint videos|videos cortos/i.test(JSON.stringify(hubLd)), `${lang} hub JSON-LD does not describe videos`);

  for (const saint of saints) {
    const meta = buildSaintMetadata(lang, saint);
    const title = saintPageTitle(saint, lang);
    const description = saint[lang].seoDescription;
    const url = `${SITE}${saintPath(lang, saintSlug(saint, lang))}`;
    const ld = buildSaintJsonLd(lang, saint);
    const graph = ld["@graph"] as Array<Record<string, unknown>>;
    const article = graph.find((node) => node["@type"] === "Article");
    const crumbs = graph.find((node) => node["@type"] === "BreadcrumbList");

    assert(title.includes(" | "), `${saint.slug} ${lang} title has a feast clause`);
    assert(/: /.test(title), `${saint.slug} ${lang} title uses a colon before the date`);
    assert(meta.title && typeof meta.title === "object" && "absolute" in meta.title && meta.title.absolute === title, `${saint.slug} ${lang} metadata title`);
    assert(meta.description === description && description.length > 40, `${saint.slug} ${lang} unique description`);
    assert(meta.alternates?.canonical === url, `${saint.slug} ${lang} self canonical`);
    const languages = meta.alternates?.languages as Record<string, string>;
    assert(languages.en === `${SITE}${saintPath("en", saint.slug)}`, `${saint.slug} hreflang en`);
    assert(languages.es === `${SITE}${saintPath("es", saint.slug)}`, `${saint.slug} hreflang es`);
    assert(languages["x-default"] === `${SITE}${saintPath("en", saint.slug)}`, `${saint.slug} hreflang x-default`);

    assert(article, `${saint.slug} ${lang} Article`);
    assert(article.headline === title, `${saint.slug} ${lang} headline`);
    assert(article.description === description, `${saint.slug} ${lang} Article description`);
    assert(article.inLanguage === lang, `${saint.slug} ${lang} inLanguage`);
    assert(article.url === url, `${saint.slug} ${lang} Article url`);
    assert(article.mainEntityOfPage === url, `${saint.slug} ${lang} mainEntityOfPage`);
    const publisher = article.publisher as { "@type"?: string; name?: string };
    assert(publisher?.["@type"] === "Organization" && publisher.name === "CatholicProjects.org", `${saint.slug} publisher`);
    assert(!("author" in article), `${saint.slug} Article has no author`);
    assert(!("datePublished" in article) && !("dateModified" in article), `${saint.slug} Article has no unverified dates`);
    if (NO_IMAGE.has(saint.slug)) {
      assert(!("image" in article), `${saint.slug} Article omits image`);
    } else {
      assert(typeof article.image === "string" && String(article.image).startsWith(`${SITE}/saints/art/`), `${saint.slug} Article image`);
    }
    assert(crumbs, `${saint.slug} ${lang} BreadcrumbList`);
    assert(meta.openGraph && "siteName" in meta.openGraph && meta.openGraph.siteName === "CatholicProjects.org", `${saint.slug} ${lang} og:site_name`);
    assert(!JSON.stringify(ld).includes("VideoObject"), `${saint.slug} ${lang} JSON-LD has no VideoObject`);
    assert(!/Catholic Saint Stories|Short Saint Videos/i.test(title), `${saint.slug} ${lang} title is a saint profile`);

    titles.add(`${lang}:${title}`);
    descriptions.add(`${lang}:${description}`);
  }
}

assert(titles.size === 88, `expected 88 unique titles, got ${titles.size}`);
assert(descriptions.size === 88, `expected 88 unique descriptions, got ${descriptions.size}`);
assert(saintPageTitle(saints.find((saint) => saint.slug === "francis-of-assisi")!, "en") === "Saint Francis of Assisi | Feast Day: October 4", "Francis EN title");
assert(saints.find((saint) => saint.slug === "padre-pio")!.en.name === "Saint Pio of Pietrelcina", "Pio EN display name");
assert(saints.find((saint) => saint.slug === "padre-pio")!.en.title === "Padre Pio, Capuchin priest", "Pio EN title line");
assert(saints.find((saint) => saint.slug === "padre-pio")!.es.name === "San Pío de Pietrelcina", "Pio ES display name");
assert(saints.find((saint) => saint.slug === "padre-pio")!.es.title === "Padre Pío, sacerdote capuchino", "Pio ES title line");
assert(saintPageTitle(saints.find((saint) => saint.slug === "padre-pio")!, "en") === "Saint Pio of Pietrelcina (Padre Pio) | Feast Day: September 23", "Pio EN SEO title");
assert(saintPageTitle(saints.find((saint) => saint.slug === "francis-of-assisi")!, "es") === "San Francisco de Asís | Fiesta: 4 de octubre", "Francis ES title");

console.log("saint story SEO checks passed");
console.log(`validated ${saints.length * 2} saint pages and 2 hubs`);

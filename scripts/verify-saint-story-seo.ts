import { loadAllSaints } from "../app/catholic-saint-stories/_lib/saintStoryLoader";
import { buildSaintIndexJsonLd, buildSaintIndexMetadata, buildSaintJsonLd, buildSaintMetadata } from "../app/catholic-saint-stories/_lib/saintSeo";
import { saintPageTitle } from "../app/catholic-saint-stories/_lib/saintStoryView";
import { saintCardFeastLabel, saintFeastDisplay, saintPath, saintSlug } from "../app/catholic-saint-stories/_lib/saints";
import { saintMatchesHubQuery, saintSearchHaystack } from "../app/catholic-saint-stories/_lib/saintHubSearch";
import { SITE } from "../app/catholic-saint-stories/_lib/seo";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

const NO_IMAGE = new Set([
  "carlo-acutis",
  "padre-pio",
  "therese-of-lisieux",
  "faustina",
  "teresa-of-calcutta",
  "stephen",
  "john-vianney",
  "maria-goretti",
  "dominic-savio",
  "toribio-romo",
]);
const saints = loadAllSaints();
assert(saints.length === 60, "expected 60 saints");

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
  assert(hubGraph.some((node) => node["@type"] === "WebSite" && JSON.stringify(node).includes("SearchAction")), `${lang} hub SearchAction`);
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
    assert(!/\|\s*(Feast Day|Feast|Optional Memorial|Memorial|Solemnity|Fiesta|Memoria libre|Memoria|Solemnidad)\s+\d/.test(title) || /: /.test(title), `${saint.slug} ${lang} ranked title uses a colon before the date`);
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

for (const saint of saints) {
  for (const lang of ["en", "es"] as const) {
    const title = saintPageTitle(saint, lang);
    const card = saintCardFeastLabel(saint, lang);
    const date = saintFeastDisplay(saint, lang);
    const rank = lang === "es"
      ? title.match(/\|\s*(Solemnidad|Fiesta|Memoria libre|Memoria):/)?.[1] ?? null
      : title.match(/\|\s*(Solemnity|Optional Memorial|Memorial|Feast Day|Feast):/)?.[1] ?? null;
    const expectedRank = rank === "Feast Day" ? "Feast" : rank;
    const expected = expectedRank ? `${expectedRank}: ${date}` : date;
    assert(card === expected, `${saint.slug} ${lang} card rank "${card}" should match the page title rank`);
  }
}
assert(saintCardFeastLabel(saints.find((saint) => saint.slug === "valentine")!, "en") === "February 14", "Valentine card shows the date only");
assert(saintCardFeastLabel(saints.find((saint) => saint.slug === "patrick")!, "en") === "Optional Memorial: March 17", "Patrick card uses Optional Memorial");
assert(saintCardFeastLabel(saints.find((saint) => saint.slug === "patrick")!, "es") === "Memoria libre: 17 de marzo", "Patrick Spanish card uses Memoria libre");

function hubHits(query: string) {
  return saints.filter((saint) => saintMatchesHubQuery(saintSearchHaystack(saint), query)).map((saint) => saint.slug);
}
assert(hubHits("padre pio").includes("padre-pio") && hubHits("pio").includes("padre-pio"), "padre pio and pio find Saint Pio");
assert(hubHits("st pio").includes("padre-pio"), "st prefix is ignored");
assert(hubHits("guadalupe").includes("our-lady-of-guadalupe") && hubHits("juan diego").includes("juan-diego"), "guadalupe and juan diego match");
assert(hubHits("fatima").includes("our-lady-of-fatima") && hubHits("fátima").includes("our-lady-of-fatima"), "fatima matches with or without the accent");
assert(hubHits("mother teresa").includes("teresa-of-calcutta") && hubHits("madre teresa").includes("teresa-of-calcutta"), "Mother Teresa aliases match");
const maryHits = hubHits("virgin mary");
assert(maryHits.includes("mary-mother-of-god") && maryHits.includes("our-lady-of-guadalupe") && maryHits.includes("our-lady-of-fatima"), "virgin mary finds Holy Mary and the Marian pages");
assert(hubHits("virgen maria").includes("mary-mother-of-god") && hubHits("mary").includes("our-lady-of-fatima"), "virgen maria and mary find the Marian pages");
assert(hubHits("lourdes").includes("our-lady-of-lourdes"), "lourdes finds Our Lady of Lourdes");
assert(hubHits("bernadette").includes("bernadette-soubirous"), "bernadette finds Saint Bernadette");
assert(hubHits("mother seton").includes("elizabeth-ann-seton"), "mother seton finds Saint Elizabeth Ann Seton");
assert(hubHits("padre toribio").includes("toribio-romo") && hubHits("santo toribio romo").includes("toribio-romo"), "Padre Toribio aliases match");
assert(hubHits("juan bautista").includes("john-the-baptist"), "juan bautista finds Saint John the Baptist");
assert(hubHits("charbel").includes("charbel-makhlouf") && hubHits("charbel").includes("charbel-makhlouf"), "charbel matches");
assert(hubHits("cura de ars").includes("john-vianney"), "cura de ars finds Saint John Vianney");
assert(hubHits("zzzz-no-saint").length === 0, "an unknown name matches no saint");

assert(titles.size === 120, `expected 120 unique titles, got ${titles.size}`);
assert(descriptions.size === 120, `expected 120 unique descriptions, got ${descriptions.size}`);
assert(saintPageTitle(saints.find((saint) => saint.slug === "francis-of-assisi")!, "en") === "Saint Francis of Assisi | Memorial: October 4", "Francis EN title");
assert(saints.find((saint) => saint.slug === "padre-pio")!.en.name === "Saint Pio of Pietrelcina", "Pio EN display name");
assert(saints.find((saint) => saint.slug === "padre-pio")!.en.title === "Padre Pio, Capuchin priest", "Pio EN title line");
assert(saints.find((saint) => saint.slug === "padre-pio")!.es.name === "San Pío de Pietrelcina", "Pio ES display name");
assert(saints.find((saint) => saint.slug === "padre-pio")!.es.title === "Padre Pío, sacerdote capuchino", "Pio ES title line");
assert(saintPageTitle(saints.find((saint) => saint.slug === "padre-pio")!, "en") === "Saint Pio of Pietrelcina (Padre Pio) | Memorial: September 23", "Pio EN SEO title");
assert(saintPageTitle(saints.find((saint) => saint.slug === "francis-of-assisi")!, "es") === "San Francisco de Asís | Memoria: 4 de octubre", "Francis ES title");

console.log("saint story SEO checks passed");
console.log(`validated ${saints.length * 2} saint pages and 2 hubs`);

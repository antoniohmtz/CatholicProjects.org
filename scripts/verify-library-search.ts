import { BUNDLED_PRINTABLES } from "../lib/bundledPrintables";
import { filterLibraryResources, resourceMatchesQuery } from "../lib/librarySearch";
import type { ResourceRecord } from "../lib/resources";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function sheet(partial: Partial<ResourceRecord> & Pick<ResourceRecord, "slug" | "title_en" | "category">): ResourceRecord {
  return {
    id: partial.slug,
    title_es: null,
    description_en: null,
    description_es: null,
    grade_range: null,
    resource_type: "worksheet",
    en_color_pdf_path: null,
    en_bw_pdf_path: null,
    es_color_pdf_path: null,
    es_bw_pdf_path: null,
    en_color_preview_path: null,
    en_bw_preview_path: null,
    es_color_preview_path: null,
    es_bw_preview_path: null,
    status: "published",
    sort_order: 0,
    created_by: null,
    created_at: null,
    updated_at: null,
    ...partial,
  };
}

const hailMary = BUNDLED_PRINTABLES.find((item) => item.slug === "the-hail-mary");
const stMichael = BUNDLED_PRINTABLES.find((item) => item.slug === "prayer-to-st-michael");
assert(hailMary, "bundled Hail Mary sheet is missing");
assert(stMichael, "bundled St. Michael sheet is missing");

const augustine = sheet({
  slug: "st-augustine-coloring",
  category: "saints",
  title_en: "St. Augustine",
  title_es: "San Agustín",
  description_en: "A coloring page for the life of St. Augustine of Hippo.",
  description_es: "Una página para colorear sobre la vida de San Agustín de Hipona.",
  grade_range: "K–5",
  resource_type: "worksheet",
});

const saintAugustine = sheet({
  slug: "saint-augustine-reference",
  category: "saints",
  title_en: "Saint Augustine",
  title_es: "San Agustín de Hipona",
  description_en: "A short reference sheet on Saint Augustine.",
  description_es: "Una hoja de referencia breve sobre San Agustín.",
  grade_range: "6–8",
  resource_type: "reference",
});

const guadalupe = sheet({
  slug: "our-lady-of-guadalupe",
  category: "saints",
  title_en: "Our Lady of Guadalupe",
  title_es: "Nuestra Señora de Guadalupe",
  description_en: "Mary appears to St. Juan Diego at Tepeyac.",
  description_es: "María se aparece a San Juan Diego en el Tepeyac.",
  grade_range: "3–8",
});

const catalog = [...BUNDLED_PRINTABLES, augustine, saintAugustine, guadalupe];

function matches(query: string) {
  return filterLibraryResources(catalog, query).map((item) => item.slug);
}

function expectMatch(query: string, slug: string) {
  const resource = catalog.find((item) => item.slug === slug);
  assert(resource, `missing fixture ${slug}`);
  assert(resourceMatchesQuery(resource, query), `expected "${query}" to match ${slug}`);
}

function expectNoMatch(query: string, slug: string) {
  const resource = catalog.find((item) => item.slug === slug);
  assert(resource, `missing fixture ${slug}`);
  assert(!resourceMatchesQuery(resource, query), `expected "${query}" not to match ${slug}`);
}

function expectIncludes(query: string, slugs: string[]) {
  const found = matches(query);
  for (const slug of slugs) {
    assert(found.includes(slug), `expected "${query}" to include ${slug}, got ${found.join(", ") || "(none)"}`);
  }
}

function expectExcludes(query: string, slugs: string[]) {
  const found = matches(query);
  for (const slug of slugs) {
    assert(!found.includes(slug), `expected "${query}" to exclude ${slug}`);
  }
}

expectMatch("mary", "the-hail-mary");
expectMatch("Mary", "the-hail-mary");
expectMatch("hail", "the-hail-mary");
expectIncludes("mary", ["the-hail-mary", "our-lady-of-guadalupe"]);

expectMatch("augustine", "st-augustine-coloring");
expectMatch("augustine", "saint-augustine-reference");
expectMatch("coloring", "st-augustine-coloring");
expectNoMatch("coloring", "the-hail-mary");

expectMatch("agustin", "st-augustine-coloring");
expectMatch("San Agustín", "st-augustine-coloring");
expectMatch("oracion", "prayer-to-st-michael");
expectMatch("Oración", "guardian-angel-prayer");

expectMatch("st augustine", "st-augustine-coloring");
expectMatch("st. augustine", "st-augustine-coloring");
expectMatch("saint augustine", "st-augustine-coloring");
expectMatch("St Augustine", "saint-augustine-reference");
expectMatch("saint augustine", "saint-augustine-reference");
expectMatch("st michael", "prayer-to-st-michael");
expectMatch("saint michael", "prayer-to-st-michael");
expectMatch("san agustin", "st-augustine-coloring");

expectMatch("augustine coloring", "st-augustine-coloring");
expectMatch("coloring augustine", "st-augustine-coloring");
expectMatch("mary prayer", "the-hail-mary");
expectNoMatch("augustine coloring", "saint-augustine-reference");
expectNoMatch("mary prayer", "st-augustine-coloring");

expectMatch("lords prayer", "the-lords-prayer");
expectMatch("apostles creed", "the-apostles-creed");

expectMatch("lives of the saints", "st-augustine-coloring");
expectMatch("vidas de los santos", "st-augustine-coloring");
expectMatch("catholic prayers", "the-hail-mary");
expectMatch("oraciones catolicas", "the-hail-mary");
expectMatch("worksheet", "the-hail-mary");
expectMatch("hoja de trabajo", "the-hail-mary");
expectMatch("reference sheet", "saint-augustine-reference");
expectMatch("hoja de referencia", "saint-augustine-reference");
expectMatch("k-5", "st-augustine-coloring");
expectMatch("st-augustine-coloring", "st-augustine-coloring");

expectIncludes("the", BUNDLED_PRINTABLES.map((item) => item.slug).filter((slug) => slug.startsWith("the-")));
assert(filterLibraryResources(catalog, "   ").length === catalog.length, "blank query should keep every sheet");
assert(filterLibraryResources(catalog, "").length === catalog.length, "empty query should keep every sheet");
expectExcludes("zzzz-not-a-sheet", catalog.map((item) => item.slug));

console.log("library search checks passed");
console.log(`  catalog size: ${catalog.length}`);
console.log(`  mary -> ${matches("mary").join(", ")}`);
console.log(`  augustine coloring -> ${matches("augustine coloring").join(", ")}`);
console.log(`  saint augustine -> ${matches("saint augustine").join(", ")}`);
console.log(`  agustin -> ${matches("agustin").join(", ")}`);

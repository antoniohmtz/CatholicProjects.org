import JSZip from "jszip";
import {
  parseDroppedPackage,
  parsePackageDetailsText,
  parseZipPackage,
} from "../lib/zipPackage";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function dummyPdf(name: string) {
  return new File([`%PDF-1.4 ${name}`], name, { type: "application/pdf" });
}

async function zipFile(name: string, files: Record<string, string | Buffer>) {
  const zip = new JSZip();
  for (const [path, contents] of Object.entries(files)) {
    zip.file(path, contents);
  }
  const blob = await zip.generateAsync({ type: "blob" });
  return new File([blob], name, { type: "application/zip" });
}

const FULL_DETAILS = {
  slug: "st-augustine-ref",
  category: "saints",
  resource_type: "reference",
  title_en: "St. Augustine",
  title_es: "San Agustín",
  grade_range: "Grades 3–6",
  description_en: "A short life of St. Augustine.",
  description_es: "Una vida breve de San Agustín.",
};

async function main() {
  const valid = await parseZipPackage(
    await zipFile("saints_st-augustine.zip", {
      "details.json": JSON.stringify(FULL_DETAILS),
      "st-augustine-en-color-ref.pdf": "%PDF-1.4 en-color",
      "st-augustine-es-color-ref.pdf": "%PDF-1.4 es-color",
    }),
  );
  assert(valid.files.length === 2, `valid zip should import PDFs, got ${valid.files.length}`);
  assert(valid.detailsLoaded === true, "valid details.json should be marked loaded");
  assert(valid.detailsFile === "details.json", "valid zip should report details.json");
  assert(valid.slug === "st-augustine-ref", `expected slug st-augustine-ref, got ${valid.slug}`);
  assert(valid.category === "saints", `expected saints category, got ${valid.category}`);
  assert(valid.resourceType === "reference", `expected reference type, got ${valid.resourceType}`);
  assert(valid.titleEn === "St. Augustine", `expected English title, got ${valid.titleEn}`);
  assert(valid.titleEs === "San Agustín", `expected Spanish title, got ${valid.titleEs}`);
  assert(valid.gradeRange === "Grades 3–6", `expected grade range, got ${valid.gradeRange}`);
  assert(valid.descriptionEn === "A short life of St. Augustine.", "expected English description");
  assert(valid.descriptionEs === "Una vida breve de San Agustín.", "expected Spanish description");

  const nested = await parseZipPackage(
    await zipFile("package.zip", {
      "st-augustine/details.json": JSON.stringify({
        ...FULL_DETAILS,
        category: "Saints",
        resource_type: "ref",
        slug: "St Augustine",
      }),
      "st-augustine/st-augustine-en-color.pdf": "%PDF-1.4 en-color",
      "__MACOSX/details.json": "{not json",
      ".hidden/details.json": "{not json",
    }),
  );
  assert(nested.detailsLoaded === true, "details.json inside a single top-level folder should load");
  assert(nested.category === "saints", "category should normalize through categoryFromName");
  assert(nested.resourceType === "reference", "ref alias should become reference");
  assert(nested.slug === "st-augustine-ref", `nested slug should keep -ref suffix, got ${nested.slug}`);
  assert(nested.titleEn === "St. Augustine", "nested details.json should fill the English title");

  const partial = await parseZipPackage(
    await zipFile("prayers_hail-mary.zip", {
      "details.json": JSON.stringify({
        title_en: "  The Hail Mary  ",
        grade_range: "K–2",
        category: "not-a-category",
        resource_type: "poster",
      }),
      "prayers_the-hail-mary_en_color.pdf": "%PDF-1.4 en-color",
    }),
  );
  assert(partial.detailsLoaded === true, "partial details.json should still load");
  assert(partial.titleEn === "The Hail Mary", `partial title should trim, got ${partial.titleEn}`);
  assert(partial.gradeRange === "K–2", "partial grade range should load");
  assert(partial.category === "prayers", `invalid category should fall back to filename detection, got ${partial.category}`);
  assert(partial.resourceType === null, "invalid resource_type should fall back to filename detection");
  assert(partial.slug === "the-hail-mary", `omitted slug should fall back to filename slug, got ${partial.slug}`);
  assert(!partial.titleEs, "missing title_es should stay empty");
  assert(!partial.descriptionEn, "missing description_en should stay empty");

  const malformed = await parseZipPackage(
    await zipFile("prayers_hail-mary.zip", {
      "details.json": "{ this is not json",
      "prayers_the-hail-mary_en_color.pdf": "%PDF-1.4 en-color",
      "prayers_the-hail-mary_es_bw.pdf": "%PDF-1.4 es-bw",
    }),
  );
  assert(malformed.files.length === 2, "malformed details.json must not block PDF import");
  assert(malformed.detailsUnreadable === true, "malformed details.json should set a readable warning flag");
  assert(malformed.detailsLoaded !== true, "malformed details.json must not count as loaded");
  assert(malformed.category === "prayers", "malformed details.json should keep filename category");
  assert(malformed.titleEn === "The Hail Mary", `malformed details.json should keep filename title, got ${malformed.titleEn}`);

  const missing = await parseZipPackage(
    await zipFile("prayers_hail-mary.zip", {
      "prayers_the-hail-mary_en_color.pdf": "%PDF-1.4 en-color",
      "prayers_the-hail-mary_en_bw.pdf": "%PDF-1.4 en-bw",
    }),
  );
  assert(missing.files.length === 2, "zip without details.json should still import PDFs");
  assert(!missing.detailsLoaded, "zip without details.json should not mark details as loaded");
  assert(!missing.detailsUnreadable, "zip without details.json should not warn");
  assert(missing.category === "prayers", "zip without details.json should keep filename category");
  assert(missing.slug === "the-hail-mary", `zip without details.json should keep filename slug, got ${missing.slug}`);
  assert(missing.titleEn === "The Hail Mary", "zip without details.json should keep filename title");

  const meta = await parseZipPackage(
    await zipFile("mass_order-of-mass.zip", {
      "meta.json": JSON.stringify({
        title_en: "Order of the Mass",
        category: "mass",
        resource_type: "wks",
      }),
      "order-of-mass-en-color.pdf": "%PDF-1.4 en-color",
    }),
  );
  assert(meta.detailsLoaded === true, "meta.json should load when details.json is absent");
  assert(meta.detailsFile === "meta.json", "meta.json should be reported as the source");
  assert(meta.titleEn === "Order of the Mass", "meta.json should fill the English title");
  assert(meta.resourceType === "worksheet", "wks alias should become worksheet");
  assert(meta.slug === "order-of-mass-wks", `worksheet slug should keep -wks suffix, got ${meta.slug}`);

  const dropped = await parseDroppedPackage([
    dummyPdf("saints_st-augustine_en_color_ref.pdf"),
    new File([JSON.stringify({ title_es: "San Agustín", description_en: "Doctor of Grace." })], "details.json", {
      type: "application/json",
    }),
  ]);
  assert(dropped.files.length === 1, "dropped PDFs plus details.json should still match slots");
  assert(dropped.detailsLoaded === true, "dropped details.json should load");
  assert(dropped.titleEs === "San Agustín", "dropped details.json should fill Spanish title");
  assert(dropped.descriptionEn === "Doctor of Grace.", "dropped details.json should fill English description");
  assert(dropped.category === "saints", "dropped files should keep filename category when details omit it");

  const bibleStories = await parseZipPackage(
    await zipFile("bible-stories_noahs-ark.zip", {
      "details.json": JSON.stringify({
        slug: "noahs-ark-wks",
        category: "bible-stories",
        resource_type: "worksheet",
        title_en: "Noah's Ark",
        title_es: "El arca de Noé",
      }),
      "noahs-ark-en-color.pdf": "%PDF-1.4 en-color",
      "noahs-ark-es-bw.pdf": "%PDF-1.4 es-bw",
    }),
  );
  assert(bibleStories.detailsLoaded === true, "bible-stories details.json should load");
  assert(bibleStories.category === "bible-stories", `expected bible-stories category, got ${bibleStories.category}`);
  assert(bibleStories.slug === "noahs-ark-wks", `expected slug noahs-ark-wks, got ${bibleStories.slug}`);
  assert(bibleStories.titleEn === "Noah's Ark", `expected English title, got ${bibleStories.titleEn}`);

  const parsedInvalid = parsePackageDetailsText("[]");
  assert(parsedInvalid.ok === false, "a JSON array is not a valid details object");

  console.log("zip details.json checks passed");
  console.log(`  valid: ${valid.slug} / ${valid.titleEn} / ${valid.category} / ${valid.resourceType}`);
  console.log(`  nested: ${nested.slug} / ${nested.resourceType}`);
  console.log(`  partial: ${partial.slug} / ${partial.titleEn} / ${partial.category}`);
  console.log(`  malformed: files=${malformed.files.length} warning=${malformed.detailsUnreadable}`);
  console.log(`  missing: ${missing.slug} / ${missing.titleEn}`);
  console.log(`  meta.json: ${meta.slug} / ${meta.detailsFile}`);
  console.log(`  dropped: ${dropped.titleEs} / ${dropped.category}`);
  console.log(`  bible-stories: ${bibleStories.slug} / ${bibleStories.category}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

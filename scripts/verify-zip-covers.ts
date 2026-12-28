import JSZip from "jszip";
import { RESOURCE_SLOTS, type ResourceSlot } from "../lib/resources";
import {
  coverForSlot,
  coverFromFilename,
  parseZipPackage,
  previewSourceForSlot,
  shouldRenderPreviewFromPdfOnSave,
  type PackageCover,
} from "../lib/zipPackage";

const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}

function dummyPdf(name: string) {
  return new File([`%PDF-1.4 ${name}`], name, { type: "application/pdf" });
}

function dummyCover(name: string): PackageCover {
  const parsed = coverFromFilename(name);
  assert(parsed, `expected ${name} to parse as a cover`);
  return {
    ...parsed,
    file: new File([PNG_1X1], name, { type: "image/png" }),
    sourceName: name,
  };
}

async function zipWithGenericCoverAndFourPdfs() {
  const zip = new JSZip();
  zip.file("cover.png", PNG_1X1);
  zip.file("prayers_hail-mary_en_color.pdf", "%PDF-1.4 en-color");
  zip.file("prayers_hail-mary_en_bw.pdf", "%PDF-1.4 en-bw");
  zip.file("prayers_hail-mary_es_color.pdf", "%PDF-1.4 es-color");
  zip.file("prayers_hail-mary_es_bw.pdf", "%PDF-1.4 es-bw");
  const blob = await zip.generateAsync({ type: "blob" });
  return new File([blob], "prayers_hail-mary.zip", { type: "application/zip" });
}

async function zipWithStorybookSlotCover() {
  const zip = new JSZip();
  zip.file("cover.png", PNG_1X1);
  zip.file("st-augustine-storybook-wks-en-color.pdf", "%PDF-1.4 unfolded-page");
  zip.file("st-augustine-storybook-wks-en-color-cover.png", PNG_1X1);
  zip.file("st-augustine-storybook-wks-en-bw.pdf", "%PDF-1.4 en-bw");
  zip.file("st-augustine-storybook-wks-es-color.pdf", "%PDF-1.4 es-color");
  const blob = await zip.generateAsync({ type: "blob" });
  return new File([blob], "st-augustine-storybook-wks.zip", { type: "application/zip" });
}

function assignmentFor(slot: ResourceSlot, covers: PackageCover[], pdfSlots: Set<ResourceSlot>) {
  const hasPdf = pdfSlots.has(slot);
  const source = previewSourceForSlot(slot, covers, hasPdf);
  const cover = coverForSlot(slot, covers, { hasPdf });
  return { slot, hasPdf, source, cover };
}

async function main() {
  const generic = dummyCover("cover.png");
  assert(generic.kind === "generic", "cover.png should be classified as a generic cover");

  const parsed = await parseZipPackage(await zipWithGenericCoverAndFourPdfs());
  assert(parsed.files.length === 4, `expected 4 PDFs, got ${parsed.files.length}`);
  assert(parsed.covers.length === 1 && parsed.covers[0]?.kind === "generic", "zip should include one generic cover.png");

  const pdfSlots = new Set(parsed.files.map((item) => item.slot));
  const assigned = RESOURCE_SLOTS.map((slot) => assignmentFor(slot, parsed.covers, pdfSlots));

  for (const row of assigned) {
    assert(row.hasPdf, `${row.slot} should have a PDF in the package`);
    assert(row.source.kind === "pdf", `${row.slot} should render its own PDF, got ${row.source.kind}`);
    assert(row.cover === null, `${row.slot} must not reuse generic cover.png`);
  }

  const sources = new Set(assigned.map((row) => row.source.kind));
  assert(sources.size === 1 && sources.has("pdf"), "all four slots should independently render from PDF");

  const bwAndSpanish: ResourceSlot[] = ["en-bw", "es-color", "es-bw"];
  for (const slot of bwAndSpanish) {
    assert(
      coverForSlot(slot, [generic], { hasPdf: false }) === null,
      `generic cover.png must never be assigned to ${slot}`,
    );
    assert(
      coverForSlot(slot, [generic], { hasPdf: true }) === null,
      `generic cover.png must never be assigned to ${slot} when a PDF exists`,
    );
  }

  const enColorFallback = coverForSlot("en-color", [generic], { hasPdf: false });
  assert(enColorFallback?.kind === "generic", "generic cover.png may be used only as an en-color fallback when no PDF exists");
  assert(coverForSlot("en-color", [generic], { hasPdf: true }) === null, "en-color should render its PDF instead of generic cover.png");

  const slotCover = dummyCover("hail-mary-en-bw-cover.png");
  assert(slotCover.kind === "slot" && slotCover.slot === "en-bw", "slot cover should match en-bw");
  assert(coverForSlot("en-bw", [generic, slotCover], { hasPdf: false })?.slot === "en-bw", "exact slot cover should win for en-bw");
  assert(coverForSlot("es-bw", [generic, slotCover], { hasPdf: false }) === null, "en-bw cover must not leak into es-bw");

  const langCover = dummyCover("hail-mary-es-cover.png");
  assert(langCover.kind === "lang" && langCover.lang === "es", "language cover should parse as es");
  assert(coverForSlot("es-bw", [langCover], { hasPdf: false }) === null, "language cover must not be reused for B&W");
  assert(coverForSlot("es-color", [langCover], { hasPdf: true }) === null, "language cover must not replace an available Spanish PDF");

  const distinct = RESOURCE_SLOTS.map((slot) => dummyPdf(`hail-mary-${slot}.pdf`).name);
  assert(new Set(distinct).size === 4, "each slot PDF filename should stay distinct");

  const storybookCoverName = "st-augustine-storybook-wks-en-color-cover.png";
  const storybookCover = dummyCover(storybookCoverName);
  assert(
    storybookCover.kind === "slot" && storybookCover.slot === "en-color",
    `${storybookCoverName} should parse as an explicit en-color slot cover`,
  );

  const storybook = await parseZipPackage(await zipWithStorybookSlotCover());
  const storybookPdfSlots = new Set(storybook.files.map((item) => item.slot));
  assert(storybookPdfSlots.has("en-color"), "storybook zip should include the en-color PDF");
  const storybookEnColor = previewSourceForSlot("en-color", storybook.covers, true);
  assert(storybookEnColor.kind === "cover", "explicit slot cover should win over the unfolded en-color PDF");
  assert(
    storybookEnColor.kind === "cover" && storybookEnColor.cover.sourceName === storybookCoverName,
    "en-color preview should use the folded mockup cover",
  );
  assert(
    previewSourceForSlot("en-bw", storybook.covers, storybookPdfSlots.has("en-bw")).kind === "pdf",
    "B&W slot must still render its PDF when only a generic cover.png is present",
  );
  assert(
    previewSourceForSlot("es-color", storybook.covers, storybookPdfSlots.has("es-color")).kind === "pdf",
    "Spanish slot must still render its PDF when only a generic cover.png is present",
  );
  assert(
    coverForSlot("en-color", storybook.covers, { hasPdf: true })?.sourceName === storybookCoverName,
    "coverForSlot should return the explicit en-color mockup even when a PDF exists",
  );

  assert(
    shouldRenderPreviewFromPdfOnSave(true, true) === false,
    "saving a coverOverride slot must keep the custom mockup instead of re-rendering the PDF",
  );
  assert(
    shouldRenderPreviewFromPdfOnSave(false, true) === true,
    "saving a slot without a custom cover should still render the PDF preview",
  );
  assert(
    shouldRenderPreviewFromPdfOnSave(true, false) === false,
    "saving a cover-only override must not invent a PDF render",
  );

  console.log("zip cover assignment checks passed");
  for (const row of assigned) {
    console.log(`  ${row.slot}: source=${row.source.kind} cover=${row.cover ? row.cover.sourceName : "none"}`);
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});

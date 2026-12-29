import { notFound } from "next/navigation";
import { PrintablesCategoryView } from "../../../../components/printables/HubView";
import {
  buildPrintablesCategoryJsonLd,
  buildPrintablesCategoryMetadata,
  jsonLdScript,
} from "../../../../lib/printablePageSeo";
import {
  bundledPrintableParams,
  categoriesWithPrintables,
  categoryFromEsSlug,
  getPublishedPrintables,
  getPublishedPrintablesByCategory,
} from "../../../../lib/publicPrintables";
import { RESOURCE_CATEGORIES } from "../../../../lib/resources";
import { CATEGORY_ES_SLUG, printablePreviewUrls } from "../../../../lib/publicPrintables";
import { previewOrientationFromSrc } from "../../../../lib/previewOrientation.server";

export const revalidate = 60;

type Params = { esCategory: string };

export function generateStaticParams() {
  const fromBundled = bundledPrintableParams().map((item) => item.esCategory);
  const categories = Array.from(
    new Set([...RESOURCE_CATEGORIES.map((category) => CATEGORY_ES_SLUG[category]), ...fromBundled]),
  );
  return categories.map((esCategory) => ({ esCategory }));
}

export async function generateMetadata({ params }: { params: Params }) {
  const category = categoryFromEsSlug(params.esCategory);
  if (!category) return {};
  return buildPrintablesCategoryMetadata("es", category);
}

export default async function EsPrintablesCategoryPage({ params }: { params: Params }) {
  const category = categoryFromEsSlug(params.esCategory);
  if (!category) notFound();

  const [printables, all] = await Promise.all([
    getPublishedPrintablesByCategory(category),
    getPublishedPrintables(),
  ]);
  const populatedCategories = categoriesWithPrintables(all);
  const jsonLd = buildPrintablesCategoryJsonLd("es", category, printables);
  const lcpSrc = printables[0] ? printablePreviewUrls(printables[0], "es").color : "";
  const lcpOrientation = await previewOrientationFromSrc(lcpSrc);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PrintablesCategoryView
        lang="es"
        category={category}
        printables={printables}
        populatedCategories={populatedCategories}
        lcpOrientation={lcpOrientation}
      />
    </>
  );
}

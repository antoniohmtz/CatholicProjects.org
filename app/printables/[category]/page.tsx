import { notFound } from "next/navigation";
import { PrintablesCategoryView } from "../../../components/printables/HubView";
import {
  buildPrintablesCategoryJsonLd,
  buildPrintablesCategoryMetadata,
  jsonLdScript,
} from "../../../lib/printablePageSeo";
import {
  bundledPrintableParams,
  categoriesWithPrintables,
  getPublishedPrintables,
  getPublishedPrintablesByCategory,
  isResourceCategorySlug,
} from "../../../lib/publicPrintables";
import { RESOURCE_CATEGORIES } from "../../../lib/resources";
import { printablePreviewUrls } from "../../../lib/publicPrintables";
import { previewOrientationFromSrc } from "../../../lib/previewOrientation.server";

export const revalidate = 60;

type Params = { category: string };

export function generateStaticParams() {
  const fromBundled = bundledPrintableParams().map((item) => item.category);
  const categories = Array.from(new Set([...RESOURCE_CATEGORIES, ...fromBundled]));
  return categories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Params }) {
  if (!isResourceCategorySlug(params.category)) return {};
  return buildPrintablesCategoryMetadata("en", params.category);
}

export default async function PrintablesCategoryPage({ params }: { params: Params }) {
  if (!isResourceCategorySlug(params.category)) notFound();

  const [printables, all] = await Promise.all([
    getPublishedPrintablesByCategory(params.category),
    getPublishedPrintables(),
  ]);
  const populatedCategories = categoriesWithPrintables(all);
  const jsonLd = buildPrintablesCategoryJsonLd("en", params.category, printables);
  const lcpSrc = printables[0] ? printablePreviewUrls(printables[0], "en").color : "";
  const lcpOrientation = await previewOrientationFromSrc(lcpSrc);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PrintablesCategoryView
        lang="en"
        category={params.category}
        printables={printables}
        populatedCategories={populatedCategories}
        lcpOrientation={lcpOrientation}
      />
    </>
  );
}

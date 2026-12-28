import { notFound } from "next/navigation";
import DiscoverView from "../../../../../components/printables/DiscoverView";
import {
  buildPrintableDetailJsonLd,
  buildPrintableDetailMetadata,
  jsonLdScript,
} from "../../../../../lib/printablePageSeo";
import {
  CATEGORY_ES_SLUG,
  bundledPrintableParams,
  categoryFromEsSlug,
  getPrintableSeoContent,
  getPublishedPrintable,
  getPublishedPrintables,
  getRelatedPrintables,
} from "../../../../../lib/publicPrintables";
import { galleryPageCount, loadPrintablePreviewGallery } from "../../../../../lib/printablePreviewGallery";

export const revalidate = 60;

type Params = { esCategory: string; slug: string };

export async function generateStaticParams() {
  const bundled = bundledPrintableParams().map((item) => ({
    esCategory: item.esCategory,
    slug: item.slug,
  }));
  try {
    const published = await getPublishedPrintables();
    const mapped = published.map((item) => ({
      esCategory: CATEGORY_ES_SLUG[item.category],
      slug: item.slug,
    }));
    const seen = new Set<string>();
    return [...bundled, ...mapped].filter((item) => {
      const key = `${item.esCategory}/${item.slug}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch {
    return bundled;
  }
}

export async function generateMetadata({ params }: { params: Params }) {
  const category = categoryFromEsSlug(params.esCategory);
  if (!category) return {};
  const resource = await getPublishedPrintable(params.slug);
  if (!resource || resource.category !== category) return {};
  return buildPrintableDetailMetadata("es", resource);
}

export default async function EsPrintableDiscoverPage({ params }: { params: Params }) {
  const category = categoryFromEsSlug(params.esCategory);
  if (!category) notFound();

  const resource = await getPublishedPrintable(params.slug);
  if (!resource || resource.category !== category) notFound();

  const related = await getRelatedPrintables(resource, 4);
  const previewViews = await loadPrintablePreviewGallery(resource, "es");
  const content = getPrintableSeoContent(resource, "es", {
    pageCount: galleryPageCount(previewViews),
    extraPageCount: previewViews.filter((view) => view.page > 1).length,
  });
  const jsonLd = buildPrintableDetailJsonLd("es", resource);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <DiscoverView lang="es" resource={resource} related={related} content={content} previewViews={previewViews} />
    </>
  );
}

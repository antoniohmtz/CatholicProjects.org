import { notFound } from "next/navigation";
import DiscoverView from "../../../../../components/printables/DiscoverView";
import LcpImagePreload from "../../../../../components/LcpImagePreload";
import {
  buildPrintableDetailJsonLd,
  buildPrintableDetailMetadata,
  jsonLdScript,
} from "../../../../../lib/printablePageSeo";
import {
  CATEGORY_ES_SLUG,
  bundledPrintableParams,
  categoryFromEsSlug,
  getCuratedRelatedPrintables,
  getPrintableSeoContent,
  getPublishedPrintable,
  getPublishedPrintables,
  getRelatedPrintables,
} from "../../../../../lib/publicPrintables";
import { galleryPageCount, loadPrintablePreviewGallery } from "../../../../../lib/printablePreviewGallery";
import { getStorybookStory } from "../../../../../lib/storybooks";
import { previewOrientationFromSrc } from "../../../../../lib/previewOrientation.server";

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
  const curatedRelated = await getCuratedRelatedPrintables(resource.slug);
  const curatedSlugs = new Set(curatedRelated.map((item) => item.slug));
  const previewViews = await loadPrintablePreviewGallery(resource, "es");
  const content = getPrintableSeoContent(resource, "es", {
    pageCount: galleryPageCount(previewViews),
    extraPageCount: previewViews.filter((view) => view.page > 1).length,
  });
  const jsonLd = buildPrintableDetailJsonLd("es", resource);
  const previewOrientation = await previewOrientationFromSrc(previewViews[0]?.src || "");

  return (
    <>
      <LcpImagePreload src={previewViews[0]?.src || ""} sizes="(max-width: 900px) 92vw, 540px" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <DiscoverView
        lang="es"
        resource={resource}
        related={related.filter((item) => !curatedSlugs.has(item.slug))}
        curatedRelated={curatedRelated}
        story={getStorybookStory(resource.slug)}
        content={content}
        previewViews={previewViews}
        previewOrientation={previewOrientation}
      />
    </>
  );
}

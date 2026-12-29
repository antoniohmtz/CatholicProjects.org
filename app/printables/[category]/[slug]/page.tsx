import { notFound } from "next/navigation";
import DiscoverView from "../../../../components/printables/DiscoverView";
import {
  buildPrintableDetailJsonLd,
  buildPrintableDetailMetadata,
  jsonLdScript,
} from "../../../../lib/printablePageSeo";
import {
  bundledPrintableParams,
  getCuratedRelatedPrintables,
  getPublishedPrintable,
  getPublishedPrintables,
  getRelatedPrintables,
  isResourceCategorySlug,
} from "../../../../lib/publicPrintables";
import { getPrintableSeoContent } from "../../../../lib/publicPrintables";
import { galleryPageCount, loadPrintablePreviewGallery } from "../../../../lib/printablePreviewGallery";
import { getStorybookStory } from "../../../../lib/storybooks";

export const revalidate = 60;

type Params = { category: string; slug: string };

export async function generateStaticParams() {
  const bundled = bundledPrintableParams().map((item) => ({
    category: item.category,
    slug: item.slug,
  }));
  try {
    const published = await getPublishedPrintables();
    const fromDb = published.map((item) => ({ category: item.category, slug: item.slug }));
    const seen = new Set<string>();
    return [...bundled, ...fromDb].filter((item) => {
      const key = `${item.category}/${item.slug}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  } catch {
    return bundled;
  }
}

export async function generateMetadata({ params }: { params: Params }) {
  if (!isResourceCategorySlug(params.category)) return {};
  const resource = await getPublishedPrintable(params.slug);
  if (!resource || resource.category !== params.category) return {};
  return buildPrintableDetailMetadata("en", resource);
}

export default async function PrintableDiscoverPage({ params }: { params: Params }) {
  if (!isResourceCategorySlug(params.category)) notFound();

  const resource = await getPublishedPrintable(params.slug);
  if (!resource || resource.category !== params.category) notFound();

  const related = await getRelatedPrintables(resource, 4);
  const curatedRelated = await getCuratedRelatedPrintables(resource.slug);
  const curatedSlugs = new Set(curatedRelated.map((item) => item.slug));
  const previewViews = await loadPrintablePreviewGallery(resource, "en");
  const content = getPrintableSeoContent(resource, "en", {
    pageCount: galleryPageCount(previewViews),
    extraPageCount: previewViews.filter((view) => view.page > 1).length,
  });
  const jsonLd = buildPrintableDetailJsonLd("en", resource);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <DiscoverView
        lang="en"
        resource={resource}
        related={related.filter((item) => !curatedSlugs.has(item.slug))}
        curatedRelated={curatedRelated}
        story={getStorybookStory(resource.slug)}
        content={content}
        previewViews={previewViews}
      />
    </>
  );
}

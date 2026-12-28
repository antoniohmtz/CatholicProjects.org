import { redirect } from "next/navigation";
import LandingPage from "./LandingPage";
import { getLandingPrintables, withLandingPreviewUrls } from "../lib/landingPrintables";
import { categoriesWithPrintables, getPublishedPrintables } from "../lib/publicPrintables";
import { availableLibraryNeeds } from "../lib/printableKind";
import { buildHomeJsonLd, homeMetadata, jsonLdScript } from "../lib/siteSeo";

export const revalidate = 60;
export const metadata = homeMetadata;

export default async function HomePage({
  searchParams,
}: {
  searchParams?: { category?: string; grade?: string };
}) {
  if (searchParams?.category || searchParams?.grade) {
    const params = new URLSearchParams();
    if (searchParams.category) params.set("category", searchParams.category);
    if (searchParams.grade) params.set("grade", searchParams.grade);
    redirect(`/resources?${params.toString()}`);
  }

  const [published, allPrintables] = await Promise.all([getLandingPrintables(6), getPublishedPrintables()]);
  const printables = published.slice(0, 6).map((item) => {
    const mapped = withLandingPreviewUrls(item);
    return {
      ...mapped,
      preview_en_color_path: mapped.preview_en_color_path,
      preview_en_bw_path: mapped.preview_en_bw_path,
      preview_es_color_path: mapped.preview_es_color_path,
      preview_es_bw_path: mapped.preview_es_bw_path,
    };
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildHomeJsonLd()) }} />
      <LandingPage
        printables={printables}
        lang="en"
        populatedCategories={categoriesWithPrintables(allPrintables)}
        availableNeeds={availableLibraryNeeds(allPrintables).map((need) => need.id)}
      />
    </>
  );
}

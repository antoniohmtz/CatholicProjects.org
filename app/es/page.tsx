import LandingPage from "../LandingPage";
import { getLandingPrintables, withLandingPreviewUrls } from "../../lib/landingPrintables";
import { categoriesWithPrintables, getPublishedPrintables } from "../../lib/publicPrintables";
import { availableLibraryNeeds } from "../../lib/printableKind";
import { buildHomeJsonLd, homeEsMetadata, jsonLdScript } from "../../lib/siteSeo";

export const revalidate = 60;
export const metadata = homeEsMetadata;

export default async function SpanishHomePage() {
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
        lang="es"
        populatedCategories={categoriesWithPrintables(allPrintables)}
        availableNeeds={availableLibraryNeeds(allPrintables).map((need) => need.id)}
      />
    </>
  );
}

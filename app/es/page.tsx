import LandingPage from "../LandingPage";
import LcpImagePreload from "../../components/LcpImagePreload";
import { getLandingCarouselPrintables, getLandingFeaturedWorksheet, getLandingPrintables, mapLandingPrintablePreviews } from "../../lib/landingPrintables";
import { categoriesWithPrintables, getPublishedPrintables } from "../../lib/publicPrintables";
import { availableLibraryNeeds } from "../../lib/printableKind";
import { buildHomeJsonLd, homeEsMetadata, jsonLdScript } from "../../lib/siteSeo";
import { upcomingSaints } from "../catholic-saint-stories/_lib/saintCalendar";
import { previewOrientationFromSrc } from "../../lib/previewOrientation.server";
import { featuredSaintCards } from "../../lib/featuredSaintCards";

export const revalidate = 60;
export const metadata = homeEsMetadata;

export default async function SpanishHomePage() {
  const [published, carousel, allPrintables, featuredWorksheet] = await Promise.all([
    getLandingPrintables(6),
    getLandingCarouselPrintables(),
    getPublishedPrintables(),
    getLandingFeaturedWorksheet(),
  ]);
  const printables = published.slice(0, 6).map(mapLandingPrintablePreviews);
  const carouselPrintables = carousel.map(mapLandingPrintablePreviews);
  const jonah = featuredWorksheet ? mapLandingPrintablePreviews(featuredWorksheet) : null;
  const lcpSrc =
    jonah?.preview_es_color_path ||
    carouselPrintables[0]?.preview_es_color_path ||
    printables[0]?.preview_es_color_path ||
    "";
  const heroOrientation = await previewOrientationFromSrc(lcpSrc);

  return (
    <>
      <LcpImagePreload src={lcpSrc} sizes="(max-width: 980px) 92vw, 540px" quality={85} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildHomeJsonLd("es")) }} />
      <LandingPage
        printables={printables}
        carouselPrintables={carouselPrintables}
        featuredWorksheet={jonah}
        lang="es"
        populatedCategories={categoriesWithPrintables(allPrintables)}
        availableNeeds={availableLibraryNeeds(allPrintables).map((need) => need.id)}
        featuredSaints={featuredSaintCards("es", upcomingSaints(3).map((saint) => saint.slug))}
        heroOrientation={heroOrientation}
      />
    </>
  );
}

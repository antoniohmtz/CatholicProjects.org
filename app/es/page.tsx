import LandingPage from "../LandingPage";
import { getLandingCarouselPrintables, getLandingPrintables, mapLandingPrintablePreviews } from "../../lib/landingPrintables";
import { categoriesWithPrintables, getPublishedPrintables } from "../../lib/publicPrintables";
import { availableLibraryNeeds } from "../../lib/printableKind";
import { buildHomeJsonLd, homeEsMetadata, jsonLdScript } from "../../lib/siteSeo";
import { upcomingSaints } from "../catholic-saint-stories/_lib/saintCalendar";

export const revalidate = 60;
export const metadata = homeEsMetadata;

export default async function SpanishHomePage() {
  const [published, carousel, allPrintables] = await Promise.all([
    getLandingPrintables(6),
    getLandingCarouselPrintables(),
    getPublishedPrintables(),
  ]);
  const printables = published.slice(0, 6).map(mapLandingPrintablePreviews);
  const carouselPrintables = carousel.map(mapLandingPrintablePreviews);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildHomeJsonLd("es")) }} />
      <LandingPage
        printables={printables}
        carouselPrintables={carouselPrintables}
        lang="es"
        populatedCategories={categoriesWithPrintables(allPrintables)}
        availableNeeds={availableLibraryNeeds(allPrintables).map((need) => need.id)}
        featuredSaintSlugs={upcomingSaints(3).map((saint) => saint.slug)}
      />
    </>
  );
}

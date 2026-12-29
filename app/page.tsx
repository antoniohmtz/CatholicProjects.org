import { redirect } from "next/navigation";
import LandingPage from "./LandingPage";
import { getLandingCarouselPrintables, getLandingPrintables, mapLandingPrintablePreviews } from "../lib/landingPrintables";
import { categoriesWithPrintables, getPublishedPrintables } from "../lib/publicPrintables";
import { availableLibraryNeeds } from "../lib/printableKind";
import { buildHomeJsonLd, homeMetadata, jsonLdScript } from "../lib/siteSeo";
import { upcomingSaints } from "./catholic-saint-stories/_lib/saintCalendar";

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
    redirect(`/printables?${params.toString()}`);
  }

  const [published, carousel, allPrintables] = await Promise.all([
    getLandingPrintables(6),
    getLandingCarouselPrintables(),
    getPublishedPrintables(),
  ]);
  const printables = published.slice(0, 6).map(mapLandingPrintablePreviews);
  const carouselPrintables = carousel.map(mapLandingPrintablePreviews);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildHomeJsonLd()) }} />
      <LandingPage
        printables={printables}
        carouselPrintables={carouselPrintables}
        lang="en"
        populatedCategories={categoriesWithPrintables(allPrintables)}
        availableNeeds={availableLibraryNeeds(allPrintables).map((need) => need.id)}
        featuredSaintSlugs={upcomingSaints(3).map((saint) => saint.slug)}
      />
    </>
  );
}

import { redirect } from "next/navigation";
import LandingPage from "./LandingPage";
import LcpImagePreload from "../components/LcpImagePreload";
import { getLandingCarouselPrintables, getLandingPrintables, mapLandingPrintablePreviews } from "../lib/landingPrintables";
import { categoriesWithPrintables, getPublishedPrintables } from "../lib/publicPrintables";
import { availableLibraryNeeds } from "../lib/printableKind";
import { buildHomeJsonLd, homeMetadata, jsonLdScript } from "../lib/siteSeo";
import { upcomingSaints } from "./catholic-saint-stories/_lib/saintCalendar";
import { previewOrientationFromSrc } from "../lib/previewOrientation.server";
import { featuredSaintCards } from "../lib/featuredSaintCards";
import { isLandingFeaturedWorksheet } from "../lib/landingFeaturedWorksheet";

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
  const printables = published.map(mapLandingPrintablePreviews);
  const carouselPrintables = carousel.map(mapLandingPrintablePreviews);
  const jonah = printables.find((item) => item.featured || isLandingFeaturedWorksheet(item.slug));
  const lcpSrc =
    jonah?.preview_en_color_path ||
    carouselPrintables[0]?.preview_en_color_path ||
    printables[0]?.preview_en_color_path ||
    "";
  const heroOrientation = await previewOrientationFromSrc(lcpSrc);

  return (
    <>
      <LcpImagePreload src={lcpSrc} sizes="(max-width: 980px) 92vw, 540px" quality={85} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildHomeJsonLd()) }} />
      <LandingPage
        printables={printables}
        carouselPrintables={carouselPrintables}
        lang="en"
        populatedCategories={categoriesWithPrintables(allPrintables)}
        availableNeeds={availableLibraryNeeds(allPrintables).map((need) => need.id)}
        featuredSaints={featuredSaintCards("en", upcomingSaints(3).map((saint) => saint.slug))}
        heroOrientation={heroOrientation}
      />
    </>
  );
}

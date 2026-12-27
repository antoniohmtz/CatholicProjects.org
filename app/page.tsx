import { redirect } from "next/navigation";
import LandingPage from "./LandingPage";
import { getLandingPrintables } from "../lib/landingPrintables";
import { getWeekInTheChurch } from "../lib/liturgicalCalendar";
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

  const week = getWeekInTheChurch(new Date());
  const printables = await getLandingPrintables(3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildHomeJsonLd()) }} />
      <LandingPage week={week} printables={printables} />
    </>
  );
}

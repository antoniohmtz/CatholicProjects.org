import type { Metadata } from "next";
import SaintStoriesPage from "../_components/SaintStoriesPage";
import { SaintStoryIndex } from "../_components/SaintStoryIndex";
import { buildSaintIndexJsonLd, buildSaintIndexMetadata } from "../_lib/saintSeo";

export const metadata: Metadata = buildSaintIndexMetadata("en");
export const revalidate = 86400;

export default function Page({ searchParams }: { searchParams?: { month?: string; q?: string } }) {
  const month = Number(searchParams?.month);
  const selected = Number.isInteger(month) && month >= 1 && month <= 12 ? month : undefined;
  const query = typeof searchParams?.q === "string" ? searchParams.q : "";
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSaintIndexJsonLd("en")) }} />
      <SaintStoriesPage lang="en" index={<SaintStoryIndex lang="en" month={selected} query={query} />} />
    </>
  );
}

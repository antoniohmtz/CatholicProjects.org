import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SaintStoryPage } from "../../_components/SaintPages";
import { getSaint, SAINTS } from "../../_lib/saints";
import { buildSaintJsonLd, buildSaintMetadata } from "../../_lib/saintSeo";

export const revalidate = 60;

export function generateStaticParams() {
  return SAINTS.map((saint) => ({ slug: saint.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const saint = getSaint(params.slug);
  if (!saint) return {};
  return buildSaintMetadata("en", saint);
}

export default async function Page({ params }: { params: { slug: string } }) {
  const saint = getSaint(params.slug);
  if (!saint) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSaintJsonLd("en", saint)) }} />
      <SaintStoryPage lang="en" saint={saint} />
    </>
  );
}

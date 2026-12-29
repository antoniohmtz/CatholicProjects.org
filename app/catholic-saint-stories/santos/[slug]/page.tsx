import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SaintStoryPage } from "../../_components/SaintPages";
import { SAINTS, saintSlug } from "../../_lib/saints";
import { loadSaint } from "../../_lib/saintStoryLoader";
import { SAINT_TEMPLATE_DEMO } from "../../_lib/saintTemplateDemo";
import { buildSaintJsonLd, buildSaintMetadata } from "../../_lib/saintSeo";

export const revalidate = 60;
export const dynamicParams = true;

export function generateStaticParams() {
  const params = SAINTS.map((saint) => ({ slug: saintSlug(saint, "es") }));
  if (SAINT_TEMPLATE_DEMO) params.push({ slug: "demo-plantilla" });
  return params;
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const saint = loadSaint(params.slug);
  if (!saint) return {};
  return buildSaintMetadata("es", saint);
}

export default async function Page({ params }: { params: { slug: string } }) {
  const saint = loadSaint(params.slug);
  if (!saint) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSaintJsonLd("es", saint)) }} />
      <SaintStoryPage lang="es" saint={saint} />
    </>
  );
}

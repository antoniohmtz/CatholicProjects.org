import type { Metadata } from "next";
import SaintStoriesPage from "../_components/SaintStoriesPage";
import { buildSaintIndexJsonLd, buildSaintIndexMetadata } from "../_lib/saintSeo";

export const metadata: Metadata = buildSaintIndexMetadata("es");
export const revalidate = 86400;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSaintIndexJsonLd("es")) }} />
      <SaintStoriesPage lang="es" />
    </>
  );
}

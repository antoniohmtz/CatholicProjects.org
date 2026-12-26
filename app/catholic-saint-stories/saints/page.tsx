import type { Metadata } from "next";
import { SaintIndexPage } from "../_components/SaintPages";
import { buildSaintIndexJsonLd, buildSaintIndexMetadata } from "../_lib/saintSeo";

export const metadata: Metadata = buildSaintIndexMetadata("en");
export const revalidate = 86400;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSaintIndexJsonLd("en")) }} />
      <SaintIndexPage lang="en" />
    </>
  );
}

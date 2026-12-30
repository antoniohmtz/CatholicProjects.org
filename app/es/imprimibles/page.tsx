import { PrintablesHubView } from "../../../components/printables/HubView";
import LcpImagePreload from "../../../components/LcpImagePreload";
import { printablePreviewUrls } from "../../../lib/publicPrintables";
import {
  buildPrintablesHubJsonLd,
  buildPrintablesHubMetadata,
  jsonLdScript,
} from "../../../lib/printablePageSeo";
import { categoriesWithPrintables, getPublishedPrintables } from "../../../lib/publicPrintables";
import { previewOrientationFromSrc } from "../../../lib/previewOrientation.server";

export const revalidate = 60;

export const metadata = buildPrintablesHubMetadata("es");

export default async function EsPrintablesHubPage({
  searchParams,
}: {
  searchParams?: { need?: string };
}) {
  const printables = await getPublishedPrintables();
  const populatedCategories = categoriesWithPrintables(printables);
  const jsonLd = buildPrintablesHubJsonLd("es", printables);
  const lcpSrc = printables[0] ? printablePreviewUrls(printables[0], "es").color : "";
  const lcpOrientation = await previewOrientationFromSrc(lcpSrc);

  return (
    <>
      <LcpImagePreload src={lcpSrc} sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 400px" quality={85} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PrintablesHubView
        lang="es"
        printables={printables}
        populatedCategories={populatedCategories}
        need={searchParams?.need}
        lcpOrientation={lcpOrientation}
      />
    </>
  );
}

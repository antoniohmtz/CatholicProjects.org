import { PrintablesHubView } from "../../../components/printables/HubView";
import {
  buildPrintablesHubJsonLd,
  buildPrintablesHubMetadata,
  jsonLdScript,
} from "../../../lib/printablePageSeo";
import { categoriesWithPrintables, getPublishedPrintables } from "../../../lib/publicPrintables";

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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PrintablesHubView
        lang="es"
        printables={printables}
        populatedCategories={populatedCategories}
        need={searchParams?.need}
      />
    </>
  );
}

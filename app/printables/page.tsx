import { PrintablesHubView } from "../../components/printables/HubView";
import {
  buildPrintablesHubJsonLd,
  buildPrintablesHubMetadata,
  jsonLdScript,
} from "../../lib/printablePageSeo";
import { categoriesWithPrintables, getPublishedPrintables } from "../../lib/publicPrintables";

export const revalidate = 60;

export const metadata = buildPrintablesHubMetadata("en");

export default async function PrintablesHubPage() {
  const printables = await getPublishedPrintables();
  const populatedCategories = categoriesWithPrintables(printables);
  const jsonLd = buildPrintablesHubJsonLd("en", printables);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <PrintablesHubView lang="en" printables={printables} populatedCategories={populatedCategories} />
    </>
  );
}

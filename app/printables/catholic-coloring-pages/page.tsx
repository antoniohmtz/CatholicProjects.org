import { ColoringCollectionView } from "../../../components/printables/ColoringCollectionView";
import LcpImagePreload from "../../../components/LcpImagePreload";
import { coloringPrintables } from "../../../lib/coloringCollection";
import {
  buildColoringCollectionJsonLd,
  buildColoringCollectionMetadata,
} from "../../../lib/coloringCollectionSeo";
import { jsonLdScript } from "../../../lib/printablePageSeo";
import { getPublishedPrintables, printablePreviewUrls } from "../../../lib/publicPrintables";
import { previewOrientationFromSrc } from "../../../lib/previewOrientation.server";

export const revalidate = 60;

export const metadata = buildColoringCollectionMetadata("en");

export default async function CatholicColoringPagesPage() {
  const printables = await getPublishedPrintables();
  const coloring = coloringPrintables(printables);
  const jsonLd = buildColoringCollectionJsonLd("en", printables);
  const lcpSrc = coloring[0] ? printablePreviewUrls(coloring[0], "en").color : "";
  const lcpOrientation = await previewOrientationFromSrc(lcpSrc);

  return (
    <>
      <LcpImagePreload src={lcpSrc} sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 400px" quality={85} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <ColoringCollectionView lang="en" printables={printables} lcpOrientation={lcpOrientation} />
    </>
  );
}

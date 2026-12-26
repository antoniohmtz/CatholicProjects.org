import AugustinePrintable from "./AugustinePrintable";
import { augustineMetadata, buildAugustineJsonLd, jsonLdScript } from "../../../lib/siteSeo";

export const metadata = augustineMetadata;

export default function AugustinePrintablePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildAugustineJsonLd()) }} />
      <AugustinePrintable />
    </>
  );
}

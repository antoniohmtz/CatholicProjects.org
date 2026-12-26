import AugustinePrintable from "./AugustinePrintable";
import PortalGate from "../../../components/PortalGate";
import { augustineMetadata, buildAugustineJsonLd, jsonLdScript } from "../../../lib/siteSeo";

export const metadata = augustineMetadata;

export default function AugustinePrintablePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildAugustineJsonLd()) }} />
      <PortalGate>
        <AugustinePrintable />
      </PortalGate>
    </>
  );
}

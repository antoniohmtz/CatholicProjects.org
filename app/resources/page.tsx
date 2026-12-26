import ResourcesHub from "./ResourcesHub";
import PortalGate from "../../components/PortalGate";
import { getCatechistSpotlight } from "../../lib/catechistSpotlight";
import { buildResourcesJsonLd, jsonLdScript, resourcesMetadata } from "../../lib/siteSeo";

export const revalidate = 1800;
export const metadata = resourcesMetadata;

export default function ResourcesPage() {
  const spotlight = getCatechistSpotlight(new Date());
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(buildResourcesJsonLd()) }} />
      <PortalGate>
        <ResourcesHub spotlight={spotlight} />
      </PortalGate>
    </>
  );
}

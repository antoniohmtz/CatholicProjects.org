import WorksheetPrintable from "../../../components/WorksheetPrintable";
import PortalGate from "../../../components/PortalGate";
import { worksheetBySlug } from "../../../lib/worksheetPrintables";

const sheet = worksheetBySlug("our-lady-of-guadalupe-worksheet")!;

export const metadata = {
  title: { absolute: "Our Lady of Guadalupe Classroom Sheet | Catholic Projects" },
  description:
    "Free printable Our Lady of Guadalupe classroom sheet for volunteer catechists and the home. Color the tilma and roses, and pray for the Americas. No login required.",
};

export default function GuadalupeWorksheetPage() {
  return (
    <PortalGate>
      <WorksheetPrintable sheet={sheet} />
    </PortalGate>
  );
}

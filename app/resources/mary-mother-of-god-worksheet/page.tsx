import WorksheetPrintable from "../../../components/WorksheetPrintable";
import PortalGate from "../../../components/PortalGate";
import { worksheetBySlug } from "../../../lib/worksheetPrintables";

const sheet = worksheetBySlug("mary-mother-of-god-worksheet")!;

export const metadata = {
  title: "Mary, Mother of God Classroom Sheet | CatholicProjects.org",
  description:
    "Free printable Mary, Mother of God classroom sheet for volunteer catechists and the home. Color, read Luke 2:16-21, and pray one Hail Mary. No login required.",
};

export default function MaryMotherOfGodWorksheetPage() {
  return (
    <PortalGate>
      <WorksheetPrintable sheet={sheet} />
    </PortalGate>
  );
}

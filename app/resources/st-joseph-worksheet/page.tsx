import WorksheetPrintable from "../../../components/WorksheetPrintable";
import PortalGate from "../../../components/PortalGate";
import { worksheetBySlug } from "../../../lib/worksheetPrintables";

const sheet = worksheetBySlug("st-joseph-worksheet")!;

export const metadata = {
  title: "Saint Joseph Classroom Sheet | CatholicProjects.org",
  description:
    "Free printable Saint Joseph classroom sheet for volunteer catechists and the home. Color, read Matthew 1:18-25, and pray for your family. No login required.",
};

export default function SaintJosephWorksheetPage() {
  return (
    <PortalGate>
      <WorksheetPrintable sheet={sheet} />
    </PortalGate>
  );
}

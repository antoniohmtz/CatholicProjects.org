import WorksheetPrintable from "../../../components/WorksheetPrintable";
import { worksheetBySlug } from "../../../lib/worksheetPrintables";

const sheet = worksheetBySlug("st-joseph-worksheet")!;

export const metadata = {
  title: "Saint Joseph Classroom Sheet | CatholicProjects.org",
  description:
    "Free printable Saint Joseph classroom sheet for parish CCD, Faith Formation, and the home. Color, read Matthew 1:18-25, and pray for your family. No login required.",
};

export default function SaintJosephWorksheetPage() {
  return <WorksheetPrintable sheet={sheet} />;
}

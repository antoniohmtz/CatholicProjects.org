import WorksheetPrintable from "../../../components/WorksheetPrintable";
import { worksheetBySlug } from "../../../lib/worksheetPrintables";

const sheet = worksheetBySlug("our-lady-of-guadalupe-worksheet")!;

export const metadata = {
  title: "Our Lady of Guadalupe Classroom Sheet | CatholicProjects.org",
  description:
    "Free printable Our Lady of Guadalupe classroom sheet for parish CCD, Faith Formation, and the home. Color the tilma and roses, and pray for the Americas. No login required.",
};

export default function GuadalupeWorksheetPage() {
  return <WorksheetPrintable sheet={sheet} />;
}

import PortalGate from "../../components/PortalGate";
import PortalWelcome from "./PortalWelcome";

export const metadata = {
  title: "Welcome | CatholicProjects.org",
  description:
    "Welcome to CatholicProjects.org. A free bilingual Religious Education library for catechists, parish leaders, and Catholic families is getting ready to launch.",
  robots: { index: false, follow: false },
};

export default function PortalWelcomePage() {
  return (
    <PortalGate>
      <PortalWelcome />
    </PortalGate>
  );
}

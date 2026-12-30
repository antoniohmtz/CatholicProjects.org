import PortalGate from "../../components/PortalGate";
import PortalWelcome from "./PortalWelcome";

export const metadata = {
  title: { absolute: "Library | Catholic Projects" },
  description:
    "The free bilingual Catholic printable library for catechists, parish leaders, and families. Download Catholic Prayers and other sheets in English or Español.",
  robots: { index: false, follow: false },
};

export default function PortalWelcomePage() {
  return (
    <PortalGate>
      <PortalWelcome />
    </PortalGate>
  );
}

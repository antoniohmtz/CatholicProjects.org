import PortalGate from "../../../components/PortalGate";
import PortalOnboarding from "./PortalOnboarding";

export const metadata = {
  title: { absolute: "Welcome Setup | Catholic Projects" },
  description:
    "Share a few quiet details so CatholicProjects.org can prepare free bilingual Religious Education pages for catechists, parish leaders, and families.",
  robots: { index: false, follow: false },
};

export default function PortalOnboardingPage() {
  return (
    <PortalGate>
      <PortalOnboarding />
    </PortalGate>
  );
}

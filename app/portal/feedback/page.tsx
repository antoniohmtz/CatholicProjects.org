import PortalGate from "../../../components/PortalGate";
import PortalFeedback from "./PortalFeedback";

export const metadata = {
  title: { absolute: "Contact / Feedback | Catholic Projects" },
  description:
    "Send a resource request, suggestion, or question to CatholicProjects.org. Founding members help shape the free bilingual Religious Education library.",
  robots: { index: false, follow: false },
};

export default function PortalFeedbackPage() {
  return (
    <PortalGate>
      <PortalFeedback />
    </PortalGate>
  );
}

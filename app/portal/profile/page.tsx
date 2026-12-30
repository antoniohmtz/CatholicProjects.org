import PortalGate from "../../../components/PortalGate";
import PortalProfile from "./PortalProfile";

export const metadata = {
  title: { absolute: "Edit Profile | Catholic Projects" },
  description:
    "Update your CatholicProjects.org profile so we can prepare free bilingual Religious Education pages for catechists, parish leaders, and families.",
  robots: { index: false, follow: false },
};

export default function PortalProfilePage() {
  return (
    <PortalGate>
      <PortalProfile />
    </PortalGate>
  );
}

import PortalLogin from "./PortalLogin";

export const metadata = {
  title: "Founding Member Sign In | CatholicProjects.org",
  description:
    "Wave 1 of the free Catholic printable library is launching soon. Create a free account to become a Founding Member and get notified first.",
  robots: { index: false, follow: false },
};

export default function PortalLoginPage() {
  return <PortalLogin />;
}

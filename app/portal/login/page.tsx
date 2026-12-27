import PortalLogin from "./PortalLogin";

export const metadata = {
  title: "Member Sign In | CatholicProjects.org",
  description:
    "Sign in to the free Catholic printable library. Catholic Prayers and other bilingual sheets are ready for catechists, parish leaders, and families.",
  robots: { index: false, follow: false },
};

export default function PortalLoginPage() {
  return <PortalLogin />;
}

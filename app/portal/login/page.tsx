import PortalLogin from "./PortalLogin";

export const metadata = {
  title: "Sign In | CatholicProjects.org",
  description:
    "Sign in to CatholicProjects.org for free bilingual Religious Education pages for catechists, parish leaders, and families.",
  robots: { index: false, follow: false },
};

export default function PortalLoginPage() {
  return <PortalLogin />;
}

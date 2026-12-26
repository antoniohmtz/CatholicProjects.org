import PortalLogin from "./PortalLogin";

export const metadata = {
  title: "Parish Portal Sign In | CatholicProjects.org",
  description:
    "Sign in to the free CatholicProjects.org Parish Portal for Religious Education printables for catechists, parish leaders, and families.",
  robots: { index: false, follow: false },
};

export default function PortalLoginPage() {
  return <PortalLogin />;
}

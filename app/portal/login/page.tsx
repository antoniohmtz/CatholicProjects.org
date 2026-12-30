import PortalLogin from "./PortalLogin";

export const metadata = {
  title: { absolute: "Sign in | Catholic Projects" },
  description:
    "Sign in or create a free account for Catholic printables for catechists, parishes, and families.",
  robots: { index: false, follow: false },
};

export default function PortalLoginPage() {
  return <PortalLogin />;
}

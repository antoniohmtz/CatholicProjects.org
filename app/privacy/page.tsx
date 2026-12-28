import type { Metadata } from "next";
import PrivacyPage from "../../components/PrivacyPage";

export const metadata: Metadata = {
  title: { absolute: "Privacy | CatholicProjects.org" },
  description: "CatholicProjects.org is a free Catholic resource site. We only collect what is needed to run the free library.",
  alternates: {
    canonical: "/privacy",
    languages: { en: "/privacy", es: "/es/privacidad", "x-default": "/privacy" },
  },
};

export default function PrivacyRoute() {
  return <PrivacyPage lang="en" />;
}

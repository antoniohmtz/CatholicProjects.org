import type { Metadata } from "next";
import PrivacyPage from "../../../components/PrivacyPage";

export const metadata: Metadata = {
  title: { absolute: "Privacidad | CatholicProjects.org" },
  description: "CatholicProjects.org es un sitio gratuito de recursos católicos. Solo guardamos lo necesario para mantener la biblioteca gratuita.",
  alternates: {
    canonical: "/es/privacidad",
    languages: { en: "/privacy", es: "/es/privacidad", "x-default": "/privacy" },
  },
};

export default function PrivacidadRoute() {
  return <PrivacyPage lang="es" />;
}

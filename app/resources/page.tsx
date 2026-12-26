import type { Metadata } from "next";
import ResourcesHub from "./ResourcesHub";
import { getCatechistSpotlight } from "../../lib/catechistSpotlight";

const SITE = "https://catholicprojects.org";

export const revalidate = 1800;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Catechist & Parish Hub | CatholicProjects.org",
  description:
    "Free print-and-go sheets for parish catechists, DREs, parishioners, and Catholic families. Holy Mass, First Reconciliation, First Holy Communion, saints, and the liturgical year. Always free. No account needed.",
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    siteName: "CatholicProjects.org",
    url: "/resources",
    title: "Catechist & Parish Hub | CatholicProjects.org",
    description:
      "Free bilingual sheets for parish catechists, parishioners, Catholic families, and Catholic schools. Always free to print. No login.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Catechist & Parish Hub | CatholicProjects.org",
    description:
      "Free bilingual sheets for parish catechists, parishioners, Catholic families, and Catholic schools. Always free to print. No login.",
  },
  robots: { index: true, follow: true },
};

export default function ResourcesPage() {
  const spotlight = getCatechistSpotlight(new Date());
  return <ResourcesHub spotlight={spotlight} />;
}

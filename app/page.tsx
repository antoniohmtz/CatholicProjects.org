import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LandingPage from "./LandingPage";
import { getWeekInTheChurch } from "../lib/liturgicalCalendar";

export const revalidate = 1800;

const SITE = "https://catholicprojects.org";
const TITLE = "CatholicProjects.org — Faithful Catholic Resources for Every Parish & Home";
const DESCRIPTION =
  "Free print-and-go Catholic worksheets for catechists and families, plus short cinematic saint stories in English and Spanish. Always free to print. No account needed.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  applicationName: "CatholicProjects.org",
  authors: [{ name: "CatholicProjects", url: SITE }],
  creator: "CatholicProjects",
  publisher: "CatholicProjects",
  category: "religion",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "CatholicProjects.org",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "CatholicProjects",
      url: SITE,
      logo: { "@type": "ImageObject", url: `${SITE}/brand/catholicprojects-logo.png` },
      email: "team@catholicprojects.org",
      description: DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "CatholicProjects.org",
      url: SITE,
      publisher: { "@id": `${SITE}/#organization` },
      description: DESCRIPTION,
      inLanguage: ["en", "es"],
    },
  ],
};

export default function HomePage({
  searchParams,
}: {
  searchParams?: { category?: string; grade?: string };
}) {
  if (searchParams?.category || searchParams?.grade) {
    const params = new URLSearchParams();
    if (searchParams.category) params.set("category", searchParams.category);
    if (searchParams.grade) params.set("grade", searchParams.grade);
    redirect(`/resources?${params.toString()}`);
  }

  const week = getWeekInTheChurch(new Date());

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingPage week={week} />
    </>
  );
}

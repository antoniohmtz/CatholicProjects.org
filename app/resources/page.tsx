import type { Metadata } from "next";
import HomeClient from "../HomeClient";

const SITE = "https://catholicprojects.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Free Catholic Worksheets & Activities | CatholicProjects.org",
  description:
    "Free, source-linked Catholic worksheets, coloring pages, crafts, and activities by topic and grade — for parents, parishes, catechists, educators, and students.",
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    siteName: "CatholicProjects.org",
    url: "/resources",
    title: "Free Catholic Worksheets & Activities | CatholicProjects.org",
    description:
      "Print-ready Catholic worksheets, coloring pages, crafts, and activities for catechists, teachers, and families.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Catholic Worksheets & Activities | CatholicProjects.org",
    description:
      "Print-ready Catholic worksheets, coloring pages, crafts, and activities for catechists, teachers, and families.",
  },
  robots: { index: true, follow: true },
};

export default function ResourcesPage() {
  return <HomeClient />;
}

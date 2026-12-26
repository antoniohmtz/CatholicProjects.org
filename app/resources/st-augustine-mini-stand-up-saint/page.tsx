import type { Metadata } from "next";
import AugustinePrintable from "./AugustinePrintable";

const SITE = "https://catholicprojects.org";
const TITLE = "St. Augustine Mini Stand-Up Saint | CatholicProjects.org";
const DESCRIPTION =
  "Print, color, cut, and stand a mini St. Augustine for parish Faith Formation or the home. Includes a 30-second Catechist’s Companion. Always free. No account needed.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/resources/st-augustine-mini-stand-up-saint" },
  openGraph: {
    type: "website",
    siteName: "CatholicProjects.org",
    url: "/resources/st-augustine-mini-stand-up-saint",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function AugustinePrintablePage() {
  return <AugustinePrintable />;
}

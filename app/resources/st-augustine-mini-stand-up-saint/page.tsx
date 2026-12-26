import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const SITE = "https://catholicprojects.org";
const TITLE = "St. Augustine Mini Stand-Up Saint | CatholicProjects.org";
const DESCRIPTION =
  "Print, color, cut, and stand a mini St. Augustine for the parish classroom or the home. Always free. No account needed.";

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
  return (
    <main
      style={{
        minHeight: "100svh",
        margin: 0,
        padding: "28px 16px 48px",
        background: "#f5efe3",
        color: "#2a241c",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <p style={{ margin: "0 0 8px", letterSpacing: "0.12em", textTransform: "uppercase", fontSize: 12, color: "#9d7728", fontFamily: "system-ui, sans-serif", fontWeight: 700 }}>
          Parish printable
        </p>
        <h1 style={{ margin: "0 0 10px", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 600 }}>
          St. Augustine Mini Stand-Up Saint
        </h1>
        <p style={{ margin: "0 0 18px", lineHeight: 1.6, color: "#6b5e50", fontFamily: "system-ui, sans-serif" }}>
          Color, cut, fold, and stand. Always free to print for your parish classroom and home. No account needed.
        </p>
        <p style={{ margin: "0 0 22px", fontFamily: "system-ui, sans-serif", fontSize: 14 }}>
          Grade K–2 · About 20 minutes · Confessions, Book I · Catechism of the Catholic Church, 27
        </p>
        <div
          style={{
            background: "#fff",
            border: "1px dashed #8a7b6c",
            padding: 12,
            boxShadow: "0 18px 40px -28px rgba(42,36,28,.45)",
          }}
        >
          <Image
            src="/resources/st-augustine-mini-stand-up-saint.png"
            alt="St. Augustine Mini Stand-Up Saint printable sheet"
            width={900}
            height={1160}
            priority
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
        <p style={{ margin: "22px 0 0", display: "flex", gap: 16, flexWrap: "wrap", fontFamily: "system-ui, sans-serif" }}>
          <a
            href="/resources/st-augustine-mini-stand-up-saint.png"
            style={{ color: "#9d7728", fontWeight: 700 }}
          >
            Open the printable file
          </a>
          <Link href="/resources?category=saints" style={{ color: "#9d7728", fontWeight: 700 }}>
            More saint pages
          </Link>
          <Link href="/" style={{ color: "#9d7728", fontWeight: 700 }}>
            Back to CatholicProjects.org
          </Link>
        </p>
        <p style={{ margin: "28px 0 0", color: "#6b5e50", fontStyle: "italic" }}>St. Augustine, pray for us.</p>
      </div>
    </main>
  );
}

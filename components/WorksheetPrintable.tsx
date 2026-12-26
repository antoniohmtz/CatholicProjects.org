"use client";

import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import SiteNav from "./SiteNav";
import PrintableUseFooter from "./PrintableUseFooter";
import { logPrintableDownload } from "../lib/logPrintableDownload";
import { useSiteLang } from "../lib/useSiteLang";
import type { WorksheetPrintable as WorksheetPrintableData } from "../lib/worksheetPrintables";
import styles from "../app/resources/st-augustine-mini-stand-up-saint/printable.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--pr-serif",
});
const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--pr-sans",
});

const COPY = {
  en: {
    kicker: "Parish printable",
    print: "Print Student Sheet",
    open: "Open the printable file",
    back: "Back to the parish hub",
  },
  es: {
    kicker: "Hoja parroquial para imprimir",
    print: "Imprimir la hoja del alumno",
    open: "Abrir el archivo para imprimir",
    back: "Volver al espacio parroquial",
  },
} as const;

export default function WorksheetPrintable({ sheet }: { sheet: WorksheetPrintableData }) {
  const lang = useSiteLang();
  const t = COPY[lang];

  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <div className={styles.chrome}>
        <SiteNav variant="site" />
      </div>
      <main className={styles.wrap}>
        <p className={styles.kicker}>{t.kicker}</p>
        <h1>{sheet.title[lang]}</h1>
        <p className={styles.lede}>{sheet.lede[lang]}</p>
        <p className={styles.meta}>{sheet.meta[lang]}</p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.goldBtn}
            onClick={() => {
              void logPrintableDownload({ slug: sheet.slug, title: sheet.title[lang], action: "print", lang });
              window.print();
            }}
          >
            {t.print}
          </button>
          <a
            className={styles.quietBtn}
            href={sheet.image}
            onClick={() => {
              void logPrintableDownload({ slug: sheet.slug, title: sheet.title[lang], action: "download", lang });
            }}
          >
            {t.open}
          </a>
        </div>
        <div className={`${styles.sheet} ${styles.sheetSolo}`}>
          <Image
            src={sheet.image}
            alt={sheet.alt[lang]}
            width={sheet.width}
            height={sheet.height}
            priority
          />
        </div>
        <p className={styles.back}>
          <Link href="/resources">{t.back}</Link>
          {" · "}
          {sheet.prayer[lang]}
        </p>
        <PrintableUseFooter />
      </main>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import SiteNav from "../../../components/SiteNav";
import CatechistCompanion from "../../../components/CatechistCompanion";
import PrintableUseFooter from "../../../components/PrintableUseFooter";
import { AUGUSTINE_COMPANION } from "../../../lib/catechistCompanion";
import { logPrintableDownload } from "../../../lib/logPrintableDownload";
import { useSiteLang } from "../../../lib/useSiteLang";
import styles from "./printable.module.css";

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
    title: "St. Augustine Mini Stand-Up Saint",
    lede: "Color, cut, fold, and stand. Always free to print for parish catechists, parishioners, and the home.",
    meta: "Grades 1–5 · 15–20 minutes · Sacred Scripture and the Catechism, 27",
    print: "Print Student Sheet",
    open: "Open the printable file",
    back: "Back to the parish hub",
    prayer: "Saint Augustine, pray for us.",
  },
  es: {
    kicker: "Hoja parroquial para imprimir",
    title: "San Agustín, santo miniatura para armar",
    lede: "Colorea, recorta, dobla y ponlo de pie. Siempre gratis para imprimir, para catequistas, feligreses y el hogar.",
    meta: "Grados 1–5 · 15–20 minutos · Sagrada Escritura y el Catecismo, 27",
    print: "Imprimir la hoja del alumno",
    open: "Abrir el archivo para imprimir",
    back: "Volver al espacio parroquial",
    prayer: "San Agustín, ruega por nosotros.",
  },
} as const;

export default function AugustinePrintable() {
  const lang = useSiteLang();
  const t = COPY[lang];

  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <div className={styles.chrome}>
        <SiteNav variant="site" />
      </div>
      <main className={styles.wrap}>
        <p className={styles.kicker}>{t.kicker}</p>
        <h1>{t.title}</h1>
        <p className={styles.lede}>{t.lede}</p>
        <p className={styles.meta}>{t.meta}</p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.goldBtn}
            onClick={() => {
              void logPrintableDownload({
                slug: "st-augustine-mini-stand-up-saint",
                title: t.title,
                action: "print",
                lang,
              });
              window.print();
            }}
          >
            {t.print}
          </button>
          <a
            className={styles.quietBtn}
            href="/resources/st-augustine-mini-stand-up-saint.png"
            onClick={() => {
              void logPrintableDownload({
                slug: "st-augustine-mini-stand-up-saint",
                title: t.title,
                action: "download",
                lang,
              });
            }}
          >
            {t.open}
          </a>
        </div>
        <div className={styles.layout}>
          <div className={styles.sheet}>
            <Image
              src="/resources/st-augustine-mini-stand-up-saint.png"
              alt={
                lang === "es"
                  ? "Hoja para imprimir: San Agustín, santo miniatura para armar"
                  : "St. Augustine Mini Stand-Up Saint printable sheet"
              }
              width={900}
              height={1160}
              priority
            />
          </div>
          <CatechistCompanion data={AUGUSTINE_COMPANION} />
        </div>
        <p className={styles.back}>
          <Link href="/resources">{t.back}</Link>
          {" · "}
          {t.prayer}
        </p>
        <PrintableUseFooter />
      </main>
    </div>
  );
}

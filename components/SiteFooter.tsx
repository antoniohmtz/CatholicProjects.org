"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isSpanishPath, languageSwitchHref } from "../lib/languageRoutes";
import { printableCategoryPath, printableHubPath } from "../lib/publicPrintables";
import type { Lang } from "../lib/useSiteLang";
import styles from "./siteFooter.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";
const LANG_KEY = "cp-lang";

const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61592672761916" },
  { name: "Instagram", href: "https://www.instagram.com/catholicsaintstories/" },
  { name: "YouTube", href: "https://www.youtube.com/@catholicsaintstories2" },
  { name: "TikTok", href: "https://www.tiktok.com/@catholicsaintstories2" },
] as const;

const COPY = {
  en: {
    mission:
      "Fresh, free pages across subjects for catechists and parish leaders, and saint stories that point young people back to the parish.",
    printables: "Printables",
    allPrintables: "All printables",
    prayers: "Catholic Prayers",
    mass: "The Mass",
    sacraments: "The Sacraments",
    saints: "Lives of the Saints",
    year: "The Liturgical Year",
    stories: "Saint Stories",
    storiesHome: "Catholic Saint Stories",
    santos: "Historias de santos",
    supportParish: "Support & Parish",
    support: "Support the Mission",
    request: "Request a parish printable",
    language: "Language",
    note: "CatholicProjects.org is an independent Catholic project and does not claim parish, diocesan, or ecclesial endorsement unless specifically stated.",
    storiesHref: "/catholic-saint-stories",
    supportHref: "/catholic-saint-stories/support",
  },
  es: {
    mission:
      "Páginas frescas y gratuitas de muchos temas para catequistas y líderes parroquiales, e historias de los santos que acercan a los jóvenes de vuelta a la parroquia.",
    printables: "Hojas para imprimir",
    allPrintables: "Todas las hojas",
    prayers: "Oraciones Católicas",
    mass: "La Santa Misa",
    sacraments: "Los Sacramentos",
    saints: "Vidas de los Santos",
    year: "El Año Litúrgico",
    stories: "Historias de los santos",
    storiesHome: "Catholic Saint Stories",
    santos: "Historias de santos",
    supportParish: "Apoyo y parroquia",
    support: "Apoyar la misión",
    request: "Pedir una hoja para la parroquia",
    language: "Idioma",
    note: "CatholicProjects.org es un proyecto católico independiente y no afirma el respaldo de una parroquia, diócesis u otra autoridad eclesial, salvo que se indique expresamente.",
    storiesHref: "/catholic-saint-stories/santos",
    supportHref: "/catholic-saint-stories/apoyo",
  },
} as const;

export default function SiteFooter() {
  const [lang, setLang] = useState<Lang>("en");
  const t = COPY[lang];

  useEffect(() => {
    const path = window.location.pathname;
    const query = new URLSearchParams(window.location.search).get("lang");
    const stored = window.localStorage.getItem(LANG_KEY);
    if (isSpanishPath(path)) setLang("es");
    else if (query === "es" || query === "en") {
      setLang(query);
      window.localStorage.setItem(LANG_KEY, query);
    } else if (stored === "es" || stored === "en") setLang(stored);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail;
      if (next === "es" || next === "en") setLang(next);
    };
    window.addEventListener("cp-lang", onLang);
    return () => window.removeEventListener("cp-lang", onLang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const chooseLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    window.dispatchEvent(new CustomEvent("cp-lang", { detail: next }));
    document.documentElement.lang = next;
    const destination = languageSwitchHref(window.location.pathname, next);
    if (destination && destination !== window.location.pathname) {
      window.location.assign(destination);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.lockup} aria-label="CatholicProjects.org home">
            <Image src={CROSS} alt="" width={160} height={160} className={styles.cross} />
            <span className={styles.word}>
              CatholicProjects<span>.org</span>
            </span>
          </Link>
          <p className={styles.mission}>{t.mission}</p>
        </div>

        <nav className={styles.column} aria-label={t.printables}>
          <p className={styles.label}>{t.printables}</p>
          <Link href={printableHubPath(lang)}>{t.allPrintables}</Link>
          <Link href={printableCategoryPath(lang, "prayers")}>{t.prayers}</Link>
          <Link href={printableCategoryPath(lang, "mass")}>{t.mass}</Link>
          <Link href={printableCategoryPath(lang, "sacraments")}>{t.sacraments}</Link>
          <Link href={printableCategoryPath(lang, "saints")}>{t.saints}</Link>
          <Link href={printableCategoryPath(lang, "liturgical-year")}>{t.year}</Link>
        </nav>

        <nav className={styles.column} aria-label={t.stories}>
          <p className={styles.label}>{t.stories}</p>
          <Link href={t.storiesHref}>{t.storiesHome}</Link>
          <Link href="/catholic-saint-stories/santos">{t.santos}</Link>
          <div className={styles.socials}>
            {SOCIAL.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noreferrer">
                {item.name}
              </a>
            ))}
          </div>
        </nav>

        <nav className={styles.column} aria-label={t.supportParish}>
          <p className={styles.label}>{t.supportParish}</p>
          <Link href={t.supportHref}>{t.support}</Link>
          <Link href={lang === "es" ? "/es/imprimibles#ask" : "/printables#ask"}>{t.request}</Link>
          <div className={styles.lang} role="group" aria-label={t.language}>
            <button
              type="button"
              className={lang === "en" ? styles.langOn : undefined}
              aria-pressed={lang === "en"}
              onClick={() => chooseLang("en")}
            >
              EN
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              className={lang === "es" ? styles.langOn : undefined}
              aria-pressed={lang === "es"}
              onClick={() => chooseLang("es")}
            >
              ES
            </button>
          </div>
        </nav>
      </div>

      <div className={styles.base}>
        <p>© 2026 CatholicProjects.org</p>
        <p className={styles.note}>{t.note}</p>
      </div>
    </footer>
  );
}

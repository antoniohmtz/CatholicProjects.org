"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { homePath, langFromPath, languageSwitchHref } from "../lib/languageRoutes";
import { printableCategoryPath, printableHubPath } from "../lib/publicPrintables";
import styles from "./siteFooter.module.css";

const CROSS = "/brand/catholicprojects-crucifix.png";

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
    printables: "Free Catholic Worksheets",
    allPrintables: "All Free Catholic Worksheets",
    prayers: "Catholic Prayers",
    mass: "The Mass",
    sacraments: "The Sacraments",
    saints: "Lives of the Saints",
    year: "The Liturgical Year",
    stories: "Saints",
    storiesHome: "Lives of the Saints",
    santos: "Vidas de los santos",
    saintVideos: "Catholic Saint Stories",
    supportParish: "Support & Parish",
    support: "Support the Mission",
    request: "Request a parish printable",
    language: "Language",
    privacy: "Privacy",
    privacyHref: "/privacy",
    note: "CatholicProjects.org is an independent Catholic project and does not claim parish, diocesan, or ecclesial endorsement unless specifically stated.",
    storiesHref: "/catholic-saint-stories/saints",
    supportHref: "/catholic-saint-stories/support",
  },
  es: {
    mission:
      "Páginas frescas y gratuitas de muchos temas para catequistas y líderes parroquiales, e historias de los santos que acercan a los jóvenes de vuelta a la parroquia.",
    printables: "Hojas gratis para catecismo",
    allPrintables: "Todas las hojas gratis para catecismo",
    prayers: "Oraciones Católicas",
    mass: "La Santa Misa",
    sacraments: "Los Sacramentos",
    saints: "Vidas de los Santos",
    year: "El Año Litúrgico",
    stories: "Santos",
    storiesHome: "Vidas de los santos",
    santos: "Lives of the Saints",
    saintVideos: "Catholic Saint Stories",
    supportParish: "Apoyo y parroquia",
    support: "Apoyar la misión",
    request: "Pedir una hoja para la parroquia",
    language: "Idioma",
    privacy: "Privacidad",
    privacyHref: "/es/privacidad",
    note: "CatholicProjects.org es un proyecto católico independiente y no afirma el respaldo de una parroquia, diócesis u otra autoridad eclesial, salvo que se indique expresamente.",
    storiesHref: "/catholic-saint-stories/santos",
    supportHref: "/catholic-saint-stories/apoyo",
  },
} as const;

export default function SiteFooter() {
  const pathname = usePathname() || "/";
  const lang = langFromPath(pathname);
  const t = COPY[lang];
  const homeHref = homePath(lang);

  const chooseLang = (next: "en" | "es") => {
    const destination = languageSwitchHref(pathname, next);
    if (destination !== pathname) window.location.assign(destination);
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href={homeHref} className={styles.lockup} aria-label="CatholicProjects.org home">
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
          <Link href={lang === "es" ? "/catholic-saint-stories/saints" : "/catholic-saint-stories/santos"}>{t.santos}</Link>
          <Link href={t.supportHref}>{t.saintVideos}</Link>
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
        <p className={styles.legal}>
          <Link href={t.privacyHref}>{t.privacy}</Link>
        </p>
        <p className={styles.note}>{t.note}</p>
      </div>
    </footer>
  );
}

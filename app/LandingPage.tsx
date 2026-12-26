"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import SiteNav from "../components/SiteNav";
import ParishPrepCard from "../components/ParishPrepCard";
import styles from "./landing.module.css";
import {
  LANDING_COPY,
  SEASON_LABEL,
  linkLabel,
  observanceLabel,
  type Lang,
} from "./landingCopy";
import { formatLongDate, type WeekInTheChurch } from "../lib/liturgicalCalendar";
import { SAINTS, saintPath } from "./catholic-saint-stories/_lib/saints";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--lp-serif",
});
const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--lp-sans",
});

const LOGO = "/brand/catholicprojects-logo.png";
const CRUCIFIX = "/brand/catholicprojects-crucifix.png";
const CONTACT = "team@catholicprojects.org";
const LANG_KEY = "cp-lang";

const SOCIAL = {
  instagram: "https://instagram.com/catholicsaintstories",
  facebook: "https://www.facebook.com/people/Catholicsaintstories/61592672761916/",
  tiktok: "https://tiktok.com/@catholicsaintstories2",
  youtube: "https://youtube.com/@catholicsaintstories2",
};

const FEATURED_SAINTS = [
  "carlo-acutis",
  "joseph",
  "therese-of-lisieux",
  "francis-of-assisi",
  "our-lady-of-guadalupe",
  "maximilian-kolbe",
] as const;

const PRINTABLES = [
  {
    id: "augustine",
    tab: { en: "Stand-Up Saint", es: "Santo para armar" },
    title: { en: "St. Augustine Mini Stand-Up Saint", es: "San Agustín, santo miniatura para armar" },
    href: {
      en: "/resources/st-augustine-mini-stand-up-saint",
      es: "/resources/st-augustine-mini-stand-up-saint",
    },
    image: "/resources/st-augustine-mini-stand-up-saint.png",
    width: 420,
    height: 540,
    alt: {
      en: "St. Augustine Mini Stand-Up Saint printable",
      es: "Hoja para imprimir: San Agustín, santo miniatura para armar",
    },
  },
  {
    id: "joseph",
    tab: { en: "Saint Joseph", es: "San José" },
    title: { en: "Saint Joseph Classroom Sheet", es: "Hoja de San José para el aula" },
    href: {
      en: "/resources/st-joseph-worksheet",
      es: "/resources/st-joseph-worksheet",
    },
    image: "/resources/st-joseph-worksheet.png",
    width: 432,
    height: 576,
    alt: {
      en: "Saint Joseph classroom worksheet",
      es: "Hoja de San José para el aula",
    },
  },
  {
    id: "mary",
    tab: { en: "Mother of God", es: "Madre de Dios" },
    title: { en: "Mary, Mother of God Classroom Sheet", es: "Hoja de Santa María, Madre de Dios" },
    href: {
      en: "/resources/mary-mother-of-god-worksheet",
      es: "/resources/mary-mother-of-god-worksheet",
    },
    image: "/resources/mary-mother-of-god-worksheet.png",
    width: 432,
    height: 576,
    alt: {
      en: "Mary, Mother of God classroom worksheet",
      es: "Hoja de Santa María, Madre de Dios",
    },
  },
  {
    id: "guadalupe",
    tab: { en: "Guadalupe", es: "Guadalupe" },
    title: { en: "Our Lady of Guadalupe Classroom Sheet", es: "Hoja de Nuestra Señora de Guadalupe" },
    href: {
      en: "/resources/our-lady-of-guadalupe-worksheet",
      es: "/resources/our-lady-of-guadalupe-worksheet",
    },
    image: "/resources/our-lady-of-guadalupe-worksheet.png",
    width: 432,
    height: 576,
    alt: {
      en: "Our Lady of Guadalupe classroom worksheet",
      es: "Hoja de Nuestra Señora de Guadalupe",
    },
  },
] as const;

const CATEGORIES = [
  {
    title: "catMassTitle",
    text: "catMassText",
    image: "/editorial/cat-icon-mass.jpg",
    alt: { en: "Chalice, host, and Missal for Holy Mass", es: "Cáliz, hostia y Misal para la Santa Misa" },
    href: { en: "/resources?category=the-mass", es: "/resources?category=the-mass" },
  },
  {
    title: "catSacramentTitle",
    text: "catSacramentText",
    image: "/editorial/cat-icon-sacraments.jpg",
    alt: { en: "Baptismal shell, candle, and stole for the sacraments", es: "Concha bautismal, cirio y estola para los sacramentos" },
    href: { en: "/resources?category=sacraments", es: "/resources?category=sacraments" },
  },
  {
    title: "catSaintsTitle",
    text: "catSaintsText",
    image: "/editorial/cat-icon-saints.jpg",
    alt: { en: "Stand-up saint, coloring page, and pencils", es: "Santo para armar, hoja para colorear y lápices" },
    href: { en: "/resources?category=saints", es: "/resources?category=saints" },
  },
  {
    title: "catAdventTitle",
    text: "catAdventText",
    image: "/editorial/cat-icon-advent-christmas.jpg",
    alt: { en: "Star of Bethlehem, manger, and Advent wreath", es: "Estrella de Belén, pesebre y corona de Adviento" },
    href: { en: "/resources?category=advent-christmas", es: "/resources?category=advent-christmas" },
  },
  {
    title: "catLentTitle",
    text: "catLentText",
    image: "/editorial/cat-icon-lent-easter.jpg",
    alt: { en: "Lenten cross, palm branches, and Easter lilies", es: "Cruz de Cuaresma, palmas y azucenas de Pascua" },
    href: { en: "/resources?category=lent-easter", es: "/resources?category=lent-easter" },
  },
  {
    title: "catYearTitle",
    text: "catYearText",
    image: "/editorial/cat-icon-liturgical-year.jpg",
    alt: { en: "Church year wheel with Advent, Christmas, Lent, and Easter", es: "Rueda del año de la Iglesia con Adviento, Navidad, Cuaresma y Pascua" },
    href: { en: "/resources?category=liturgical-year", es: "/resources?category=liturgical-year" },
  },
] as const;

const LIBRARY = [
  {
    title: "libAugustineTitle",
    text: "libAugustineText",
    tag: "libAugustineTag",
    image: "/resources/st-augustine-mini-stand-up-saint.png",
    alt: { en: "St. Augustine Mini Stand-Up Saint printable", es: "Hoja para imprimir: San Agustín, santo miniatura para armar" },
    href: { en: "/resources/st-augustine-mini-stand-up-saint", es: "/resources/st-augustine-mini-stand-up-saint" },
  },
  {
    title: "libJosephTitle",
    text: "libJosephText",
    tag: "libJosephTag",
    image: "/resources/st-joseph-worksheet.png",
    alt: { en: "Saint Joseph classroom worksheet", es: "Hoja de San José para el aula" },
    href: { en: "/resources/st-joseph-worksheet", es: "/resources/st-joseph-worksheet" },
  },
  {
    title: "libMaryTitle",
    text: "libMaryText",
    tag: "libMaryTag",
    image: "/resources/mary-mother-of-god-worksheet.png",
    alt: { en: "Mary, Mother of God classroom worksheet", es: "Hoja de Santa María, Madre de Dios" },
    href: { en: "/resources/mary-mother-of-god-worksheet", es: "/resources/mary-mother-of-god-worksheet" },
  },
  {
    title: "libGuadalupeTitle",
    text: "libGuadalupeText",
    tag: "libGuadalupeTag",
    image: "/resources/our-lady-of-guadalupe-worksheet.png",
    alt: { en: "Our Lady of Guadalupe classroom worksheet", es: "Hoja de Nuestra Señora de Guadalupe" },
    href: { en: "/resources/our-lady-of-guadalupe-worksheet", es: "/resources/our-lady-of-guadalupe-worksheet" },
  },
] as const;

function PrintablePreview({ id, lang }: { id: (typeof PRINTABLES)[number]["id"]; lang: Lang }) {
  const item = PRINTABLES.find((entry) => entry.id === id) ?? PRINTABLES[0];
  return (
    <div className={styles.letterSheet}>
      <Image
        src={item.image}
        alt={item.alt[lang]}
        width={item.width}
        height={item.height}
        className={styles.previewImage}
        priority={item.id === "augustine"}
      />
    </div>
  );
}

function SocialIcon({ name }: { name: keyof typeof SOCIAL }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.4" cy="7.6" r="0.9" fill="currentColor" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 4v9.2a3.8 3.8 0 1 1-3.2-3.75" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 7.2c1.3 1.6 3 2.5 5 2.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="7" width="17" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m11 10 4 2-4 2Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6L16 12h-3V10c0-.6.4-1 1-1Z" fill="currentColor" />
    </svg>
  );
}

function dateBadge(isoDate: string, lang: Lang) {
  const date = new Date(`${isoDate}T12:00:00`);
  const month = date.toLocaleString(lang === "es" ? "es-US" : "en-US", { month: "short" }).replace(".", "").toUpperCase();
  return `${month} ${date.getDate()}`;
}

function colorName(lang: Lang, color: WeekInTheChurch["seasonColor"] | WeekInTheChurch["todayColor"]) {
  const t = LANDING_COPY[lang];
  if (color === "purple") return t.colorPurple;
  if (color === "green") return t.colorGreen;
  if (color === "red") return t.colorRed;
  if (color === "rose") return t.colorRose;
  if (color === "gold") return t.colorGold;
  return t.colorWhite;
}

export default function LandingPage({ week }: { week: WeekInTheChurch }) {
  const [printable, setPrintable] = useState<(typeof PRINTABLES)[number]["id"]>("augustine");
  const [lang, setLang] = useState<Lang>("en");
  const t = LANDING_COPY[lang];
  const active = PRINTABLES.find((item) => item.id === printable) ?? PRINTABLES[0];
  const featured = FEATURED_SAINTS.map((slug) => SAINTS.find((saint) => saint.slug === slug)).filter(Boolean);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("lang");
    const stored = window.localStorage.getItem(LANG_KEY);
    if (query === "es" || query === "en") {
      setLang(query);
      window.localStorage.setItem(LANG_KEY, query);
      window.dispatchEvent(new CustomEvent("cp-lang", { detail: query }));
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

  const colorClass = useMemo(() => {
    const color = week.seasonColor === "white" ? "gold" : week.seasonColor;
    return styles[`color_${color}`] ?? styles.color_gold;
  }, [week.seasonColor]);

  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <SiteNav variant="site" />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>{t.heroKicker}</p>
              <h1>
                <span>{t.heroTitle}</span>
                <span className={styles.heroAccent}>{t.heroTitleLine}</span>
              </h1>
              <p className={styles.lede}>{t.heroLede}</p>
              <div className={styles.heroActions}>
                <Link href="/resources" className={styles.heroPrimary}>{t.browsePrintables}</Link>
                <Link href={t.saintsHref} className={styles.heroSecondary}>{t.watchSaints}</Link>
              </div>
              <p className={styles.heroTrust}>{t.heroTrust}</p>
            </div>

            <aside className={styles.showcase} aria-label={t.tabsLabel}>
              <p className={styles.showcaseKicker}>{t.showcaseKicker}</p>
              <div className={styles.paperMat}>
                <div className={styles.paperStack}>
                  <span className={styles.paperBack} aria-hidden="true" />
                  <span className={styles.paperMid} aria-hidden="true" />
                  <PrintablePreview id={active.id} lang={lang} />
                </div>
              </div>
              <p className={styles.showcaseTitle}>{active.title[lang]}</p>
              <p className={styles.showcaseMeta}>{t.showcasePrintMeta}</p>
              <div className={styles.tabs} role="tablist" aria-label={t.tabsLabel}>
                {PRINTABLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === printable}
                    className={item.id === printable ? styles.tabOn : styles.tab}
                    onClick={() => setPrintable(item.id)}
                  >
                    {item.tab[lang]}
                  </button>
                ))}
              </div>
              <Link href={active.href[lang]} className={styles.showcaseCta}>
                {t.openPrint}
              </Link>
            </aside>
          </div>

          <div className={styles.utilityStrip}>
            <div>
              <strong>{t.utilityPrintTitle}</strong>
              <span>{t.utilityPrintText}</span>
            </div>
            <div>
              <strong>{t.utilityBilingualTitle}</strong>
              <span>{t.utilityBilingualText}</span>
            </div>
            <div>
              <strong>{t.utilityPermissionTitle}</strong>
              <span>{t.utilityPermissionText}</span>
            </div>
          </div>

          <div className={styles.direction}>
            <h2 className={styles.directionKicker}>{t.directionKicker}</h2>
            <div className={styles.directionGrid}>
              <Link href="/resources" className={styles.directionCard}>
                <span className={styles.directionBadge} aria-hidden="true">✠</span>
                <strong>{t.dirCatechistTitle}</strong>
                <span>{t.dirCatechistText}</span>
                <em>{t.dirCatechistCta}</em>
              </Link>
              <Link href={t.familyHref} className={styles.directionCard}>
                <span className={styles.directionBadge} aria-hidden="true">✠</span>
                <strong>{t.dirFamilyTitle}</strong>
                <span>{t.dirFamilyText}</span>
                <em>{t.dirFamilyCta}</em>
              </Link>
              <Link href={t.supportHref} className={styles.directionCard}>
                <span className={styles.directionBadge} aria-hidden="true">✠</span>
                <strong>{t.dirSupportTitle}</strong>
                <span>{t.dirSupportText}</span>
                <em>{t.dirSupportCta}</em>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.week} id="this-week" aria-labelledby="week-title">
          <div className={`${styles.vestment} ${colorClass}`} aria-hidden="true" />
          <div className={styles.weekInner}>
            <div className={styles.weekHead}>
              <h2 className={styles.eyebrow} id="week-title">{t.weekKicker}</h2>
              <p className={styles.weekDate}>{formatLongDate(week.isoDate, lang)}</p>
            </div>
            <div className={styles.weekGrid}>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekSeason}</p>
                  <span className={`${styles.colorBadge} ${colorClass}`}>
                    {week.seasonColor === "white" ? `${t.colorWhite} / ${t.colorGold}` : colorName(lang, week.seasonColor)}
                  </span>
                </div>
                <strong>{SEASON_LABEL[lang][week.season]}</strong>
                {week.todayColor !== week.seasonColor ? (
                  <span className={styles.weekNote}>
                    <i className={`${styles.colorDot} ${styles[`color_${week.todayColor}`] ?? ""}`} aria-hidden="true" />
                    {t.weekToday}: {colorName(lang, week.todayColor)}
                  </span>
                ) : null}
              </article>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekToday}</p>
                  <span className={styles.dateBadge}>{dateBadge(week.today.isoDate, lang)}</span>
                </div>
                <Link href={lang === "es" ? week.today.hrefEs : week.today.hrefEn}>
                  <strong>{observanceLabel(lang, week.today.id)}</strong>
                </Link>
                <span className={styles.weekNote}>{formatLongDate(week.today.isoDate, lang)}</span>
              </article>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekSunday}</p>
                  <span className={styles.dateBadge}>{dateBadge(week.sunday.isoDate, lang)}</span>
                </div>
                <Link href={lang === "es" ? week.sunday.hrefEs : week.sunday.hrefEn}>
                  <strong>{observanceLabel(lang, week.sunday.id)}</strong>
                </Link>
                <span className={styles.weekNote}>{formatLongDate(week.sunday.isoDate, lang)}</span>
              </article>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekComing}</p>
                </div>
                <ul className={styles.weekFeasts}>
                  {week.upcoming.map((feast) => (
                    <li key={`${feast.id}-${feast.isoDate}`}>
                      <span className={styles.dateBadge}>{dateBadge(feast.isoDate, lang)}</span>
                      <Link href={lang === "es" ? feast.hrefEs : feast.hrefEn}>
                        {observanceLabel(lang, feast.id)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            <div className={styles.weekLinks}>
              <p className={styles.weekLabel}>{t.weekLinks}</p>
              <div>
                {week.links.map((link) => (
                  <Link key={`${link.id}-${link.hrefEn}`} href={lang === "es" ? link.hrefEs : link.hrefEn}>
                    {linkLabel(lang, link.id)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.categories} id="categories">
          <div className={styles.categoriesInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.categoriesEyebrow}</p>
                <h2>{t.categoriesTitle}</h2>
              </div>
            </div>
            <ul className={styles.categoryGrid}>
              {CATEGORIES.map((item) => (
                <li key={item.image}>
                  <Link href={item.href[lang]} className={styles.categoryCard}>
                    <span className={styles.categoryIcon}>
                      <Image
                        src={item.image}
                        alt={item.alt[lang]}
                        width={1024}
                        height={1024}
                        sizes="144px"
                      />
                    </span>
                    <h3>{t[item.title]}</h3>
                    <span>{t[item.text]}</span>
                    <em>{t.categoryCta}</em>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.library} id="library">
          <div className={styles.libraryInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.libraryEyebrow}</p>
                <h2>{t.libraryTitle}</h2>
              </div>
              <Link href="/resources" className={styles.textLink}>{t.libraryAll}</Link>
            </div>
            <ul className={styles.libraryGrid}>
              {LIBRARY.map((item) => (
                <li key={item.image}>
                  <Link href={item.href[lang]} className={styles.libraryCard}>
                    <span className={styles.libraryArt}>
                      <Image
                        src={item.image}
                        alt={item.alt[lang]}
                        width={432}
                        height={576}
                        className={styles.libraryImage}
                      />
                    </span>
                    <h3>{t[item.title]}</h3>
                    <span>{t[item.text]}</span>
                    <em>{t[item.tag]} →</em>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.gallery} id="saints">
          <div className={styles.galleryInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.saintsEyebrow}</p>
                <h2>{t.saintsTitle}</h2>
              </div>
              <Link href={t.saintsHref} className={styles.textLink}>{t.saintsAll}</Link>
            </div>
            <ul className={styles.saintGrid}>
              {featured.map((saint) => {
                if (!saint) return null;
                const copy = saint[lang];
                return (
                  <li key={saint.slug}>
                    <Link href={saintPath(lang, saint.slug)} className={styles.saintCard}>
                      <div className={styles.saintPlate}>
                        <p className={styles.saintFeast}>{t.feastLabel} · {copy.feast}</p>
                        <h3>{copy.name}</h3>
                        <p className={styles.saintTitle}>{copy.title}</p>
                      </div>
                      <p className={styles.saintHook}>{copy.summary}</p>
                      <p className={styles.saintPatron}>{t.patronageLabel}: {copy.patronage}</p>
                      <em>{t.saintRead}</em>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className={styles.gallerySocial}>
              <p>{t.saintsFollow}</p>
              <div className={styles.socials}>
                {(Object.keys(SOCIAL) as Array<keyof typeof SOCIAL>).map((key) => (
                  <a key={key} href={SOCIAL[key]} target="_blank" rel="noreferrer" aria-label={key}>
                    <SocialIcon name={key} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.projects} id="projects">
          <div className={styles.projectsInner}>
            <p className={styles.eyebrow}>{t.projectsEyebrow}</p>
            <h2>{t.projectsTitle}</h2>
            <div className={styles.projectGrid}>
              <article className={styles.projectCard}>
                <div className={styles.plaqueArt}>
                  <div className={styles.plaqueLockup}>
                    <Image src={CRUCIFIX} alt="" width={160} height={160} className={styles.plaqueCross} />
                    <p className={styles.plaqueWord}>CatholicProjects<span>.org</span></p>
                  </div>
                </div>
                <p className={styles.projectKicker}>{t.projectEduKicker}</p>
                <h3>{t.projectEduTitle}</h3>
                <p>{t.projectEduBody}</p>
                <Link href="/resources" className={styles.goldBtn}>{t.projectEduCta}</Link>
              </article>
              <article className={styles.projectCard}>
                <div className={styles.plaqueArt}>
                  <Image
                    src="/editorial/two-works-saint-stories.jpg"
                    alt={lang === "es" ? "San Domingo Savio en oración ante el altar" : "Saint Dominic Savio praying before the altar"}
                    width={1200}
                    height={749}
                    sizes="(max-width: 980px) 100vw, 560px"
                    className={styles.plaqueImage}
                  />
                </div>
                <p className={styles.plaqueCaption}>Catholic Saint Stories</p>
                <p className={styles.projectKicker}>{t.projectSaintKicker}</p>
                <h3>{t.projectSaintTitle}</h3>
                <p className={styles.handle}>@catholicsaintstories</p>
                <p>{t.projectSaintBody}</p>
                <Link href={t.saintsHref} className={styles.goldBtn}>{t.projectSaintCta}</Link>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.mission} id="mission">
          <div className={styles.missionInner}>
            <div className={styles.missionCopy}>
              <Image src={CRUCIFIX} alt="" width={180} height={180} className={styles.missionCrucifix} />
              <p className={styles.eyebrow}>{t.missionEyebrow}</p>
              <blockquote className={styles.pullQuote}>
                <p>“{t.missionQuote}”</p>
                <cite>{t.missionCite}</cite>
              </blockquote>
              <h2>{t.missionTitle}</h2>
              <p>{t.missionBody}</p>
              <p className={styles.missionAmdg}>A.M.D.G.</p>
            </div>
            <div className={styles.missionSide}>
              <article>
                <h3>{t.pillarFaithTitle}</h3>
                <p>{t.pillarFaithText}</p>
              </article>
              <article>
                <h3>{t.pillarFreeTitle}</h3>
                <p>{t.pillarFreeText}</p>
              </article>
              <article>
                <h3>{t.pillarBilingualTitle}</h3>
                <p>{t.pillarBilingualText}</p>
              </article>
              <aside className={styles.patronBox}>
                <h3>{t.patronTitle}</h3>
                <p>{t.patronText}</p>
                <Link href={t.supportHref} className={styles.goldBtn}>{t.patronCta}</Link>
              </aside>
            </div>
          </div>
        </section>

        <ParishPrepCard variant="band" />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} className={styles.footerLogo} />
            <h2>{t.footerTitle}</h2>
            <p>{t.footerBody}</p>
          </div>
          <div>
            <p className={styles.footerLabel}>{t.footerExplore}</p>
            <Link href="/resources">{t.footerEdu}</Link>
            <Link href="/resources?category=the-mass">{t.footerMass}</Link>
            <Link href="/resources?category=sacraments">{t.footerSacraments}</Link>
            <Link href="/resources?category=liturgical-seasons">{t.footerYear}</Link>
            <Link href="/resources/st-augustine-mini-stand-up-saint">{t.footerAugustine}</Link>
            <Link href="/resources?grade=k2">{t.footerGradeK2}</Link>
            <Link href="/resources?grade=g35">{t.footerGrade35}</Link>
            <Link href="/resources?grade=g68">{t.footerGrade68}</Link>
            <Link href="/catholic-saint-stories/saints">{t.footerSaints}</Link>
            <Link href="/catholic-saint-stories/santos">{t.footerSantos}</Link>
            <a href="#mission">{t.footerAbout}</a>
          </div>
          <div>
            <p className={styles.footerLabel}>{t.footerProjects}</p>
            <Link href="/">CatholicProjects.org</Link>
            <Link href={t.saintsHref}>Catholic Saint Stories</Link>
            <Link href="/catholic-saint-stories/support">{t.patronCta}</Link>
          </div>
          <div>
            <p className={styles.footerLabel}>{t.footerConnect}</p>
            <div className={styles.footerSocials}>
              {(Object.keys(SOCIAL) as Array<keyof typeof SOCIAL>).map((key) => (
                <a key={key} href={SOCIAL[key]} target="_blank" rel="noreferrer" aria-label={key}>
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
            <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
          </div>
        </div>
        <div className={styles.footerPrayer}>
          <p className={styles.amdg}>A.M.D.G.</p>
          <p>{t.footerHolySpirit}</p>
        </div>
        <div className={styles.footerBase}>
          <p>© {new Date().getFullYear()} {t.footerCopy}</p>
          <p>{t.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}

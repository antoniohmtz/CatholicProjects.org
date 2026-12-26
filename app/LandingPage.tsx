"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import ParishPrepCard from "../components/ParishPrepCard";
import CategoryBanner from "../components/CategoryBanner";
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

const CRUCIFIX = "/brand/catholicprojects-crucifix.png";
const LANG_KEY = "cp-lang";

const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61592672761916" },
  { name: "Instagram", href: "https://www.instagram.com/catholicsaintstories/" },
  { name: "YouTube", href: "https://www.youtube.com/@catholicsaintstories2" },
  { name: "TikTok", href: "https://www.tiktok.com/@catholicsaintstories2" },
];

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
    kind: "mass" as const,
    title: "catMassTitle",
    text: "catMassText",
    href: { en: "/resources?category=the-mass", es: "/resources?category=the-mass" },
  },
  {
    kind: "sacraments" as const,
    title: "catSacramentTitle",
    text: "catSacramentText",
    href: { en: "/resources?category=sacraments", es: "/resources?category=sacraments" },
  },
  {
    kind: "saints" as const,
    title: "catSaintsTitle",
    text: "catSaintsText",
    href: { en: "/resources?category=saints", es: "/resources?category=saints" },
  },
  {
    kind: "advent" as const,
    title: "catAdventTitle",
    text: "catAdventText",
    href: { en: "/resources?category=advent-christmas", es: "/resources?category=advent-christmas" },
  },
  {
    kind: "lent" as const,
    title: "catLentTitle",
    text: "catLentText",
    href: { en: "/resources?category=lent-easter", es: "/resources?category=lent-easter" },
  },
  {
    kind: "year" as const,
    title: "catYearTitle",
    text: "catYearText",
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
                <Link href={t.storiesHref} className={styles.heroSecondary}>{t.watchSaints}</Link>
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

        </section>

        <section className={styles.direction} id="audience" aria-labelledby="audience-title">
          <h2 className={styles.directionKicker} id="audience-title">{t.directionKicker}</h2>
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
                <li key={item.kind}>
                  <Link href={item.href[lang]} className={styles.categoryCard}>
                    <CategoryBanner kind={item.kind} lang={lang} />
                    <span className={styles.categoryBody}>
                      <h3>{t[item.title]}</h3>
                      <span>{t[item.text]}</span>
                      <span className={styles.categoryFooter}>
                        <span className={styles.categoryPill}>{t.categoryPill}</span>
                        <em>{t.categoryCta}</em>
                      </span>
                    </span>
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

        <section className={styles.stories} id="saint-stories" aria-labelledby="saint-stories-title">
          <div className={styles.storiesInner}>
            <aside className={styles.storiesPanel}>
              <div className={styles.storiesPanelInner}>
                <svg className={styles.storiesCross} viewBox="0 0 32 40" aria-hidden="true">
                  <path d="M16 3v34" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M7 13h18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <blockquote className={styles.storiesQuote}>
                  <p>“{t.storiesQuote}”</p>
                </blockquote>
                <p className={styles.storiesLangLine}>{t.storiesLangLine}</p>
                <div className={styles.storiesRule} aria-hidden="true" />
                <nav className={styles.storiesLinks} aria-label={t.storiesEyebrow}>
                  {SOCIAL.map((item, index) => (
                    <span key={item.name}>
                      {index > 0 ? <span aria-hidden="true"> · </span> : null}
                      <a href={item.href} target="_blank" rel="noreferrer">{item.name}</a>
                    </span>
                  ))}
                </nav>
              </div>
            </aside>
            <div className={styles.storiesCopy}>
              <p className={styles.eyebrow}>{t.storiesEyebrow}</p>
              <h2 id="saint-stories-title">{t.storiesTitle}</h2>
              <p>{t.storiesBody}</p>
              <div className={styles.storiesActions}>
                <Link href={t.storiesHref} className={styles.storiesPrimary}>{t.storiesCta}</Link>
                <Link href={t.supportHref} className={styles.storiesSecondary}>{t.storiesSupport}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.gallery} id="saints">
          <div className={styles.galleryInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.saintsEyebrow}</p>
                <h2>{t.saintsTitle}</h2>
              </div>
              <Link href={t.storiesHref} className={styles.textLink}>{t.saintsAll}</Link>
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

      <SiteFooter />
    </div>
  );
}

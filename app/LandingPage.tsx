"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import styles from "./landing.module.css";
import {
  LANDING_COPY,
  SEASON_LABEL,
  linkLabel,
  observanceLabel,
  type Lang,
} from "./landingCopy";
import { formatLongDate, type WeekInTheChurch } from "../lib/liturgicalCalendar";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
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
const CONTACT = "team@catholicprojects.org";
const LANG_KEY = "cp-lang";

const SOCIAL = {
  instagram: "https://instagram.com/catholicsaintstories",
  facebook: "https://www.facebook.com/people/Catholicsaintstories/61592672761916/",
  tiktok: "https://tiktok.com/@catholicsaintstories2",
  youtube: "https://youtube.com/@catholicsaintstories2",
};

const PRINTABLES = [
  {
    id: "augustine",
    tab: { en: "Stand-up saint", es: "Santo para armar" },
    kicker: { en: "Saints · Printable", es: "Santos · Para imprimir" },
    title: { en: "St. Augustine Mini Stand-Up Saint", es: "San Agustín, santo miniatura para armar" },
    copy: {
      en: "Color, cut, fold, and stand. A real classroom sheet children can keep on a desk or home altar.",
      es: "Colorea, recorta, dobla y ponlo de pie. Una hoja real de clase que el niño puede dejar en el pupitre o en el altar de casa.",
    },
    grade: "K–2",
    time: { en: "20 min", es: "20 min" },
    citation: { en: "Confessions I · CCC 27", es: "Confesiones I · CIC 27" },
    href: {
      en: "/resources/st-augustine-mini-stand-up-saint",
      es: "/resources/st-augustine-mini-stand-up-saint",
    },
    printable: true,
  },
  {
    id: "joseph",
    tab: { en: "Saint Joseph", es: "San José" },
    kicker: { en: "Saints · Feast day", es: "Santos · Fiesta" },
    title: { en: "Saint Joseph, Guardian of the Redeemer", es: "San José, custodio del Redentor" },
    copy: {
      en: "A short life from Scripture for the classroom: the just man who took Mary into his home and guarded the Child.",
      es: "Una vida breve desde la Escritura para el aula: el hombre justo que recibió a María en su casa y custodió al Niño.",
    },
    grade: "3–5",
    time: { en: "15 min", es: "15 min" },
    citation: { en: "Matthew 1:18–25", es: "Mateo 1:18–25" },
    href: {
      en: "/catholic-saint-stories/saints/joseph",
      es: "/catholic-saint-stories/santos/joseph",
    },
    printable: false,
  },
  {
    id: "mary",
    tab: { en: "Mother of God", es: "Madre de Dios" },
    kicker: { en: "Mary · Solemnity", es: "María · Solemnidad" },
    title: { en: "Holy Mary, Mother of God", es: "Santa María, Madre de Dios" },
    copy: {
      en: "The Church keeps this solemnity on the octave day of Christmas. A quiet page for prayer and class.",
      es: "La Iglesia celebra esta solemnidad en la octava de Navidad. Una página serena para la oración y la clase.",
    },
    grade: "K–2",
    time: { en: "15 min", es: "15 min" },
    citation: { en: "Luke 1:26–38 · CCC 495", es: "Lucas 1:26–38 · CIC 495" },
    href: {
      en: "/catholic-saint-stories/saints/mary-mother-of-god",
      es: "/catholic-saint-stories/santos/mary-mother-of-god",
    },
    printable: false,
  },
  {
    id: "guadalupe",
    tab: { en: "Guadalupe", es: "Guadalupe" },
    kicker: { en: "Mary · Feast day", es: "María · Fiesta" },
    title: { en: "Our Lady of Guadalupe", es: "Nuestra Señora de Guadalupe" },
    copy: {
      en: "The Mother of the true God, who left her image on the tilma of Saint Juan Diego. A page for Advent and home prayer.",
      es: "La Madre del Dios verdadero, que dejó su imagen en la tilma de San Juan Diego. Una página para Adviento y la oración en casa.",
    },
    grade: "3–5",
    time: { en: "20 min", es: "20 min" },
    citation: { en: "Luke 1:39–45", es: "Lucas 1:39–45" },
    href: {
      en: "/catholic-saint-stories/saints/our-lady-of-guadalupe",
      es: "/catholic-saint-stories/santos/nuestra-senora-de-guadalupe",
    },
    printable: false,
  },
] as const;

const TOPICS = [
  {
    name: { en: "Saint Stories", es: "Historias de los santos" },
    desc: {
      en: "Heroes of the faith, told simply, with a prayer: pray for us.",
      es: "Héroes de la fe, contados con sencillez, con la oración: ruega por nosotros.",
    },
    href: { en: "/catholic-saint-stories/saints", es: "/catholic-saint-stories/santos" },
    tint: "#f4ead6",
    icon: "saint",
  },
  {
    name: { en: "Coloring Pages", es: "Páginas para colorear" },
    desc: {
      en: "Saints, sacraments, and Bible stories children can color.",
      es: "Santos, sacramentos e historias bíblicas para colorear.",
    },
    href: { en: "/resources?category=saints", es: "/resources?category=saints" },
    tint: "#f8e8e4",
    icon: "color",
  },
  {
    name: { en: "Advent", es: "Adviento" },
    desc: {
      en: "Wreaths, candles, and waiting for the birth of Jesus.",
      es: "Coronas, velas y la espera del nacimiento de Jesús.",
    },
    href: { en: "/resources?category=liturgical-seasons", es: "/resources?category=liturgical-seasons" },
    tint: "#eee8f6",
    icon: "advent",
  },
  {
    name: { en: "Christmas", es: "Navidad" },
    desc: {
      en: "The Nativity, the shepherds, and the Holy Family.",
      es: "El Nacimiento, los pastores y la Sagrada Familia.",
    },
    href: { en: "/resources?category=liturgical-seasons", es: "/resources?category=liturgical-seasons" },
    tint: "#e7f0e4",
    icon: "star",
  },
  {
    name: { en: "Lent", es: "Cuaresma" },
    desc: {
      en: "Prayer, fasting, and almsgiving, made simple for children.",
      es: "Oración, ayuno y limosna, explicados con sencillez a los niños.",
    },
    href: { en: "/resources?category=liturgical-seasons", es: "/resources?category=liturgical-seasons" },
    tint: "#efe6f4",
    icon: "lent",
  },
  {
    name: { en: "Easter", es: "Pascua" },
    desc: {
      en: "Alleluia. Jesus is risen, and every child should hear it.",
      es: "Aleluya. Jesús ha resucitado, y todo niño debe oírlo.",
    },
    href: { en: "/resources?category=liturgical-seasons", es: "/resources?category=liturgical-seasons" },
    tint: "#e4eef6",
    icon: "easter",
  },
  {
    name: { en: "Sacraments", es: "Sacramentos" },
    desc: {
      en: "First Reconciliation, First Holy Communion, and more.",
      es: "Primera Reconciliación, Primera Comunión y más.",
    },
    href: { en: "/resources?category=sacraments", es: "/resources?category=sacraments" },
    tint: "#f6eedc",
    icon: "chalice",
  },
  {
    name: { en: "Bible Stories", es: "Historias bíblicas" },
    desc: {
      en: "Stories from Scripture, told so children can retell them.",
      es: "Relatos de la Escritura, para que los niños puedan contarlos.",
    },
    href: { en: "/resources?category=bible-stories", es: "/resources?category=bible-stories" },
    tint: "#f3eadc",
    icon: "bible",
  },
] as const;

function TopicIcon({ name }: { name: (typeof TOPICS)[number]["icon"] }) {
  const common = { viewBox: "0 0 64 64", fill: "none", "aria-hidden": true as const };
  switch (name) {
    case "saint":
      return (
        <svg {...common}>
          <circle cx="32" cy="18" r="10" fill="#f1d3ae" />
          <circle cx="32" cy="18" r="12.5" stroke="#c89b3c" strokeWidth="2.4" />
          <path d="M18 54c2-14 8-20 14-22 6 2 12 8 14 22" fill="#9d7728" />
          <path d="M26 34c2 3 10 3 12 0" stroke="#4a3423" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "color":
      return (
        <svg {...common}>
          <path d="M18 46c8 0 12-5 12-12a8 8 0 0 0-16 0" stroke="#c45c4a" strokeWidth="2.4" />
          <path d="m30 34 18-18a5 5 0 0 1 7 7L37 41" stroke="#9d7728" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "advent":
      return (
        <svg {...common}>
          <path d="M14 42c6-8 30-8 36 0" stroke="#4e7a47" strokeWidth="6" strokeLinecap="round" />
          <rect x="20" y="22" width="6" height="18" rx="2" fill="#7b5ea7" />
          <rect x="29" y="18" width="6" height="22" rx="2" fill="#7b5ea7" />
          <rect x="38" y="24" width="6" height="16" rx="2" fill="#d989a8" />
          <path d="M32 12c2 3 2 6 0 8-2-2-2-5 0-8Z" fill="#f2b544" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="M32 10 36 24h15l-12 9 5 15-12-9-12 9 5-15-12-9h15Z" fill="#c89b3c" />
        </svg>
      );
    case "lent":
      return (
        <svg {...common}>
          <path d="M32 12v40M20 24h24" stroke="#7b5ea7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="50" r="4" fill="#9d7728" />
        </svg>
      );
    case "easter":
      return (
        <svg {...common}>
          <path d="M18 40c0-12 6-22 14-22s14 10 14 22" stroke="#5e8a55" strokeWidth="3" />
          <path d="M16 42h32" stroke="#c89b3c" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="28" r="3" fill="#c89b3c" />
        </svg>
      );
    case "chalice":
      return (
        <svg {...common}>
          <path d="M20 18h24c0 12-6 18-12 18s-12-6-12-18Z" fill="#c89b3c" />
          <path d="M32 36v10M24 50h16" stroke="#9d7728" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M32 18c-8-4-18-3-22 0v28c6-3 14-3 22 2 8-5 16-5 22-2V18c-4-3-14-4-22 0Z" fill="#8a5a33" />
          <path d="M32 20v26" stroke="#f5efe3" strokeWidth="2" />
        </svg>
      );
  }
}

function PrintablePreview({ id, lang }: { id: (typeof PRINTABLES)[number]["id"]; lang: Lang }) {
  if (id === "augustine") {
    return (
      <div className={styles.letterSheet}>
        <Image
          src="/resources/st-augustine-mini-stand-up-saint.png"
          alt={lang === "es" ? "Hoja para imprimir: San Agustín, santo miniatura para armar" : "St. Augustine Mini Stand-Up Saint printable"}
          width={420}
          height={540}
          className={styles.previewImage}
        />
      </div>
    );
  }

  if (id === "joseph") {
    return (
      <div className={styles.letterSheet}>
        <p className={styles.sheetCross} aria-hidden="true">✝</p>
        <p className={styles.sheetKicker}>{lang === "es" ? "Fiesta · 19 de marzo" : "Feast day · 19 March"}</p>
        <h3 className={styles.sheetTitle}>{lang === "es" ? "San José" : "Saint Joseph"}</h3>
        <p className={styles.sheetLine}>{lang === "es" ? "Esposo de la Bienaventurada Virgen María" : "Spouse of the Blessed Virgin Mary"}</p>
        <p className={styles.sheetQuote}>
          {lang === "es" ? "“José, hijo de David, no temas recibir a María.”" : "“Joseph, son of David, fear not to take Mary.”"}
        </p>
        <p className={styles.sheetCite}>{lang === "es" ? "Mateo 1:20" : "Matthew 1:20"}</p>
        <p className={styles.sheetPray}>{lang === "es" ? "San José, ruega por nosotros." : "Saint Joseph, pray for us."}</p>
      </div>
    );
  }

  if (id === "mary") {
    return (
      <div className={styles.letterSheet}>
        <p className={styles.sheetCross} aria-hidden="true">✝</p>
        <p className={styles.sheetKicker}>{lang === "es" ? "Solemnidad · 1 de enero" : "Solemnity · 1 January"}</p>
        <h3 className={styles.sheetTitle}>{lang === "es" ? "Santa María, Madre de Dios" : "Holy Mary, Mother of God"}</h3>
        <p className={styles.sheetLine}>{lang === "es" ? "Madre de Jesucristo" : "Mother of Jesus Christ"}</p>
        <p className={styles.sheetQuote}>
          {lang === "es" ? "“He aquí la esclava del Señor.”" : "“Behold the handmaid of the Lord.”"}
        </p>
        <p className={styles.sheetCite}>{lang === "es" ? "Lucas 1:38" : "Luke 1:38"}</p>
        <p className={styles.sheetPray}>{lang === "es" ? "Santa María, Madre de Dios, ruega por nosotros." : "Holy Mary, Mother of God, pray for us."}</p>
      </div>
    );
  }

  return (
    <div className={styles.letterSheet}>
      <p className={styles.sheetCross} aria-hidden="true">✝</p>
      <p className={styles.sheetKicker}>{lang === "es" ? "Fiesta · 12 de diciembre" : "Feast day · 12 December"}</p>
      <h3 className={styles.sheetTitle}>{lang === "es" ? "Nuestra Señora de Guadalupe" : "Our Lady of Guadalupe"}</h3>
      <p className={styles.sheetLine}>{lang === "es" ? "Madre del Dios verdadero" : "Mother of the true God"}</p>
      <p className={styles.sheetQuote}>
        {lang === "es" ? "“¿Qué camino es este que tomas, hijo?”" : "“What road is this thou takest, son?”"}
      </p>
      <p className={styles.sheetCite}>{lang === "es" ? "San Juan Diego · 1531" : "Saint Juan Diego · 1531"}</p>
      <p className={styles.sheetPray}>
        {lang === "es" ? "Nuestra Señora de Guadalupe, ruega por nosotros." : "Our Lady of Guadalupe, pray for us."}
      </p>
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [printable, setPrintable] = useState<(typeof PRINTABLES)[number]["id"]>("augustine");
  const [lang, setLang] = useState<Lang>("en");
  const t = LANDING_COPY[lang];
  const active = PRINTABLES.find((item) => item.id === printable) ?? PRINTABLES[0];

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "es" || stored === "en") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const colorClass = useMemo(() => {
    const color = week.seasonColor === "white" ? "gold" : week.seasonColor;
    return styles[`color_${color}`] ?? styles.color_gold;
  }, [week.seasonColor]);

  const chooseLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    setMenuOpen(false);
  };

  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand} aria-label="CatholicProjects.org home">
            <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} priority className={styles.logo} />
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            <Link href="/resources">{t.navResources}</Link>
            <Link href={t.saintsHref}>{t.navSaints}</Link>
            <Link href={t.supportHref}>{t.navSupport}</Link>
            <a href="#projects">{t.navAbout}</a>
          </nav>

          <div className={styles.langSwitch} role="group" aria-label={t.langGroup}>
            <button type="button" className={lang === "en" ? styles.langOn : styles.langBtn} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>
              EN
            </button>
            <span aria-hidden="true">|</span>
            <button type="button" className={lang === "es" ? styles.langOn : styles.langBtn} aria-pressed={lang === "es"} onClick={() => chooseLang("es")}>
              ES
            </button>
          </div>

          <Link href={t.saintsHref} className={styles.headerCta}>
            {t.headerCta} <span aria-hidden="true">→</span>
          </Link>

          <button
            className={styles.burger}
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.menuClose : t.menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <div className={styles.sheet}>
            <Link href="/resources" onClick={() => setMenuOpen(false)}>{t.navResources}</Link>
            <Link href={t.saintsHref} onClick={() => setMenuOpen(false)}>{t.navSaints}</Link>
            <Link href={t.supportHref} onClick={() => setMenuOpen(false)}>{t.navSupport}</Link>
            <a href="#projects" onClick={() => setMenuOpen(false)}>{t.navAbout}</a>
            <Link href={t.saintsHref} className={styles.headerCta} onClick={() => setMenuOpen(false)}>
              {t.headerCta} →
            </Link>
          </div>
        )}
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.badge}>{t.heroKicker}</p>
            <h1>
              {t.heroTitle} <em>{t.heroTitleEm}</em>
            </h1>
            <p className={styles.lede}>{t.heroLede}</p>
            <div className={styles.heroActions}>
              <Link href="/resources" className={styles.primaryBtn}>
                {t.heroPrimary} <span aria-hidden="true">→</span>
              </Link>
              <Link href={t.supportHref} className={styles.secondaryBtn}>
                {t.heroSecondary}
              </Link>
            </div>
            <ul className={styles.trust}>
              <li>{t.trustMass}</li>
              <li>{t.trustCommunion}</li>
              <li>{t.trustYear}</li>
            </ul>
          </div>

          <aside className={styles.showcase} aria-label={t.tabsLabel}>
            <div className={styles.showcaseTop}>
              <p>{t.showcaseKicker}</p>
              <span>{t.showcasePrint}</span>
            </div>
            <div className={styles.showcaseStage}>
              <PrintablePreview id={active.id} lang={lang} />
              <div className={styles.showcaseMeta}>
                <p className={styles.showcaseKicker}>{active.kicker[lang]}</p>
                <h2>{active.title[lang]}</h2>
                <p>{active.copy[lang]}</p>
                <dl className={styles.specList}>
                  <div>
                    <dt>{t.grade}</dt>
                    <dd>{active.grade}</dd>
                  </div>
                  <div>
                    <dt>{t.time}</dt>
                    <dd>{active.time[lang]}</dd>
                  </div>
                  <div>
                    <dt>{t.citation}</dt>
                    <dd>{active.citation[lang]}</dd>
                  </div>
                </dl>
                <Link href={active.href[lang]} className={styles.primaryBtn}>
                  {active.printable ? t.openPrintable : t.openPage}
                </Link>
              </div>
            </div>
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
          </aside>
        </section>

        <section className={styles.week} aria-labelledby="week-title">
          <div className={styles.weekInner}>
            <div className={styles.weekHead}>
              <p className={styles.eyebrow} id="week-title">{t.weekKicker}</p>
              <p className={styles.weekDate}>{formatLongDate(week.isoDate, lang)}</p>
            </div>
            <div className={styles.weekGrid}>
              <div className={styles.weekSeason}>
                <span className={`${styles.colorDot} ${colorClass}`} aria-hidden="true" />
                <div>
                  <p className={styles.weekLabel}>{t.weekSeason}</p>
                  <strong>{SEASON_LABEL[lang][week.season]}</strong>
                  <span>
                    {week.seasonColor === "white"
                      ? `${t.colorWhite} / ${t.colorGold}`
                      : colorName(lang, week.seasonColor)}
                    {week.todayColor !== week.seasonColor
                      ? ` · ${t.weekToday}: ${colorName(lang, week.todayColor)}`
                      : ""}
                  </span>
                </div>
              </div>
              <div>
                <p className={styles.weekLabel}>{t.weekToday}</p>
                <Link href={lang === "es" ? week.today.hrefEs : week.today.hrefEn}>
                  <strong>{observanceLabel(lang, week.today.id)}</strong>
                </Link>
              </div>
              <div>
                <p className={styles.weekLabel}>{t.weekSunday}</p>
                <Link href={lang === "es" ? week.sunday.hrefEs : week.sunday.hrefEn}>
                  <strong>{observanceLabel(lang, week.sunday.id)}</strong>
                </Link>
                <span>{formatLongDate(week.sunday.isoDate, lang)}</span>
              </div>
              <div>
                <p className={styles.weekLabel}>{t.weekComing}</p>
                <ul className={styles.weekFeasts}>
                  {week.upcoming.map((feast) => (
                    <li key={`${feast.id}-${feast.isoDate}`}>
                      <Link href={lang === "es" ? feast.hrefEs : feast.hrefEn}>
                        {observanceLabel(lang, feast.id)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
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

        <section className={styles.topics} id="topics">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>{t.topicsEyebrow}</p>
              <h2>{t.topicsTitle}</h2>
              <p>{t.topicsLede}</p>
            </div>
            <Link href="/resources" className={styles.textLink}>{t.topicsAll}</Link>
          </div>
          <ul className={styles.topicGrid}>
            {TOPICS.map((topic) => (
              <li key={topic.name.en}>
                <Link href={topic.href[lang]} className={styles.topicCard}>
                  <span className={styles.topicArt} style={{ background: topic.tint }}>
                    <TopicIcon name={topic.icon} />
                  </span>
                  <span className={styles.topicBody}>
                    <strong>{topic.name[lang]}</strong>
                    <span>{topic.desc[lang]}</span>
                    <em>{t.explore}</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.steps} aria-label={lang === "es" ? "Cómo usarlo" : "How to use these pages"}>
          <article>
            <span>01</span>
            <h3>{t.stepFind}</h3>
            <p>{t.stepFindText}</p>
          </article>
          <article>
            <span>02</span>
            <h3>{t.stepPrint}</h3>
            <p>{t.stepPrintText}</p>
          </article>
          <article>
            <span>03</span>
            <h3>{t.stepTeach}</h3>
            <p>{t.stepTeachText}</p>
          </article>
        </section>

        <aside className={styles.callout}>
          <strong>{t.calloutTitle}</strong>
          <p>{t.calloutText}</p>
        </aside>

        <section className={styles.projects} id="projects">
          <p className={styles.eyebrow}>{t.projectsEyebrow}</p>
          <h2>
            {t.projectsTitle} <em>{t.projectsTitleEm}</em>
          </h2>
          <p className={styles.projectsLede}>{t.projectsLede}</p>

          <div className={styles.projectGrid}>
            <article className={styles.projectCard}>
              <div className={styles.projectVisualLight}>
                <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} className={styles.projectLogo} />
              </div>
              <div className={styles.projectBody}>
                <p className={styles.projectKicker}>{t.projectEduKicker}</p>
                <h3>{t.projectEduTitle}</h3>
                <p className={styles.projectTag}>{t.projectEduTag}</p>
                <p>{t.projectEduBody}</p>
                <p className={styles.projectMeta}>{t.projectEduMeta}</p>
                <Link href="/resources" className={styles.primaryBtn}>
                  {t.projectEduCta} <span aria-hidden="true">→</span>
                </Link>
                <Link href="/resources" className={styles.learnMore}>{t.projectEduMore}</Link>
              </div>
            </article>

            <article className={`${styles.projectCard} ${styles.projectCardDark}`}>
              <div className={styles.projectVisualDark}>
                <p className={styles.darkTitle}>Catholic Saint Stories</p>
                <p className={styles.darkSub}>CatholicProjects.org</p>
              </div>
              <div className={styles.projectBody}>
                <p className={styles.projectKicker}>{t.projectSaintKicker}</p>
                <h3>{t.projectSaintTitle}</h3>
                <p className={styles.handle}>@catholicsaintstories</p>
                <p className={styles.projectTag}>{t.projectSaintTag}</p>
                <p>{t.projectSaintBody}</p>
                <p className={styles.projectMeta}>{t.projectSaintMeta}</p>
                <div className={styles.darkActions}>
                  <Link href={t.saintsHref} className={styles.primaryBtn}>
                    {t.projectSaintCta} <span aria-hidden="true">→</span>
                  </Link>
                  <div className={styles.socials}>
                    {(Object.keys(SOCIAL) as Array<keyof typeof SOCIAL>).map((key) => (
                      <a key={key} href={SOCIAL[key]} target="_blank" rel="noreferrer" aria-label={key}>
                        <SocialIcon name={key} />
                      </a>
                    ))}
                  </div>
                </div>
                <Link href={t.supportHref} className={styles.supportLink}>
                  {t.projectSaintSupport}
                </Link>
              </div>
            </article>
          </div>

          <aside className={styles.serviceNote}>
            <span aria-hidden="true">✝</span>
            <div>
              <strong>{t.serviceTitle}</strong>
              <p>{t.serviceText}</p>
            </div>
          </aside>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Image src={LOGO} alt="CatholicProjects.org" width={900} height={260} className={styles.logo} />
            <h2>{t.footerTitle}</h2>
            <p>{t.footerBody}</p>
            <Link href="/resources" className={styles.textLink}>{t.footerExploreCta}</Link>
          </div>

          <div>
            <p className={styles.footerLabel}>{t.footerExplore}</p>
            <Link href="/resources">{t.footerEdu}</Link>
            <Link href={t.saintsHref}>{t.footerSaints}</Link>
            <a href="#projects">{t.footerAbout}</a>
          </div>

          <div>
            <p className={styles.footerLabel}>{t.footerProjects}</p>
            <Link href="/">CatholicProjects.org</Link>
            <Link href={t.saintsHref}>Catholic Saint Stories</Link>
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

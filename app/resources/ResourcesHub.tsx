"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import SiteNav from "../../components/SiteNav";
import ParishPrepCard from "../../components/ParishPrepCard";
import WorksheetRequestCard from "../../components/WorksheetRequestCard";
import type { CatechistSpotlight } from "../../lib/catechistSpotlight";
import {
  CATALOG,
  GRADES,
  TOPICS,
  gradeFromQuery,
  gradeLabel,
  matchesFilters,
  sacramentsFromQuery,
  topicFromQuery,
  type GradeId,
  type TopicId,
} from "../../lib/resourcesCatalog";
import { useSiteLang } from "../../lib/useSiteLang";
import styles from "./resources.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--rh-serif",
});
const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--rh-sans",
});

const CATEGORIES = [
  {
    title: { en: "The Mass", es: "La Santa Misa" },
    text: {
      en: "Help children follow Holy Mass, from the Sign of the Cross to the dismissal.",
      es: "Ayuda a los niños a seguir la Santa Misa, desde la Señal de la Cruz hasta la despedida.",
    },
    image: "/editorial/cat-icon-mass.jpg",
    alt: { en: "Chalice, host, and Missal for Holy Mass", es: "Cáliz, hostia y Misal para la Santa Misa" },
    topic: "mass" as const,
    href: "/resources?category=the-mass",
  },
  {
    title: { en: "The Sacraments", es: "Los Sacramentos" },
    text: {
      en: "Pages for First Reconciliation, First Holy Communion, and Confirmation.",
      es: "Páginas para la Primera Reconciliación, la Primera Comunión y la Confirmación.",
    },
    image: "/editorial/cat-icon-sacraments.jpg",
    alt: { en: "Baptismal shell, candle, and stole for the sacraments", es: "Concha bautismal, cirio y estola para los sacramentos" },
    topic: "all" as const,
    sacraments: true,
    href: "/resources?category=sacraments",
  },
  {
    title: { en: "The Saints", es: "Los Santos" },
    text: {
      en: "Short saint stories for class, the home, and family viewing.",
      es: "Historias breves de los santos para la clase, el hogar y la familia.",
    },
    image: "/editorial/cat-icon-saints.jpg",
    alt: { en: "Stand-up saint, coloring page, and pencils", es: "Santo para armar, hoja para colorear y lápices" },
    topic: "saints" as const,
    href: "/resources?category=saints",
  },
  {
    title: { en: "Advent & Christmas", es: "Adviento y Navidad" },
    text: {
      en: "Pages for Advent, Christmas, and the feast days that follow.",
      es: "Páginas para Adviento, Navidad y las fiestas que siguen.",
    },
    image: "/editorial/cat-icon-advent-christmas.jpg",
    alt: { en: "Star of Bethlehem, manger, and Advent wreath", es: "Estrella de Belén, pesebre y corona de Adviento" },
    topic: "year" as const,
    href: "/resources?category=advent-christmas",
  },
  {
    title: { en: "Lent & Easter", es: "Cuaresma y Pascua" },
    text: {
      en: "Pages for Lent, Holy Week, and Easter.",
      es: "Páginas para la Cuaresma, la Semana Santa y la Pascua.",
    },
    image: "/editorial/cat-icon-lent-easter.jpg",
    alt: { en: "Lenten cross, palm branches, and Easter lilies", es: "Cruz de Cuaresma, palmas y azucenas de Pascua" },
    topic: "year" as const,
    href: "/resources?category=lent-easter",
  },
  {
    title: { en: "Liturgical Year", es: "Año Litúrgico" },
    text: {
      en: "Pages that follow the whole Church year.",
      es: "Páginas que siguen todo el año de la Iglesia.",
    },
    image: "/editorial/cat-icon-liturgical-year.jpg",
    alt: { en: "Church year wheel with Advent, Christmas, Lent, and Easter", es: "Rueda del año de la Iglesia con Adviento, Navidad, Cuaresma y Pascua" },
    topic: "year" as const,
    href: "/resources?category=liturgical-year",
  },
];

const COPY = {
  en: {
    kicker: "For catechists, parish directors, and families",
    title: "Free Catholic worksheets for your parish.",
    lede: "Print for one class, or share with every catechist. Always free. No sign-up needed. English & Español.",
    utilityPrint: "Free to Print for Your Parish",
    utilityBilingual: "English and Spanish",
    utilityPermission: "Free to copy and share",
    quickFindTitle: "Find a sheet",
    quickSacraments: "Sacraments",
    quickGrades: "Grades",
    quickYearSaints: "Church year and saints",
    permissionEyebrow: "Free to copy for your parish",
    permissionItems: ["Photocopy for every CCD class", "Email to your catechists", "Share the link in the bulletin"],
    permissionNote: "No sign-up needed.",
    spotlightTitle: "This Sunday and the next feast",
    spotlightLead: "A short idea for class, then one click to the matching sheet or saint story.",
    filterTitle: "Find a sheet",
    topicLabel: "By sacrament or topic",
    gradeLabel: "By grade",
    featured: "Ready to print",
    openPrint: "Open and print",
    openPage: "Open this page",
    emptyTitle: "We do not have this sheet yet.",
    emptyBody:
      "Ask for it below. We will make it free for every parish.",
    emptyCta: "Ask for a sheet for your parish",
    saintsNote: "Saint stories already published",
    categoriesTitle: "Browse by Category",
    categoryCta: "See the sheets →",
    footer: "Free Catholic resources for every parish and home.",
    footerNote:
      "CatholicProjects is an independent Catholic apostolate and does not claim parish, diocesan, or ecclesial endorsement unless specifically stated.",
    home: "CatholicProjects.org",
    saints: "Saint stories",
  },
  es: {
    kicker: "Para catequistas, directores parroquiales y familias",
    title: "Hojas católicas gratuitas para tu parroquia.",
    lede: "Imprime para una clase, o compártelas con cada catequista. Siempre gratis. Sin registro. Inglés y Español.",
    utilityPrint: "Gratis para imprimir en tu parroquia",
    utilityBilingual: "Inglés y Español",
    utilityPermission: "Gratis para copiar y compartir",
    quickFindTitle: "Encuentra una hoja",
    quickSacraments: "Sacramentos",
    quickGrades: "Grados",
    quickYearSaints: "Año de la Iglesia y santos",
    permissionEyebrow: "Gratis para copiar en tu parroquia",
    permissionItems: ["Fotocopia para cada clase de catequesis", "Envía a tus catequistas", "Comparte el enlace en el boletín"],
    permissionNote: "Sin registro.",
    spotlightTitle: "Este domingo y la próxima fiesta",
    spotlightLead: "Una idea breve para la clase, y un clic a la hoja o a la historia del santo.",
    filterTitle: "Encuentra una hoja",
    topicLabel: "Por sacramento o tema",
    gradeLabel: "Por grado",
    featured: "Lista para imprimir",
    openPrint: "Abrir e imprimir",
    openPage: "Abrir esta página",
    emptyTitle: "Todavía no tenemos esta hoja.",
    emptyBody:
      "Pídela abajo. La haremos gratis para cada parroquia.",
    emptyCta: "Pedir una hoja para tu parroquia",
    saintsNote: "Historias de santos ya publicadas",
    categoriesTitle: "Buscar por categoría",
    categoryCta: "Ver las hojas →",
    footer: "Recursos católicos gratuitos para cada parroquia y hogar.",
    footerNote:
      "CatholicProjects es un apostolado católico independiente y no afirma el respaldo de una parroquia, diócesis u otra autoridad eclesial, salvo que se indique expresamente.",
    home: "CatholicProjects.org",
    saints: "Historias de los santos",
  },
} as const;

export default function ResourcesHub({ spotlight }: { spotlight: CatechistSpotlight }) {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [topic, setTopic] = useState<TopicId>("all");
  const [grade, setGrade] = useState<GradeId>("all");
  const [sacramentsOnly, setSacramentsOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");
    setTopic(topicFromQuery(category) === "all" && params.get("topic") ? topicFromQuery(params.get("topic")) : topicFromQuery(category));
    setGrade(gradeFromQuery(params.get("grade")));
    setSacramentsOnly(sacramentsFromQuery(category));
  }, []);

  const filterHref = (nextTopic: TopicId, nextGrade: GradeId, sacraments: boolean) => {
    const params = new URLSearchParams();
    if (sacraments) params.set("category", "sacraments");
    else if (nextTopic !== "all") params.set("topic", nextTopic);
    if (nextGrade !== "all") params.set("grade", nextGrade);
    const qs = params.toString();
    return qs ? `/resources?${qs}` : "/resources";
  };

  const writeQuery = (nextTopic: TopicId, nextGrade: GradeId, sacraments: boolean) => {
    window.history.replaceState(null, "", filterHref(nextTopic, nextGrade, sacraments));
  };

  const chooseTopic = (next: TopicId) => {
    setTopic(next);
    setSacramentsOnly(false);
    writeQuery(next, grade, false);
  };

  const chooseGrade = (next: GradeId) => {
    setGrade(next);
    writeQuery(topic, next, sacramentsOnly);
  };

  const jumpToFinder = () => {
    document.getElementById("finder")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const quickFind = (nextTopic: TopicId, nextGrade: GradeId, sacraments = false) => {
    setTopic(nextTopic);
    setGrade(nextGrade);
    setSacramentsOnly(sacraments);
    writeQuery(nextTopic, nextGrade, sacraments);
    jumpToFinder();
  };

  const visible = useMemo(
    () => CATALOG.filter((item) => matchesFilters(item, topic, grade, sacramentsOnly)),
    [topic, grade, sacramentsOnly],
  );
  const featured = visible.find((item) => item.featured);
  const rest = visible.filter((item) => !item.featured);

  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <SiteNav variant="site" />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>{t.kicker}</p>
            <h1>{t.title}</h1>
            <p className={styles.lede}>{t.lede}</p>
          </div>
          <aside className={styles.quickFind} aria-labelledby="quick-find-title">
            <h2 id="quick-find-title">{t.quickFindTitle}</h2>
            <div className={styles.quickGroup}>
              <p>{t.quickSacraments}</p>
              <div>
                <Link
                  href={filterHref("communion", "all", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("communion", "all");
                  }}
                >
                  {lang === "es" ? "Primera Comunión" : "First Holy Communion"}
                </Link>
                <Link
                  href={filterHref("reconciliation", "all", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("reconciliation", "all");
                  }}
                >
                  {lang === "es" ? "Reconciliación" : "Reconciliation"}
                </Link>
                <Link
                  href={filterHref("confirmation", "all", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("confirmation", "all");
                  }}
                >
                  {lang === "es" ? "Confirmación" : "Confirmation"}
                </Link>
              </div>
            </div>
            <div className={styles.quickGroup}>
              <p>{t.quickGrades}</p>
              <div>
                <Link
                  href={filterHref("all", "k2", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("all", "k2");
                  }}
                >
                  K–2
                </Link>
                <Link
                  href={filterHref("all", "g35", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("all", "g35");
                  }}
                >
                  3–5
                </Link>
                <Link
                  href={filterHref("all", "g68", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("all", "g68");
                  }}
                >
                  6–8
                </Link>
              </div>
            </div>
            <div className={styles.quickGroup}>
              <p>{t.quickYearSaints}</p>
              <div>
                <Link
                  href={filterHref("year", "all", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("year", "all");
                  }}
                >
                  {lang === "es" ? "Año Litúrgico" : "Liturgical Year"}
                </Link>
                <Link
                  href={filterHref("saints", "all", false)}
                  onClick={(event) => {
                    event.preventDefault();
                    quickFind("saints", "all");
                  }}
                >
                  {lang === "es" ? "Santos" : "Saints"}
                </Link>
              </div>
            </div>
          </aside>
        </div>
        <div className={styles.utilityStrip}>
          <p>{t.utilityPrint}</p>
          <p>{t.utilityBilingual}</p>
          <p>{t.utilityPermission}</p>
        </div>
      </header>

      <main>
        <section className={styles.section} aria-labelledby="categories-title">
          <h2 id="categories-title">{t.categoriesTitle}</h2>
          <ul className={styles.categoryGrid}>
            {CATEGORIES.map((item) => (
              <li key={item.image}>
                <Link
                  href={item.href}
                  className={styles.categoryCard}
                  onClick={(event) => {
                    event.preventDefault();
                    const category = new URL(item.href, window.location.origin).searchParams.get("category");
                    const sacraments = sacramentsFromQuery(category);
                    setTopic(topicFromQuery(category));
                    setGrade("all");
                    setSacramentsOnly(sacraments);
                    window.history.replaceState(null, "", item.href);
                    jumpToFinder();
                  }}
                >
                  <span className={styles.categoryIcon}>
                    <Image src={item.image} alt={item.alt[lang]} width={1024} height={1024} sizes="144px" />
                  </span>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.text[lang]}</p>
                  <em>{t.categoryCta}</em>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="spotlight-title">
          <h2 id="spotlight-title">{t.spotlightTitle}</h2>
          <p className={styles.sectionLead}>{t.spotlightLead}</p>
          <div className={styles.spotlightGrid}>
            {[spotlight.sunday, spotlight.feast].map((card) => (
              <article key={card.kicker.en} className={styles.spotlight}>
                <div className={styles.spotlightTop}>
                  <p className={styles.eyebrow}>{card.kicker[lang]}</p>
                  <span className={styles.dateBadge}>{card.badge[lang]}</span>
                </div>
                <h3>{card.title[lang]}</h3>
                <p className={styles.date}>{card.dateLabel[lang]}</p>
                <p className={styles.tip}>{card.tip[lang]}</p>
                <div className={styles.links}>
                  {card.links.map((link) => (
                    <Link key={link.href.en} href={link.href[lang]} className={styles.actionPill}>
                      {link.label[lang]}
                      <span aria-hidden="true">→</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="finder" aria-labelledby="filter-title">
          <h2 id="filter-title">{t.filterTitle}</h2>
          <div className={styles.filters}>
            <div>
              <p className={styles.filterLabel}>{t.topicLabel}</p>
              <div className={styles.pills} role="group" aria-label={t.topicLabel}>
                {TOPICS.map((item) => (
                  <Link
                    key={item.id}
                    href={filterHref(item.id, grade, false)}
                    className={!sacramentsOnly && topic === item.id ? styles.pillOn : styles.pill}
                    aria-current={!sacramentsOnly && topic === item.id ? "page" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      chooseTopic(item.id);
                    }}
                  >
                    {item.label[lang]}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <p className={styles.filterLabel}>{t.gradeLabel}</p>
              <div className={styles.pills} role="group" aria-label={t.gradeLabel}>
                {GRADES.map((item) => (
                  <Link
                    key={item.id}
                    href={filterHref(topic, item.id, sacramentsOnly)}
                    className={grade === item.id ? styles.pillOn : styles.pill}
                    aria-current={grade === item.id ? "page" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      chooseGrade(item.id);
                    }}
                  >
                    {item.label[lang]}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {featured ? (
            <article className={styles.feature}>
              <div className={styles.featureArt}>
                {featured.image ? (
                  <Image
                    src={featured.image}
                    alt={featured.title[lang]}
                    width={560}
                    height={720}
                    priority
                  />
                ) : null}
              </div>
              <div className={styles.featureBody}>
                <p className={styles.meta}>
                  {t.featured} · {gradeLabel(featured, lang)} · {featured.time[lang]}
                </p>
                <h3>{featured.title[lang]}</h3>
                <p>{featured.summary[lang]}</p>
                <Link href={featured.href[lang]} className={styles.goldBtn}>
                  {featured.action === "print" ? t.openPrint : t.openPage}
                </Link>
              </div>
            </article>
          ) : null}

          {visible.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyKicker}>{lang === "es" ? "Hoja pedida para la parroquia" : "A sheet for your parish"}</p>
              <strong>{t.emptyTitle}</strong>
              <p>{t.emptyBody}</p>
              <button
                type="button"
                className={styles.goldBtn}
                onClick={() => {
                  const topicLabel = TOPICS.find((item) => item.id === topic)?.label[lang] ?? "";
                  window.dispatchEvent(new CustomEvent("cp-worksheet-prefill", {
                    detail: { topic: topicLabel, grade: grade === "all" ? "" : grade },
                  }));
                  document.getElementById("ask")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                {t.emptyCta}
              </button>
            </div>
          ) : (
            <ul className={styles.grid}>
              {rest.map((item) => (
                <li key={item.id} className={styles.card}>
                  {item.image ? (
                    <div className={styles.cardSheet}>
                      <Image
                        src={item.image}
                        alt={item.title[lang]}
                        width={432}
                        height={576}
                        className={styles.cardImage}
                      />
                    </div>
                  ) : (
                    <div className={styles.cardPlate}>
                      <p>{t.saintsNote}</p>
                      <strong>{item.title[lang]}</strong>
                    </div>
                  )}
                  <p className={styles.meta}>
                    {gradeLabel(item, lang)} · {item.time[lang]}
                  </p>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.summary[lang]}</p>
                  <Link href={item.href[lang]} className={styles.goldBtn}>
                    {item.action === "print" ? t.openPrint : t.openPage}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className={styles.permission}>
          <p className={styles.permissionEyebrow}>{t.permissionEyebrow}</p>
          <ul>
            {t.permissionItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.permissionNote}>{t.permissionNote}</p>
        </aside>

        <div className={styles.tools}>
          <ParishPrepCard />
          <WorksheetRequestCard />
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>{t.footer}</p>
          <p>
            <Link href="/">{t.home}</Link>
            {" · "}
            <Link href="/resources/st-augustine-mini-stand-up-saint">{lang === "es" ? "San Agustín para armar" : "St. Augustine printable"}</Link>
            {" · "}
            <Link href="/catholic-saint-stories/saints">Saint stories</Link>
            {" · "}
            <Link href="/catholic-saint-stories/santos">Historias de santos</Link>
            {" · "}
            <Link href={lang === "es" ? "/catholic-saint-stories/apoyo" : "/catholic-saint-stories/support"}>
              {lang === "es" ? "Ayudar a que siga gratis" : "Help keep it free"}
            </Link>
            {" · "}
            <a href="mailto:team@catholicprojects.org">team@catholicprojects.org</a>
          </p>
          <p>{t.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}

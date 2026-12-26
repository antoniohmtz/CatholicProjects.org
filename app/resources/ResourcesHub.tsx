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

const COPY = {
  en: {
    kicker: "For catechists and parishioners",
    title: "Free sheets for Faith Formation and the parish home.",
    lede: "Parish catechists, DREs, and families in the pews can open a free printable, keep a short companion nearby, and be ready for CCD, Holy Mass, or the kitchen table. No login. English and Español.",
    promise:
      "Always free to print · No login or account · Ready for parish CCD, parishioners & Catholic families, Catholic schools & homeschool · English & Español.",
    spotlightTitle: "Teach This Sunday & Next Feast",
    spotlightLead: "A warm one-line tip, then one click to the matching printable or saint story.",
    filterTitle: "Find a sheet in two clicks",
    topicLabel: "By sacrament and topic",
    gradeLabel: "By grade band",
    featured: "Ready to print",
    openPrint: "Open & Print Free Sheet",
    openPage: "Open this page",
    emptyTitle: "This shelf is still being prepared.",
    emptyBody:
      "We do not yet have a free sheet for this sacrament or grade. Ask for it below, and we will make it free for every parish.",
    emptyCta: "Request a worksheet for your parish",
    saintsNote: "Saint stories already published",
    footer: "Free Catholic resources for every parish and home.",
    footerNote:
      "CatholicProjects is an independent Catholic apostolate and does not claim parish, diocesan, or ecclesial endorsement unless specifically stated.",
    home: "CatholicProjects.org",
    saints: "Saint stories",
  },
  es: {
    kicker: "Para catequistas y feligreses",
    title: "Hojas gratuitas para la catequesis y el hogar parroquial.",
    lede: "Catequistas, directores de educación religiosa y familias en las bancas pueden abrir una hoja gratuita, tener a mano un compañero breve y llegar listos a la catequesis, a la Santa Misa o a la mesa de casa. Sin registro. English y Español.",
    promise:
      "Siempre gratis para imprimir · Sin registro ni cuenta · Listo para la catequesis parroquial, feligreses y familias católicas, escuelas católicas y educación en casa · English y Español.",
    spotlightTitle: "Enseña este domingo y la próxima fiesta",
    spotlightLead: "Un consejo breve, y un clic a la hoja o a la historia del santo que corresponde.",
    filterTitle: "Encuentra una hoja en dos clics",
    topicLabel: "Por sacramento y tema",
    gradeLabel: "Por grupo de grados",
    featured: "Lista para imprimir",
    openPrint: "Abrir e imprimir la hoja gratis",
    openPage: "Abrir esta página",
    emptyTitle: "Este estante aún se está preparando.",
    emptyBody:
      "Todavía no tenemos una hoja gratuita para este sacramento o grado. Pídela abajo, y la haremos gratis para cada parroquia.",
    emptyCta: "Pedir una hoja para tu parroquia",
    saintsNote: "Historias de santos ya publicadas",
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

  const writeQuery = (nextTopic: TopicId, nextGrade: GradeId, sacraments: boolean) => {
    const params = new URLSearchParams();
    if (sacraments) params.set("category", "sacraments");
    else if (nextTopic !== "all") params.set("topic", nextTopic);
    if (nextGrade !== "all") params.set("grade", nextGrade);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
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
          <p className={styles.kicker}>{t.kicker}</p>
          <h1>{t.title}</h1>
          <p className={styles.lede}>{t.lede}</p>
        </div>
      </header>

      <div className={styles.promise}>
        <p className={styles.promiseInner}>{t.promise}</p>
      </div>

      <main>
        <section className={styles.section} aria-labelledby="spotlight-title">
          <p className={styles.eyebrow}>{t.spotlightTitle}</p>
          <h2 id="spotlight-title">{t.spotlightTitle}</h2>
          <p className={styles.sectionLead}>{t.spotlightLead}</p>
          <div className={styles.spotlightGrid}>
            {[spotlight.sunday, spotlight.feast].map((card) => (
              <article key={card.kicker.en} className={styles.spotlight}>
                <p className={styles.eyebrow}>{card.kicker[lang]}</p>
                <h3>{card.title[lang]}</h3>
                <p className={styles.date}>{card.dateLabel[lang]}</p>
                <p className={styles.tip}>{card.tip[lang]}</p>
                <div className={styles.links}>
                  {card.links.map((link) => (
                    <Link key={link.href.en} href={link.href[lang]}>
                      {link.label[lang]}
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} id="finder" aria-labelledby="filter-title">
          <p className={styles.eyebrow}>{t.filterTitle}</p>
          <h2 id="filter-title">{t.filterTitle}</h2>
          <div className={styles.filters}>
            <div>
              <p className={styles.filterLabel}>{t.topicLabel}</p>
              <div className={styles.pills} role="group" aria-label={t.topicLabel}>
                {TOPICS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={!sacramentsOnly && topic === item.id ? styles.pillOn : styles.pill}
                    aria-pressed={!sacramentsOnly && topic === item.id}
                    onClick={() => chooseTopic(item.id)}
                  >
                    {item.label[lang]}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className={styles.filterLabel}>{t.gradeLabel}</p>
              <div className={styles.pills} role="group" aria-label={t.gradeLabel}>
                {GRADES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={grade === item.id ? styles.pillOn : styles.pill}
                    aria-pressed={grade === item.id}
                    onClick={() => chooseGrade(item.id)}
                  >
                    {item.label[lang]}
                  </button>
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
                <h2>{featured.title[lang]}</h2>
                <p>{featured.summary[lang]}</p>
                <Link href={featured.href[lang]} className={styles.goldBtn}>
                  {featured.action === "print" ? t.openPrint : t.openPage}
                </Link>
              </div>
            </article>
          ) : null}

          {visible.length === 0 ? (
            <div className={styles.empty}>
              <strong>{t.emptyTitle}</strong>
              <p>{t.emptyBody}</p>
              <a className={styles.textLink} href="#ask">{t.emptyCta}</a>
            </div>
          ) : (
            <ul className={styles.grid}>
              {rest.map((item) => (
                <li key={item.id} className={styles.card}>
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
            <Link href={lang === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints"}>{t.saints}</Link>
            {" · "}
            <a href="mailto:team@catholicprojects.org">team@catholicprojects.org</a>
          </p>
          <p>{t.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}

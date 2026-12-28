"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PATHS, SOCIAL } from "../_lib/seo";
import { SUPPORT_PREVIEW_VIDEOS as VIDEOS } from "../_lib/videos";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import ReachStrip, { LangBadge } from "./ReachStrip";

/* =============================================================
   Catholic Saint Stories — Support / Apoyo

   High-trust ivory donation page (EN + ES).
   Stripe links must stay exactly as written — never rename or replace them.
     /catholic-saint-stories/support  → initialLang="en"
     /catholic-saint-stories/apoyo    → initialLang="es"
   ============================================================= */

const CONTACT = "team@catholicprojects.org";

/* Per-tier Stripe Payment Links — do not change these URLs.
   0 = $5/mo · 1 = $15/mo · 2 = $25/mo · 3 = $50/mo+ */
const TIER_LINKS = [
  "https://buy.stripe.com/8x2aEW3G01yN6ic0yg0Ba02", // $5/mo
  "https://buy.stripe.com/bJe7sK5O8cdr7mggxe0Ba04", // $15/mo
  "https://buy.stripe.com/7sYeVcb8selzeOI2Go0Ba05", // $25/mo
  "https://buy.stripe.com/6oU28q5O87Xb9uo94M0Ba03", // $50/mo+
] as const;
const GIVE_ONCE_LINK = "https://buy.stripe.com/28EbJ0ekEa5jdKE3Ks0Ba06"; // one-time gift
const TIER_AMOUNTS = [5, 15, 25, 50] as const;
const DEFAULT_TIER = 1;

const EXPLORE = {
  en: {
    stories: "/catholic-saint-stories/saints",
    printables: "/printables",
  },
  es: {
    stories: "/catholic-saint-stories/santos",
    printables: "/es/imprimibles",
  },
} as const;

type Lang = "en" | "es";
type GiveMode = "monthly" | "once";

const COPY = {
  en: {
    kicker: "Support the Mission",
    h1: "Help bring the saints to young people.",
    hook: "Every day, a saint’s story appears in someone’s feed. More than 40,000 people now follow along. Your support helps the next story reach someone who needs it.",
    giveH: "Support the Mission",
    giveP: "Choose a monthly gift or a one-time gift. Each one keeps this work free and growing.",
    monthly: "Monthly",
    onceMode: "One-time",
    mostCommon: "Suggested",
    fiftyPlus: "+",
    impact: {
      monthly: [
        "Helps keep bilingual Catholic printables free for catechists and families.",
        "Suggested — helps fund new cinematic saint stories reaching young Catholics every week.",
        "Helps produce bilingual saint stories and expand reach across Instagram, YouTube, Facebook, and TikTok.",
        "Sustains both Catholic Saint Stories and free CatholicProjects.org resources for parishes worldwide.",
      ],
      once: "Every one-time gift goes directly toward new cinematic saint stories and free Catholic resources.",
    },
    giveMonthly: "Give",
    perMonth: "/ month",
    giveOnceCta: "Make a one-time gift →",
    trust: "Your support helps make saint videos and free Catholic printables · Secure Stripe checkout · Cancel anytime",
    trustOnce: "Your support helps make saint videos and free Catholic printables · Secure Stripe checkout",
    pillarsH: "What your support makes possible",
    pillar1Kicker: "Catholic Saint Stories",
    pillar1H: "The moment in the feed",
    pillar1P:
      "In the middle of an ordinary scroll, a saint appears: how they lived, how they served Our Lord, even to their death. That one moment can plant a spark that leads a younger Catholic back to their local parish.",
    pillar2Kicker: "CatholicProjects.org",
    pillar2H: "Free bilingual printables for Religious Education",
    pillar2P:
      "CatholicProjects.org offers free printables in English and Spanish, so catechists and Catholic families can focus on teaching the Faith.",
    subjects: [
      "Prayers",
      "The Mass · Coming soon",
      "The Sacraments · Coming soon",
      "Lives of the Saints · Coming soon",
      "Advent & Christmas · Coming soon",
      "Lent & Easter · Coming soon",
      "The Liturgical Year · Coming soon",
    ],
    watchH2: "See the quality your support funds",
    watchNote: "We use AI tools to create the visuals. Every story is researched from Catholic sources.",
    play: "Play",
    follow: "Follow along on",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    roadmapH: "Where your support takes us next",
    roadmapP:
      "Every monthly and one-time gift helps grow what is already live—and build the next three steps of this mission.",
    roadmap: [
      {
        n: "01",
        title: "5-minute cinematic saint stories",
        body: "Expanding Catholic Saint Stories from 1-minute shorts into deeper, 5-minute cinematic films that bring the lives of the saints to life across every social platform.",
      },
      {
        n: "02",
        title: "More free worksheets & activities",
        body: "Scaling our bilingual library of Religious Education worksheets, reference sheets, and classroom activities across every core Catholic subject—always free for catechists and families.",
      },
      {
        n: "03",
        title: "Helping parishes with the paperwork",
        body: "I built a Religious Education portal for my own parish. I hope to offer it to other parishes one day, so they can spend less time on paperwork and more time teaching the Faith.",
      },
    ],
    giveCloseH: "Help make an impact",
    giveCloseP:
      "Our goal is to offer these videos and resources free for Catholic parishes and for Catholics around the world. Let’s help bring young people back to Christ, one saint at a time.",
    exploreH: "Not ready to give today? Explore and share the mission:",
    exploreStories: "Watch all 16 Saint Stories",
    explorePrintables: "Browse free Catholic printables",
    behindH: "Who is behind CatholicProjects.org",
    behindP:
      "Both projects were started by Antonio Hipolito, a Catholic catechist who has taught for the past four years at a parish in California. He started Catholic Saint Stories to bring the saints to young people on social media, where more than 40,000 people now follow along. CatholicProjects.org gives parishes and families free resources, in English and Spanish, to help teach the Faith.",
    fineH: "A note about your gift",
    fine:
      "CatholicProjects is an independent Catholic project, not a 501(c)(3). Contributions are not tax-deductible. Your support is voluntary, received as ordinary income, reported properly, and spent on the work described above. Gifts support CatholicProjects.org and Catholic Saint Stories. They are not donations to any parish.",
    notDeductible: "not tax-deductible",
    ask: "Questions?",
    saintsPray: "All Saints, pray for us.",
    amdg: "A.M.D.G.",
    modeLabel: "Gift type",
    amountLabel: "Monthly amount",
  },
  es: {
    kicker: "Apoyar la misión",
    h1: "Ayúdanos a acercar los santos a los jóvenes.",
    hook: "Cada día, la historia de un santo aparece en las redes de alguien. Más de 40,000 personas ya nos siguen. Tu apoyo ayuda a que la próxima historia llegue a quien la necesita.",
    giveH: "Apoyar la misión",
    giveP: "Elige un aporte mensual o un donativo único. Cada uno mantiene este trabajo gratuito y en crecimiento.",
    monthly: "Mensual",
    onceMode: "Único",
    mostCommon: "Sugerido",
    fiftyPlus: "+",
    impact: {
      monthly: [
        "Ayuda a mantener gratis los imprimibles católicos para catequistas y familias.",
        "Sugerido — ayuda a producir nuevas historias de santos que llegan a jóvenes cada semana.",
        "Ayuda a producir historias bilingües y ampliar el alcance en Instagram, YouTube, Facebook y TikTok.",
        "Sostiene tanto Catholic Saint Stories como los recursos gratuitos de CatholicProjects.org en todo el mundo.",
      ],
      once: "Cada donativo único se destina directamente a nuevas historias de santos y recursos católicos gratuitos.",
    },
    giveMonthly: "Donar",
    perMonth: "/ mes",
    giveOnceCta: "Hacer un donativo único →",
    trust: "Tu apoyo ayuda a crear videos de santos y materiales católicos gratuitos · Pago seguro con Stripe · Cancela cuando quieras",
    trustOnce: "Tu apoyo ayuda a crear videos de santos y materiales católicos gratuitos · Pago seguro con Stripe",
    pillarsH: "Lo que tu apoyo hace posible",
    pillar1Kicker: "Catholic Saint Stories",
    pillar1H: "El momento en las redes",
    pillar1P:
      "En medio de un recorrido cualquiera, aparece un santo: cómo vivió, cómo sirvió a Nuestro Señor, hasta dar la vida. Ese solo momento puede encender una chispa que lleve a un católico más joven de vuelta a su parroquia.",
    pillar2Kicker: "CatholicProjects.org",
    pillar2H: "Hojas bilingües gratuitas para la Educación Religiosa",
    pillar2P:
      "CatholicProjects.org ofrece materiales gratuitos para imprimir en español e inglés, para que catequistas y familias católicas puedan enfocarse en enseñar la fe.",
    subjects: [
      "Oraciones",
      "La Santa Misa · Próximamente",
      "Los Sacramentos · Próximamente",
      "Vidas de los Santos · Próximamente",
      "Adviento y Navidad · Próximamente",
      "Cuaresma y Pascua · Próximamente",
      "El Año Litúrgico · Próximamente",
    ],
    watchH2: "Mira la calidad que tu apoyo sostiene",
    watchNote: "Usamos herramientas de inteligencia artificial para crear las imágenes. Cada historia se investiga en fuentes católicas.",
    play: "Reproducir",
    follow: "Síguenos en",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    roadmapH: "Hacia dónde nos lleva tu apoyo",
    roadmapP:
      "Cada donativo mensual o único ayuda a sostener lo que ya existe y a construir los próximos tres pasos de esta misión.",
    roadmap: [
      {
        n: "01",
        title: "Historias cinematográficas de 5 minutos",
        body: "Ampliar Catholic Saint Stories de videos cortos de 1 minuto a relatos cinematográficos de 5 minutos que den a conocer la vida de los santos en cada red social.",
      },
      {
        n: "02",
        title: "Más hojas de trabajo y actividades gratis",
        body: "Ampliar nuestra biblioteca bilingüe de hojas de trabajo, hojas de referencia y actividades de Educación Religiosa en cada tema católico, siempre gratis para catequistas y familias.",
      },
      {
        n: "03",
        title: "Ayudar a las parroquias con el papeleo",
        body: "Creé un portal de catecismo para mi propia parroquia. Espero poder ofrecerlo algún día a otras parroquias, para que dediquen menos tiempo al papeleo y más a enseñar la fe.",
      },
    ],
    giveCloseH: "Ayuda a lograr un impacto",
    giveCloseP:
      "Nuestro objetivo es ofrecer estos videos y recursos gratis para las parroquias católicas y para los católicos en todo el mundo. Ayudemos a los jóvenes a volver a Cristo, un santo a la vez.",
    exploreH: "¿Aún no estás listo para dar hoy? Explora y comparte la misión:",
    exploreStories: "Ver las 16 historias de los santos",
    explorePrintables: "Explorar hojas católicas gratis",
    behindH: "Quién está detrás de CatholicProjects.org",
    behindP:
      "Ambos proyectos fueron iniciados por Antonio Hipolito, un catequista católico que ha enseñado durante los últimos cuatro años en una parroquia de California. Comenzó Catholic Saint Stories para acercar a los santos a los jóvenes en redes sociales, donde ya lo siguen más de 40,000 personas. CatholicProjects.org ofrece a parroquias y familias recursos gratuitos, en inglés y en español, para ayudar a enseñar la Fe.",
    fineH: "Una nota sobre tu aporte",
    fine:
      "CatholicProjects es un proyecto católico independiente, no una 501(c)(3). Los aportes no son deducibles de impuestos. Tu apoyo es voluntario, se recibe como ingreso ordinario, se declara correctamente y se destina al trabajo descrito arriba. Tu apoyo es para CatholicProjects.org y Catholic Saint Stories. No es un donativo a ninguna parroquia.",
    notDeductible: "no son deducibles de impuestos",
    ask: "¿Preguntas?",
    saintsPray: "Todos los santos, rueguen por nosotros.",
    amdg: "A.M.D.G.",
    modeLabel: "Tipo de aporte",
    amountLabel: "Cantidad mensual",
  },
} as const;

function useLang(initial: Lang) {
  const router = useRouter();
  const lang = initial;
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== "en") return;
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "es") {
      router.replace(PATHS.es);
      return;
    }
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("cst-lang");
    } catch {
      /* ignore */
    }
    if (saved) return;
    if ((navigator.language || "").toLowerCase().startsWith("es")) {
      router.replace(PATHS.es);
    }
  }, [lang, router]);
}

function PlayIcon() {
  return (
    <svg className="sp-playIcon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="rgba(15,12,10,.72)" />
      <path d="M10 8.2v7.6L16.2 12 10 8.2z" fill="#FFFFFF" />
    </svg>
  );
}

function monthlyCta(t: (typeof COPY)[Lang], amount: number, plus: boolean) {
  return `${t.giveMonthly} $${amount}${plus ? t.fiftyPlus : ""} ${t.perMonth} →`;
}

function GiveCard({
  id,
  heading,
  body,
  t,
  tone = "hero",
}: {
  id: string;
  heading: string;
  body: string;
  t: (typeof COPY)[Lang];
  tone?: "hero" | "close";
}) {
  const [mode, setMode] = useState<GiveMode>("monthly");
  const [tier, setTier] = useState(DEFAULT_TIER);
  const amount = TIER_AMOUNTS[tier];
  const href = mode === "once" ? GIVE_ONCE_LINK : TIER_LINKS[tier];
  const impact = mode === "once" ? t.impact.once : t.impact.monthly[tier];
  const cta = mode === "once" ? t.giveOnceCta : monthlyCta(t, amount, tier === 3);

  return (
    <section className={`sp-giveCard sp-giveCard-${tone}`} id={id} aria-labelledby={`${id}-h`}>
      <p className="sp-giveCross" aria-hidden="true">
        ✠
      </p>
      <h2 id={`${id}-h`} className="sp-giveH">
        {heading}
      </h2>
      <p className="sp-giveP">{body}</p>

      <div className="sp-mode" role="tablist" aria-label={t.modeLabel}>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "monthly"}
          className={mode === "monthly" ? "sp-modeOn" : "sp-modeBtn"}
          onClick={() => setMode("monthly")}
        >
          {t.monthly}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "once"}
          className={mode === "once" ? "sp-modeOn" : "sp-modeBtn"}
          onClick={() => setMode("once")}
        >
          {t.onceMode}
        </button>
      </div>

      {mode === "monthly" ? (
        <div className="sp-chips" role="radiogroup" aria-label={t.amountLabel}>
          {TIER_AMOUNTS.map((value, i) => {
            const selected = tier === i;
            return (
              <button
                key={`${id}-${value}`}
                type="button"
                role="radio"
                aria-checked={selected}
                className={selected ? "sp-chipOn" : "sp-chip"}
                onClick={() => setTier(i)}
              >
                {i === DEFAULT_TIER ? <span className="sp-chipBadge">{t.mostCommon}</span> : null}
                <span className="sp-chipAmt">
                  ${value}
                  {i === 3 ? t.fiftyPlus : ""}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <p className="sp-impact">{impact}</p>
      <a className="sp-giveCta" href={href} target="_blank" rel="noopener noreferrer">
        {cta}
      </a>
      <p className="sp-trust">{mode === "once" ? t.trustOnce : t.trust}</p>
    </section>
  );
}

export default function SupportPage({ initialLang = "en" }: { initialLang?: Lang }) {
  useLang(initialLang);
  const t = COPY[initialLang];
  const explore = EXPLORE[initialLang];
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="sp">
      <style>{CSS}</style>
      <SiteNav variant="site" />

      <main className="sp-main">
        <article className="sp-sheet">
          <section className="sp-hero">
            <div className="sp-heroIntro">
              <p className="sp-kicker">{t.kicker}</p>
              <h1 className="sp-h1">{t.h1}</h1>
              <p className="sp-lead">{t.hook}</p>
            </div>
            <GiveCard id="sp-give-top" heading={t.giveH} body={t.giveP} t={t} />
          </section>

          <ReachStrip lang={initialLang} />

          <section className="sp-pillars" aria-labelledby="sp-pillars-h">
            <h2 id="sp-pillars-h" className="sp-h2">
              {t.pillarsH}
            </h2>
            <div className="sp-pillarGrid">
              <article className="sp-pillar">
                <p className="sp-pillarKicker">{t.pillar1Kicker}</p>
                <h3 className="sp-h3">{t.pillar1H}</h3>
                <p>{t.pillar1P}</p>
              </article>
              <article className="sp-pillar">
                <p className="sp-pillarKicker">{t.pillar2Kicker}</p>
                <h3 className="sp-h3">{t.pillar2H}</h3>
                <p>{t.pillar2P}</p>
                <ul className="sp-subjects">
                  {t.subjects.map((subject) => (
                    <li key={subject}>{subject}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          <section className="sp-watch" aria-labelledby="sp-watch-h">
            <h2 id="sp-watch-h" className="sp-h2">
              {t.watchH2}
            </h2>
            <p className="sp-roadmapLead">{t.watchNote}</p>
            <div className="sp-videos">
              {VIDEOS.map((video) => {
                const title = initialLang === "es" ? video.titleEs : video.titleEn;
                const isPlaying = playing === video.id;
                return (
                  <figure key={video.id} className="sp-video">
                    <div className="sp-videoFrame">
                      {isPlaying ? (
                        <iframe
                          title={title}
                          src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                        />
                      ) : (
                        <button
                          type="button"
                          className="sp-thumb"
                          onClick={() => setPlaying(video.id)}
                          aria-label={`${t.play}: ${title}`}
                        >
                          <img
                            src={video.cover}
                            alt=""
                            width={1080}
                            height={1920}
                            loading="eager"
                            decoding="async"
                          />
                          <LangBadge videoLang={video.lang} />
                          <PlayIcon />
                        </button>
                      )}
                    </div>
                    <figcaption className="sp-videoCap">{title}</figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="sp-follow">
              {t.follow}{" "}
              <a href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer">
                {t.youtube}
              </a>
              {", "}
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer">
                {t.instagram}
              </a>
              {", "}
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer">
                {t.facebook}
              </a>
              {", "}
              <a href={SOCIAL.tiktok} target="_blank" rel="noopener noreferrer">
                {t.tiktok}
              </a>
              .
            </p>
          </section>

          <section className="sp-roadmap" aria-labelledby="sp-roadmap-h">
            <h2 id="sp-roadmap-h" className="sp-h2">
              {t.roadmapH}
            </h2>
            <p className="sp-roadmapLead">{t.roadmapP}</p>
            <ol className="sp-roadmapGrid">
              {t.roadmap.map((step) => (
                <li key={step.n} className="sp-roadmapCard">
                  <p className="sp-roadmapNum" aria-hidden="true">
                    {step.n}
                  </p>
                  <h3 className="sp-h3">{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="sp-closeBand" aria-labelledby="sp-close-h">
            <div className="sp-closeCopy">
              <p className="sp-kicker">{t.kicker}</p>
              <h2 id="sp-close-h" className="sp-h2">
                {t.giveCloseH}
              </h2>
              <p className="sp-closeP">{t.giveCloseP}</p>
              <p className="sp-pray">{t.saintsPray}</p>
            </div>
            <GiveCard id="sp-give-close" heading={t.giveH} body={t.giveP} t={t} tone="close" />
          </section>

          <nav className="sp-explore" aria-label={t.exploreH}>
            <p className="sp-exploreH">{t.exploreH}</p>
            <div className="sp-exploreLinks">
              <Link className="sp-exploreLink" href={explore.stories}>
                {t.exploreStories}
              </Link>
              <Link className="sp-exploreLink" href={explore.printables}>
                {t.explorePrintables}
              </Link>
            </div>
          </nav>

          <section className="sp-behind" aria-labelledby="sp-behind-h">
            <h2 id="sp-behind-h" className="sp-behindH">
              {t.behindH}
            </h2>
            <p>{t.behindP}</p>
          </section>

          <section className="sp-fine" aria-labelledby="sp-fine-h">
            <h2 id="sp-fine-h" className="sp-fineH">
              {t.fineH}
            </h2>
            <p>
              {t.fine.split(t.notDeductible).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <strong>{t.notDeductible}</strong>}
                </span>
              ))}
            </p>
            <p className="sp-ask">
              {t.ask}{" "}
              <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
            </p>
          </section>

          <p className="sp-amdg">{t.amdg}</p>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

const CSS = `
.sp{
  --bg:#FAF8F4;
  --paper:#FFFFFF;
  --parchment:#F3EFE6;
  --ink:#1F1B18;
  --body:#3B3530;
  --muted:#5F5348;
  --faint:#8A7D70;
  --line:#E6DFD5;
  --crimson:#6E1926;
  --crimson-deep:#5A1420;
  --gold:#9E7328;
  --gold-bright:#C9A24B;
  --gold-line:rgba(158,115,40,.45);
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;
  --sans:var(--lp-sans),"DM Sans",system-ui,sans-serif;
  min-height:100svh;
  display:flex;
  flex-direction:column;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.sp,.sp *,.sp *::before,.sp *::after{box-sizing:border-box;}
.sp a{color:inherit;}
.sp a:focus-visible,.sp button:focus-visible{outline:2px solid var(--crimson);outline-offset:3px;}

.sp-main{
  flex:1;
  width:100%;
  padding:clamp(20px,3.5vw,36px) 20px clamp(40px,6vw,64px);
}

.sp-sheet{
  width:min(1120px,100%);
  margin:0 auto;
  padding:clamp(22px,3.2vw,34px) clamp(18px,3vw,36px) clamp(28px,3.4vw,38px);
  background:var(--paper);
  border:1px solid var(--line);
  box-shadow:0 1px 0 rgba(158,115,40,.12);
}

.sp-hero{
  display:grid;
  grid-template-columns:minmax(0,1.15fr) minmax(320px,.9fr);
  gap:28px 32px;
  align-items:start;
}
.sp-kicker{
  margin:0 0 10px;
  color:var(--crimson);
  font-size:12px;
  font-weight:700;
  letter-spacing:.16em;
  text-transform:uppercase;
}
.sp-h1{
  margin:0 0 16px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(2.15rem,3.8vw,3.05rem);
  line-height:1.08;
  letter-spacing:-.02em;
  color:var(--ink);
}
.sp-lead{
  margin:0;
  max-width:58ch;
  color:var(--body);
  font-size:1.04rem;
  line-height:1.64;
}

.sp-h2{
  margin:0 0 12px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.35rem,2.1vw,1.65rem);
  line-height:1.22;
  color:var(--ink);
}
.sp-h3{
  margin:0 0 10px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.22rem,1.8vw,1.42rem);
  line-height:1.25;
  color:var(--ink);
}

.sp-giveCard{
  position:relative;
  padding:26px 22px 22px;
  background:var(--parchment);
  border:1px solid var(--gold-line);
  box-shadow:inset 0 3px 0 var(--crimson), 0 10px 28px rgba(31,27,24,.06);
}
.sp-giveCard-close{
  background:#FFFDF9;
  box-shadow:inset 0 3px 0 var(--crimson);
}
.sp-giveCross{
  margin:0 0 8px;
  color:var(--gold);
  font-size:18px;
  line-height:1;
}
.sp-giveH{
  margin:0 0 10px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.45rem,2vw,1.75rem);
  line-height:1.15;
  color:var(--ink);
}
.sp-giveP{
  margin:0 0 16px;
  color:var(--body);
  font-size:14.5px;
  line-height:1.55;
}

.sp-mode{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:0;
  margin:0 0 14px;
  padding:3px;
  background:#E9E2D6;
  border:1px solid var(--line);
}
.sp-modeBtn,
.sp-modeOn{
  min-height:40px;
  padding:8px 10px;
  border:0;
  background:transparent;
  color:var(--muted);
  font:inherit;
  font-size:14px;
  font-weight:700;
  cursor:pointer;
}
.sp-modeOn{
  background:var(--paper);
  color:var(--crimson);
  box-shadow:0 0 0 1px var(--gold-line);
}

.sp-chips{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:8px;
  margin:0 0 14px;
}
.sp-chip,
.sp-chipOn{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  min-height:58px;
  padding:16px 6px 10px;
  border:1px solid var(--line);
  background:var(--paper);
  color:var(--ink);
  font:inherit;
  cursor:pointer;
}
.sp-chipOn{
  border-color:var(--crimson);
  background:#F8F1F2;
  box-shadow:inset 0 0 0 1px var(--crimson);
}
.sp-chipAmt{
  font-family:var(--sans);
  font-size:1.15rem;
  font-weight:700;
  font-variant-numeric:lining-nums tabular-nums;
  line-height:1;
}
.sp-chipBadge{
  position:absolute;
  top:-8px;
  left:50%;
  transform:translateX(-50%);
  padding:2px 6px;
  background:var(--gold);
  color:#FFFFFF;
  font-size:9.5px;
  font-weight:700;
  letter-spacing:.04em;
  text-transform:uppercase;
  white-space:nowrap;
  line-height:1.2;
}

.sp-impact{
  margin:0 0 14px;
  min-height:2.8em;
  color:var(--body);
  font-size:14px;
  line-height:1.5;
}
.sp-giveCta{
  display:flex;
  align-items:center;
  justify-content:center;
  width:100%;
  min-height:52px;
  padding:12px 16px;
  background:var(--crimson);
  text-decoration:none;
  font-size:16px;
  font-weight:700;
  transition:background 140ms ease;
}
.sp a.sp-giveCta,
.sp a.sp-giveCta:link,
.sp a.sp-giveCta:visited,
.sp a.sp-giveCta:hover,
.sp a.sp-giveCta:active,
.sp a.sp-giveCta:focus{
  color:#FFFFFF;
}
.sp-giveCta:hover{background:var(--crimson-deep);}
.sp-trust{
  margin:12px 0 0;
  color:var(--faint);
  font-size:12.5px;
  line-height:1.5;
  text-align:center;
}

.sp .cst-reach{
  margin-top:28px;
  padding:20px 18px 18px;
  background:var(--parchment);
  border:1px solid var(--line);
  border-top:1px solid var(--gold-line);
}

.sp-pillars{
  margin:30px 0 0;
  padding:26px 0 0;
  border-top:1px solid var(--line);
}
.sp-pillarGrid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:14px;
}
.sp-pillar{
  padding:22px 20px 22px;
  border:1px solid var(--line);
  background:linear-gradient(180deg,#FFFDF9 0%, var(--parchment) 100%);
  box-shadow:inset 0 2px 0 var(--gold-bright);
}
.sp-pillarKicker{
  margin:0 0 8px;
  color:var(--crimson);
  font-size:12px;
  font-weight:700;
  letter-spacing:.12em;
  text-transform:uppercase;
}
.sp-pillar p{
  margin:0;
  color:var(--body);
  font-size:15px;
  line-height:1.62;
}
.sp-subjects{
  display:flex;
  flex-wrap:wrap;
  gap:8px;
  margin:14px 0 0;
  padding:0;
  list-style:none;
}
.sp-subjects li{
  padding:5px 10px;
  border:1px solid var(--gold-line);
  background:var(--paper);
  color:var(--muted);
  font-size:12.5px;
  line-height:1.3;
}

.sp-watch{
  margin:30px 0 0;
  padding:26px 0 0;
  border-top:1px solid var(--line);
}
.sp-videos{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:14px;
}
.sp-video{margin:0;}
.sp-videoFrame{
  position:relative;
  width:100%;
  aspect-ratio:9/16;
  overflow:hidden;
  background:#1A1410;
  border:1px solid var(--line);
  box-shadow:0 8px 18px rgba(26,20,16,.08);
}
.sp-videoFrame iframe{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  border:0;
}
.sp-thumb{
  position:absolute;
  inset:0;
  display:block;
  width:100%;
  height:100%;
  padding:0;
  border:0;
  cursor:pointer;
  background:#1A1410;
}
.sp-thumb img{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  object-fit:cover;
}
.sp-playIcon{
  position:absolute;
  left:50%;
  top:50%;
  width:52px;
  height:52px;
  transform:translate(-50%,-50%);
  pointer-events:none;
}
.sp-thumb:hover .sp-playIcon{transform:translate(-50%,-50%) scale(1.05);}
.sp-videoCap{
  margin:8px 0 0;
  color:var(--body);
  font-size:14px;
  line-height:1.4;
  font-weight:600;
}
.sp-follow{
  margin:16px 0 0;
  color:var(--muted);
  font-size:14px;
  line-height:1.5;
}
.sp-follow a{
  color:var(--crimson);
  font-weight:600;
  text-decoration:none;
  border-bottom:1px solid rgba(110,25,38,.25);
}
.sp-follow a:hover{border-bottom-color:var(--crimson);}

.sp-roadmap{
  margin:30px 0 0;
  padding:26px 0 0;
  border-top:1px solid var(--line);
}
.sp-roadmapLead{
  margin:0 0 18px;
  max-width:62ch;
  color:var(--body);
  font-size:15.5px;
  line-height:1.62;
}
.sp-roadmapGrid{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:14px;
  margin:0;
  padding:0;
  list-style:none;
}
.sp-roadmapCard{
  min-width:0;
  padding:22px 20px 22px;
  border:1px solid var(--line);
  background:linear-gradient(180deg,#FFFDF9 0%, var(--parchment) 100%);
  box-shadow:inset 0 2px 0 var(--gold-bright);
}
.sp-roadmapNum{
  margin:0 0 10px;
  color:var(--gold);
  font-family:var(--serif);
  font-weight:600;
  font-size:1.35rem;
  letter-spacing:.08em;
  line-height:1;
  font-variant-numeric:lining-nums tabular-nums;
}
.sp-roadmapCard .sp-h3{
  margin:0 0 10px;
}
.sp-roadmapCard p:last-child{
  margin:0;
  color:var(--body);
  font-size:15px;
  line-height:1.62;
}

.sp-closeBand{
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);
  gap:24px 28px;
  align-items:start;
  margin:30px 0 0;
  padding:26px 22px;
  background:var(--parchment);
  border:1px solid var(--gold-line);
  box-shadow:inset 0 3px 0 var(--crimson);
}
.sp-closeP{
  margin:0 0 16px;
  color:var(--body);
  font-size:15.5px;
  line-height:1.62;
}
.sp-pray{
  margin:0;
  color:var(--ink);
  font-family:var(--serif);
  font-style:italic;
  font-size:1.2rem;
  line-height:1.4;
}

.sp-explore{
  margin:22px 0 0;
  padding:18px 18px 20px;
  border:1px solid var(--line);
  background:var(--bg);
}
.sp-exploreH{
  margin:0 0 12px;
  color:var(--ink);
  font-size:15px;
  font-weight:600;
}
.sp-exploreLinks{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
}
.sp-exploreLink{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-height:42px;
  padding:9px 14px;
  border:1px solid var(--gold-line);
  background:var(--paper);
  color:var(--crimson);
  text-decoration:none;
  font-size:14px;
  font-weight:700;
  transition:background 140ms ease,color 140ms ease,border-color 140ms ease;
}
.sp a.sp-exploreLink,
.sp a.sp-exploreLink:link,
.sp a.sp-exploreLink:visited{
  color:var(--crimson);
}
.sp a.sp-exploreLink:hover,
.sp a.sp-exploreLink:focus{
  background:var(--crimson);
  border-color:var(--crimson);
  color:#FFFFFF;
}

.sp-behind{
  margin:28px 0 0;
  padding:20px 0 0;
  border-top:1px solid var(--line);
}
.sp-behindH{
  margin:0 0 8px;
  color:var(--ink);
  font-family:var(--serif);
  font-weight:600;
  font-size:1.15rem;
  line-height:1.3;
}
.sp-behind p{
  margin:0;
  max-width:68ch;
  color:var(--muted);
  font-size:14.5px;
  line-height:1.65;
}

.sp-fine{
  margin:28px 0 0;
  padding:20px 0 0;
  border-top:1px solid var(--line);
}
.sp-fineH{
  margin:0 0 8px;
  color:var(--ink);
  font-size:15px;
  font-weight:700;
}
.sp-fine p{
  margin:0;
  color:var(--faint);
  font-size:13.5px;
  line-height:1.65;
}
.sp-fine strong{color:var(--muted);font-weight:700;}
.sp-ask{margin-top:12px!important;}
.sp-ask a{
  color:var(--crimson);
  font-weight:700;
  text-decoration:none;
  border-bottom:1px solid rgba(110,25,38,.28);
}
.sp-ask a:hover{border-bottom-color:var(--crimson);}

.sp-amdg{
  margin:22px 0 0;
  text-align:center;
  color:var(--gold);
  font-family:var(--serif);
  font-style:italic;
  font-size:15px;
  letter-spacing:.08em;
}

@media (max-width:920px){
  .sp-hero,
  .sp-closeBand,
  .sp-pillarGrid,
  .sp-roadmapGrid{grid-template-columns:1fr;}
  .sp-videos{grid-template-columns:repeat(2,minmax(0,1fr));}
}
@media (max-width:520px){
  .sp-main{padding:16px 12px 32px;}
  .sp-sheet{padding:18px 14px 22px;}
  .sp-h1{font-size:2.05rem;}
  .sp-giveCard{padding:22px 16px 18px;}
  .sp-roadmapCard{padding:18px 16px 18px;}
  .sp-closeBand{padding:20px 14px;}
  .sp-chips{grid-template-columns:repeat(2,minmax(0,1fr));}
  .sp-exploreLinks{flex-direction:column;}
  .sp-exploreLink{width:100%;}
  .sp-playIcon{width:42px;height:42px;}
}

@media (prefers-reduced-motion:reduce){
  .sp-giveCta,.sp-exploreLink,.sp-thumb:hover .sp-playIcon{transition:none;transform:none;}
}
`;

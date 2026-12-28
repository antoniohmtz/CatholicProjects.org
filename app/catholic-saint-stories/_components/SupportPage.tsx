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

const COPY = {
  en: {
    kicker: "Support the Mission",
    h1: "Be part of the impact.",
    hook: "Millions of Catholics—especially young adults and teens—spend hours every day scrolling social media. Your support puts a cinematic story of a saint into that daily feed, showing how the saints lived and served Our Lord, even to their death, to spark a return to their local parish and back to Christ.",
    early:
      "This is one of the early efforts bringing cinematic stories of the saints to every social platform. You can take a real part in growing it.",
    giveH: "Support the Mission",
    giveP:
      "Your gift keeps cinematic saint stories in the daily feed and keeps every printable on CatholicProjects.org free.",
    funds: [
      "Saint stories reaching younger Catholics on social media",
      "Free bilingual printables for catechists and families",
    ],
    monthly: "Monthly support",
    perMo: "/mo",
    fiftyPlus: "+",
    once: "Make a one-time gift",
    stripeNote: "Secure checkout with Stripe. Cancel monthly support anytime.",
    exploreH: "New here? Start with the work itself.",
    exploreStories: "Watch the Saint Stories",
    explorePrintables: "Browse free Catholic printables",
    pillarsH: "What your support makes possible",
    pillar1Kicker: "Catholic Saint Stories",
    pillar1H: "Reaching the daily feed",
    pillar1P:
      "Your gift creates a precise moment: a cinematic story of a saint appearing in someone’s Instagram, Facebook, YouTube, or TikTok scroll. They see what the saint did, how they served Our Lord, even to their death. That spark can lead younger Catholics back to their local parish and back to Christ—one saint video at a time.",
    pillar2Kicker: "CatholicProjects.org",
    pillar2H: "Free bilingual printables for Religious Education",
    pillar2P:
      "Most Catholic resource sites have outdated worksheets, charge fees, or cover only a handful of topics. Your support builds a growing, completely free bilingual library of clean worksheets and reference sheets, so catechists, Religious Education teachers, and Catholic families can focus on teaching the Faith.",
    subjects: [
      "Prayers",
      "The Mass",
      "The Sacraments",
      "Lives of the Saints",
      "Advent & Christmas",
      "Lent & Easter",
      "The Liturgical Year",
    ],
    watchH2: "See the quality your support funds",
    swipe: "Swipe to see more saint stories",
    play: "Play",
    follow: "Follow along on",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    goalH: "Our goal",
    goal: "Our goal is to offer these videos and resources free for Catholic parishes and for Catholics around the world. Help make an impact and reach our goal.",
    goalNote:
      "The saint videos meet people in their daily social media feed and point them back to Christ and their parish. CatholicProjects.org offers free bilingual printables and resources for parishes, catechists, and Catholics everywhere. Supporters’ generosity keeps all of it free.",
    giveCloseH: "Your contribution",
    giveCloseP:
      "Your contribution helps keep these saint stories reaching younger audiences across social media and keeps every printable on CatholicProjects.org free for catechists and families. Let’s bring the younger audience back to Christ, one saint video at a time.",
    fineH: "A note about your gift",
    fine:
      "CatholicProjects is an independent Catholic project, not a 501(c)(3). Contributions are not tax-deductible. Your support is voluntary, received as ordinary income, reported properly, and spent on the work described above.",
    notDeductible: "not tax-deductible",
    ask: "Questions?",
    saintsPray: "All Saints, pray for us.",
    amdg: "A.M.D.G.",
  },
  es: {
    kicker: "Apoyar la misión",
    h1: "Sé parte del impacto.",
    hook: "Millones de católicos—sobre todo jóvenes y adolescentes—pasan horas cada día recorriendo las redes sociales. Tu apoyo pone una historia cinematográfica de un santo en ese día a día, mostrando cómo vivieron y sirvieron a Nuestro Señor, hasta dar la vida, para encender un regreso a su parroquia y de vuelta a Cristo.",
    early:
      "Este es uno de los primeros esfuerzos que llevan historias cinematográficas de los santos a cada red social. Tú puedes tomar parte real en hacerlo crecer.",
    giveH: "Apoyar la misión",
    giveP:
      "Tu aporte mantiene las historias cinematográficas de los santos en el día a día y conserva gratis cada hoja de CatholicProjects.org.",
    funds: [
      "Historias de los santos que llegan a los católicos más jóvenes en las redes",
      "Hojas bilingües gratuitas para catequistas y familias",
    ],
    monthly: "Apoyo mensual",
    perMo: "/mes",
    fiftyPlus: "+",
    once: "Hacer un aporte único",
    stripeNote: "Pago seguro con Stripe. Cancela el apoyo mensual cuando quieras.",
    exploreH: "¿Llegas por primera vez? Empieza por el trabajo mismo.",
    exploreStories: "Ver las historias de los santos",
    explorePrintables: "Explorar hojas católicas gratis",
    pillarsH: "Lo que tu apoyo hace posible",
    pillar1Kicker: "Catholic Saint Stories",
    pillar1H: "Llegar al día a día",
    pillar1P:
      "Tu aporte crea un momento concreto: una historia cinematográfica de un santo que aparece en el recorrido de alguien por Instagram, Facebook, YouTube o TikTok. Ve lo que hizo el santo, cómo sirvió a Nuestro Señor, hasta dar la vida. Esa chispa puede llevar a los católicos más jóvenes de vuelta a su parroquia y a Cristo, un video de un santo a la vez.",
    pillar2Kicker: "CatholicProjects.org",
    pillar2H: "Hojas bilingües gratuitas para la Educación Religiosa",
    pillar2P:
      "La mayoría de los sitios de recursos católicos tienen hojas anticuadas, cobran o cubren solo unos pocos temas. Tu apoyo construye una biblioteca creciente, completamente gratuita y bilingüe, de hojas de trabajo y de consulta, claras y limpias, para que catequistas, maestros de Educación Religiosa y familias católicas puedan concentrarse en enseñar la Fe.",
    subjects: [
      "Oraciones",
      "La Santa Misa",
      "Los Sacramentos",
      "Vidas de los Santos",
      "Adviento y Navidad",
      "Cuaresma y Pascua",
      "El Año Litúrgico",
    ],
    watchH2: "Mira la calidad que tu apoyo sostiene",
    swipe: "Desliza para ver más historias de los santos",
    play: "Reproducir",
    follow: "Síguenos en",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    goalH: "Nuestro objetivo",
    goal: "Nuestro objetivo es ofrecer estos videos y recursos gratis para las parroquias católicas y para los católicos en todo el mundo. Ayúdanos a lograr un impacto y alcanzar esta meta.",
    goalNote:
      "Los videos de los santos encuentran a las personas en su día a día en las redes y las invitan a volver a Cristo y a su parroquia. CatholicProjects.org ofrece hojas y recursos bilingües gratuitos para parroquias, catequistas y católicos en todas partes. La generosidad de quienes apoyan lo mantiene todo gratuito.",
    giveCloseH: "Tu aporte",
    giveCloseP:
      "Tu aporte ayuda a que estas historias de los santos sigan llegando a las audiencias más jóvenes en las redes sociales y a que cada hoja de CatholicProjects.org siga siendo gratuita para catequistas y familias. Traigamos de nuevo a la audiencia más joven a Cristo, un video de un santo a la vez.",
    fineH: "Una nota sobre tu aporte",
    fine:
      "CatholicProjects es un proyecto católico independiente, no una 501(c)(3). Los aportes no son deducibles de impuestos. Tu apoyo es voluntario, se recibe como ingreso ordinario, se declara correctamente y se destina al trabajo descrito arriba.",
    notDeductible: "no son deducibles de impuestos",
    ask: "¿Preguntas?",
    saintsPray: "Todos los santos, rueguen por nosotros.",
    amdg: "A.M.D.G.",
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
  return (
    <section className={`sp-giveCard sp-giveCard-${tone}`} id={id} aria-labelledby={`${id}-h`}>
      <p className="sp-giveCross" aria-hidden="true">
        ✠
      </p>
      <h2 id={`${id}-h`} className="sp-giveH">
        {heading}
      </h2>
      <p className="sp-giveP">{body}</p>
      <ul className="sp-funds">
        {t.funds.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="sp-giveLabel">{t.monthly}</p>
      <div className="sp-amounts" role="list">
        {TIER_AMOUNTS.map((amount, i) => (
          <a
            key={`${id}-${amount}`}
            className="sp-amount"
            role="listitem"
            href={TIER_LINKS[i]}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sp-dollar">$</span>
            {amount}
            {i === 3 ? t.fiftyPlus : ""}
            <span className="sp-per">{t.perMo}</span>
          </a>
        ))}
      </div>
      <a className="sp-once" href={GIVE_ONCE_LINK} target="_blank" rel="noopener noreferrer">
        {t.once}
      </a>
      <p className="sp-stripeNote">{t.stripeNote}</p>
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
            <div className="sp-heroRest">
              <p className="sp-lead">{t.early}</p>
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
            </div>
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
                            loading="lazy"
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
            <p className="sp-swipe">{t.swipe}</p>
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

          <section className="sp-goal" aria-labelledby="sp-goal-h">
            <h2 id="sp-goal-h" className="sp-h2">
              {t.goalH}
            </h2>
            <p className="sp-goalQuote">{t.goal}</p>
            <p className="sp-goalNote">{t.goalNote}</p>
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
  grid-template-columns:minmax(0,1.15fr) minmax(300px,.85fr);
  grid-template-areas:
    "intro give"
    "rest give";
  gap:18px 32px;
  align-items:start;
}
.sp-heroIntro{grid-area:intro;}
.sp-heroRest{grid-area:rest;}
.sp-hero .sp-giveCard{grid-area:give;}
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
  margin:0 0 12px;
  max-width:58ch;
  color:var(--body);
  font-size:1.04rem;
  line-height:1.64;
}
.sp-heroIntro .sp-lead{margin-bottom:0;}
.sp-heroRest .sp-lead{margin-top:0;}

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
  margin:0 0 12px;
  color:var(--body);
  font-size:14.5px;
  line-height:1.55;
}
.sp-funds{
  margin:0 0 16px;
  padding:0 0 0 1.1em;
  color:var(--muted);
  font-size:13.5px;
  line-height:1.5;
}
.sp-funds li{margin:0 0 6px;}
.sp-funds li:last-child{margin-bottom:0;}
.sp-funds li::marker{color:var(--gold);}
.sp-giveLabel{
  margin:0 0 10px;
  color:var(--ink);
  font-size:13px;
  font-weight:700;
  letter-spacing:.08em;
  text-transform:uppercase;
}
.sp-amounts{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:8px;
}
.sp-amount{
  display:flex;
  align-items:baseline;
  justify-content:center;
  gap:1px;
  min-height:52px;
  padding:12px 8px;
  background:var(--crimson);
  text-decoration:none;
  font-family:var(--sans);
  font-weight:700;
  font-size:clamp(1.2rem,2vw,1.4rem);
  line-height:1;
  font-variant-numeric:lining-nums tabular-nums;
  font-feature-settings:"lnum" 1,"tnum" 1;
  transition:background 140ms ease;
}
.sp a.sp-amount,
.sp a.sp-amount:link,
.sp a.sp-amount:visited,
.sp a.sp-amount:hover,
.sp a.sp-amount:active,
.sp a.sp-amount:focus,
.sp a.sp-amount .sp-dollar,
.sp a.sp-amount .sp-per{
  color:#FFFFFF;
}
.sp-amount:hover{background:var(--crimson-deep);}
.sp-dollar{
  font-size:.62em;
  font-weight:600;
  margin-right:1px;
  opacity:.95;
  font-variant-numeric:lining-nums tabular-nums;
}
.sp-per{
  margin-left:3px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.02em;
  opacity:.9;
  font-variant-numeric:lining-nums tabular-nums;
}
.sp-once{
  display:flex;
  align-items:center;
  justify-content:center;
  width:100%;
  min-height:48px;
  margin-top:8px;
  padding:12px 16px;
  border:1.5px solid var(--crimson);
  background:transparent;
  color:var(--crimson);
  text-decoration:none;
  font-size:15px;
  font-weight:700;
  transition:background 140ms ease,color 140ms ease;
}
.sp-once:hover{
  background:var(--crimson);
  color:#FFFFFF;
}
.sp-stripeNote{
  margin:12px 0 0;
  color:var(--faint);
  font-size:12.5px;
  line-height:1.5;
  text-align:center;
}

.sp-explore{
  margin:22px 0 0;
}
.sp-exploreH{
  margin:0 0 10px;
  color:var(--muted);
  font-size:14px;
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
.sp-swipe{
  display:none;
  margin:12px 0 0;
  color:var(--faint);
  font-size:13px;
  line-height:1.4;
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

.sp-goal{
  margin:30px 0 0;
  padding:22px 22px 22px 24px;
  border:1px solid var(--gold-line);
  border-left:3px solid var(--crimson);
  background:var(--parchment);
}
.sp-goalQuote{
  margin:0 0 12px;
  max-width:none;
  color:var(--ink);
  font-family:var(--serif);
  font-size:clamp(1.22rem,2vw,1.5rem);
  font-weight:600;
  line-height:1.38;
}
.sp-goalNote{
  margin:0;
  max-width:none;
  color:var(--body);
  font-size:15px;
  line-height:1.62;
}

.sp-closeBand{
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);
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
  .sp-hero{
    grid-template-columns:1fr;
    grid-template-areas:
      "intro"
      "give"
      "rest";
    gap:20px;
  }
  .sp-closeBand,
  .sp-pillarGrid{grid-template-columns:1fr;}
  .sp-videos{grid-template-columns:repeat(2,minmax(0,1fr));}
}
@media (max-width:720px){
  .sp-videos{
    display:flex;
    gap:12px;
    overflow-x:auto;
    scroll-snap-type:x mandatory;
    padding-bottom:4px;
    -webkit-overflow-scrolling:touch;
  }
  .sp-video{
    flex:0 0 min(220px,72vw);
    scroll-snap-align:start;
  }
  .sp-swipe{display:block;}
}

@media (max-width:520px){
  .sp-main{padding:16px 12px 32px;}
  .sp-sheet{padding:18px 14px 22px;}
  .sp-h1{font-size:2.05rem;}
  .sp-giveCard{padding:22px 16px 18px;}
  .sp-closeBand{padding:20px 14px;}
  .sp-exploreLinks{flex-direction:column;}
  .sp-exploreLink{width:100%;}
}

@media (prefers-reduced-motion:reduce){
  .sp-amount,.sp-once,.sp-exploreLink,.sp-thumb:hover .sp-playIcon{transition:none;transform:none;}
}
`;

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PATHS } from "../_lib/seo";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import ReachStrip, { LangBadge } from "./ReachStrip";

/* =============================================================
   Catholic Saint Stories — Support / Apoyo

   Calm ivory giving page (EN + ES), aligned with CatholicProjects.org.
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

const YOUTUBE = "https://www.youtube.com/@catholicsaintstories2";
const INSTAGRAM = "https://www.instagram.com/catholicsaintstories/";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61592672761916";

const VIDEOS = [
  {
    id: "f3Asd9aBMhE",
    titleEn: "St. John Berchmans",
    titleEs: "San Juan Berchmans",
    cover: "/images/saint-stories/john-berchmans.webp",
    lang: "en",
  },
  {
    id: "pohNCoMmal0",
    titleEn: "St. Stanislaus Kostka",
    titleEs: "San Estanislao Kostka",
    cover: "/images/saint-stories/stanislaus-kostka.webp",
    lang: "es",
  },
  {
    id: "5IcgeeDwpSs",
    titleEn: "Saints Perpetua & Felicity",
    titleEs: "Santas Perpetua y Felicidad",
    cover: "/images/saint-stories/perpetua-felicity.webp",
    lang: "en",
  },
] as const;

type Lang = "en" | "es";

const COPY = {
  en: {
    h1: "Support Catholic Saint Stories & CatholicProjects.org",
    p1: "We make short Catholic saint videos for Instagram, Facebook, TikTok, and YouTube so more people come across the lives of the saints in their daily feed. We also build free English and Spanish printables for CCD, Faith Formation, and Catholic families on CatholicProjects.org.",
    p2: "Everything we make is free. Monthly and one-time gifts help cover video production, software, and hosting so we can keep creating more.",
    monthly: "Monthly support",
    perMo: "/mo",
    fiftyPlus: "+",
    once: "Make a one-time gift",
    stripeNote: "Secure checkout with Stripe. Cancel monthly support anytime.",
    watchH2: "Watch our recent saint stories",
    play: "Play",
    follow: "Follow along on",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    helpsH2: "What your support covers",
    helps: [
      "Producing new saint videos in English and Spanish",
      "Creating free worksheets for catechists, parishes, and families",
      "Covering hosting and production tools",
    ],
    fineH: "A note about your gift",
    fine:
      "CatholicProjects is an independent Catholic project, not a 501(c)(3). Contributions are not tax-deductible. Your support is voluntary, received as ordinary income, reported properly, and spent on the work described above.",
    notDeductible: "not tax-deductible",
    ask: "Questions?",
    amdg: "A.M.D.G.",
  },
  es: {
    h1: "Apoya Catholic Saint Stories y CatholicProjects.org",
    p1: "Hacemos videos cortos de los santos para Instagram, Facebook, TikTok y YouTube, para que más gente encuentre las vidas de los santos en su día a día. También preparamos hojas imprimibles gratis en inglés y español para catequesis, formación en la fe y familias católicas en CatholicProjects.org.",
    p2: "Todo lo que hacemos es gratis. Los aportes mensuales y únicos ayudan a cubrir la producción de videos, el software y el hosting para que podamos seguir creando.",
    monthly: "Apoyo mensual",
    perMo: "/mes",
    fiftyPlus: "+",
    once: "Hacer un aporte único",
    stripeNote: "Pago seguro con Stripe. Cancela el apoyo mensual cuando quieras.",
    watchH2: "Mira nuestras historias de los santos",
    play: "Reproducir",
    follow: "Síguenos en",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    helpsH2: "Qué cubre tu apoyo",
    helps: [
      "Producir nuevos videos de los santos en inglés y español",
      "Crear hojas gratis para catequistas, parroquias y familias",
      "Cubrir el hosting y las herramientas de producción",
    ],
    fineH: "Una nota sobre tu aporte",
    fine:
      "CatholicProjects es un proyecto católico independiente, no una 501(c)(3). Los aportes no son deducibles de impuestos. Tu apoyo es voluntario, se recibe como ingreso ordinario, se declara correctamente y se destina al trabajo descrito arriba.",
    notDeductible: "no son deducibles de impuestos",
    ask: "¿Preguntas?",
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

export default function SupportPage({ initialLang = "en" }: { initialLang?: Lang }) {
  useLang(initialLang);
  const t = COPY[initialLang];
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <div className="sp">
      <style>{CSS}</style>
      <SiteNav variant="site" />

      <main className="sp-main">
        <article className="sp-sheet">
          <h1 className="sp-h1">{t.h1}</h1>
          <p className="sp-lead">{t.p1}</p>
          <p className="sp-lead">{t.p2}</p>
          <ReachStrip lang={initialLang} />

          <section className="sp-give" aria-labelledby="sp-give-label">
            <p id="sp-give-label" className="sp-giveLabel">
              {t.monthly}
            </p>
            <div className="sp-amounts" role="list">
              {TIER_AMOUNTS.map((amount, i) => (
                <a
                  key={amount}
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
            <p className="sp-follow">
              {t.follow}{" "}
              <a href={YOUTUBE} target="_blank" rel="noopener noreferrer">
                {t.youtube}
              </a>
              {", "}
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                {t.instagram}
              </a>
              {", "}
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">
                {t.facebook}
              </a>
              .
            </p>
          </section>

          <section className="sp-helps" aria-labelledby="sp-helps-h">
            <h2 id="sp-helps-h" className="sp-h2">
              {t.helpsH2}
            </h2>
            <ul className="sp-list">
              {t.helps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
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
  --ink:#1F1B18;
  --body:#3B3530;
  --muted:#5F5348;
  --faint:#8A7D70;
  --line:#E6DFD5;
  --crimson:#6E1926;
  --crimson-deep:#5A1420;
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
.sp a:focus-visible{outline:2px solid var(--crimson);outline-offset:3px;}

.sp-main{
  flex:1;
  width:100%;
  padding:clamp(24px,4vw,40px) 20px clamp(40px,6vw,64px);
}

.sp-sheet{
  width:min(880px,100%);
  margin:0 auto;
  padding:clamp(24px,3.5vw,36px) clamp(20px,3.5vw,40px) clamp(28px,3.5vw,36px);
  background:var(--paper);
  border:1px solid var(--line);
}

.sp-h1{
  margin:0 0 14px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.75rem,2.6vw,2.15rem);
  line-height:1.2;
  letter-spacing:-.01em;
  color:var(--ink);
}

.sp-lead{
  margin:0 0 12px;
  max-width:62ch;
  color:var(--body);
  font-size:1rem;
  line-height:1.6;
}
.sp-lead:last-of-type{margin-bottom:0;}

.sp-give{
  margin:26px 0 0;
  padding:22px 0 0;
  border-top:1px solid var(--line);
}
.sp-giveLabel{
  margin:0 0 12px;
  color:var(--ink);
  font-size:15px;
  font-weight:600;
}
.sp-amounts{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:10px;
}
.sp-amount{
  display:flex;
  align-items:baseline;
  justify-content:center;
  gap:1px;
  min-height:54px;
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
/* Force pure white on crimson buttons across every link state */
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
  min-height:50px;
  margin-top:10px;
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
  font-size:13px;
  line-height:1.5;
  text-align:center;
}

.sp-watch{
  margin:30px 0 0;
  padding:24px 0 0;
  border-top:1px solid var(--line);
}
.sp-h2{
  margin:0 0 14px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.25rem,2vw,1.45rem);
  line-height:1.25;
  color:var(--ink);
}
.sp-videos{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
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

.sp-helps{
  margin:30px 0 0;
  padding:24px 0 0;
  border-top:1px solid var(--line);
}
.sp-list{
  margin:0;
  padding:0 0 0 1.15em;
  color:var(--body);
  font-size:15px;
  line-height:1.6;
}
.sp-list li{margin:0 0 8px;padding-left:.15em;}
.sp-list li:last-child{margin-bottom:0;}
.sp-list li::marker{color:var(--crimson);}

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
  margin:24px 0 0;
  text-align:center;
  color:var(--faint);
  font-family:var(--serif);
  font-style:italic;
  font-size:15px;
  letter-spacing:.06em;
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
}

@media (max-width:520px){
  .sp-amounts{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
  .sp-amount{min-height:50px;font-size:1.35rem;}
  .sp-main{padding:18px 14px 36px;}
  .sp-sheet{padding:20px 16px 24px;}
  .sp-h1{font-size:1.75rem;}
}

@media (prefers-reduced-motion:reduce){
  .sp-amount,.sp-once,.sp-thumb:hover .sp-playIcon{transition:none;transform:none;}
}
`;

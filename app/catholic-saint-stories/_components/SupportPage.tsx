"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PATHS } from "../_lib/seo";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";

/* =============================================================
   CatholicProjects — Support / Apoyo

   Calm editorial giving page (EN + ES). Stripe links must stay
   exactly as written — never rename or replace them.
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

type Lang = "en" | "es";

const COPY = {
  en: {
    h1: "Support the Mission",
    p1: "Every Religious Education printable on CatholicProjects.org, in English and Spanish, is kept free so catechists, DREs, and families never have to pay for basic materials.",
    p2: "Catholic Saint Stories shares short saint videos on social media to inspire young people to return to their local parish. Monthly and one-time gifts simply cover hosting, design, and production so we can keep building.",
    monthly: "Monthly",
    perMo: "/mo",
    fiftyPlus: "+",
    once: "Make a one-time gift",
    stripeNote: "Secure checkout via Stripe. Cancel or adjust anytime.",
    helpsH2: "What your gift helps cover",
    helps: [
      "Keeping all CCD and Faith Formation printables free for parishes and families",
      "Creating new English and Spanish worksheets across every category",
      "Covering production and hosting for Catholic Saint Stories on social media",
    ],
    fineH: "A note about your gift",
    fine:
      "CatholicProjects is an independent Catholic project, not a 501(c)(3). Contributions are not tax-deductible. Your support is voluntary, received as ordinary income, reported properly, and spent on the work described above.",
    notDeductible: "not tax-deductible",
    ask: "Questions?",
    amdg: "A.M.D.G.",
  },
  es: {
    h1: "Apoya la Misión",
    p1: "Cada hoja imprimible de educación religiosa en CatholicProjects.org, en inglés y español, se mantiene gratis para que catequistas, coordinadores y familias nunca tengan que pagar por materiales básicos.",
    p2: "Catholic Saint Stories comparte videos cortos de los santos en redes sociales para inspirar a los jóvenes a volver a su parroquia. Los aportes mensuales y únicos simplemente cubren el hosting, el diseño y la producción para que podamos seguir construyendo.",
    monthly: "Mensual",
    perMo: "/mes",
    fiftyPlus: "+",
    once: "Hacer un aporte único",
    stripeNote: "Pago seguro con Stripe. Cancela o ajusta cuando quieras.",
    helpsH2: "En qué ayuda tu aporte",
    helps: [
      "Mantener gratuitas todas las hojas de catequesis y formación en la fe para parroquias y familias",
      "Crear nuevas hojas de trabajo en inglés y español en cada categoría",
      "Cubrir la producción y el hosting de Catholic Saint Stories en redes sociales",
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

export default function SupportPage({ initialLang = "en" }: { initialLang?: Lang }) {
  useLang(initialLang);
  const t = COPY[initialLang];

  return (
    <div className="sp">
      <style>{CSS}</style>
      <SiteNav variant="site" />

      <main className="sp-main">
        <article className="sp-sheet">
          <h1 className="sp-h1">{t.h1}</h1>
          <p className="sp-lead">{t.p1}</p>
          <p className="sp-lead">{t.p2}</p>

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
  --bg-soft:#F8F5F0;
  --paper:#FFFFFF;
  --ink:#1A1410;
  --muted:#5F5348;
  --faint:#8A7D70;
  --line:#E8E1D6;
  --crimson:#6E1926;
  --crimson-deep:#5A1420;
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;
  --sans:var(--lp-sans),"DM Sans",system-ui,sans-serif;
  min-height:100svh;
  display:flex;
  flex-direction:column;
  background:
    linear-gradient(180deg,var(--bg) 0%,var(--bg-soft) 55%,#F3EEE6 100%);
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
  padding:clamp(28px,5vw,56px) 20px clamp(48px,8vw,80px);
}

.sp-sheet{
  width:min(780px,100%);
  margin:0 auto;
  padding:clamp(28px,4.5vw,48px) clamp(22px,4vw,52px) clamp(32px,4vw,44px);
  background:var(--paper);
  border:1px solid var(--line);
  border-top:2px solid var(--crimson);
  box-shadow:0 18px 40px -32px rgba(26,20,16,.35);
}

.sp-h1{
  margin:0 0 18px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(2.15rem,4.6vw,3.15rem);
  line-height:1.08;
  letter-spacing:-.02em;
  color:var(--ink);
}

.sp-lead{
  margin:0 0 14px;
  max-width:58ch;
  color:var(--muted);
  font-size:clamp(1.02rem,1.5vw,1.12rem);
  line-height:1.7;
}
.sp-lead:last-of-type{margin-bottom:0;}

.sp-give{
  margin:28px 0 0;
  padding:22px 0 0;
  border-top:1px solid var(--line);
}
.sp-giveLabel{
  margin:0 0 14px;
  color:var(--crimson);
  font-size:12px;
  font-weight:700;
  letter-spacing:.16em;
  text-transform:uppercase;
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
  min-height:56px;
  padding:12px 8px;
  background:var(--crimson);
  text-decoration:none;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.35rem,2.4vw,1.7rem);
  line-height:1;
  transition:background 140ms ease;
}
/* Beat .sp a color:inherit so crimson buttons stay pure white */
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
  opacity:.92;
}
.sp-per{
  margin-left:3px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.04em;
  opacity:.88;
}
.sp-once{
  display:flex;
  align-items:center;
  justify-content:center;
  width:100%;
  min-height:52px;
  margin-top:12px;
  padding:12px 16px;
  border:1.5px solid var(--crimson);
  background:transparent;
  color:var(--crimson);
  text-decoration:none;
  font-size:15px;
  font-weight:700;
  letter-spacing:.01em;
  transition:background 140ms ease,color 140ms ease;
}
.sp-once:hover{
  background:var(--crimson);
  color:#fff;
}
.sp-stripeNote{
  margin:14px 0 0;
  color:var(--faint);
  font-size:13px;
  line-height:1.5;
  text-align:center;
}

.sp-helps{
  margin:32px 0 0;
  padding:26px 0 0;
  border-top:1px solid var(--line);
}
.sp-h2{
  margin:0 0 14px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.45rem,2.6vw,1.85rem);
  line-height:1.15;
  letter-spacing:-.01em;
}
.sp-list{
  margin:0;
  padding:0 0 0 1.15em;
  color:var(--muted);
  font-size:15.5px;
  line-height:1.65;
}
.sp-list li{margin:0 0 10px;padding-left:.15em;}
.sp-list li:last-child{margin-bottom:0;}
.sp-list li::marker{color:var(--crimson);}

.sp-fine{
  margin:30px 0 0;
  padding:22px 0 0;
  border-top:1px solid var(--line);
}
.sp-fineH{
  margin:0 0 8px;
  color:var(--ink);
  font-size:12px;
  font-weight:700;
  letter-spacing:.12em;
  text-transform:uppercase;
}
.sp-fine p{
  margin:0;
  color:var(--faint);
  font-size:13.5px;
  line-height:1.7;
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
  margin:28px 0 0;
  text-align:center;
  color:var(--faint);
  font-family:var(--serif);
  font-style:italic;
  font-size:15px;
  letter-spacing:.08em;
}

@media (max-width:520px){
  .sp-amounts{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
  .sp-amount{min-height:52px;font-size:1.45rem;}
  .sp-sheet{padding:24px 18px 28px;}
  .sp-main{padding:20px 14px 40px;}
}

@media (prefers-reduced-motion:reduce){
  .sp-amount,.sp-once{transition:none;}
}
`;

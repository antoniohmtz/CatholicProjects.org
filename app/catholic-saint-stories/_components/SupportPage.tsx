"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PATHS } from "../_lib/seo";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";

/* =============================================================
   Catholic Saint Stories — Support / Apoyo

   Dark editorial giving page (EN + ES). Quiet obsidian-and-gold
   look for an independent Catholic film effort. Stripe links must
   stay exactly as written — never rename or replace them.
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
    h1: "Support Catholic Saint Stories",
    p1: "We share short saint stories on social media so one true life can appear in a young person's feed, stir the thought that we can all be saints, and gently move them to walk back into their local parish.",
    p2: "Gifts help cover production, tools, and hosting so these stories stay free to watch, and so the printables on CatholicProjects.org can stay free too.",
    monthly: "Monthly",
    perMo: "/mo",
    fiftyPlus: "+",
    once: "Make a one-time gift",
    stripeNote: "Secure checkout with Stripe. Cancel monthly support anytime.",
    helpsH2: "What your support covers",
    helps: [
      "Producing short saint stories for Instagram, Facebook, TikTok, and YouTube",
      "Tools and hosting that keep every story free to watch",
      "Keeping the printables on CatholicProjects.org free as well",
    ],
    fineH: "A note about your gift",
    fine:
      "CatholicProjects is an independent Catholic project, not a 501(c)(3). Contributions are not tax-deductible. Your support is voluntary, received as ordinary income, reported properly, and spent on the work described above.",
    notDeductible: "not tax-deductible",
    ask: "Questions?",
    amdg: "A.M.D.G.",
  },
  es: {
    h1: "Apoya a Catholic Saint Stories",
    p1: "Compartimos historias breves de los santos en redes sociales para que una vida verdadera aparezca en el feed de un joven, despierte la idea de que todos podemos ser santos y lo mueva con suavidad a volver a su parroquia.",
    p2: "Los aportes ayudan a cubrir la producción, las herramientas y el hosting para que estas historias sigan gratis, y para que las hojas imprimibles de CatholicProjects.org también puedan seguir gratis.",
    monthly: "Mensual",
    perMo: "/mes",
    fiftyPlus: "+",
    once: "Hacer un aporte único",
    stripeNote: "Pago seguro con Stripe. Cancela el apoyo mensual cuando quieras.",
    helpsH2: "Qué cubre tu apoyo",
    helps: [
      "Producir historias breves de los santos para Instagram, Facebook, TikTok y YouTube",
      "Herramientas y hosting que mantienen cada historia gratis",
      "Mantener también gratuitas las hojas imprimibles de CatholicProjects.org",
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
  --bg:#0C0C0E;
  --bg-soft:#131317;
  --ink:#F5F1E8;
  --muted:#B8B0A2;
  --faint:#8F877A;
  --line:rgba(212,175,106,.28);
  --gold:#D4AF6A;
  --gold-deep:#B8924A;
  --btn:#F5F1E8;
  --btn-ink:#0C0C0E;
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;
  --sans:var(--lp-sans),"DM Sans",system-ui,sans-serif;
  min-height:100svh;
  display:flex;
  flex-direction:column;
  background:
    linear-gradient(180deg,var(--bg) 0%,var(--bg-soft) 48%,#101014 100%);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.sp,.sp *,.sp *::before,.sp *::after{box-sizing:border-box;}
.sp a{color:inherit;}
.sp a:focus-visible{outline:2px solid var(--gold);outline-offset:3px;}

.sp-main{
  flex:1;
  width:100%;
  padding:clamp(32px,5.5vw,64px) 20px clamp(52px,8vw,88px);
}

.sp-sheet{
  width:min(760px,100%);
  margin:0 auto;
  padding:0;
}

.sp-h1{
  margin:0 0 22px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(2.2rem,4.8vw,3.25rem);
  line-height:1.08;
  letter-spacing:-.02em;
  color:var(--ink);
}

.sp-lead{
  margin:0 0 16px;
  max-width:58ch;
  color:var(--muted);
  font-size:clamp(1.02rem,1.5vw,1.12rem);
  line-height:1.72;
}
.sp-lead:last-of-type{margin-bottom:0;}

.sp-give{
  margin:34px 0 0;
  padding:28px 0 0;
  border-top:1px solid var(--line);
}
.sp-giveLabel{
  margin:0 0 14px;
  color:var(--gold);
  font-size:13px;
  font-weight:600;
  letter-spacing:.04em;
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
  border:1px solid transparent;
  background:var(--btn);
  text-decoration:none;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.35rem,2.4vw,1.7rem);
  line-height:1;
  transition:background 140ms ease,border-color 140ms ease;
}
/* Beat .sp a color:inherit so amount buttons stay high-contrast */
.sp a.sp-amount,
.sp a.sp-amount:link,
.sp a.sp-amount:visited,
.sp a.sp-amount:hover,
.sp a.sp-amount:active,
.sp a.sp-amount:focus,
.sp a.sp-amount .sp-dollar,
.sp a.sp-amount .sp-per{
  color:var(--btn-ink);
}
.sp-amount:hover{
  background:#E8E0D2;
  border-color:rgba(212,175,106,.45);
}
.sp-dollar{
  font-size:.62em;
  font-weight:600;
  margin-right:1px;
  opacity:.9;
}
.sp-per{
  margin-left:3px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.04em;
  opacity:.78;
}
.sp-once{
  display:flex;
  align-items:center;
  justify-content:center;
  width:100%;
  min-height:52px;
  margin-top:12px;
  padding:12px 16px;
  border:1px solid var(--line);
  background:transparent;
  color:var(--ink);
  text-decoration:none;
  font-size:15px;
  font-weight:600;
  letter-spacing:.01em;
  transition:background 140ms ease,border-color 140ms ease,color 140ms ease;
}
.sp-once:hover{
  border-color:rgba(212,175,106,.55);
  background:rgba(212,175,106,.08);
  color:var(--ink);
}
.sp-stripeNote{
  margin:14px 0 0;
  color:var(--faint);
  font-size:13px;
  line-height:1.5;
  text-align:center;
}

.sp-helps{
  margin:36px 0 0;
  padding:28px 0 0;
  border-top:1px solid var(--line);
}
.sp-h2{
  margin:0 0 14px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.45rem,2.6vw,1.85rem);
  line-height:1.15;
  letter-spacing:-.01em;
  color:var(--ink);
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
.sp-list li::marker{color:var(--gold);}

.sp-fine{
  margin:34px 0 0;
  padding:24px 0 0;
  border-top:1px solid var(--line);
}
.sp-fineH{
  margin:0 0 8px;
  color:var(--ink);
  font-family:var(--serif);
  font-size:1.05rem;
  font-weight:600;
  letter-spacing:.01em;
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
  color:var(--gold);
  font-weight:600;
  text-decoration:none;
  border-bottom:1px solid rgba(212,175,106,.35);
}
.sp-ask a:hover{border-bottom-color:var(--gold);}

.sp-amdg{
  margin:32px 0 0;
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
  .sp-main{padding:24px 16px 44px;}
}

@media (prefers-reduced-motion:reduce){
  .sp-amount,.sp-once{transition:none;}
}
`;

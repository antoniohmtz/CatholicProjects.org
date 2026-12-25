"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FAQ, PATHS, SITE } from "../_lib/seo";
import { SAINT_PATHS } from "../_lib/saints";
import { Inter, Cormorant_Garamond } from "next/font/google";
import type { ReactNode } from "react";

const ui = Inter({ subsets: ["latin"], variable: "--cst-ui", display: "swap" });
const serif = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"],
  variable: "--cst-serif", display: "swap",
});

/* Catholic Saint Stories support pages.
   /catholic-saint-stories/support  → English
   /catholic-saint-stories/apoyo    → Spanish */

const CP_LOGO = "https://app.catholicprojects.org/brand/catholicprojects-logo.png";
const CONTACT = "team@catholicprojects.org";
/* Per-tier Stripe Payment Links, indexed to match TIER_AMOUNTS / COPY.tiers:
   0 Friend $5 · 1 Patron $15 · 2 Benefactor $25 · 3 Founding Patron $50 */
const TIER_LINKS = [
  "https://buy.stripe.com/8x2aEW3G01yN6ic0yg0Ba02", // Friend $5/mo
  "https://buy.stripe.com/bJe7sK5O8cdr7mggxe0Ba04", // Patron $15/mo
  "https://buy.stripe.com/7sYeVcb8selzeOI2Go0Ba05", // Benefactor $25/mo
  "https://buy.stripe.com/6oU28q5O87Xb9uo94M0Ba03", // Founding Patron $50/mo
];
const GIVE_ONCE_LINK = "https://buy.stripe.com/28EbJ0ekEa5jdKE3Ks0Ba06"; // one-time gift
const FACEBOOK_URL = "https://www.facebook.com/people/Catholicsaintstories/61592672761916/";
const INSTAGRAM_URL = "https://instagram.com/catholicsaintstories";
const TIKTOK_URL = "https://tiktok.com/@catholicsaintstories2";
const YOUTUBE_URL = "https://youtube.com/@catholicsaintstories2";

const SOCIALS = [
  { key: "instagram", name: "Instagram", handle: "@catholicsaintstories", count: "5.2K", href: INSTAGRAM_URL },
  { key: "facebook", name: "Facebook", handle: "Catholicsaintstories", count: "6.9K", href: FACEBOOK_URL },
  { key: "tiktok", name: "TikTok", handle: "@catholicsaintstories2", count: "1K", href: TIKTOK_URL },
  { key: "youtube", name: "YouTube", handle: "@catholicsaintstories2", count: "1K", href: YOUTUBE_URL },
];

type Lang = "en" | "es";

const COPY = {
  en: {
    barCta: "Support",
    stories: "Stories",
    kicker: "Catholic Saint Stories",
    h1: "Faithful saint stories, free where people already scroll.",
    heroSub: "We share the lives of the saints on Instagram, Facebook, TikTok, and YouTube. The films stay free. The same work also builds free Catholic tools and parish resources at CatholicProjects.org.",
    heroNeed: "This is paid for out of pocket by an independent Catholic creator. There is no parish, diocese, or foundation behind it.",
    cardTitle: "Support this work",
    cardLede: "A gift keeps the stories free and running, and helps fund the rest of the free Catholic projects.",
    once: "One time",
    monthly: "Monthly",
    onceLede: "A single gift, charged once.",
    giveOnce: "Give once",
    tiers: [
      ["Friend", "Helps keep the weekly stories going."],
      ["Patron", "Helps carry a story through production."],
      ["Benefactor", "Helps with narration and translation."],
      ["Founding Patron", "Helps sustain the work month after month."],
    ],
    featured: "Recommended",
    perMo: "/mo",
    support: "Support",
    trust: [
      "Independent Catholic project, not a 501(c)(3)",
      "Secure checkout with Stripe",
      "Cancel monthly support anytime",
    ],
    mass: "A Mass is offered each month for those who support this work.",
    reachEyebrow: "Who is watching",
    reachH2: "People are looking for these stories.",
    reachLede: "These numbers show how far the films already travel. They do not mean the work is already paid for.",
    band: [["435K", "monthly views"], ["14K", "followers"], ["102", "stories released"], ["EN · ES", "two languages"]],
    whyEyebrow: "Why support is needed",
    whyH2: "The films are free. Making them is not.",
    whyP1: "Each story takes research, pictures, voice, translation, and hosting. The free tools at CatholicProjects.org take time and money too.",
    whyP2: "Right now that cost is carried privately. If you can help, your gift is what keeps this going without putting the films behind a paywall.",
    helpEyebrow: "How a gift helps",
    helpH2: "What your support makes possible",
    help: [
      ["The stories stay free", "The films keep going out each week, in English and Spanish, at no cost to the people who watch."],
      ["Longer films", "Five-minute films that tell a saint's whole life: childhood, conversion, mission, and death."],
      ["Saint Stories for Kids", "Films for families, classrooms, and parish catechesis."],
      ["More languages", "The saints told in more of the languages people pray in."],
      ["Free Catholic projects", "Tools and resources for parishes, catechists, and families at CatholicProjects.org."],
    ],
    shareEyebrow: "Share",
    shareH2: "Share this page",
    shareLede: "If you cannot give, sharing this page still helps. Someone you know may be able to.",
    shareNative: "Share",
    copyLink: "Copy link",
    copied: "Link copied",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    x: "X",
    shareText: "Catholic Saint Stories shares faithful films of the saints, free. If you can help keep them going:",
    followEyebrow: "Follow",
    followH2: "Watch the stories",
    followLede: "The films are free on these pages. Following and sharing helps them reach someone new.",
    readStories: "Read the saint stories",
    followers: "followers",
    follow: "Follow",
    faqEyebrow: "Questions",
    faqH2: "A few plain answers",
    fineH: "About your gift",
    fine: "CatholicProjects is not a tax-exempt charitable organization, and contributions are not tax-deductible. Support is a voluntary gift to the creator of this work. It is received as ordinary income, reported properly, and spent on the films and the free Catholic projects described above. No gift funds one specific film.",
    notDeductible: "not tax-deductible",
    ask: "Questions? Write to us",
    footLine: "All you holy men and women of God, pray for us.",
    footProject: "A project of",
    footFine: "CatholicProjects is an independent Catholic project and does not imply parish, diocesan, or ecclesial endorsement unless specifically stated.",
  },
  es: {
    barCta: "Apoyar",
    stories: "Historias",
    kicker: "Catholic Saint Stories",
    h1: "Historias fieles de los santos, gratis donde la gente ya pasa el tiempo.",
    heroSub: "Contamos la vida de los santos en Instagram, Facebook, TikTok y YouTube. Las películas siguen siendo gratis. El mismo trabajo también crea herramientas católicas y recursos parroquiales gratuitos en CatholicProjects.org.",
    heroNeed: "Esto lo paga de su bolsillo un creador católico independiente. No hay parroquia, diócesis ni fundación detrás.",
    cardTitle: "Apoya este trabajo",
    cardLede: "Un aporte mantiene las historias gratis y en marcha, y ayuda a sostener el resto de los proyectos católicos gratuitos.",
    once: "Una vez",
    monthly: "Cada mes",
    onceLede: "Un solo aporte, cobrado una vez.",
    giveOnce: "Donar una vez",
    tiers: [
      ["Amigo", "Ayuda a que las historias semanales sigan saliendo."],
      ["Patrono", "Ayuda a llevar una historia hasta su producción."],
      ["Benefactor", "Ayuda con la narración y la traducción."],
      ["Patrono fundador", "Ayuda a sostener el trabajo mes tras mes."],
    ],
    featured: "Recomendado",
    perMo: "/mes",
    support: "Apoyar",
    trust: [
      "Proyecto católico independiente, no es una 501(c)(3)",
      "Pago seguro con Stripe",
      "Cancela el apoyo mensual cuando quieras",
    ],
    mass: "Cada mes se ofrece una Misa por quienes apoyan este trabajo.",
    reachEyebrow: "Quién está mirando",
    reachH2: "La gente busca estas historias.",
    reachLede: "Estas cifras muestran hasta dónde llegan ya las películas. No significan que el trabajo ya esté pagado.",
    band: [["435K", "vistas al mes"], ["14K", "seguidores"], ["102", "historias publicadas"], ["ES · EN", "dos idiomas"]],
    whyEyebrow: "Por qué hace falta apoyo",
    whyH2: "Las películas son gratis. Hacerlas, no.",
    whyP1: "Cada historia pide investigación, imágenes, voz, traducción y alojamiento. Las herramientas gratuitas de CatholicProjects.org también cuestan tiempo y dinero.",
    whyP2: "Hoy ese costo se cubre en privado. Si puedes ayudar, tu aporte es lo que permite seguir sin poner las películas detrás de un pago.",
    helpEyebrow: "En qué ayuda un aporte",
    helpH2: "Lo que tu apoyo hace posible",
    help: [
      ["Las historias siguen gratis", "Las películas siguen saliendo cada semana, en español e inglés, sin costo para quien las mira."],
      ["Películas más largas", "Películas de cinco minutos que cuentan la vida entera de un santo: infancia, conversión, misión y muerte."],
      ["Historias de Santos para Niños", "Películas para familias, aulas y catequesis parroquial."],
      ["Más idiomas", "Los santos, contados en más de las lenguas en que la gente reza."],
      ["Proyectos católicos gratuitos", "Herramientas y recursos para parroquias, catequistas y familias en CatholicProjects.org."],
    ],
    shareEyebrow: "Compartir",
    shareH2: "Comparte esta página",
    shareLede: "Si no puedes aportar, compartir esta página también ayuda. Alguien que conoces quizá sí pueda.",
    shareNative: "Compartir",
    copyLink: "Copiar enlace",
    copied: "Enlace copiado",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    x: "X",
    shareText: "Catholic Saint Stories comparte películas fieles de los santos, gratis. Si puedes ayudar a que sigan:",
    followEyebrow: "Seguir",
    followH2: "Mira las historias",
    followLede: "Las películas son gratis en estas páginas. Seguir y compartir ayuda a que lleguen a alguien más.",
    readStories: "Lee las historias de los santos",
    followers: "seguidores",
    follow: "Seguir",
    faqEyebrow: "Preguntas",
    faqH2: "Unas respuestas claras",
    fineH: "Sobre tu aporte",
    fine: "CatholicProjects no es una organización benéfica exenta de impuestos, y los aportes no son deducibles de impuestos. El apoyo es un regalo voluntario al creador de esta obra. Se recibe como ingreso ordinario, se declara correctamente y se destina a las películas y a los proyectos católicos gratuitos descritos arriba. Ningún aporte financia una película concreta.",
    notDeductible: "no son deducibles de impuestos",
    ask: "¿Preguntas? Escríbenos",
    footLine: "Santos y santas de Dios, rueguen por nosotros.",
    footProject: "Un proyecto de",
    footFine: "CatholicProjects es un proyecto católico independiente y no implica respaldo parroquial, diocesano ni eclesial salvo que se indique expresamente.",
  },
} as const;

type T = (typeof COPY)[Lang];
const TIER_AMOUNTS = [5, 15, 25, 50];

function Svg({ children, sw = 1.6, className }: { children: ReactNode; sw?: number; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}
const I = {
  arrow: (<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>),
};

const SOCIAL_ICON: Record<string, ReactNode> = {
  instagram: (<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>),
  facebook: (<><path d="M14 8h2.5V4.5H14c-2.5 0-4 1.6-4 4V11H7.5v3.5H10V21h3.5v-6.5H16l.5-3.5h-3V8.8c0-.5.2-.8.5-.8Z" /></>),
  tiktok: (<><path d="M14 4v9.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 4c.4 2.6 2.2 4.4 5 4.6" /></>),
  youtube: (<><rect x="3" y="6" width="18" height="12" rx="4" /><polygon points="10 9.5 15 12 10 14.5 10 9.5" fill="currentColor" stroke="none" /></>),
};

function useLang(initial: Lang): [Lang, string, () => void] {
  const router = useRouter();
  const lang = initial;
  const other: Lang = lang === "en" ? "es" : "en";
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== "en") return;
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "es") { router.replace(PATHS.es); return; }
    let saved: string | null = null; try { saved = localStorage.getItem("cst-lang"); } catch {}
    if (saved) return;
    if ((navigator.language || "").toLowerCase().startsWith("es")) router.replace(PATHS.es);
  }, [lang, router]);
  const remember = () => { try { localStorage.setItem("cst-lang", other); } catch {} };
  return [lang, PATHS[other], remember];
}

function SupportCard({ t }: { t: T }) {
  return (
    <div className="cst-card" id="support">
      <h2 className="cst-cardTitle">{t.cardTitle}</h2>
      <p className="cst-cardLede">{t.cardLede}</p>

      <div className="cst-once">
        <p className="cst-giveLabel">{t.once}</p>
        <p>{t.onceLede}</p>
        <a className="cst-cta" href={GIVE_ONCE_LINK} target="_blank" rel="noopener noreferrer">{t.giveOnce} <Svg sw={2}>{I.arrow}</Svg></a>
      </div>

      <p className="cst-giveLabel cst-giveMonthly">{t.monthly}</p>
      <div className="cst-tiers">
        {t.tiers.map(([name, line], i) => (
          <a key={name} className={`cst-tier ${i === 1 ? "is-featured" : ""}`} href={TIER_LINKS[i]} target="_blank" rel="noopener noreferrer">
            <span className="cst-tierTop">
              <span className="cst-tierName">{name}</span>
              {i === 1 && <span className="cst-tierFlag">{t.featured}</span>}
            </span>
            <span className="cst-tierAmt"><sup>$</sup>{TIER_AMOUNTS[i]}<span className="cst-tierPer">{t.perMo}{i === 3 ? "+" : ""}</span></span>
            <span className="cst-tierLine">{line}</span>
            <span className="cst-tierGo">{t.support}</span>
          </a>
        ))}
      </div>

      <ul className="cst-trust">
        {t.trust.map((line) => <li key={line}>{line}</li>)}
      </ul>
      <p className="cst-mass">{t.mass}</p>
    </div>
  );
}

function ShareRow({ t, lang }: { t: T; lang: Lang }) {
  const url = `${SITE}${PATHS[lang]}`;
  const text = `${t.shareText} ${url}`;
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"); }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  const native = async () => {
    try { await navigator.share({ title: t.cardTitle, text: t.shareText, url }); } catch {}
  };

  return (
    <div className="cst-share">
      {canShare && <button type="button" className="cst-shareBtn" onClick={native}>{t.shareNative}</button>}
      <button type="button" className="cst-shareBtn" onClick={copy}>{copied ? t.copied : t.copyLink}</button>
      <a className="cst-shareBtn" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
      <a className="cst-shareBtn" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">{t.facebook}</a>
      <a className="cst-shareBtn" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(t.shareText)}`} target="_blank" rel="noopener noreferrer">{t.x}</a>
    </div>
  );
}

export default function SupportPage({ initialLang = "en" }: { initialLang?: Lang }) {
  const [lang, otherPath, rememberChoice] = useLang(initialLang);
  const t = COPY[lang];
  const faq = FAQ[lang];

  return (
    <div className={`cst ${ui.variable} ${serif.variable}`}>
      <style>{CSS}</style>
      <div className="cst-grain" aria-hidden="true" />

      <header className="cst-bar">
        <a className="cst-mark" href="https://catholicprojects.org">
          <span className="cst-markTile"><img className="cst-markLogo" src={CP_LOGO} alt="CatholicProjects.org" /></span>
          <span className="cst-markDivider" aria-hidden="true" />
          <span className="cst-markText">Catholic Saint Stories</span>
        </a>
        <nav className="cst-barNav">
          <Link className="cst-barLink" href={SAINT_PATHS[lang]}>{t.stories}</Link>
          <Link className="cst-langBtn" href={otherPath} hrefLang={lang === "en" ? "es" : "en"} onClick={rememberChoice} aria-label={lang === "en" ? "Cambiar a español" : "Switch to English"}>
            <span className={lang === "en" ? "is-on" : ""}>EN</span><i /><span className={lang === "es" ? "is-on" : ""}>ES</span>
          </Link>
          <a className="cst-barCta" href="#support">{t.barCta}</a>
        </nav>
      </header>

      <main>
        <section className="cst-hero">
          <div className="cst-heroInner">
            <div className="cst-heroLeft">
              <div className="cst-heroCopy">
                <p className="cst-kicker">{t.kicker}</p>
                <h1 className="cst-h1">{t.h1}</h1>
              </div>
              <div className="cst-heroRest">
                <p className="cst-heroSub">{t.heroSub}</p>
                <p className="cst-heroNeed">{t.heroNeed}</p>
              </div>
            </div>
            <SupportCard t={t} />
          </div>
        </section>

        <section className="cst-section">
          <div className="cst-head">
            <p className="cst-eyebrow">{t.reachEyebrow}</p>
            <h2 className="cst-h2">{t.reachH2}</h2>
            <p className="cst-lede">{t.reachLede}</p>
          </div>
          <dl className="cst-band">
            {t.band.map(([n, l]) => <div key={l}><dt>{n}</dt><dd>{l}</dd></div>)}
          </dl>
        </section>

        <section className="cst-section cst-why">
          <div className="cst-head">
            <p className="cst-eyebrow">{t.whyEyebrow}</p>
            <h2 className="cst-h2">{t.whyH2}</h2>
          </div>
          <p>{t.whyP1}</p>
          <p>{t.whyP2}</p>
        </section>

        <section className="cst-section">
          <div className="cst-head">
            <p className="cst-eyebrow">{t.helpEyebrow}</p>
            <h2 className="cst-h2">{t.helpH2}</h2>
          </div>
          <ol className="cst-help">
            {t.help.map(([title, text], i) => (
              <li key={title}>
                <span className="cst-helpN">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="cst-section">
          <div className="cst-head">
            <p className="cst-eyebrow">{t.shareEyebrow}</p>
            <h2 className="cst-h2">{t.shareH2}</h2>
            <p className="cst-lede">{t.shareLede}</p>
          </div>
          <ShareRow t={t} lang={lang} />
        </section>

        <section className="cst-section">
          <div className="cst-head">
            <p className="cst-eyebrow">{t.followEyebrow}</p>
            <h2 className="cst-h2">{t.followH2}</h2>
            <p className="cst-lede">{t.followLede}</p>
          </div>
          <ul className="cst-socials">
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <a className="cst-social" href={s.href} target="_blank" rel="noopener noreferrer">
                  <span className="cst-socialIcon"><Svg sw={1.7}>{SOCIAL_ICON[s.key]}</Svg></span>
                  <span className="cst-socialBody">
                    <span className="cst-socialName">{s.name}</span>
                    <span className="cst-socialHandle">{s.handle}</span>
                  </span>
                  <span className="cst-socialCount"><b>{s.count}</b>{t.followers}</span>
                  <span className="cst-socialGo">{t.follow}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="cst-readStories"><Link href={SAINT_PATHS[lang]}>{t.readStories}</Link></p>
        </section>

        <section className="cst-section" id="faq">
          <div className="cst-head">
            <p className="cst-eyebrow">{t.faqEyebrow}</p>
            <h2 className="cst-h2">{t.faqH2}</h2>
          </div>
          <div className="cst-faq">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="cst-section cst-close">
          <div className="cst-fine">
            <h2>{t.fineH}</h2>
            <p>{t.fine.split(t.notDeductible).map((part, i, arr) => <span key={i}>{part}{i < arr.length - 1 && <strong>{t.notDeductible}</strong>}</span>)}</p>
            <p className="cst-ask"><a href={`mailto:${CONTACT}`}>{t.ask}</a></p>
          </div>
        </section>
      </main>

      <footer className="cst-foot">
        <img className="cst-footLogo" src={CP_LOGO} alt="CatholicProjects.org" />
        <p className="cst-footLine">{t.footLine}</p>
        <p className="cst-footMeta">{t.footProject} <a href="https://catholicprojects.org">CatholicProjects.org</a> · <a href={`mailto:${CONTACT}`}>{CONTACT}</a> · © {new Date().getFullYear()}</p>
        <p className="cst-footFine">{t.footFine}</p>
      </footer>
    </div>
  );
}

const CSS = `
.cst{
  --bg:#120D09;--bg2:#1A130D;--panel:#1F1710;
  --gold:#C9A356;--gold-bright:#E6C97F;--gold-dim:rgba(201,163,86,.4);
  --hair:rgba(201,163,86,.18);--hair-soft:rgba(243,234,218,.08);
  --text:#F4ECDD;--muted:#BBAB94;--faint:#8F8069;--tile:#D8CBB2;
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;--sans:var(--cst-ui),Inter,system-ui,sans-serif;
  position:relative;isolation:isolate;min-height:100svh;display:flex;flex-direction:column;overflow-x:clip;
  background:var(--bg);color:var(--text);font-family:var(--sans);font-size:16px;-webkit-font-smoothing:antialiased;
}
.cst,.cst *,.cst *::before,.cst *::after{box-sizing:border-box;}
.cst :where(a){color:inherit;text-decoration:none;}
.cst :where(button){font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0;}
.cst a:focus-visible,.cst button:focus-visible,.cst summary:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:4px;}
.cst ::selection{background:rgba(201,163,86,.3);}
.cst-grain{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:.045;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");}

.cst-bar{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px clamp(20px,4vw,44px);
  background:rgba(18,13,9,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(201,163,86,.1);}
.cst-mark{display:inline-flex;align-items:center;gap:16px;}
.cst-markTile{display:inline-flex;align-items:center;padding:3px 6px;border-radius:8px;background:var(--tile);}
.cst-markLogo{height:40px;width:auto;display:block;}
.cst-markDivider{width:1px;height:22px;background:var(--hair);}
.cst-markText{font-family:var(--serif);font-weight:600;font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-bright);}
.cst-barNav{display:flex;align-items:center;gap:18px;}
.cst-langBtn{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid var(--hair-soft);border-radius:999px;font-size:11.5px;font-weight:800;letter-spacing:.12em;color:var(--faint);}
.cst-langBtn:hover{border-color:var(--gold-dim);}
.cst-langBtn span.is-on{color:var(--gold-bright);}
.cst-langBtn i{width:1px;height:12px;background:var(--hair);}
.cst-barLink{color:var(--muted);font-size:13px;font-weight:700;}
.cst-barLink:hover{color:var(--gold-bright);}
.cst-barCta{padding:9px 18px;border:1px solid var(--gold-dim);border-radius:999px;color:var(--gold-bright);font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;}
.cst-barCta:hover{background:var(--gold);color:#17110A;}

.cst-hero{padding:108px 0 28px;background:linear-gradient(180deg,#1C140E 0%,var(--bg) 100%);}
.cst-heroInner{width:min(1120px,calc(100% - 40px));margin:0 auto;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(320px,.95fr);gap:clamp(28px,4vw,56px);align-items:start;}
.cst-heroLeft{display:flex;flex-direction:column;gap:22px;}
.cst-heroRest{margin-top:8px;}
.cst-kicker{margin:0 0 18px;color:var(--gold-bright);font-size:12px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;}
.cst-h1{margin:0;font-family:var(--serif);font-weight:600;font-size:clamp(2.2rem,4.6vw,3.6rem);line-height:1.08;letter-spacing:-.015em;color:#FBF4E6;}
.cst-heroSub,.cst-heroNeed{margin:0;max-width:54ch;color:#D9CDB8;font-size:1.05rem;line-height:1.7;}
.cst-heroNeed{margin-top:16px;color:var(--muted);}

.cst-card{padding:26px 24px 22px;border:1px solid var(--hair);border-radius:18px;background:var(--panel);scroll-margin-top:88px;}
.cst-cardTitle{margin:0;font-family:var(--serif);font-weight:600;font-size:1.85rem;line-height:1.15;}
.cst-cardLede{margin:10px 0 0;color:var(--muted);font-size:14.5px;line-height:1.6;}
.cst-giveLabel{margin:18px 0 8px;color:var(--gold);font-size:11.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;}
.cst-giveMonthly{margin-top:22px;}
.cst-once p{margin:0 0 14px;color:var(--muted);font-size:14.5px;}
.cst-once .cst-giveLabel{margin-top:18px;}
.cst-cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:13px 22px;border-radius:999px;background:var(--gold);color:#17110A;font-size:15px;font-weight:800;}
.cst-cta:hover{background:var(--gold-bright);}
.cst-cta svg{width:16px;height:16px;}
.cst-tiers{margin-top:0;display:grid;gap:10px;}
.cst-tier{display:grid;grid-template-columns:1fr auto;grid-template-areas:"top amt" "line go";gap:4px 16px;padding:14px 14px 13px;border:1px solid var(--hair-soft);border-radius:14px;background:var(--bg2);}
.cst-tier:hover,.cst-tier.is-featured{border-color:var(--gold-dim);}
.cst-tierTop{grid-area:top;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.cst-tierName{color:var(--gold-bright);font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;}
.cst-tierFlag{color:var(--gold);font-size:11px;font-weight:700;}
.cst-tierAmt{grid-area:amt;font-family:var(--serif);font-weight:600;font-size:28px;line-height:1;text-align:right;}
.cst-tierAmt sup{font-size:.5em;vertical-align:.55em;margin-right:1px;color:var(--gold-bright);}
.cst-tierPer{margin-left:3px;font-family:var(--sans);font-size:12px;font-weight:500;color:var(--faint);}
.cst-tierLine{grid-area:line;color:var(--muted);font-size:13px;line-height:1.45;}
.cst-tierGo{grid-area:go;align-self:end;color:var(--gold-bright);font-size:12.5px;font-weight:800;text-align:right;}
.cst-trust{margin:16px 0 0;padding:14px 0 0;border-top:1px solid var(--hair-soft);list-style:none;display:grid;gap:6px;}
.cst-trust li{color:var(--faint);font-size:12.5px;line-height:1.45;}
.cst-mass{margin:12px 0 0;color:var(--muted);font-family:var(--serif);font-style:italic;font-size:15px;line-height:1.45;}

.cst-section{width:min(860px,calc(100% - 40px));margin:0 auto;padding:clamp(48px,7vh,80px) 0 0;}
.cst-head{margin-bottom:22px;}
.cst-eyebrow{margin:0 0 10px;color:var(--gold);font-size:11.5px;font-weight:700;letter-spacing:.28em;text-transform:uppercase;}
.cst-h2{margin:0;font-family:var(--serif);font-weight:600;font-size:clamp(1.8rem,3.4vw,2.6rem);line-height:1.12;}
.cst-lede{margin:12px 0 0;color:var(--muted);font-size:16px;line-height:1.7;}
.cst-why p{margin:0 0 14px;color:var(--muted);font-size:16.5px;line-height:1.75;max-width:62ch;}

.cst-band{margin:0;display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--hair);border-bottom:1px solid var(--hair);}
.cst-band>div{padding:20px 10px;display:flex;flex-direction:column;gap:5px;text-align:center;}
.cst-band>div+div{border-left:1px solid var(--hair-soft);}
.cst-band dt{margin:0;font-family:var(--serif);font-weight:600;font-size:clamp(1.5rem,2.6vw,2rem);color:var(--gold-bright);line-height:1;}
.cst-band dd{margin:0;color:var(--faint);font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;}

.cst-help{margin:0;padding:0;list-style:none;border-top:1px solid var(--hair);}
.cst-help li{display:grid;grid-template-columns:48px 1fr;gap:14px;padding:18px 0;border-bottom:1px solid var(--hair-soft);}
.cst-helpN{font-family:var(--serif);font-size:15px;color:var(--gold);padding-top:4px;}
.cst-help h3{margin:0 0 6px;font-family:var(--serif);font-weight:600;font-size:1.35rem;}
.cst-help p{margin:0;color:var(--muted);font-size:15px;line-height:1.65;}

.cst-share{display:flex;flex-wrap:wrap;gap:10px;}
.cst-shareBtn{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 16px;border:1px solid var(--hair);border-radius:999px;color:var(--text);font-size:13.5px;font-weight:700;}
.cst-shareBtn:hover{border-color:var(--gold-dim);color:var(--gold-bright);}

.cst-socials{margin:0;padding:0;list-style:none;border-top:1px solid var(--hair);}
.cst-social{display:grid;grid-template-columns:48px 1fr auto auto;align-items:center;gap:16px;padding:16px 4px;border-bottom:1px solid var(--hair-soft);}
.cst-social:hover{background:rgba(201,163,86,.03);}
.cst-socialIcon{width:48px;height:48px;display:flex;align-items:center;justify-content:center;border:1px solid var(--hair);border-radius:12px;color:var(--gold-bright);}
.cst-socialIcon svg{width:22px;height:22px;}
.cst-socialBody{display:flex;flex-direction:column;gap:2px;min-width:0;}
.cst-socialName{font-family:var(--serif);font-weight:600;font-size:22px;line-height:1.1;}
.cst-socialHandle{color:var(--faint);font-size:13px;}
.cst-socialCount{display:flex;align-items:baseline;gap:7px;color:var(--faint);font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;}
.cst-socialCount b{font-family:var(--serif);font-weight:600;font-size:22px;letter-spacing:0;color:var(--gold-bright);}
.cst-socialGo{color:var(--gold-bright);font-size:13px;font-weight:800;}
.cst-readStories{margin:18px 0 0;}
.cst-readStories a{color:var(--gold-bright);font-weight:700;}

.cst-faq{border-top:1px solid var(--hair);}
.cst-faq details{border-bottom:1px solid var(--hair-soft);padding:14px 0;}
.cst-faq summary{cursor:pointer;font-family:var(--serif);font-size:1.25rem;font-weight:600;list-style:none;}
.cst-faq summary::-webkit-details-marker{display:none;}
.cst-faq p{margin:10px 0 4px;color:var(--muted);font-size:15px;line-height:1.7;max-width:62ch;}

.cst-close{padding-bottom:clamp(48px,7vh,80px);}
.cst-fine{padding:22px 0 0;border-top:1px solid var(--hair);}
.cst-fine h2{margin:0 0 10px;font-size:13px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;}
.cst-fine p{margin:0;color:var(--faint);font-size:13.5px;line-height:1.75;}
.cst-fine strong{color:var(--muted);}
.cst-ask{margin-top:14px!important;}
.cst-ask a{color:var(--gold-bright);font-weight:700;}

.cst-foot{margin-top:auto;padding:48px 20px 56px;border-top:1px solid var(--hair-soft);text-align:center;}
.cst-footLogo{display:block;height:40px;width:auto;margin:0 auto 16px;padding:4px 8px;border-radius:8px;background:var(--tile);box-sizing:content-box;}
.cst-footLine{margin:0 0 14px;font-family:var(--serif);font-style:italic;font-size:19px;color:var(--muted);}
.cst-footMeta{margin:0 0 8px;color:var(--faint);font-size:13px;}
.cst-footMeta a{color:var(--muted);font-weight:650;}
.cst-footMeta a:hover{color:var(--gold-bright);}
.cst-footFine{margin:0 auto;max-width:60ch;color:#6E6250;font-size:11.5px;line-height:1.6;}

@media (max-width:900px){
  .cst-hero{padding:88px 0 8px;}
  .cst-heroInner{grid-template-columns:1fr;gap:20px;}
  .cst-heroLeft{display:contents;}
  .cst-heroCopy{order:1;}
  .cst-card{order:2;}
  .cst-heroRest{order:3;}
  .cst-h1{font-size:clamp(1.9rem,8vw,2.5rem);}
  .cst-heroSub,.cst-heroNeed{font-size:1rem;}
}
@media (max-width:700px){
  .cst-band{grid-template-columns:repeat(2,1fr);}
  .cst-band>div:nth-child(3){border-left:0;}
  .cst-band>div:nth-child(n+3){border-top:1px solid var(--hair-soft);}
  .cst-social{grid-template-columns:44px 1fr;gap:10px 14px;}
  .cst-socialIcon{width:44px;height:44px;}
  .cst-socialCount,.cst-socialGo{grid-column:2;justify-self:start;}
}
@media (max-width:600px){
  .cst-markText,.cst-markDivider,.cst-barLink{display:none;}
  .cst-markLogo{height:30px;}
  .cst-card{padding:22px 16px 18px;}
  .cst-cta{width:100%;}
}
`;

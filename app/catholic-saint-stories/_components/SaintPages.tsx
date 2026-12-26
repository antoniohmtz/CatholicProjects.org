import Link from "next/link";
import { Inter, Cormorant_Garamond } from "next/font/google";
import type { ReactNode } from "react";
import { SAINTS, SAINT_PATHS, saintPath, saintSlug, getSaint, type Saint } from "../_lib/saints";
import { PATHS, SITE, type Lang } from "../_lib/seo";
import { ShareBar } from "./ShareBar";

const GIVE_ONCE_LINK = "https://buy.stripe.com/28EbJ0ekEa5jdKE3Ks0Ba06";
const PATRON_LINK = "https://buy.stripe.com/bJe7sK5O8cdr7mggxe0Ba04";

const ui = Inter({ subsets: ["latin"], variable: "--cst-ui", display: "swap" });
const serif = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"],
  variable: "--cst-serif", display: "swap",
});

const CP_LOGO = "https://app.catholicprojects.org/brand/catholicprojects-logo.png";
const CONTACT = "team@catholicprojects.org";

const COPY = {
  en: {
    stories: "Stories",
    support: "Support",
    kicker: "Catholic Saint Stories",
    indexH1: "The saints, told from Catholic sources.",
    indexLede: "Twenty lives from the litany of this work. Each page gives the feast day, patronage, and a short life drawn from Catholic sources.",
    patronage: "Patronage",
    prayer: "Prayer",
    quote: "Words remembered",
    share: "Share this saint",
    shareNative: "Share",
    copyLink: "Copy link",
    copied: "Link copied",
    whatsapp: "WhatsApp",
    x: "X",
    supportCta: "This story is free because of supporters. Help fund the next saint and the free CatholicProjects.org tools.",
    supportBtn: "Support this work",
    afterPrayerEyebrow: "After the prayer",
    afterPrayerH2: "Keep these stories free",
    afterPrayerText: "If this saint has drawn you closer to Christ, you can help carry the next life to someone who has not heard it. A gift keeps the bilingual saint films free, and it helps fund the free Catholic parish and family tools at CatholicProjects.org.",
    giveOnce: "Give once",
    patron: "$15/mo Patron",
    allOptions: "See all monthly options",
    noFilm: "A film for this saint is not on this page yet. The life below is drawn from Catholic sources.",
    watch: "Watch the film",
    instagram: "Instagram",
    facebook: "Facebook",
    sources: "Sources",
    sourcesNote: "This life follows the sources named below. Feast days follow the Church's liturgical calendar. Where a later legend goes beyond what those sources can prove, the page says so.",
    more: "More saints",
    back: "All saints",
    supportLine: "These films stay free. If you can help keep them going:",
    footLine: "All you holy men and women of God, pray for us.",
    footProject: "A project of",
    otherLang: "Español",
  },
  es: {
    stories: "Historias",
    support: "Apoyar",
    kicker: "Catholic Saint Stories",
    indexH1: "Los santos, contados desde fuentes católicas.",
    indexLede: "Veinte vidas de la letanía de este trabajo. Cada página da la fiesta, el patrocinio y una vida breve tomada de fuentes católicas.",
    patronage: "Patrocinio",
    prayer: "Oración",
    quote: "Palabras recordadas",
    share: "Comparte este santo",
    shareNative: "Compartir",
    copyLink: "Copiar enlace",
    copied: "Enlace copiado",
    whatsapp: "WhatsApp",
    x: "X",
    supportCta: "Esta historia es gratis gracias a quienes apoyan. Ayuda a financiar el próximo santo y las herramientas gratuitas de CatholicProjects.org.",
    supportBtn: "Apoya este trabajo",
    afterPrayerEyebrow: "Después de la oración",
    afterPrayerH2: "Que estas historias sigan gratis",
    afterPrayerText: "Si este santo te ha acercado a Cristo, puedes ayudar a llevar la próxima vida a alguien que aún no la ha oído. Un aporte mantiene gratis las películas bilingües de los santos, y ayuda a sostener las herramientas católicas gratuitas para parroquias y familias en CatholicProjects.org.",
    giveOnce: "Donar una vez",
    patron: "$15/mes Patrono",
    allOptions: "Ver todas las opciones mensuales",
    noFilm: "Todavía no hay una película de este santo en esta página. La vida de abajo está tomada de fuentes católicas.",
    watch: "Ver la película",
    instagram: "Instagram",
    facebook: "Facebook",
    sources: "Fuentes",
    sourcesNote: "Esta vida sigue las fuentes nombradas abajo. Las fiestas siguen el calendario litúrgico de la Iglesia. Cuando una leyenda posterior va más allá de lo que esas fuentes pueden probar, la página lo dice.",
    more: "Más santos",
    back: "Todos los santos",
    supportLine: "Estas películas siguen siendo gratis. Si puedes ayudar a que continúen:",
    footLine: "Santos y santas de Dios, rueguen por nosotros.",
    footProject: "Un proyecto de",
    otherLang: "English",
  },
} as const;

function Shell({ lang, otherHref, children }: { lang: Lang; otherHref: string; children: ReactNode }) {
  const t = COPY[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  return (
    <div className={`cst ${ui.variable} ${serif.variable}`} lang={lang}>
      <style>{CSS}</style>
      <div className="cst-grain" aria-hidden="true" />
      <header className="cst-bar">
        <Link className="cst-mark" href={SAINT_PATHS[lang]}>
          <span className="cst-markTile"><img className="cst-markLogo" src={CP_LOGO} alt="CatholicProjects.org" /></span>
          <span className="cst-markDivider" aria-hidden="true" />
          <span className="cst-markText">Catholic Saint Stories</span>
        </Link>
        <nav className="cst-barNav">
          <Link className="cst-barLink" href={SAINT_PATHS[lang]}>{t.stories}</Link>
          <Link className="cst-langBtn" href={otherHref} hrefLang={other} aria-label={lang === "en" ? "Cambiar a español" : "Switch to English"}>
            <span className={lang === "en" ? "is-on" : ""}>EN</span><i /><span className={lang === "es" ? "is-on" : ""}>ES</span>
          </Link>
          <Link className="cst-barCta" href={PATHS[lang]}>{t.support}</Link>
        </nav>
      </header>
      {children}
      <footer className="cst-foot">
        <img className="cst-footLogo" src={CP_LOGO} alt="CatholicProjects.org" />
        <p className="cst-footLine">{t.footLine}</p>
        <p className="cst-footMeta">{t.footProject} <a href="https://catholicprojects.org">CatholicProjects.org</a> · <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
      </footer>
    </div>
  );
}

export function SaintIndexPage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  return (
    <Shell lang={lang} otherHref={SAINT_PATHS[other]}>
      <main className="cst-main">
        <p className="cst-kicker">{t.kicker}</p>
        <h1 className="cst-h1">{t.indexH1}</h1>
        <p className="cst-lede">{t.indexLede}</p>
        <ul className="cst-list">
          {SAINTS.map((saint) => {
            const c = saint[lang];
            return (
              <li key={saint.slug}>
                <Link className="cst-item" href={saintPath(lang, saintSlug(saint, lang))}>
                  <span className="cst-itemName">{c.name}</span>
                  <span className="cst-itemMeta">{c.feast} · {c.patronage}</span>
                  <span className="cst-itemSum">{c.summary}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </Shell>
  );
}

export function SaintStoryPage({ lang, saint }: { lang: Lang; saint: Saint }) {
  const t = COPY[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const c = saint[lang];
  const others = SAINTS.filter((s) => s.slug !== saint.slug);
  return (
    <Shell lang={lang} otherHref={saintPath(other, saintSlug(saint, other))}>
      <main className="cst-main">
        <p className="cst-back"><Link href={SAINT_PATHS[lang]}>{t.back}</Link></p>
        <p className="cst-kicker">{c.feast}</p>
        <h1 className="cst-h1">{c.name}</h1>
        <p className="cst-title">{c.title}</p>
        <p className="cst-lede">{c.summary}</p>
        <p className="cst-patron"><strong>{t.patronage}.</strong> {c.patronage}</p>

        {saint.videos.length > 0 && (
          <section className="cst-block">
            <h2>{t.watch}</h2>
            <div className="cst-videos">
              {saint.videos.map((v) => (
                <a key={v.href} className="cst-video" href={v.href} target="_blank" rel="noopener noreferrer">
                  {v.kind === "instagram" ? t.instagram : t.facebook}
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="cst-block">
          {c.bio.map((p) => <p key={p}>{p}</p>)}
        </section>

        {c.quote && (
          <blockquote className="cst-quote">
            <p>{c.quote}</p>
          </blockquote>
        )}

        <section className="cst-block">
          <h2>{t.prayer}</h2>
          <p className="cst-prayer">{c.prayer}</p>
        </section>

        <section className="cst-afterPrayer">
          <p className="cst-kicker">{t.afterPrayerEyebrow}</p>
          <h2>{t.afterPrayerH2}</h2>
          <p>{t.afterPrayerText}</p>
          <div className="cst-giveRow">
            <a className="cst-giveBtn" href={GIVE_ONCE_LINK} target="_blank" rel="noopener noreferrer">{t.giveOnce}</a>
            <a className="cst-giveBtn cst-giveBtnGold" href={PATRON_LINK} target="_blank" rel="noopener noreferrer">{t.patron}</a>
          </div>
          <p className="cst-allOptions"><Link href={PATHS[lang]}>{t.allOptions}</Link></p>
        </section>

        <section className="cst-block">
          <h2>{t.share}</h2>
          <ShareBar
            url={`${SITE}${saintPath(lang, saintSlug(saint, lang))}`}
            text={`${c.name}. ${c.summary}`}
            labels={{ share: t.shareNative, copy: t.copyLink, copied: t.copied, whatsapp: t.whatsapp, facebook: t.facebook, x: t.x }}
          />
        </section>

        <section className="cst-block">
          <h2>{t.sources}</h2>
          <p className="cst-note">{t.sourcesNote}</p>
          <ul className="cst-sources">
            {saint.sources.map((s) => (
              <li key={s.name}>{s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a> : s.name}</li>
            ))}
          </ul>
        </section>

        <section className="cst-block">
          <h2>{t.more}</h2>
          <ul className="cst-more">
            {(saint.related.map(getSaint).filter(Boolean) as Saint[]).map((s) => (
              <li key={s.slug}><Link href={saintPath(lang, saintSlug(s, lang))}>{s[lang].name}</Link></li>
            ))}
          </ul>
          <p className="cst-all"><Link href={SAINT_PATHS[lang]}>{t.back}</Link> · <Link href={PATHS[lang]}>{t.support}</Link></p>
        </section>
      </main>
    </Shell>
  );
}

const CSS = `
.cst{
  --bg:#120D09;--panel:#1F1710;--gold:#C9A356;--gold-bright:#E6C97F;--gold-dim:rgba(201,163,86,.4);
  --hair:rgba(201,163,86,.18);--hair-soft:rgba(243,234,218,.08);
  --text:#F4ECDD;--muted:#BBAB94;--faint:#8F8069;--tile:#D8CBB2;
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;--sans:var(--cst-ui),Inter,system-ui,sans-serif;
  min-height:100svh;display:flex;flex-direction:column;background:var(--bg);color:var(--text);
  font-family:var(--sans);font-size:16px;-webkit-font-smoothing:antialiased;
}
.cst,.cst *,.cst *::before,.cst *::after{box-sizing:border-box;}
.cst :where(a){color:inherit;text-decoration:none;}
.cst a:focus-visible{outline:2px solid var(--gold);outline-offset:3px;border-radius:4px;}
.cst-grain{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:.045;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");}
.cst-bar{position:sticky;top:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px clamp(20px,4vw,44px);
  background:rgba(18,13,9,.92);border-bottom:1px solid rgba(201,163,86,.1);}
.cst-mark{display:inline-flex;align-items:center;gap:16px;}
.cst-markTile{display:inline-flex;align-items:center;padding:3px 6px;border-radius:8px;background:var(--tile);}
.cst-markLogo{height:40px;width:auto;display:block;}
.cst-markDivider{width:1px;height:22px;background:var(--hair);}
.cst-markText{font-family:var(--serif);font-weight:600;font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-bright);}
.cst-barNav{display:flex;align-items:center;gap:14px;}
.cst-barLink{color:var(--muted);font-size:13px;font-weight:700;}
.cst-barLink:hover{color:var(--gold-bright);}
.cst-langBtn{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid var(--hair-soft);border-radius:999px;font-size:11.5px;font-weight:800;letter-spacing:.12em;color:var(--faint);}
.cst-langBtn span.is-on{color:var(--gold-bright);}
.cst-langBtn i{width:1px;height:12px;background:var(--hair);}
.cst-barCta{padding:9px 18px;border:1px solid var(--gold-dim);border-radius:999px;color:var(--gold-bright);font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;}
.cst-barCta:hover{background:var(--gold);color:#17110A;}
.cst-main{width:min(760px,calc(100% - 40px));margin:0 auto;padding:48px 0 72px;}
.cst-kicker{margin:0 0 12px;color:var(--gold);font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;}
.cst-h1{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:clamp(2.1rem,5vw,3.3rem);line-height:1.08;}
.cst-title{margin:0 0 14px;color:var(--gold-bright);font-family:var(--serif);font-style:italic;font-size:1.25rem;}
.cst-lede{margin:0;color:var(--muted);font-size:1.05rem;line-height:1.7;}
.cst-patron{margin:14px 0 0;color:var(--muted);font-size:15px;line-height:1.6;}
.cst-patron strong{color:var(--gold-bright);font-weight:700;}
.cst-quote{margin:28px 0 0;padding:18px 0 0;border-top:1px solid var(--hair);}
.cst-quote p{margin:0;font-family:var(--serif);font-style:italic;font-size:1.45rem;line-height:1.4;color:var(--gold-bright);}
.cst-prayer{font-family:var(--serif);font-style:italic;font-size:1.25rem!important;color:var(--text)!important;}
.cst-share{display:flex;flex-wrap:wrap;gap:10px;}
.cst-shareBtn{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 16px;border:1px solid var(--gold-dim);border-radius:999px;color:var(--gold-bright);font:inherit;font-size:13.5px;font-weight:700;background:none;cursor:pointer;}
.cst-shareBtn:hover{background:var(--gold);color:#17110A;}
.cst-all{margin:16px 0 0;}
.cst-all a{color:var(--gold-bright);font-weight:700;}
.cst-back{margin:0 0 22px;}
.cst-back a{color:var(--gold-bright);font-size:13px;font-weight:700;}
.cst-list{margin:32px 0 0;padding:0;list-style:none;border-top:1px solid var(--hair);}
.cst-item{display:flex;flex-direction:column;gap:6px;padding:20px 0;border-bottom:1px solid var(--hair-soft);}
.cst-item:hover .cst-itemName{color:var(--gold-bright);}
.cst-itemName{font-family:var(--serif);font-weight:600;font-size:1.7rem;line-height:1.15;}
.cst-itemMeta{color:var(--faint);font-size:13px;}
.cst-itemSum{color:var(--muted);font-size:15px;line-height:1.6;}
.cst-block{margin-top:36px;}
.cst-block h2{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:1.6rem;}
.cst-block p{margin:0 0 14px;color:var(--muted);font-size:16.5px;line-height:1.75;}
.cst-videos{display:flex;flex-wrap:wrap;gap:10px;}
.cst-video{display:inline-flex;align-items:center;min-height:44px;padding:10px 16px;border:1px solid var(--gold-dim);border-radius:999px;color:var(--gold-bright);font-size:14px;font-weight:700;}
.cst-video:hover{background:var(--gold);color:#17110A;}
.cst-note{color:var(--faint)!important;font-size:14px!important;}
.cst-sources{margin:0;padding:0 0 0 18px;color:var(--muted);}
.cst-sources a{color:var(--gold-bright);text-decoration:underline;text-underline-offset:3px;}
.cst-afterPrayer{margin-top:36px;padding:26px 24px;border:1px solid var(--hair);border-radius:20px;background:linear-gradient(180deg,rgba(201,163,86,.12),rgba(31,23,16,.9));}
.cst-afterPrayer h2{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:1.7rem;}
.cst-afterPrayer p{margin:0 0 16px;color:var(--muted);font-size:16px;line-height:1.7;}
.cst-giveRow{display:flex;flex-wrap:wrap;gap:10px;}
.cst-giveBtn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:11px 18px;border:1px solid var(--gold-dim);border-radius:999px;color:var(--gold-bright);font-size:14px;font-weight:800;}
.cst-giveBtn:hover{background:var(--gold);color:#17110A;}
.cst-giveBtnGold{background:linear-gradient(135deg,#E6C97F,#C9A356 55%,#A8823C);color:#17110A;border-color:transparent;}
.cst-allOptions{margin:14px 0 0!important;}
.cst-allOptions a{color:var(--gold-bright);font-weight:700;}
.cst-support{margin:36px 0 0;color:var(--muted);}
.cst-support a{color:var(--gold-bright);font-weight:700;}
.cst-more{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:10px 18px;}
.cst-more a{color:var(--gold-bright);font-family:var(--serif);font-size:1.15rem;}
.cst-foot{margin-top:auto;padding:40px 20px 48px;border-top:1px solid var(--hair-soft);text-align:center;}
.cst-footLogo{display:block;height:36px;width:auto;margin:0 auto 14px;padding:4px 8px;border-radius:8px;background:var(--tile);box-sizing:content-box;}
.cst-footLine{margin:0 0 10px;font-family:var(--serif);font-style:italic;font-size:18px;color:var(--muted);}
.cst-footMeta{margin:0;color:var(--faint);font-size:13px;}
.cst-footMeta a{color:var(--muted);}
@media (max-width:600px){
  .cst-markText,.cst-markDivider,.cst-barLink{display:none;}
  .cst-markLogo{height:30px;}
}
`;

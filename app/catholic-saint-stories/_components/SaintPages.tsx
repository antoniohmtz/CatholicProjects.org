import Link from "next/link";
import { Inter, Cormorant_Garamond } from "next/font/google";
import type { ReactNode } from "react";
import { SAINT_PATHS, saintPath, saintSlug, type Saint } from "../_lib/saints";
import { PATHS, SITE, type Lang } from "../_lib/seo";
import { SAINT_EDITORIAL, exploreSaints, featuredSaint } from "../_lib/saintEditorial";
import { ShareBar } from "./ShareBar";
import { SaintCard, SaintDirectory } from "./SaintDirectory";
import SiteNav from "../../../components/SiteNav";

const GIVE_ONCE_LINK = "https://buy.stripe.com/28EbJ0ekEa5jdKE3Ks0Ba06";
const PATRON_LINK = "https://buy.stripe.com/bJe7sK5O8cdr7mggxe0Ba04";

const ui = Inter({ subsets: ["latin"], variable: "--cst-ui", display: "swap" });
const serif = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"],
  variable: "--cst-serif", display: "swap",
});

const CP_LOGO = "/brand/catholicprojects-logo.png";
const CP_CROSS = "/brand/catholicprojects-crucifix.png";
const CONTACT = "team@catholicprojects.org";

const COPY = {
  en: {
    stories: "Stories",
    support: "Support",
    kicker: "Catholic Saint Stories",
    indexH1: "The saints, told from Catholic sources.",
    indexLede: "Twenty lives of the saints. Feast day, patronage, and a short life drawn from Catholic sources, shared so an ordinary life given to Christ can inspire someone to return to the parish.",
    featured: "Featured saint",
    readLife: "Read this life",
    search: "Search saints",
    searchPlaceholder: "Search by name or patronage",
    empty: "No saint in this library matches that search.",
    feast: "Feast day",
    lived: "Lived",
    patronage: "Patron of",
    prayer: "Prayer",
    quote: "Words of the Saint",
    share: "Share this saint",
    shareNative: "Share",
    copyLink: "Copy link",
    copied: "Link copied",
    whatsapp: "WhatsApp",
    x: "X",
    whyToday: "Why this saint matters today",
    life: "The life",
    supportCta: "This story is free because of supporters. Help keep the next saint film reaching young people, and help keep fresh, free resources available for catechists and parish leaders.",
    supportBtn: "Support this work",
    afterPrayerEyebrow: "After the prayer",
    afterPrayerH2: "Keep these stories free",
    afterPrayerText: "If this saint has drawn you closer to Christ, you can help carry the next life to someone who has not heard it. A gift keeps the bilingual saint films free on the feeds where young people live, and it helps keep fresh, free resources available across subjects for catechists and parish leaders.",
    giveOnce: "Give once",
    patron: "$15/mo Patron",
    allOptions: "See all monthly options",
    noFilm: "A film for this saint is not on this page yet. The life below is drawn from Catholic sources.",
    watch: "Watch the film",
    instagram: "Instagram",
    facebook: "Facebook",
    sources: "Sources",
    sourcesNote: "This life follows the sources named below. Feast days follow the Church's liturgical calendar. Where a later legend goes beyond what those sources can prove, the page says so.",
    more: "Explore more saints",
    back: "All saints",
    supportLine: "These films stay free. If you can help keep them going:",
    footLine: "All you holy men and women of God, pray for us.",
    footProject: "A project of",
    otherLang: "Español",
    invocationFallback: "pray for us.",
  },
  es: {
    stories: "Historias",
    support: "Apoyar",
    kicker: "Catholic Saint Stories",
    indexH1: "Los santos, contados desde fuentes católicas.",
    indexLede: "Veinte vidas de los santos. Fiesta, patrocinio y una vida breve tomada de fuentes católicas, compartida para que una vida común entregada a Cristo inspire a alguien a volver a la parroquia.",
    featured: "Santo destacado",
    readLife: "Leer esta vida",
    search: "Buscar santos",
    searchPlaceholder: "Busca por nombre o patrocinio",
    empty: "Ningún santo de esta biblioteca coincide con esa búsqueda.",
    feast: "Fiesta",
    lived: "Vivió",
    patronage: "Patrocinio",
    prayer: "Oración",
    quote: "Palabras del santo",
    share: "Comparte este santo",
    shareNative: "Compartir",
    copyLink: "Copiar enlace",
    copied: "Enlace copiado",
    whatsapp: "WhatsApp",
    x: "X",
    whyToday: "Por qué este santo importa hoy",
    life: "La vida",
    supportCta: "Esta historia es gratis gracias a quienes apoyan. Ayuda a que la próxima película de un santo llegue a los jóvenes, y a que los recursos frescos y gratuitos sigan disponibles para catequistas y líderes parroquiales.",
    supportBtn: "Apoya este trabajo",
    afterPrayerEyebrow: "Después de la oración",
    afterPrayerH2: "Que estas historias sigan gratis",
    afterPrayerText: "Si este santo te ha acercado a Cristo, puedes ayudar a llevar la próxima vida a alguien que aún no la ha oído. Un aporte mantiene gratis las películas bilingües de los santos en las redes donde viven los jóvenes, y ayuda a conservar recursos frescos y gratuitos de muchos temas para catequistas y líderes parroquiales.",
    giveOnce: "Donar una vez",
    patron: "$15/mes Patrono",
    allOptions: "Ver todas las opciones mensuales",
    noFilm: "Todavía no hay una película de este santo en esta página. La vida de abajo está tomada de fuentes católicas.",
    watch: "Ver la película",
    instagram: "Instagram",
    facebook: "Facebook",
    sources: "Fuentes",
    sourcesNote: "Esta vida sigue las fuentes nombradas abajo. Las fiestas siguen el calendario litúrgico de la Iglesia. Cuando una leyenda posterior va más allá de lo que esas fuentes pueden probar, la página lo dice.",
    more: "Seguir con otros santos",
    back: "Todos los santos",
    supportLine: "Estas películas siguen siendo gratis. Si puedes ayudar a que continúen:",
    footLine: "Santos y santas de Dios, rueguen por nosotros.",
    footProject: "Un proyecto de",
    otherLang: "English",
    invocationFallback: "ruega por nosotros.",
  },
} as const;

function Shell({ lang, children }: { lang: Lang; otherHref?: string; children: ReactNode }) {
  const t = COPY[lang];
  return (
    <div className={`cst ${ui.variable} ${serif.variable}`} lang={lang}>
      <style>{CSS}</style>
      <div className="cst-grain" aria-hidden="true" />
      <SiteNav variant="site" />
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
  const featured = featuredSaint();
  const fc = featured[lang];
  const fed = SAINT_EDITORIAL[featured.slug];
  return (
    <Shell lang={lang} otherHref={SAINT_PATHS[other]}>
      <section className="cst-hero">
        <div className="cst-heroInner cst-heroSplit">
          <div>
            <p className="cst-kicker">{t.featured}</p>
            <p className="cst-heroFeast">{fc.feast}</p>
            <h2 className="cst-heroName">{fc.name}</h2>
            <p className="cst-heroTitle">{fc.title}</p>
            <p className="cst-heroHook">{fed[lang].hook}</p>
            <Link className="cst-heroCta" href={saintPath(lang, saintSlug(featured, lang))}>{t.readLife}</Link>
          </div>
          <aside className="cst-heroPanel">
            <p>{t.feast}</p>
            <strong>{fc.feast}</strong>
            <p>{lang === "es" ? "Patrocinio" : "Patronage"}</p>
            <strong>{fc.patronage}</strong>
          </aside>
        </div>
      </section>
      <main className="cst-main cst-mainWide">
        <p className="cst-kicker">{t.kicker}</p>
        <h1 className="cst-h1">{t.indexH1}</h1>
        <p className="cst-lede">{t.indexLede}</p>
        <SaintDirectory
          lang={lang}
          labels={{ search: t.search, searchPlaceholder: t.searchPlaceholder, empty: t.empty, feast: t.feast }}
        />
      </main>
    </Shell>
  );
}

export function SaintStoryPage({ lang, saint }: { lang: Lang; saint: Saint }) {
  const t = COPY[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const c = saint[lang];
  const ed = SAINT_EDITORIAL[saint.slug];
  const copy = ed[lang];
  const pageUrl = `${SITE}${saintPath(lang, saintSlug(saint, lang))}`;
  const shareText = c.quote ? `${c.quote} — ${c.name}` : `${c.name}. ${copy.hook}`;
  const more = exploreSaints(saint, 3);
  return (
    <Shell lang={lang} otherHref={saintPath(other, saintSlug(saint, other))}>
      <section className="cst-hero cst-heroSaint">
        <img className="cst-heroCross" src={CP_CROSS} alt="" />
        <div className="cst-heroInner">
          <p className="cst-back"><Link href={SAINT_PATHS[lang]}>{t.back}</Link></p>
          <p className="cst-kicker">{c.feast}</p>
          <h1 className="cst-heroName">{c.name}</h1>
          <p className="cst-heroTitle">{c.title}</p>
          <p className="cst-heroHook">{copy.hook}</p>
          <Link className="cst-heroLang" href={saintPath(other, saintSlug(saint, other))} hrefLang={other}>
            {t.otherLang}
          </Link>
        </div>
      </section>

      <div className="cst-facts" role="list">
        <div className="cst-fact" role="listitem"><span>{t.feast}</span><strong>{c.feast}</strong></div>
        <div className="cst-fact" role="listitem"><span>{t.lived}</span><strong>{copy.lived}</strong></div>
        <div className="cst-fact" role="listitem"><span>{t.patronage}</span><strong>{c.patronage}</strong></div>
      </div>

      <main className="cst-main">
        <figure className="cst-quoteCard">
          <p className="cst-kicker">{c.quote ? t.quote : t.share}</p>
          <blockquote>
            <p>{c.quote ?? copy.hook}</p>
          </blockquote>
          <figcaption>{c.name}</figcaption>
          <ShareBar
            url={pageUrl}
            text={shareText}
            labels={{ share: t.shareNative, copy: t.copyLink, copied: t.copied, whatsapp: t.whatsapp, facebook: t.facebook, x: t.x }}
          />
        </figure>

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

        <section className="cst-beats">
          <p className="cst-kicker">{t.life}</p>
          {copy.beats.map((beat) => (
            <article key={beat.heading} className="cst-beat">
              <h2>{beat.heading}</h2>
              <p>{beat.body}</p>
            </article>
          ))}
        </section>

        <aside className="cst-why">
          <p className="cst-kicker">{t.whyToday}</p>
          <p>{copy.whyToday}</p>
        </aside>

        <section className="cst-holyCard">
          <p className="cst-holyOrnament" aria-hidden="true">✠</p>
          <p className="cst-holyKicker">{t.prayer}</p>
          <p className="cst-holyPrayer">{c.prayer}</p>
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
          <h2>{t.sources}</h2>
          <p className="cst-note">{t.sourcesNote}</p>
          <ul className="cst-sources">
            {saint.sources.map((s) => (
              <li key={s.name}>{s.href ? <a href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a> : s.name}</li>
            ))}
          </ul>
        </section>

        <section className="cst-moreWrap">
          <h2>{t.more}</h2>
          <ul className="cst-grid cst-gridThree">
            {more.map((s) => (
              <li key={s.slug}><SaintCard lang={lang} saint={s} feastLabel={t.feast} /></li>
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
  --bg:#100C09;--panel:#1A140F;--gold:#C4A15A;--gold-bright:#E4C98A;--gold-dim:rgba(196,161,90,.42);
  --hair:rgba(196,161,90,.22);--hair-soft:rgba(243,234,218,.08);
  --text:#F3EBDD;--muted:#C0B19A;--faint:#8C7D68;--tile:#D8CBB2;
  --parchment:#F4E8D0;--ink:#2A2118;--ink-soft:#5A4C3C;
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;--sans:var(--cst-ui),Inter,system-ui,sans-serif;
  min-height:100svh;display:flex;flex-direction:column;background:var(--bg);color:var(--text);
  font-family:var(--sans);font-size:16px;-webkit-font-smoothing:antialiased;
}
.cst,.cst *,.cst *::before,.cst *::after{box-sizing:border-box;}
.cst :where(a){color:inherit;text-decoration:none;}
.cst a:focus-visible,.cst button:focus-visible,.cst input:focus-visible{outline:2px solid var(--gold);outline-offset:3px;}
.cst-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);}
.cst-grain{position:fixed;inset:0;z-index:40;pointer-events:none;opacity:.04;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");}
.cst-bar{position:sticky;top:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px clamp(20px,4vw,44px);
  background:#100C09;border-bottom:1px solid rgba(196,161,90,.12);}
.cst-mark{display:inline-flex;align-items:center;gap:16px;}
.cst-markTile{display:inline-flex;align-items:center;padding:3px 6px;background:var(--tile);}
.cst-markLogo{height:40px;width:auto;display:block;}
.cst-markDivider{width:1px;height:22px;background:var(--hair);}
.cst-markText{font-family:var(--serif);font-weight:600;font-size:16px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-bright);}
.cst-barNav{display:flex;align-items:center;gap:14px;}
.cst-barLink{color:var(--muted);font-size:13px;font-weight:600;letter-spacing:.04em;}
.cst-barLink:hover{color:var(--gold-bright);}
.cst-langBtn{display:inline-flex;align-items:center;gap:8px;padding:7px 12px;border:1px solid var(--hair);font-size:11.5px;font-weight:700;letter-spacing:.12em;color:var(--faint);}
.cst-langBtn span.is-on{color:var(--gold-bright);}
.cst-langBtn i{width:1px;height:12px;background:var(--hair);}
.cst-barCta{padding:9px 16px;border:1px solid var(--gold-dim);color:var(--gold-bright);font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;}
.cst-barCta:hover{background:var(--gold);color:#17110A;}
.cst-hero{position:relative;overflow:hidden;padding:72px 20px 64px;border-bottom:1px solid var(--hair);
  background:
    radial-gradient(80% 70% at 80% 20%, rgba(196,161,90,.12), transparent 55%),
    linear-gradient(180deg,#1A120C 0%,#100C09 100%);}
.cst-heroCross{position:absolute;right:max(4vw,24px);top:50%;transform:translateY(-50%);width:min(280px,34vw);height:auto;opacity:.22;mix-blend-mode:screen;pointer-events:none;}
.cst-heroInner{position:relative;width:min(760px,100%);margin:0 auto;}
.cst-heroSplit{width:min(1040px,100%);display:grid;grid-template-columns:minmax(0,1.4fr) minmax(220px,.6fr);gap:36px;align-items:end;}
.cst-heroPanel{padding:22px 20px;border:1px solid var(--hair);background:rgba(16,12,9,.45);}
.cst-heroPanel p{margin:0 0 6px;color:var(--gold);font-size:12px;letter-spacing:.14em;text-transform:uppercase;}
.cst-heroPanel strong{display:block;margin:0 0 16px;color:var(--text);font-family:var(--serif);font-size:1.35rem;font-weight:600;}
.cst-heroPanel strong:last-child{margin-bottom:0;}
.cst-heroSaint .cst-heroInner{width:min(860px,100%);}
.cst-heroFeast{margin:0 0 10px;color:var(--gold);font-size:13px;letter-spacing:.18em;text-transform:uppercase;}
.cst-heroName{margin:0 0 10px;font-family:var(--serif);font-weight:600;font-size:clamp(2.6rem,7vw,4.8rem);line-height:.96;letter-spacing:-.01em;}
.cst-heroTitle{margin:0 0 16px;color:var(--gold-bright);font-family:var(--serif);font-style:italic;font-size:clamp(1.2rem,2.4vw,1.55rem);}
.cst-heroHook{margin:0 0 26px;max-width:38rem;color:var(--muted);font-size:1.08rem;line-height:1.65;}
.cst-heroCta,.cst-heroLang{display:inline-flex;align-items:center;min-height:46px;padding:10px 20px;border:1px solid var(--gold);color:var(--gold-bright);font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;}
.cst-heroCta:hover,.cst-heroLang:hover{background:var(--gold);color:#17110A;}
.cst-heroLang{margin-top:4px;}
.cst-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-bottom:1px solid var(--hair);background:#16110D;}
.cst-fact{padding:22px clamp(16px,3vw,36px);border-right:1px solid var(--hair);}
.cst-fact:last-child{border-right:0;}
.cst-fact span{display:block;margin-bottom:6px;color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;}
.cst-fact strong{display:block;font-family:var(--serif);font-weight:600;font-size:1.2rem;line-height:1.3;color:var(--text);}
.cst-main{width:min(760px,calc(100% - 40px));margin:0 auto;padding:48px 0 80px;}
.cst-mainWide{width:min(1120px,calc(100% - 40px));}
.cst-kicker{margin:0 0 12px;color:var(--gold);font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;}
.cst-h1{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:clamp(2rem,4vw,2.8rem);line-height:1.08;}
.cst-lede{margin:0;color:var(--muted);font-size:1.05rem;line-height:1.7;max-width:40rem;}
.cst-discover{margin-top:36px;}
.cst-discoverBar{display:flex;flex-direction:column;gap:16px;margin-bottom:28px;}
.cst-search input{width:100%;min-height:50px;padding:12px 16px;border:1px solid var(--hair);background:#16110D;color:var(--text);font:inherit;font-size:15px;}
.cst-search input::placeholder{color:var(--faint);}
.cst-filters{display:flex;flex-wrap:wrap;gap:8px;}
.cst-filters button{min-height:38px;padding:7px 13px;border:1px solid var(--hair);background:transparent;color:var(--muted);font:inherit;font-size:13px;letter-spacing:.04em;cursor:pointer;}
.cst-filters button.is-on,.cst-filters button:hover{border-color:var(--gold);color:var(--gold-bright);}
.cst-empty{margin:28px 0 0;color:var(--muted);}
.cst-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:0;padding:0;list-style:none;}
.cst-gridThree{grid-template-columns:repeat(3,1fr);}
.cst-card{display:flex;flex-direction:column;min-height:100%;padding:20px 18px 22px;border:1px solid var(--hair);background:linear-gradient(180deg,rgba(196,161,90,.05),transparent 42%),var(--panel);}
.cst-card:hover{border-color:var(--gold-dim);}
.cst-cardTop{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:18px;}
.cst-feastBadge{color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;}
.cst-mono{display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border:1px solid var(--gold-dim);color:var(--gold-bright);font-family:var(--serif);font-size:1.35rem;}
.cst-cardName{font-family:var(--serif);font-weight:600;font-size:1.55rem;line-height:1.12;}
.cst-cardTitle{margin-top:6px;color:var(--gold-bright);font-family:var(--serif);font-style:italic;font-size:1.02rem;}
.cst-patronPill{margin-top:14px;color:var(--faint);font-size:12.5px;line-height:1.45;}
.cst-cardHook{margin-top:12px;color:var(--muted);font-size:14.5px;line-height:1.5;}
.cst-quoteCard{margin:0;padding:32px 28px 26px;border:1px solid var(--gold-dim);background:
  linear-gradient(180deg,rgba(196,161,90,.08),transparent 50%),#16110D;text-align:center;}
.cst-quoteCard blockquote{margin:8px 0 12px;}
.cst-quoteCard blockquote p{margin:0;font-family:var(--serif);font-style:italic;font-weight:500;font-size:clamp(1.55rem,3vw,2.15rem);line-height:1.28;color:var(--gold-bright);}
.cst-quoteCard figcaption{margin:0 0 22px;color:var(--muted);font-size:13px;letter-spacing:.12em;text-transform:uppercase;}
.cst-share{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;}
.cst-shareBtn{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:8px 14px;border:1px solid var(--gold-dim);color:var(--gold-bright);font:inherit;font-size:13px;font-weight:700;background:none;cursor:pointer;}
.cst-shareBtn:hover{background:var(--gold);color:#17110A;}
.cst-beats{margin-top:48px;}
.cst-beat{padding:26px 0;border-top:1px solid var(--hair);}
.cst-beat h2{margin:0 0 10px;font-family:var(--serif);font-weight:600;font-size:1.7rem;}
.cst-beat p{margin:0;color:var(--muted);font-size:16.5px;line-height:1.7;}
.cst-why{margin-top:12px;padding:24px 22px;border-left:2px solid var(--gold);background:rgba(196,161,90,.06);}
.cst-why p:last-child{margin:0;color:var(--text);font-family:var(--serif);font-size:1.25rem;line-height:1.5;}
.cst-holyCard{margin-top:42px;padding:36px 28px 32px;background:var(--parchment);color:var(--ink);text-align:center;
  border:1px solid #B8924A;box-shadow:inset 0 0 0 6px var(--parchment), inset 0 0 0 7px #B8924A;}
.cst-holyOrnament{margin:0 0 10px;color:#8A6A32;font-size:22px;letter-spacing:.2em;}
.cst-holyKicker{margin:0 0 14px;color:#8A6A32;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;}
.cst-holyPrayer{margin:0 auto;max-width:32rem;font-family:var(--serif);font-style:italic;font-size:1.4rem;line-height:1.45;color:var(--ink);text-wrap:balance;}
.cst-holyPray{margin:0;font-family:var(--serif);font-size:1.15rem;color:var(--ink-soft);}
.cst-block{margin-top:40px;}
.cst-block h2,.cst-moreWrap h2{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:1.7rem;}
.cst-block p{margin:0 0 14px;color:var(--muted);font-size:16px;line-height:1.7;}
.cst-videos{display:flex;flex-wrap:wrap;gap:10px;}
.cst-video{display:inline-flex;align-items:center;min-height:44px;padding:10px 16px;border:1px solid var(--gold-dim);color:var(--gold-bright);font-size:14px;font-weight:700;}
.cst-video:hover{background:var(--gold);color:#17110A;}
.cst-note{color:var(--faint)!important;font-size:14px!important;}
.cst-sources{margin:0;padding:0 0 0 18px;color:var(--muted);}
.cst-sources a{color:var(--gold-bright);text-decoration:underline;text-underline-offset:3px;}
.cst-afterPrayer{margin-top:36px;padding:28px 24px;border:1px solid var(--hair);background:linear-gradient(180deg,rgba(196,161,90,.1),rgba(26,20,15,.95));}
.cst-afterPrayer h2{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:1.7rem;}
.cst-afterPrayer p{margin:0 0 16px;color:var(--muted);font-size:16px;line-height:1.7;}
.cst-giveRow{display:flex;flex-wrap:wrap;gap:10px;}
.cst-giveBtn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:11px 18px;border:1px solid var(--gold-dim);color:var(--gold-bright);font-size:14px;font-weight:700;}
.cst-giveBtn:hover{background:var(--gold);color:#17110A;}
.cst-giveBtnGold{background:linear-gradient(135deg,#E4C98A,#C4A15A 55%,#A8823C);color:#17110A;border-color:transparent;}
.cst-allOptions{margin:14px 0 0!important;}
.cst-allOptions a,.cst-all a{color:var(--gold-bright);font-weight:700;}
.cst-moreWrap{margin-top:48px;}
.cst-all{margin:18px 0 0;}
.cst-back{margin:0 0 22px;}
.cst-back a{color:var(--gold-bright);font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;}
.cst-foot{margin-top:auto;padding:40px 20px 48px;border-top:1px solid var(--hair-soft);text-align:center;}
.cst-footLogo{display:block;height:36px;width:auto;margin:0 auto 14px;}
.cst-footLine{margin:0 0 10px;font-family:var(--serif);font-style:italic;font-size:18px;color:var(--muted);}
.cst-footMeta{margin:0;color:var(--faint);font-size:13px;}
.cst-footMeta a{color:var(--muted);}
@media (max-width:900px){
  .cst-grid,.cst-gridThree{grid-template-columns:repeat(2,1fr);}
  .cst-heroSplit{grid-template-columns:1fr;gap:22px;}
  .cst-heroCross{opacity:.1;width:min(220px,42vw);}
}
@media (max-width:680px){
  .cst-markText,.cst-markDivider,.cst-barLink{display:none;}
  .cst-markLogo{height:30px;}
  .cst-hero{padding:48px 20px 40px;}
  .cst-heroCross{display:none;}
  .cst-facts{grid-template-columns:1fr;}
  .cst-fact{border-right:0;border-bottom:1px solid var(--hair);}
  .cst-grid,.cst-gridThree{grid-template-columns:1fr;}
  .cst-quoteCard,.cst-holyCard{padding-left:18px;padding-right:18px;}
}
`;

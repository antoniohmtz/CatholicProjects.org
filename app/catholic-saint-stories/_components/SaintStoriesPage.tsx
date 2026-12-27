"use client";

import { useState } from "react";
import Link from "next/link";
import { PATHS, SOCIAL, type Lang } from "../_lib/seo";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import ReachStrip, { LangBadge } from "./ReachStrip";

/* =============================================================
   Catholic Saint Stories — Saints / Santos showcase

   Video-first ivory page (EN + ES), matching Support / Apoyo.
     /catholic-saint-stories/saints  → lang="en"
     /catholic-saint-stories/santos  → lang="es"
   ============================================================= */

const PRINTABLES = {
  en: "/printables",
  es: "/es/imprimibles",
} as const;

const VIDEOS = [
  {
    id: "f3Asd9aBMhE",
    titleEn: "St. John Berchmans",
    titleEs: "San Juan Berchmans",
    capEn: "Jesuit novice who lived ordinary holiness",
    capEs: "Novicio jesuita de santidad cotidiana",
    cover: "/images/saint-stories/john-berchmans.webp",
    lang: "en",
  },
  {
    id: "pohNCoMmal0",
    titleEn: "St. Stanislaus Kostka",
    titleEs: "San Estanislao de Kostka",
    capEn: "Young Jesuit who fled for his vocation",
    capEs: "Joven jesuita que huyó por su vocación",
    cover: "/images/saint-stories/stanislaus-kostka.webp",
    lang: "es",
  },
  {
    id: "5IcgeeDwpSs",
    titleEn: "Saints Perpetua & Felicity",
    titleEs: "Santas Perpetua y Felicidad",
    capEn: "Martyrs of Carthage who died together",
    capEs: "Mártires de Cartago que murieron juntas",
    cover: "/images/saint-stories/perpetua-felicity.webp",
    lang: "en",
  },
  {
    id: "8HtfK_rAPTc",
    titleEn: "St. Gabriel of Our Lady of Sorrows",
    titleEs: "San Gabriel de la Dolorosa",
    capEn: "Passionist youth devoted to Mary",
    capEs: "Joven pasionista dedicado a María",
    cover: "/images/saint-stories/gabriel-sorrows.webp",
    lang: "es",
  },
  {
    id: "ct-cVfDcT3Q",
    titleEn: "St. Nunzio Sulprizio",
    titleEs: "San Nunzio Sulprizio",
    capEn: "Blacksmith apprentice who offered suffering",
    capEs: "Aprendiz de herrero que ofreció su dolor",
    cover: "/images/saint-stories/nunzio-sulprizio.webp",
    lang: "es",
  },
  {
    id: "8hsPKzz4ptk",
    titleEn: "St. Rose of Viterbo",
    titleEs: "Santa Rosa de Viterbo",
    capEn: "Young preacher who defended the faith",
    capEs: "Joven predicadora que defendió la fe",
    cover: "/images/saint-stories/rose-of-viterbo.webp",
    lang: "es",
  },
  {
    id: "f4M2yXgXuC8",
    titleEn: "St. Roque González",
    titleEs: "San Roque González",
    capEn: "Jesuit missionary martyr of Paraguay",
    capEs: "Misionero jesuita mártir del Paraguay",
    cover: "/images/saint-stories/roque-gonzalez.webp",
    lang: "es",
  },
  {
    id: "T_5SurPYGFo",
    titleEn: "St. Fidelis of Sigmaringen",
    titleEs: "San Fiel de Sigmaringa",
    capEn: "Capuchin preacher slain for the faith",
    capEs: "Predicador capuchino muerto por la fe",
    cover: "/images/saint-stories/fidelis-sigmaringen.webp",
    lang: "es",
  },
] as const;

const COPY = {
  en: {
    h1: "Catholic Saint Stories",
    p1: "Short saint videos made for social media, so more people come across the lives of the saints in their daily feed.",
    p2: "Tap a story to watch. Follow along on the channels below.",
    play: "Play",
    follow: "Follow on",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    supportH: "Support the Mission",
    supportP: "A gift helps keep these saint videos free and running.",
    supportCta: "Support the Mission",
    printablesH: "Browse free Catholic printables",
    printablesP: "English and Spanish worksheets for catechists and families.",
    printablesCta: "Browse printables",
    filterAll: "All",
    filterEn: "English",
    filterEs: "Español",
    filterLabel: "Filter videos by language",
  },
  es: {
    h1: "Historias de los Santos",
    p1: "Videos cortos de los santos hechos para redes sociales, para que más gente encuentre las vidas de los santos en su día a día.",
    p2: "Toca una historia para verla. Síguenos en los canales de abajo.",
    play: "Reproducir",
    follow: "Síguenos en",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    supportH: "Apoyar la misión",
    supportP: "Un aporte ayuda a mantener estos videos de los santos gratis y en marcha.",
    supportCta: "Apoyar la misión",
    printablesH: "Ver hojas católicas gratis",
    printablesP: "Hojas en inglés y español para catequistas y familias.",
    printablesCta: "Ver imprimibles",
    filterAll: "Todos",
    filterEn: "Inglés",
    filterEs: "Español",
    filterLabel: "Filtrar videos por idioma",
  },
} as const;

function PlayIcon() {
  return (
    <svg className="ss-playIcon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="rgba(15,12,10,.72)" />
      <path d="M10 8.2v7.6L16.2 12 10 8.2z" fill="#FFFFFF" />
    </svg>
  );
}

type VideoFilter = "all" | Lang;

export default function SaintStoriesPage({ lang = "en" }: { lang?: Lang }) {
  const t = COPY[lang];
  const [playing, setPlaying] = useState<string | null>(null);
  const [filter, setFilter] = useState<VideoFilter>("all");
  const enCount = VIDEOS.filter((video) => video.lang === "en").length;
  const esCount = VIDEOS.filter((video) => video.lang === "es").length;
  const visibleVideos = VIDEOS.filter((video) => filter === "all" || video.lang === filter);
  const filters: { id: VideoFilter; label: string }[] =
    lang === "es"
      ? [
          { id: "all", label: `${t.filterAll} (${VIDEOS.length})` },
          { id: "es", label: `${t.filterEs} (${esCount})` },
          { id: "en", label: `${t.filterEn} (${enCount})` },
        ]
      : [
          { id: "all", label: `${t.filterAll} (${VIDEOS.length})` },
          { id: "en", label: `${t.filterEn} (${enCount})` },
          { id: "es", label: `${t.filterEs} (${esCount})` },
        ];

  function chooseFilter(next: VideoFilter) {
    setFilter(next);
    if (playing) {
      const current = VIDEOS.find((video) => video.id === playing);
      if (!current || (next !== "all" && current.lang !== next)) setPlaying(null);
    }
  }

  return (
    <div className="ss" lang={lang}>
      <style>{CSS}</style>
      <SiteNav variant="site" />

      <main className="ss-main">
        <article className="ss-sheet">
          <header className="ss-intro">
            <h1 className="ss-h1">{t.h1}</h1>
            <p className="ss-lead">{t.p1}</p>
            <p className="ss-lead">{t.p2}</p>
            <p className="ss-follow">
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
            <ReachStrip lang={lang} />
          </header>

          <section className="ss-watch" aria-label={t.h1}>
            <div className="ss-filters" role="group" aria-label={t.filterLabel}>
              {filters.map((item, index) => (
                <span key={item.id} className="ss-filterItem">
                  {index > 0 ? <span className="ss-filterDot" aria-hidden="true">·</span> : null}
                  <button
                    type="button"
                    className={filter === item.id ? "ss-filterOn" : "ss-filter"}
                    aria-pressed={filter === item.id}
                    onClick={() => chooseFilter(item.id)}
                  >
                    {item.label}
                  </button>
                </span>
              ))}
            </div>
            <div className="ss-videos">
              {visibleVideos.map((video) => {
                const title = lang === "es" ? video.titleEs : video.titleEn;
                const caption = lang === "es" ? video.capEs : video.capEn;
                const isPlaying = playing === video.id;
                return (
                  <figure key={video.id} className="ss-video">
                    <div className="ss-videoFrame">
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
                          className="ss-thumb"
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
                    <figcaption className="ss-videoCap">
                      <span className="ss-videoName">{title}</span>
                      <span className="ss-videoNote">{caption}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>

          <section className="ss-more" aria-label={lang === "es" ? "Más" : "More"}>
            <div className="ss-callout">
              <h2 className="ss-h2">{t.supportH}</h2>
              <p className="ss-calloutP">{t.supportP}</p>
              <Link className="ss-btn" href={PATHS[lang]}>
                {t.supportCta}
              </Link>
            </div>
            <div className="ss-callout">
              <h2 className="ss-h2">{t.printablesH}</h2>
              <p className="ss-calloutP">{t.printablesP}</p>
              <Link className="ss-btn ss-btnGhost" href={PRINTABLES[lang]}>
                {t.printablesCta}
              </Link>
            </div>
          </section>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

const CSS = `
.ss{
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
.ss,.ss *,.ss *::before,.ss *::after{box-sizing:border-box;}
.ss a{color:inherit;}
.ss a:focus-visible,.ss button:focus-visible{outline:2px solid var(--crimson);outline-offset:3px;}

.ss-main{
  flex:1;
  width:100%;
  padding:clamp(20px,3.5vw,36px) 20px clamp(36px,6vw,56px);
}

.ss-sheet{
  width:min(1080px,100%);
  margin:0 auto;
  padding:clamp(22px,3.2vw,32px) clamp(18px,3vw,36px) clamp(24px,3.2vw,32px);
  background:var(--paper);
  border:1px solid var(--line);
}

.ss-intro{margin:0 0 22px;}
.ss-h1{
  margin:0 0 12px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.75rem,2.6vw,2.15rem);
  line-height:1.2;
  letter-spacing:-.01em;
  color:var(--ink);
}
.ss-lead{
  margin:0 0 10px;
  max-width:58ch;
  color:var(--body);
  font-size:1rem;
  line-height:1.6;
}
.ss-lead:last-of-type{margin-bottom:0;}
.ss-follow{
  margin:14px 0 0;
  color:var(--muted);
  font-size:14px;
  line-height:1.5;
}
.ss-follow a{
  color:var(--crimson);
  font-weight:600;
  text-decoration:none;
  border-bottom:1px solid rgba(110,25,38,.25);
}
.ss-follow a:hover{border-bottom-color:var(--crimson);}

.ss-watch{margin:0;}
.ss-filters{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  margin:0 0 16px;
  color:var(--muted);
  font-size:14px;
  line-height:1.5;
}
.ss-filterItem{display:inline-flex;align-items:center;}
.ss-filterDot{
  display:inline-block;
  margin:0 .55em;
  color:var(--faint);
}
.ss-filter,
.ss-filterOn{
  padding:0;
  border:0;
  background:none;
  cursor:pointer;
  font:inherit;
  color:var(--muted);
}
.ss-filter:hover{color:var(--crimson);}
.ss-filterOn{
  color:var(--crimson);
  font-weight:600;
  border-bottom:1px solid rgba(110,25,38,.28);
}
.ss-videos{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:16px 14px;
}
.ss-video{margin:0;}
.ss-videoFrame{
  position:relative;
  width:100%;
  aspect-ratio:9/16;
  overflow:hidden;
  background:#1A1410;
  border:1px solid var(--line);
}
.ss-videoFrame iframe{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  border:0;
}
.ss-thumb{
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
.ss-thumb img{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  object-fit:cover;
}
.ss-playIcon{
  position:absolute;
  left:50%;
  top:50%;
  width:52px;
  height:52px;
  transform:translate(-50%,-50%);
  pointer-events:none;
  transition:transform 140ms ease;
}
.ss-thumb:hover .ss-playIcon{transform:translate(-50%,-50%) scale(1.05);}
.ss-videoCap{
  display:flex;
  flex-direction:column;
  gap:3px;
  margin:9px 0 0;
}
.ss-videoName{
  color:var(--ink);
  font-size:14px;
  line-height:1.35;
  font-weight:600;
}
.ss-videoNote{
  color:var(--muted);
  font-size:13px;
  line-height:1.4;
}

.ss-more{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:14px;
  margin:28px 0 0;
  padding:24px 0 0;
  border-top:1px solid var(--line);
}
.ss-callout{
  padding:18px 18px 20px;
  border:1px solid var(--line);
  background:var(--bg);
}
.ss-h2{
  margin:0 0 8px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.15rem,1.8vw,1.3rem);
  line-height:1.25;
  color:var(--ink);
}
.ss-calloutP{
  margin:0 0 14px;
  color:var(--body);
  font-size:14.5px;
  line-height:1.55;
  max-width:40ch;
}
.ss-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-height:44px;
  padding:10px 16px;
  background:var(--crimson);
  color:#FFFFFF;
  text-decoration:none;
  font-size:14px;
  font-weight:700;
  transition:background 140ms ease;
}
.ss a.ss-btn,
.ss a.ss-btn:link,
.ss a.ss-btn:visited,
.ss a.ss-btn:hover,
.ss a.ss-btn:active,
.ss a.ss-btn:focus{
  color:#FFFFFF;
}
.ss-btn:hover{background:var(--crimson-deep);}
.ss-btnGhost{
  background:transparent;
  border:1.5px solid var(--crimson);
  color:var(--crimson);
}
.ss a.ss-btnGhost,
.ss a.ss-btnGhost:link,
.ss a.ss-btnGhost:visited,
.ss a.ss-btnGhost:hover,
.ss a.ss-btnGhost:active,
.ss a.ss-btnGhost:focus{
  color:var(--crimson);
}
.ss a.ss-btnGhost:hover{
  background:var(--crimson);
  color:#FFFFFF;
}

@media (max-width:960px){
  .ss-videos{grid-template-columns:repeat(3,minmax(0,1fr));}
}
@media (max-width:720px){
  .ss-videos{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 12px;}
  .ss-more{grid-template-columns:1fr;}
  .ss-playIcon{width:46px;height:46px;}
}
@media (max-width:520px){
  .ss-main{padding:16px 14px 32px;}
  .ss-sheet{padding:18px 14px 22px;}
  .ss-h1{font-size:1.7rem;}
  .ss-intro{margin-bottom:18px;}
}
@media (prefers-reduced-motion:reduce){
  .ss-btn,.ss-thumb:hover .ss-playIcon{transition:none;transform:none;}
}
`;

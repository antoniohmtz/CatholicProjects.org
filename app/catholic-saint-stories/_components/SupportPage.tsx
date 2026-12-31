"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Cinzel } from "next/font/google";
import { track } from "@vercel/analytics";
import { PATHS, SOCIAL } from "../_lib/seo";
import { SAINT_VIDEOS } from "../_lib/videos";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import ReachStrip, { LangBadge } from "./ReachStrip";

/* =============================================================
   Catholic Saint Stories — Support / Apoyo

   Stripe links must stay exactly as written — never rename or replace them.
     /catholic-saint-stories/support  → initialLang="en"
     /catholic-saint-stories/apoyo    → initialLang="es"
   ============================================================= */

const cinzel = Cinzel({ subsets: ["latin"], weight: "400", display: "swap" });

const CONTACT = "team@catholicprojects.org";
const SITE = "https://www.catholicprojects.org";
const PAGE_PATH = {
  en: "/catholic-saint-stories/support",
  es: "/catholic-saint-stories/apoyo",
} as const;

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

type Lang = "en" | "es";
type GiveMode = "monthly" | "once";
type LeadVideo = { id: string; title: string; cover: string };

/* The lead video is the All Saints film. It is found by title in SAINT_VIDEOS.
   To force a specific film, put its YouTube ID here. */
const LEAD_VIDEO_ID: Record<Lang, string> = { en: "", es: "" };
const ALL_SAINTS = /all\s+(the\s+)?saints|todos\s+los\s+santos/i;
const GRID_COUNT = 8;

/* Same order as COPY.witnesses. The link shows only when the film is in SAINT_VIDEOS. */
const WITNESS_FILMS = [/s[aá]nchez del r[ií]o/i, /damien|dami[aá]n/i, /kolbe/i] as const;

function videoTitle(video: (typeof SAINT_VIDEOS)[number], lang: Lang) {
  return lang === "es" ? video.titleEs : video.titleEn;
}

function pickVideos(lang: Lang) {
  const sameLang = SAINT_VIDEOS.filter((video) => String(video.lang) === lang);
  const otherLang = SAINT_VIDEOS.filter((video) => String(video.lang) !== lang);
  const ordered = [...sameLang, ...otherLang];
  const forced = LEAD_VIDEO_ID[lang];
  const found =
    ordered.find((video) => video.id === forced) ??
    (forced
      ? undefined
      : ordered.find((video) => ALL_SAINTS.test(`${video.titleEn} ${video.titleEs}`)) ?? ordered[0]);

  const lead: LeadVideo | null = found
    ? { id: found.id, title: videoTitle(found, lang), cover: found.cover }
    : forced
      ? { id: forced, title: COPY[lang].leadTitle, cover: `https://i.ytimg.com/vi/${forced}/hqdefault.jpg` }
      : null;

  const rest = ordered.filter((video) => video.id !== lead?.id).slice(0, GRID_COUNT);
  /* Keep full rows of four so no video is left alone. */
  const grid = rest.length > 4 ? rest.slice(0, rest.length - (rest.length % 4)) : rest;
  const witnessFilms = WITNESS_FILMS.map((name) =>
    ordered.find((video) => name.test(`${video.titleEn} ${video.titleEs}`)),
  );
  return { lead, grid, witnessFilms };
}

const KOLBE = {
  src: "/saints/art/maximilian-kolbe.jpg",
  source: "https://commons.wikimedia.org/wiki/File:Fr.Maximilian_Kolbe_in_1936.jpg",
} as const;

const COPY = {
  en: {
    crumbHome: "Catholic Saint Stories",
    kicker: "Support the mission",
    h1: "Help young people learn about the saints.",
    hook: "Young people are on their phones every day, and very little there points them to God. So that’s where we tell the true stories of the saints, in short videos in English and Spanish, free for everyone.",
    hookEnd: "One story can be the start of someone’s way back to their local Catholic parish.",
    watchHis: "Watch his story",
    witnesses: [
      { name: "St. José Sánchez del Río", line: "He was 14. Soldiers told him to deny Christ. He chose to die instead." },
      { name: "St. Damien of Molokai", line: "He went to live with people who had leprosy. He served them for 16 years, until it took his life too." },
      { name: "St. Maximilian Kolbe", line: "At Auschwitz, he took a stranger’s place and died so that man could live." },
    ],
    heroGive: "Support the mission",
    heroWatch: "Watch a saint’s story",
    leadTitle: "All Saints",
    leadNote: "Start here",
    play: "Play",
    watchH: "Watch the lives of the saints",
    watchP: "Students, mothers, martyrs, priests, and teenagers who said yes to God. Pick one and press play.",
    allVideos: "See every video on YouTube",
    whyH: "One life can change another",
    whyStory: [
      "Auschwitz, the summer of 1941. Ten prisoners are chosen to die of hunger. One of them, Franciszek Gajowniczek, cries out for his wife and his children.",
      "Then a Franciscan priest, prisoner 16670, steps out of line. He asks to take the man’s place.",
      "Father Maximilian Kolbe is killed on August 14, 1941. The man he saved survives the war and lives to see him declared a saint.",
    ],
    whyClose: "Most people have heard a saint’s name. Far fewer know what that saint did for Christ. That is why we tell their stories, so a young person can see a holy life, believe it is possible, and find the way back to Mass.",
    kolbeAlt: "1936 photograph of Saint Maximilian Kolbe in the Franciscan habit, with a long beard and round glasses.",
    kolbeCredit: "St. Maximilian Kolbe, 1936. Public domain, Wikimedia Commons.",
    kolbeHref: "/catholic-saint-stories/saints/maximilian-kolbe",
    readLife: "Read the life of St. Maximilian Kolbe",
    joinH: "You can evangelize too",
    joinP: "Jesus sent all of us to share the Gospel, not only priests and religious. Here are three ways to be part of this mission today.",
    prayH: "Pray",
    prayP: "Pray for the young people who will see these stories.",
    prayer: "Lord Jesus, through the lives of your saints, call young people back to you. Amen.",
    shareH: "Share",
    shareP: "Send one story to one person who needs it. You never know what God will do with it.",
    shareCta: "Share the saints",
    shareDone: "Link copied",
    shareFail: "Copy this page’s link to share it",
    shareText: "Short, true stories of the saints in English and Spanish. Take a look:",
    supportH: "Support",
    supportP: "Help us make the next saint’s story and keep every one of them free.",
    supportCta: "Choose an amount",
    giveH: "Support Catholic Saint Stories",
    giveP: "Your support helps make the next video, in English and Spanish, and keeps every story free to watch and share.",
    monthly: "Monthly",
    onceMode: "One time",
    mostCommon: "Suggested",
    impact: {
      monthly: [
        "Helps keep every saint story free to watch and share.",
        "Helps make new saint stories in English and Spanish.",
        "Helps share the saints with more young people on social media.",
        "Helps carry the mission forward, month after month.",
      ],
      once: "Helps make new saint stories that stay free for everyone.",
    },
    monthlyCta: (amount: string) => `Support ${amount} a month`,
    onceCta: "Give one-time support",
    trust: "Secure checkout with Stripe. Cancel anytime.",
    trustOnce: "Secure checkout with Stripe.",
    faqH: "Questions people ask",
    faq: [
      {
        q: "What is Catholic Saint Stories?",
        a: "Catholic Saint Stories makes short videos about the lives of the saints for Instagram, Facebook, YouTube, and TikTok. Each story is told in English or Spanish and is free to watch and share.",
      },
      {
        q: "Are the stories true?",
        a: "Every story is researched from Catholic sources. When something comes from tradition instead of a written record, we want the story to say so.",
      },
      {
        q: "How are the videos made?",
        a: "The scenes are dramatized and made with the help of AI. They are not photographs, and they do not claim to show exactly what a saint looked like.",
      },
      {
        q: "Where does my support go?",
        a: "It supports Catholic Saint Stories and CatholicProjects.org, including making new videos and free Catholic resources. It does not go to any parish.",
      },
      {
        q: "Is my support tax-deductible?",
        a: "No. CatholicProjects is an independent Catholic project, not a 501(c)(3), so contributions are not tax-deductible. Your support is voluntary, received as ordinary income, and reported properly.",
      },
    ],
    behindH: "Who is behind this",
    behindP:
      "Catholic Saint Stories was started by Antonio Hipolito, a Catholic catechist in California. He wanted young people to learn about the saints in the place where they already spend their time.",
    follow: "Follow the stories",
    closeH: "Someone needs to hear a saint’s story today.",
    closeP: "Help us get it to them.",
    saintsPray: "All you holy men and women, pray for us.",
    moreSaints: "Read more lives of the saints",
    moreSaintsHref: "/catholic-saint-stories/saints",
    stickyGive: "Support",
    ask: "Another question?",
    modeLabel: "How often",
    amountLabel: "Monthly amount",
  },
  es: {
    crumbHome: "Catholic Saint Stories",
    kicker: "Apoya la misión",
    h1: "Ayuda a los jóvenes a conocer a los santos.",
    hook: "Los jóvenes están en el teléfono todos los días, y muy poco de lo que ven los acerca a Dios. Por eso contamos ahí las historias verdaderas de los santos, en videos cortos en español y en inglés, gratis para todos.",
    hookEnd: "Una sola historia puede ser el comienzo del regreso de alguien a su parroquia católica.",
    watchHis: "Mira su historia",
    witnesses: [
      { name: "San José Sánchez del Río", line: "Tenía 14 años. Los soldados le dijeron que negara a Cristo. Prefirió morir." },
      { name: "San Damián de Molokai", line: "Se fue a vivir con los enfermos de lepra. Los sirvió 16 años, hasta que la enfermedad también le quitó la vida." },
      { name: "San Maximiliano Kolbe", line: "En Auschwitz tomó el lugar de un desconocido y murió para que ese hombre viviera." },
    ],
    heroGive: "Apoya la misión",
    heroWatch: "Mira la historia de un santo",
    leadTitle: "Todos los Santos",
    leadNote: "Empieza aquí",
    play: "Reproducir",
    watchH: "Mira la vida de los santos",
    watchP: "Estudiantes, madres, mártires, sacerdotes y adolescentes que le dijeron sí a Dios. Elige uno y míralo.",
    allVideos: "Ver todos los videos en YouTube",
    whyH: "Una vida puede cambiar otra",
    whyStory: [
      "Auschwitz, verano de 1941. Eligen a diez prisioneros para que mueran de hambre. Uno de ellos, Franciszek Gajowniczek, clama por su esposa y sus hijos.",
      "Entonces un sacerdote franciscano, el prisionero 16670, sale de la fila. Pide tomar el lugar de ese hombre.",
      "Al padre Maximiliano Kolbe lo matan el 14 de agosto de 1941. El hombre a quien salvó sobrevive a la guerra y llega a verlo declarado santo.",
    ],
    whyClose: "Casi todos han oído el nombre de un santo. Muy pocos saben lo que ese santo hizo por Cristo. Por eso contamos sus historias: para que un joven vea una vida santa, crea que es posible y encuentre el camino de regreso a Misa.",
    kolbeAlt: "Fotografía de 1936 de San Maximiliano Kolbe con el hábito franciscano, barba larga y lentes redondos.",
    kolbeCredit: "San Maximiliano Kolbe, 1936. Dominio público, Wikimedia Commons.",
    kolbeHref: "/catholic-saint-stories/santos/maximilian-kolbe",
    readLife: "Lee la vida de San Maximiliano Kolbe",
    joinH: "Tú también puedes evangelizar",
    joinP: "Jesús nos envió a todos a compartir el Evangelio, no solo a los sacerdotes y religiosos. Hay tres maneras de ser parte de esta misión hoy.",
    prayH: "Reza",
    prayP: "Reza por los jóvenes que van a ver estas historias.",
    prayer: "Señor Jesús, por la vida de tus santos, llama a los jóvenes a volver a ti. Amén.",
    shareH: "Comparte",
    shareP: "Envía una historia a una persona que la necesite. Nunca sabes lo que Dios puede hacer con ella.",
    shareCta: "Comparte los santos",
    shareDone: "Enlace copiado",
    shareFail: "Copia el enlace de esta página para compartirla",
    shareText: "Historias cortas y verdaderas de los santos, en español y en inglés. Míralas:",
    supportH: "Apoya",
    supportP: "Ayúdanos a hacer la próxima historia y a que todas sigan siendo gratis.",
    supportCta: "Elige una cantidad",
    giveH: "Apoya Catholic Saint Stories",
    giveP: "Tu apoyo ayuda a hacer el próximo video, en español y en inglés, y a que cada historia siga siendo gratis para ver y compartir.",
    monthly: "Mensual",
    onceMode: "Una vez",
    mostCommon: "Sugerido",
    impact: {
      monthly: [
        "Ayuda a que cada historia siga siendo gratis para ver y compartir.",
        "Ayuda a hacer nuevas historias de santos en español y en inglés.",
        "Ayuda a llevar los santos a más jóvenes en las redes sociales.",
        "Ayuda a que la misión siga adelante, mes tras mes.",
      ],
      once: "Ayuda a hacer nuevas historias de santos que siguen siendo gratis para todos.",
    },
    monthlyCta: (amount: string) => `Apoyar con ${amount} al mes`,
    onceCta: "Apoyar una sola vez",
    trust: "Pago seguro con Stripe. Cancela cuando quieras.",
    trustOnce: "Pago seguro con Stripe.",
    faqH: "Preguntas frecuentes",
    faq: [
      {
        q: "¿Qué es Catholic Saint Stories?",
        a: "Catholic Saint Stories hace videos cortos sobre la vida de los santos para Instagram, Facebook, YouTube y TikTok. Cada historia se cuenta en español o en inglés y es gratis para ver y compartir.",
      },
      {
        q: "¿Son verdaderas las historias?",
        a: "Cada historia se investiga en fuentes católicas. Cuando algo viene de la tradición y no de un registro escrito, queremos que la historia lo diga.",
      },
      {
        q: "¿Cómo se hacen los videos?",
        a: "Las escenas son dramatizadas y se hacen con ayuda de la IA. No son fotografías ni pretenden mostrar exactamente cómo era un santo.",
      },
      {
        q: "¿A dónde va mi apoyo?",
        a: "Apoya a Catholic Saint Stories y a CatholicProjects.org, incluyendo nuevos videos y recursos católicos gratuitos. No va a ninguna parroquia.",
      },
      {
        q: "¿Mi apoyo es deducible de impuestos?",
        a: "No. CatholicProjects es un proyecto católico independiente, no una 501(c)(3), así que los aportes no son deducibles de impuestos. Tu apoyo es voluntario, se recibe como ingreso ordinario y se declara correctamente.",
      },
    ],
    behindH: "Quién está detrás",
    behindP:
      "Antonio Hipolito, catequista católico en California, comenzó Catholic Saint Stories. Quería que los jóvenes conocieran a los santos en el lugar donde ya pasan su tiempo.",
    follow: "Sigue las historias",
    closeH: "Alguien necesita escuchar la historia de un santo hoy.",
    closeP: "Ayúdanos a llevársela.",
    saintsPray: "Todos los santos y santas de Dios, rueguen por nosotros.",
    moreSaints: "Lee más vidas de los santos",
    moreSaintsHref: "/catholic-saint-stories/santos",
    stickyGive: "Apoyar",
    ask: "¿Otra pregunta?",
    modeLabel: "Frecuencia",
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

function safeTrack(event: string, data: Record<string, string>) {
  try {
    track(event, data);
  } catch {
    /* ignore */
  }
}

function pageSchema(lang: Lang) {
  const t = COPY[lang];
  const url = `${SITE}${PAGE_PATH[lang]}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `Catholic Saint Stories: ${t.h1}`,
        description: t.hook,
        inLanguage: lang,
        about: { "@id": `${SITE}/#catholic-saint-stories` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE}/#catholic-saint-stories`,
        name: "Catholic Saint Stories",
        url: `${SITE}/catholic-saint-stories`,
        sameAs: [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.youtube, SOCIAL.tiktok],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.crumbHome, item: `${SITE}${t.moreSaintsHref}` },
          { "@type": "ListItem", position: 2, name: t.kicker, item: url },
        ],
      },
    ],
  }).replace(/</g, "\\u003c");
}

function PlayIcon() {
  return (
    <svg className="sp-playIcon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11.5" fill="rgba(8,7,6,.62)" stroke="rgba(255,255,255,.7)" strokeWidth=".6" />
      <path d="M10 8.2v7.6L16.2 12 10 8.2z" fill="#FFFFFF" />
    </svg>
  );
}

function VideoPlayer({
  id,
  title,
  cover,
  playLabel,
  playing,
  onPlay,
  badge,
  eager = false,
}: {
  id: string;
  title: string;
  cover: string;
  playLabel: string;
  playing: boolean;
  onPlay: () => void;
  badge?: ReactNode;
  eager?: boolean;
}) {
  return (
    <div className="sp-frame">
      {playing ? (
        <iframe
          title={title}
          src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" className="sp-thumb" onClick={onPlay} aria-label={`${playLabel}: ${title}`}>
          <img
            src={cover}
            alt=""
            width={1080}
            height={1920}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
          {badge}
          <PlayIcon />
        </button>
      )}
    </div>
  );
}

function GiveCard({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const [mode, setMode] = useState<GiveMode>("monthly");
  const [tier, setTier] = useState(DEFAULT_TIER);
  const amount = `$${TIER_AMOUNTS[tier]}${tier === 3 ? "+" : ""}`;
  const once = mode === "once";

  return (
    <div className="sp-card">
      <div className="sp-mode" role="group" aria-label={t.modeLabel}>
        <button type="button" aria-pressed={!once} className={once ? "sp-modeBtn" : "sp-modeBtn sp-on"} onClick={() => setMode("monthly")}>
          {t.monthly}
        </button>
        <button type="button" aria-pressed={once} className={once ? "sp-modeBtn sp-on" : "sp-modeBtn"} onClick={() => setMode("once")}>
          {t.onceMode}
        </button>
      </div>

      {once ? null : (
        <div className="sp-chips" role="group" aria-label={t.amountLabel}>
          {TIER_AMOUNTS.map((value, i) => (
            <button
              key={value}
              type="button"
              aria-pressed={tier === i}
              className={tier === i ? "sp-chip sp-on" : "sp-chip"}
              onClick={() => setTier(i)}
            >
              <span className="sp-chipAmt">
                ${value}
                {i === 3 ? "+" : ""}
              </span>
              {i === DEFAULT_TIER ? <span className="sp-chipNote">{t.mostCommon}</span> : null}
            </button>
          ))}
        </div>
      )}

      <p className="sp-impact" aria-live="polite">
        {once ? t.impact.once : t.impact.monthly[tier]}
      </p>
      <a
        className="sp-btn sp-btnMain sp-btnWide"
        href={once ? GIVE_ONCE_LINK : TIER_LINKS[tier]}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          safeTrack("support_give_click", {
            lang,
            amount: once ? "one-time" : `$${TIER_AMOUNTS[tier]}/mo${tier === 3 ? "+" : ""}`,
          })
        }
      >
        {once ? t.onceCta : t.monthlyCta(amount)}
      </a>
      <p className="sp-trust">{once ? t.trustOnce : t.trust}</p>
    </div>
  );
}

function ShareButton({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const share = async () => {
    const url = `${SITE}${PAGE_PATH[lang]}`;
    safeTrack("support_share_click", { lang });
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "Catholic Saint Stories", text: t.shareText, url });
      } catch {
        /* closed by the visitor */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${t.shareText} ${url}`);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <>
      <button type="button" className="sp-link" onClick={share}>
        {t.shareCta}
      </button>
      <span className="sp-shareNote" role="status">
        {status === "copied" ? t.shareDone : status === "failed" ? t.shareFail : ""}
      </span>
    </>
  );
}

export default function SupportPage({ initialLang = "en" }: { initialLang?: Lang }) {
  useLang(initialLang);
  const t = COPY[initialLang];
  const { lead, grid, witnessFilms } = pickVideos(initialLang);
  const [playing, setPlaying] = useState<string | null>(null);
  const [stickyGive, setStickyGive] = useState(false);

  const play = (id: string) => {
    setPlaying(id);
    safeTrack("support_video_play", { lang: initialLang, video: id });
  };

  useEffect(() => {
    const nodes = ["sp-hero", "sp-give-top", "sp-close"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setStickyGive(visible.size === 0);
      },
      { threshold: 0.1 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const socials = [
    ["Instagram", SOCIAL.instagram],
    ["Facebook", SOCIAL.facebook],
    ["YouTube", SOCIAL.youtube],
    ["TikTok", SOCIAL.tiktok],
  ] as const;

  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageSchema(initialLang) }} />
      <SiteNav variant="site" />

      <main className="sp-main">
        <section className="sp-hero" id="sp-hero">
          <div className="sp-wrap sp-heroGrid">
            <div className="sp-heroCopy">
              <h1>
                <span className={`sp-brand ${cinzel.className}`}>Catholic Saint Stories</span>
                <span className="sp-h1">{t.h1}</span>
              </h1>
              <p className="sp-lead">{t.hook}</p>
              <p className="sp-lead sp-leadNext">{t.hookEnd}</p>
              <div className="sp-actions">
                <a className="sp-btn sp-btnLight" href="#sp-give-top">
                  {t.heroGive}
                </a>
                <a className="sp-btn sp-btnGhost" href="#sp-watch">
                  {t.heroWatch}
                </a>
              </div>
            </div>
            {lead ? (
              <figure className="sp-leadVideo">
                <VideoPlayer
                  id={lead.id}
                  title={lead.title}
                  cover={lead.cover}
                  playLabel={t.play}
                  playing={playing === lead.id}
                  onPlay={() => play(lead.id)}
                  eager
                />
                <figcaption>
                  <span>{t.leadNote}</span>
                  {lead.title}
                </figcaption>
              </figure>
            ) : null}
          </div>
          <ul className="sp-wrap sp-witnesses">
            {t.witnesses.map((saint, i) => {
              const film = witnessFilms[i];
              return (
                <li key={saint.name}>
                  <strong>{saint.name}</strong>
                  <span>{saint.line}</span>
                  {film ? (
                    <a
                      href={`https://www.youtube.com/watch?v=${film.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.watchHis}: ${saint.name}`}
                      onClick={() => safeTrack("support_video_play", { lang: initialLang, video: film.id })}
                    >
                      {t.watchHis}
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="sp-wrap sp-reach">
          <ReachStrip lang={initialLang} />
        </div>

        <section className="sp-wrap sp-section" id="sp-watch" aria-labelledby="sp-watch-h">
          <div className="sp-head">
            <h2 id="sp-watch-h">{t.watchH}</h2>
            <p>{t.watchP}</p>
          </div>
          <div className="sp-videos">
            {grid.map((video) => {
              const title = videoTitle(video, initialLang);
              return (
                <figure key={video.id} className="sp-video">
                  <VideoPlayer
                    id={video.id}
                    title={title}
                    cover={video.cover}
                    playLabel={t.play}
                    playing={playing === video.id}
                    onPlay={() => play(video.id)}
                    badge={<LangBadge videoLang={video.lang} />}
                  />
                  <figcaption>{title}</figcaption>
                </figure>
              );
            })}
          </div>
          <p className="sp-after">
            <a className="sp-link" href={SOCIAL.youtube} target="_blank" rel="noopener noreferrer">
              {t.allVideos}
            </a>
          </p>
        </section>

        <section className="sp-tint" aria-labelledby="sp-why-h">
          <div className="sp-wrap sp-section sp-why">
            <figure className="sp-kolbe">
              <img src={KOLBE.src} alt={t.kolbeAlt} width={480} height={640} loading="lazy" decoding="async" />
              <figcaption>
                <a href={KOLBE.source} target="_blank" rel="noopener noreferrer">
                  {t.kolbeCredit}
                </a>
              </figcaption>
            </figure>
            <div>
              <h2 id="sp-why-h">{t.whyH}</h2>
              {t.whyStory.map((paragraph) => (
                <p key={paragraph} className="sp-scene">
                  {paragraph}
                </p>
              ))}
              <p className="sp-prose">{t.whyClose}</p>
              <a className="sp-link" href={t.kolbeHref}>
                {t.readLife}
              </a>
            </div>
          </div>
        </section>

        <section className="sp-wrap sp-section" aria-labelledby="sp-join-h">
          <div className="sp-head">
            <h2 id="sp-join-h">{t.joinH}</h2>
            <p>{t.joinP}</p>
          </div>
          <div className="sp-ways">
            <div>
              <h3>{t.prayH}</h3>
              <p>{t.prayP}</p>
              <p className="sp-prayer">{t.prayer}</p>
            </div>
            <div>
              <h3>{t.shareH}</h3>
              <p>{t.shareP}</p>
              <ShareButton lang={initialLang} />
            </div>
            <div>
              <h3>{t.supportH}</h3>
              <p>{t.supportP}</p>
              <a className="sp-link" href="#sp-give-top">
                {t.supportCta}
              </a>
            </div>
          </div>
        </section>

        <section className="sp-give" id="sp-give-top" aria-labelledby="sp-give-h">
          <div className="sp-wrap sp-giveGrid">
            <div>
              <h2 id="sp-give-h">{t.giveH}</h2>
              <p>{t.giveP}</p>
            </div>
            <GiveCard lang={initialLang} />
          </div>
        </section>

        <section className="sp-wrap sp-section sp-info">
          <div>
            <h2>{t.faqH}</h2>
            <div className="sp-faq">
              {t.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
            <p className="sp-ask">
              {t.ask} <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
            </p>
          </div>
          <div className="sp-behind">
            <h2>{t.behindH}</h2>
            <p>{t.behindP}</p>
            <h3>{t.follow}</h3>
            <ul>
              {socials.map(([name, href]) => (
                <li key={name}>
                  <a className="sp-link" href={href} target="_blank" rel="noopener noreferrer">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sp-close" id="sp-close" aria-labelledby="sp-close-h">
          <div className="sp-wrap">
            <h2 id="sp-close-h">{t.closeH}</h2>
            <p>{t.closeP}</p>
            <div className="sp-actions">
              <a className="sp-btn sp-btnLight" href="#sp-give-top">
                {t.heroGive}
              </a>
              <a className="sp-btn sp-btnGhost" href={t.moreSaintsHref}>
                {t.moreSaints}
              </a>
            </div>
            <p className="sp-pray">{t.saintsPray}</p>
          </div>
        </section>
      </main>

      {stickyGive ? (
        <a className="sp-sticky" href="#sp-give-top">
          {t.stickyGive}
        </a>
      ) : null}

      <SiteFooter />
    </div>
  );
}

const CSS = `
.sp{
  --black:#070605;
  --ivory:#F8F4EC;
  --paper:#FDFCFA;
  --tint:#F4F0E8;
  --ink:#1F1B18;
  --body:#3F3832;
  --muted:#645849;
  --line:#E3DBCF;
  --crimson:#6E1926;
  --crimson-deep:#54121C;
  --gold:#C9A45C;
  --serif:var(--cst-serif),var(--font-cormorant),"Cormorant Garamond",Georgia,serif;
  --sans:var(--lp-sans),var(--font-dm-sans),"DM Sans",system-ui,sans-serif;
  min-height:100svh;
  display:flex;
  flex-direction:column;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.sp-main,.sp-main *,.sp-main *::before,.sp-main *::after,.sp-sticky{box-sizing:border-box;}
.sp-main{flex:1;}
.sp-main p,.sp-main h1,.sp-main h2,.sp-main h3,.sp-main figure,.sp-main ul{margin:0;padding:0;}
.sp-main a{color:inherit;}
.sp-main button{font:inherit;color:inherit;cursor:pointer;}
.sp-main a:focus-visible,.sp-main button:focus-visible,.sp-main summary:focus-visible{outline:2px solid var(--gold);outline-offset:3px;}
.sp-main h2{
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(2rem,3.4vw,2.75rem);
  line-height:1.08;
  letter-spacing:-.015em;
  text-wrap:balance;
}
.sp-main h3{font-family:var(--serif);font-weight:600;font-size:1.6rem;line-height:1.15;}
.sp-wrap{width:min(1120px,100% - 40px);margin-inline:auto;}
.sp-section{padding-block:clamp(56px,7.5vw,96px);}

.sp-hero,.sp-close{
  color:var(--ivory);
  background:
    radial-gradient(46% 62% at 50% -8%,rgba(214,180,108,.3) 0%,rgba(190,150,82,.15) 34%,rgba(150,112,56,.05) 68%,transparent 100%),
    var(--black);
}
.sp-heroGrid{
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(250px,330px);
  gap:clamp(36px,7vw,96px);
  align-items:center;
  padding-block:clamp(44px,5.5vw,72px);
}
.sp-brand{
  display:block;
  margin-bottom:22px;
  font-size:clamp(1rem,1.7vw,1.25rem);
  font-weight:400;
  line-height:1.3;
  letter-spacing:.06em;
  color:#E6CC93;
}
.sp-h1{
  display:block;
  font-family:var(--serif);
  font-weight:500;
  font-size:clamp(2.7rem,5.8vw,4.7rem);
  line-height:.98;
  letter-spacing:-.025em;
  text-wrap:balance;
}
.sp-main .sp-lead{margin-top:24px;max-width:54ch;font-size:1.09rem;line-height:1.65;color:rgba(248,244,236,.8);}
.sp-main .sp-leadNext{margin-top:14px;color:#F8F4EC;}
.sp-main .sp-witnesses{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(28px,4vw,56px);margin-inline:auto;padding-block:clamp(28px,3.4vw,40px) clamp(44px,5.5vw,68px);border-top:1px solid rgba(201,164,92,.34);list-style:none;}
.sp-witnesses strong{display:block;margin-bottom:8px;font-size:1rem;font-weight:600;color:#E6CC93;}
.sp-witnesses span{display:block;font-family:var(--serif);font-size:clamp(1.36rem,1.9vw,1.62rem);line-height:1.24;color:var(--ivory);text-wrap:pretty;}
.sp-main .sp-witnesses a{display:inline-block;margin-top:12px;padding:6px 0;font-weight:600;color:#E6CC93;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px;}
.sp-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px;}

.sp-btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-height:52px;
  padding:12px 24px;
  border:1px solid transparent;
  border-radius:3px;
  font-size:1rem;
  font-weight:700;
  line-height:1.25;
  text-align:center;
  text-decoration:none;
  transition:background-color 160ms ease,border-color 160ms ease;
}
.sp-main a.sp-btnLight{background:var(--ivory);color:#17120D;}
.sp-main a.sp-btnLight:hover{background:#FFFFFF;}
.sp-main a.sp-btnGhost{border-color:rgba(248,244,236,.36);color:var(--ivory);}
.sp-main a.sp-btnGhost:hover{border-color:var(--ivory);}
.sp-main a.sp-btnMain{background:var(--crimson);color:#FFFFFF;}
.sp-main a.sp-btnMain:hover{background:var(--crimson-deep);}
.sp-btnWide{width:100%;}
.sp-link{
  display:inline-block;
  padding:6px 0;
  border:0;
  background:none;
  font-weight:600;
  text-align:left;
  text-decoration:underline;
  text-decoration-thickness:1px;
  text-underline-offset:6px;
}
.sp-main .sp-link{color:var(--crimson);font-weight:600;}
.sp-main .sp-link:hover{text-decoration-thickness:2px;}

.sp-frame{position:relative;width:100%;aspect-ratio:9/16;overflow:hidden;border-radius:4px;background:#14100C;}
.sp-frame iframe,.sp-thumb,.sp-thumb img{position:absolute;inset:0;width:100%;height:100%;border:0;}
.sp-thumb{display:block;padding:0;background:none;}
.sp-thumb img{object-fit:cover;}
.sp-playIcon{position:absolute;left:50%;top:50%;width:56px;height:56px;transform:translate(-50%,-50%);pointer-events:none;}
.sp-leadVideo .sp-frame{box-shadow:0 0 0 1px rgba(201,164,92,.38),0 40px 80px -30px rgba(0,0,0,.9);}
.sp-leadVideo .sp-playIcon{width:76px;height:76px;}
.sp-leadVideo figcaption{margin-top:14px;font-weight:600;font-size:.98rem;}
.sp-leadVideo figcaption span{display:block;margin-bottom:2px;font-weight:400;font-size:.88rem;color:#E6CC93;}

.sp-reach{padding-top:clamp(28px,4vw,44px);}
.sp-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px 48px;align-items:end;margin-bottom:34px;}
.sp-head p{max-width:52ch;font-size:1.04rem;line-height:1.62;color:var(--body);}

.sp-videos{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:26px 18px;}
.sp-video figcaption{margin-top:10px;font-weight:600;font-size:.96rem;line-height:1.4;}
.sp-main .sp-after{margin-top:28px;}

.sp-tint{background:var(--tint);}
.sp-why{display:grid;grid-template-columns:minmax(240px,360px) minmax(0,1fr);gap:clamp(32px,6vw,76px);align-items:center;}
.sp-kolbe img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;object-position:49% 27%;border-radius:4px;}
.sp-kolbe figcaption{margin-top:9px;font-size:.8rem;line-height:1.45;color:var(--muted);}
.sp-kolbe figcaption a{text-underline-offset:3px;text-decoration-color:var(--line);}
.sp-why h2{margin-bottom:22px;}
.sp-main .sp-scene{margin-bottom:14px;max-width:56ch;font-family:var(--serif);font-size:clamp(1.28rem,1.8vw,1.48rem);line-height:1.42;}
.sp-main .sp-prose{margin:24px 0 14px;max-width:62ch;font-size:1.04rem;line-height:1.68;color:var(--body);}

.sp-ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px;}
.sp-ways>div{padding-top:20px;border-top:1px solid var(--ink);}
.sp-ways p{margin:10px 0 10px;font-size:1rem;line-height:1.6;color:var(--body);}
.sp-ways .sp-prayer{font-family:var(--serif);font-style:italic;font-size:1.24rem;line-height:1.4;color:var(--ink);}
.sp-shareNote{display:block;min-height:1.4em;font-size:.88rem;color:var(--muted);}

.sp-give{scroll-margin-top:90px;padding-block:clamp(48px,6vw,80px);background:var(--crimson);color:#FFFFFF;}
.sp-giveGrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,470px);gap:clamp(28px,6vw,80px);align-items:center;}
.sp-giveGrid>div:first-child p{margin-top:18px;max-width:46ch;font-size:1.09rem;line-height:1.65;color:rgba(255,255,255,.88);}
.sp-card{padding:clamp(20px,2.6vw,30px);border-radius:4px;background:#FFFFFF;color:var(--ink);}
.sp-mode{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:4px;background:#EEE8DD;}
.sp-main .sp-modeBtn{min-height:44px;border:0;border-radius:3px;background:transparent;font-weight:700;color:var(--muted);}
.sp-main .sp-modeBtn.sp-on{background:#FFFFFF;color:var(--crimson);}
.sp-chips{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:16px;}
.sp-chip{display:grid;align-content:center;justify-items:center;gap:3px;min-height:70px;padding:8px 4px;border:1px solid #CFC4B4;border-radius:3px;background:#FFFFFF;}
.sp-chip.sp-on{border-color:var(--crimson);background:#FAF1F2;box-shadow:inset 0 0 0 1px var(--crimson);}
.sp-chipAmt{font-size:1.24rem;font-weight:700;font-variant-numeric:lining-nums tabular-nums;}
.sp-chipNote{font-size:.74rem;color:var(--muted);}
.sp-main .sp-impact{min-height:3em;margin:18px 0 14px;font-size:.98rem;line-height:1.5;color:var(--body);}
.sp-main .sp-trust{margin-top:12px;font-size:.86rem;line-height:1.5;text-align:center;color:var(--muted);}

.sp-info{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(40px,7vw,96px);align-items:start;}
.sp-faq{margin-top:22px;border-bottom:1px solid var(--line);}
.sp-faq details{border-top:1px solid var(--line);}
.sp-faq summary{padding:17px 0;font-weight:600;font-size:1.04rem;line-height:1.4;cursor:pointer;}
.sp-faq details p{padding:0 0 20px;max-width:62ch;line-height:1.65;color:var(--body);}
.sp-main .sp-ask{margin-top:20px;color:var(--body);}
.sp-main .sp-ask a{color:var(--crimson);font-weight:600;text-underline-offset:4px;}
.sp-behind p{margin:22px 0 28px;line-height:1.68;color:var(--body);}
.sp-behind ul{display:flex;flex-wrap:wrap;gap:4px 22px;margin-top:8px;list-style:none;}

.sp-close{padding-block:clamp(60px,8vw,104px);text-align:center;}
.sp-close h2{font-weight:500;font-size:clamp(2.3rem,4.8vw,3.8rem);}
.sp-main .sp-close p{margin-top:14px;font-size:1.12rem;color:rgba(248,244,236,.8);}
.sp-close .sp-actions{justify-content:center;}
.sp-main .sp-close .sp-pray{margin-top:40px;font-family:var(--serif);font-style:italic;font-size:1.34rem;color:#E6CC93;text-wrap:balance;}

.sp-sticky{display:none;}

@media (max-width:900px){
  .sp-heroGrid,.sp-head,.sp-why,.sp-giveGrid,.sp-info{grid-template-columns:minmax(0,1fr);}
  .sp-leadVideo{width:min(320px,82%);margin-inline:auto!important;}
  .sp-videos{grid-template-columns:repeat(2,minmax(0,1fr));}
  .sp-main .sp-witnesses{grid-template-columns:minmax(0,1fr);}
  .sp-ways{grid-template-columns:minmax(0,1fr);gap:28px;}
  .sp-kolbe{max-width:300px;}
  .sp a.sp-sticky{
    position:fixed;
    right:14px;
    bottom:calc(14px + env(safe-area-inset-bottom));
    z-index:40;
    display:inline-flex;
    align-items:center;
    min-height:48px;
    padding:10px 20px;
    border-radius:3px;
    background:var(--crimson);
    color:#FFFFFF;
    font-weight:700;
    text-decoration:none;
    box-shadow:0 10px 24px rgba(0,0,0,.28);
  }
}
@media (max-width:520px){
  .sp-actions .sp-btn{width:100%;}
  .sp-chips{grid-template-columns:repeat(2,minmax(0,1fr));}
  .sp-videos{gap:20px 12px;}
}
@media (prefers-reduced-motion:reduce){
  .sp-btn{transition:none;}
}
`;

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { PATHS, SOCIAL } from "../_lib/seo";
import { SAINT_VIDEOS } from "../_lib/videos";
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
const SHOWCASE = SAINT_VIDEOS.slice(0, 4);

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

const SAINTS = {
  en: [
    {
      href: "/catholic-saint-stories/saints/carlo-acutis",
      name: "Saint Carlo Acutis",
      line: "A teenager who loved the Eucharist, served the poor, and offered his life to God.",
      image: null,
      quote: "The Eucharist is my highway to heaven.",
      meta: "1991–2006 · Canonized September 7, 2025",
    },
    {
      href: "/catholic-saint-stories/saints/juan-diego",
      name: "Saint Juan Diego",
      line: "A humble convert who carried Our Lady of Guadalupe’s message and then cared for the first pilgrims.",
      image: {
        src: "/saints/art/juan-diego.jpg",
        alt: "Miguel Cabrera's portrait of Saint Juan Diego in a white cloak, holding a staff, with Our Lady of Guadalupe appearing above.",
        position: "52% 38%",
        thumbPosition: "50% 78%",
        credit: "Miguel Cabrera, faithful portrait of Juan Diego, 18th century. Wikimedia Commons, public domain.",
        source: "https://commons.wikimedia.org/wiki/File:MIguel_Cabrera_-_Fiel_retrato_do_vener%C3%A1vel_Juan_Diego.jpg",
      },
      quote: null,
      meta: null,
    },
    {
      href: "/catholic-saint-stories/saints/maximilian-kolbe",
      name: "Saint Maximilian Kolbe",
      line: "A Franciscan priest who offered his life at Auschwitz in place of another prisoner.",
      image: {
        src: "/saints/art/maximilian-kolbe.jpg",
        alt: "1936 photograph of Saint Maximilian Kolbe in the Franciscan habit, with a long beard and round glasses.",
        position: "49% 27%",
        thumbPosition: "49% 27%",
        credit: "Unknown photographer, Fr. Maximilian Kolbe in 1936, 1936. Wikimedia Commons, public domain.",
        source: "https://commons.wikimedia.org/wiki/File:Fr.Maximilian_Kolbe_in_1936.jpg",
      },
      quote: null,
      meta: null,
    },
  ],
  es: [
    {
      href: "/catholic-saint-stories/santos/carlo-acutis",
      name: "San Carlo Acutis",
      line: "Un adolescente que amó la Eucaristía, sirvió a los pobres y ofreció su vida a Dios.",
      image: null,
      quote: "La Eucaristía es mi autopista al cielo.",
      meta: "1991–2006 · Canonizado el 7 de septiembre de 2025",
    },
    {
      href: "/catholic-saint-stories/santos/san-juan-diego",
      name: "San Juan Diego",
      line: "Un humilde convertido que llevó el mensaje de Nuestra Señora de Guadalupe y después atendió a los primeros peregrinos.",
      image: {
        src: "/saints/art/juan-diego.jpg",
        alt: "Retrato de Miguel Cabrera de San Juan Diego con manto blanco, sosteniendo un bastón, y Nuestra Señora de Guadalupe apareciendo arriba.",
        position: "52% 38%",
        thumbPosition: "50% 78%",
        credit: "Miguel Cabrera, fiel retrato de Juan Diego, siglo XVIII. Wikimedia Commons, dominio público.",
        source: "https://commons.wikimedia.org/wiki/File:MIguel_Cabrera_-_Fiel_retrato_do_vener%C3%A1vel_Juan_Diego.jpg",
      },
      quote: null,
      meta: null,
    },
    {
      href: "/catholic-saint-stories/santos/maximilian-kolbe",
      name: "San Maximiliano Kolbe",
      line: "Un sacerdote franciscano que ofreció su vida en Auschwitz en lugar de otro prisionero.",
      image: {
        src: "/saints/art/maximilian-kolbe.jpg",
        alt: "Fotografía de 1936 de San Maximiliano Kolbe con el hábito franciscano, con barba larga y gafas redondas.",
        position: "49% 27%",
        thumbPosition: "49% 27%",
        credit: "Fotógrafo desconocido, El P. Maximiliano Kolbe en 1936, 1936. Wikimedia Commons, dominio público.",
        source: "https://commons.wikimedia.org/wiki/File:Fr.Maximilian_Kolbe_in_1936.jpg",
      },
      quote: null,
      meta: null,
    },
  ],
} as const;

const COPY = {
  en: {
    kicker: "Support the Mission",
    h1: "Meet the saints as real people who loved and served Christ.",
    hook: "A name on a calendar isn't a life. Behind every saint is someone who said yes to God, served Christ, and left a story worth telling. Catholic Saint Stories tells those lives in short films, in English and Spanish.",
    giveH: "Support the Mission",
    giveP: "Choose a monthly gift or a one-time gift. Each one helps the next young person meet a saint.",
    monthly: "Monthly",
    onceMode: "One-time",
    mostCommon: "Suggested",
    fiftyPlus: "+",
    impact: {
      monthly: [
        "Helps keep short saint stories free to watch and share.",
        "Suggested — helps make new saint stories in English and Spanish.",
        "Helps share bilingual saint stories with more young people on social media.",
        "Sustains the work of telling the lives of the saints, freely, in English and Spanish.",
      ],
      once: "Every one-time gift goes toward new saint stories that stay free to watch and share.",
    },
    giveMonthly: "Give",
    perMonth: "/ month",
    giveOnceCta: "Make a one-time gift →",
    trust: "Your gift helps make saint stories · Secure Stripe checkout · Cancel anytime",
    trustOnce: "Your gift helps make saint stories · Secure Stripe checkout",
    whyH: "Why their stories matter",
    whyStory: [
      "Auschwitz, the summer of 1941. Ten prisoners are chosen to die of hunger. One of them, Franciszek Gajowniczek, cries out for his wife and his children.",
      "A Franciscan priest, prisoner 16670, steps out of line. “I am a Catholic priest,” he says. “Let me take his place.”",
      "In the starvation bunker, he leads the others in prayer and song. He dies on August 14, 1941. The man he saved lives to see him canonized. Today the Church honors him as Saint Maximilian Kolbe, a martyr of charity.",
      "Most people have heard a saint’s name. Far fewer know the story. What did they do? How did they serve Christ? What made them saints?",
      "Saints weren’t saints just to be saints. They were ordinary people (students, mothers, priests, farmers, teenagers) who gave everything to Christ. Their stories can still change a life.",
      "That’s why we tell them: short, true stories of the saints, every one researched from Catholic sources, in English and Spanish, right where young people already spend their time.",
    ],
    readLife: "Read this life",
    moreSaints: "See more lives of the saints",
    moreSaintsHref: "/catholic-saint-stories/saints",
    giftH: "What your gift makes possible",
    giftLead:
      "A young person is scrolling, and a saint appears for the first time. Not only a name. A life. What that saint did. How that saint served Christ. And perhaps, for the first time, that young person learns to pray: Saint Maximilian Kolbe, pray for us.",
    giftItems: [
      "Every story is researched from Catholic sources.",
      "Each story is made as a short video in English and in Spanish, so the same life can be heard in either language.",
      "Every story stays free to watch and free to share, so it can travel from one person to another.",
    ],
    watchH2: "Watch a saint’s story",
    watchLead: "This is what your gift makes possible.",
    play: "Play",
    follow: "Follow along on",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    giveCloseH: "Help the next young person meet a saint",
    giveCloseP:
      "If a saint’s story has ever stayed with you, you already know why this work matters. Your gift helps the next young person hear that story, and learn to pray to that saint.",
    stickyGive: "Support",
    behindH: "Who began this work",
    behindP:
      "Catholic Saint Stories was begun by Antonio Hipolito, a Catholic catechist who has taught for four years at a parish in California. He started this work so young people could meet the saints on social media, in English and Spanish.",
    fineH: "A note about your gift",
    fine:
      "CatholicProjects is an independent Catholic project, not a 501(c)(3). Contributions are not tax-deductible. Your support is voluntary, received as ordinary income, reported properly, and spent on the work described above. Gifts support CatholicProjects.org and Catholic Saint Stories. They are not donations to any parish.",
    notDeductible: "not tax-deductible",
    ask: "Questions?",
    saintsPray: "All Saints, pray for us.",
    modeLabel: "Gift type",
    amountLabel: "Monthly amount",
  },
  es: {
    kicker: "Apoyar la misión",
    h1: "Conoce a los santos como personas reales que amaron y sirvieron a Cristo.",
    hook: "Un nombre en el calendario no es una vida. Detrás de cada santo hay alguien que le dijo sí a Dios, sirvió a Cristo y dejó una historia que vale la pena contar. Catholic Saint Stories cuenta esas vidas en películas breves, en español y en inglés.",
    giveH: "Apoyar la misión",
    giveP: "Elige un aporte mensual o un donativo único. Cada uno ayuda a que otro joven conozca a un santo.",
    monthly: "Mensual",
    onceMode: "Único",
    mostCommon: "Sugerido",
    fiftyPlus: "+",
    impact: {
      monthly: [
        "Ayuda a que las historias breves de los santos sigan siendo gratis para verlas y compartirlas.",
        "Sugerido — ayuda a hacer nuevas historias de santos en español y en inglés.",
        "Ayuda a compartir historias bilingües de los santos con más jóvenes en las redes.",
        "Sostiene la obra de contar las vidas de los santos, de forma gratuita, en español y en inglés.",
      ],
      once: "Cada donativo único se destina a nuevas historias de santos que siguen siendo gratis para verlas y compartirlas.",
    },
    giveMonthly: "Donar",
    perMonth: "/ mes",
    giveOnceCta: "Hacer un donativo único →",
    trust: "Tu aporte ayuda a crear historias de santos · Pago seguro con Stripe · Cancela cuando quieras",
    trustOnce: "Tu aporte ayuda a crear historias de santos · Pago seguro con Stripe",
    whyH: "Por qué importan sus historias",
    whyStory: [
      "Auschwitz, verano de 1941. Escogen a diez prisioneros para morir de hambre. Uno de ellos, Franciszek Gajowniczek, clama por su esposa y por sus hijos.",
      "Un sacerdote franciscano, el prisionero 16670, sale de la fila. “Soy un sacerdote católico”, dice. “Déjenme tomar su lugar.”",
      "En el búnker del hambre, acompaña a los demás con la oración y el canto. Muere el 14 de agosto de 1941. El hombre a quien salvó alcanza a verlo canonizado. Hoy la Iglesia lo honra como San Maximiliano Kolbe, mártir de la caridad.",
      "Casi todos han oído el nombre de un santo. Muchos menos conocen la historia. ¿Qué hicieron? ¿Cómo sirvieron a Cristo? ¿Qué los hizo santos?",
      "Los santos no fueron santos solo por ser santos. Fueron personas comunes (estudiantes, madres, sacerdotes, campesinos, adolescentes) que lo dieron todo a Cristo. Sus historias todavía pueden cambiar una vida.",
      "Por eso las contamos: historias breves y verdaderas de los santos, cada una investigada en fuentes católicas, en español y en inglés, ahí donde los jóvenes ya pasan su tiempo.",
    ],
    readLife: "Leer esta vida",
    moreSaints: "Ver más vidas de los santos",
    moreSaintsHref: "/catholic-saint-stories/santos",
    giftH: "Lo que tu donativo hace posible",
    giftLead:
      "Un joven va pasando el dedo por la pantalla, y de pronto aparece un santo por primera vez. No solo un nombre. Una vida. Lo que ese santo hizo. Cómo sirvió a Cristo. Y tal vez, por primera vez, ese joven aprende a rezar: San Maximiliano Kolbe, ruega por nosotros.",
    giftItems: [
      "Cada historia se investiga en fuentes católicas.",
      "Cada historia se hace como un video corto en español y en inglés, para que la misma vida se pueda escuchar en cualquiera de los dos idiomas.",
      "Cada historia sigue siendo gratis para verla y para compartirla, para que pueda pasar de una persona a otra.",
    ],
    watchH2: "Mira la historia de un santo",
    watchLead: "Esto es lo que tu donativo hace posible.",
    play: "Reproducir",
    follow: "Síguenos en",
    youtube: "YouTube",
    instagram: "Instagram",
    facebook: "Facebook",
    tiktok: "TikTok",
    giveCloseH: "Ayuda a que otro joven conozca a un santo",
    giveCloseP:
      "Si la historia de un santo alguna vez se te quedó en el corazón, ya sabes por qué importa esta obra. Tu donativo ayuda a que otro joven escuche esa historia y aprenda a rezarle a ese santo.",
    stickyGive: "Apoyar",
    behindH: "Quién comenzó esta obra",
    behindP:
      "Antonio Hipolito comenzó Catholic Saint Stories. Es un catequista católico que ha enseñado durante cuatro años en una parroquia de California. Empezó esta obra para que los jóvenes pudieran conocer a los santos en las redes sociales, en español y en inglés.",
    fineH: "Una nota sobre tu aporte",
    fine:
      "CatholicProjects es un proyecto católico independiente, no una 501(c)(3). Los aportes no son deducibles de impuestos. Tu apoyo es voluntario, se recibe como ingreso ordinario, se declara correctamente y se destina al trabajo descrito arriba. Tu apoyo es para CatholicProjects.org y Catholic Saint Stories. No es un donativo a ninguna parroquia.",
    notDeductible: "no son deducibles de impuestos",
    ask: "¿Preguntas?",
    saintsPray: "Todos los santos, rueguen por nosotros.",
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

function giveAmountLabel(mode: GiveMode, amount: number, plus: boolean) {
  if (mode === "once") return "one-time";
  return `$${amount}/mo${plus ? "+" : ""}`;
}

function trackGiveClick(lang: Lang, amount: string) {
  try {
    track("support_give_click", { lang, amount });
  } catch {
  }
}

function GiveCard({
  id,
  heading,
  body,
  t,
  lang,
  tone = "hero",
}: {
  id: string;
  heading: string;
  body: string;
  t: (typeof COPY)[Lang];
  lang: Lang;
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
      <a
        className="sp-giveCta"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackGiveClick(lang, giveAmountLabel(mode, amount, tier === 3))}
      >
        {cta}
      </a>
      <p className="sp-trust">{mode === "once" ? t.trustOnce : t.trust}</p>
    </section>
  );
}

export default function SupportPage({ initialLang = "en" }: { initialLang?: Lang }) {
  useLang(initialLang);
  const t = COPY[initialLang];
  const saints = SAINTS[initialLang];
  const [playing, setPlaying] = useState<string | null>(null);
  const [stickyGive, setStickyGive] = useState(false);

  useEffect(() => {
    const nodes = ["sp-give-top", "sp-give-close", "sp-watch-h"]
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
      { threshold: 0.2 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sp">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <SiteNav variant="site" />

      <main className="sp-main">
        <article className="sp-sheet">
          <section className="sp-hero">
            <div className="sp-heroIntro">
              <p className="sp-kicker">{t.kicker}</p>
              <h1 className="sp-h1">{t.h1}</h1>
              <p className="sp-lead">{t.hook}</p>
            </div>
            <GiveCard id="sp-give-top" heading={t.giveH} body={t.giveP} t={t} lang={initialLang} />
          </section>

          <section className="sp-why" aria-labelledby="sp-why-h">
            <h2 id="sp-why-h" className="sp-h2">
              {t.whyH}
            </h2>
            {t.whyStory.map((paragraph, index) => (
              <p key={paragraph} className={index < 3 ? "sp-scene" : "sp-prose"}>
                {paragraph}
              </p>
            ))}
            <div className="sp-saints">
              {saints.map((saint) => (
                <article key={saint.href} className="sp-saint">
                  {saint.image ? (
                    <figure className="sp-saintArt">
                      <img
                        src={saint.image.src}
                        alt={saint.image.alt}
                        width={480}
                        height={640}
                        loading="lazy"
                        decoding="async"
                        style={{
                          objectPosition: saint.image.position,
                          ["--thumb-pos" as string]: saint.image.thumbPosition,
                        }}
                      />
                      <figcaption>
                        <a href={saint.image.source} target="_blank" rel="noopener noreferrer">
                          {saint.image.credit}
                        </a>
                      </figcaption>
                    </figure>
                  ) : saint.quote ? (
                    <blockquote className="sp-saintQuote">
                      <span className="sp-saintMono" aria-hidden="true">
                        CA
                      </span>
                      <p>{saint.quote}</p>
                      <span className="sp-saintRule" aria-hidden="true" />
                      {saint.meta ? <footer>{saint.meta}</footer> : null}
                    </blockquote>
                  ) : null}
                  <h3 className="sp-h3">{saint.name}</h3>
                  <p>{saint.line}</p>
                  <a className="sp-saintLink" href={saint.href}>
                    {t.readLife}
                  </a>
                </article>
              ))}
            </div>
            <p className="sp-moreSaints">
              <a href={t.moreSaintsHref}>{t.moreSaints}</a>
            </p>
            <p className="sp-artCredits">
              {saints
                .filter((saint) => saint.image)
                .map((saint) => saint.image?.credit)
                .join(" ")}
            </p>
          </section>

          <section className="sp-gift" aria-labelledby="sp-gift-h">
            <h2 id="sp-gift-h" className="sp-h2">
              {t.giftH}
            </h2>
            <p className="sp-prose">{t.giftLead}</p>
            <ul className="sp-giftList">
              {t.giftItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="sp-watch" aria-labelledby="sp-watch-h">
            <h2 id="sp-watch-h" className="sp-h2">
              {t.watchH2}
            </h2>
            <p className="sp-watchLead">{t.watchLead}</p>
            <div className="sp-videos">
              {SHOWCASE.map((video, index) => {
                const title = initialLang === "es" ? video.titleEs : video.titleEn;
                const isPlaying = playing === video.id;
                return (
                  <figure key={video.id} className={`sp-video${index === 0 ? " sp-videoFeature" : ""}`}>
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
            <ReachStrip lang={initialLang} />
          </section>

          <section className="sp-behind" aria-labelledby="sp-behind-h">
            <p className="sp-kicker">{t.kicker}</p>
            <h2 id="sp-behind-h" className="sp-h2">
              {t.behindH}
            </h2>
            <p className="sp-behindName">Antonio Hipolito</p>
            <p>{t.behindP}</p>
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

          <section className="sp-closeBand" aria-labelledby="sp-close-h">
            <div className="sp-closeCopy">
              <p className="sp-kicker">{t.kicker}</p>
              <h2 id="sp-close-h" className="sp-h2">
                {t.giveCloseH}
              </h2>
              <p className="sp-closeP">{t.giveCloseP}</p>
              <p className="sp-pray">{t.saintsPray}</p>
            </div>
            <GiveCard id="sp-give-close" heading={t.giveH} body={t.giveP} t={t} lang={initialLang} tone="close" />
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
        </article>
      </main>

      {stickyGive ? (
        <a className="sp-stickyGive" href="#sp-give-top">
          {t.stickyGive}
        </a>
      ) : null}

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
  --faint:#5F5348;
  --line:#E6DFD5;
  --crimson:#6E1926;
  --crimson-deep:#5A1420;
  --gold:#9E7328;
  --gold-bright:#C9A24B;
  --gold-line:rgba(158,115,40,.45);
  --serif:var(--cst-serif),var(--font-cormorant), "Cormorant Garamond",Georgia,serif;
  --sans:var(--lp-sans),var(--font-dm-sans), "DM Sans",system-ui,sans-serif;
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
  margin:0 0 8px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.18rem,1.7vw,1.35rem);
  line-height:1.25;
  color:var(--ink);
}
.sp-prose{
  margin:0 0 12px;
  max-width:68ch;
  color:var(--body);
  font-size:1.02rem;
  line-height:1.66;
}
.sp-scene{
  margin:0 0 16px;
  max-width:68ch;
  color:var(--ink);
  font-family:var(--serif);
  font-size:clamp(1.18rem,1.8vw,1.38rem);
  line-height:1.5;
}

.sp-giveCard{
  position:relative;
  scroll-margin-top:120px;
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

.sp-why,
.sp-gift,
.sp-watch,
.sp-behind{
  margin:30px 0 0;
  padding:26px 0 0;
  border-top:1px solid var(--line);
}
.sp-saints{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:18px;
  margin:22px 0 0;
}
.sp-saint{
  min-width:0;
  display:flex;
  flex-direction:column;
}
.sp-saintQuote{flex:1 1 auto;}
.sp-saintArt{
  margin:0 0 12px;
}
.sp-saintArt img,
.sp-saintQuote{
  display:block;
  width:100%;
  aspect-ratio:3/4;
  object-fit:cover;
  background:var(--parchment);
  border:1px solid var(--line);
}
.sp-saintQuote{
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:16px;
  margin:0 0 12px;
  padding:28px 22px 24px;
  text-align:center;
  background:
    linear-gradient(180deg, #FBF7F0 0%, #F3EFE6 100%);
  border:1px solid var(--gold-line);
  box-shadow:inset 0 3px 0 var(--crimson);
}
.sp-saintMono{
  display:flex;
  align-items:center;
  justify-content:center;
  width:92px;
  height:92px;
  border:1px solid var(--gold-line);
  color:var(--crimson);
  font-family:var(--serif);
  font-size:2.35rem;
  font-weight:600;
  letter-spacing:.1em;
  line-height:1;
}
.sp-saintQuote p{
  margin:0;
  max-width:11ch;
  color:var(--ink);
  font-family:var(--serif);
  font-style:italic;
  font-size:clamp(1.85rem,2.6vw,2.35rem);
  line-height:1.22;
}
.sp-saintRule{
  display:block;
  width:52px;
  height:1px;
  background:var(--gold);
}
.sp-saintQuote footer{
  color:var(--muted);
  font-size:12.5px;
  font-weight:600;
  letter-spacing:.04em;
  line-height:1.4;
}
.sp-saintArt figcaption{
  margin:8px 0 0;
  color:var(--muted);
  font-size:11.5px;
  line-height:1.45;
}
.sp-saintArt figcaption a{
  color:var(--muted);
  text-decoration:none;
  border-bottom:1px solid rgba(95,83,72,.28);
}
.sp-saint > p{
  margin:0 0 10px;
  color:var(--body);
  font-size:14.5px;
  line-height:1.55;
}
.sp-saintLink,
.sp-moreSaints a{
  color:var(--crimson);
  font-weight:600;
  text-decoration:none;
  border-bottom:1px solid rgba(110,25,38,.25);
}
.sp-saintLink:hover,
.sp-moreSaints a:hover{border-bottom-color:var(--crimson);}
.sp-moreSaints{
  margin:18px 0 0;
  font-size:14.5px;
}
.sp-artCredits{display:none;}
.sp-why h2,
.sp-gift h2,
.sp-watch h2,
.sp-behind h2,
.sp-closeBand h2{scroll-margin-top:96px;}

.sp-giftList{
  margin:8px 0 0;
  padding:0;
  list-style:none;
  max-width:68ch;
}
.sp-giftList li{
  position:relative;
  margin:0 0 10px;
  padding:0 0 0 1.15em;
  color:var(--body);
  font-size:1.02rem;
  line-height:1.6;
}
.sp-giftList li::before{
  content:"";
  position:absolute;
  left:0;
  top:.62em;
  width:6px;
  height:6px;
  background:var(--crimson);
}

.sp .cst-reach{
  margin-top:22px;
  padding:20px 18px 18px;
  background:var(--parchment);
  border:1px solid var(--line);
  border-top:1px solid var(--gold-line);
}

.sp-watch{
  padding:26px 22px 22px;
  background:var(--parchment);
  border:1px solid var(--gold-line);
  box-shadow:inset 0 3px 0 var(--crimson);
}
.sp-watchLead{
  margin:0;
  max-width:62ch;
  color:var(--ink);
  font-family:var(--serif);
  font-style:italic;
  font-size:clamp(1.15rem,1.7vw,1.35rem);
  line-height:1.4;
}
.sp-videos{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:16px;
  margin:18px 0 0;
  width:100%;
  max-width:100%;
}
.sp-video,
.sp-videoFeature{
  margin:0;
  min-width:0;
  display:flex;
  flex-direction:column;
}
.sp-videoFrame{
  position:relative;
  width:100%;
  aspect-ratio:9/16;
  overflow:hidden;
  background:#1A1410;
  border:1px solid var(--gold-line);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.04);
}
.sp .cst-langBadge{
  top:8px;
  left:8px;
  border-radius:0;
  background:rgba(250,248,244,.94);
  color:var(--crimson);
  border:1px solid var(--gold-line);
  box-shadow:none;
  letter-spacing:.04em;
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
  margin:10px 0 0;
  color:var(--ink);
  font-family:var(--serif);
  font-size:1.12rem;
  font-weight:600;
  line-height:1.25;
}
.sp-watch .cst-reach{
  margin-top:22px;
  background:#FFFDF9;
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

.sp-behind{
  padding:26px 22px 24px;
  background:var(--parchment);
  border:1px solid var(--gold-line);
  box-shadow:inset 0 3px 0 var(--crimson);
}
.sp-behindName{
  margin:0 0 8px;
  color:var(--ink);
  font-family:var(--serif);
  font-size:1.45rem;
  font-weight:600;
  line-height:1.2;
}
.sp-behind p:not(.sp-kicker):not(.sp-behindName):not(.sp-follow){
  margin:0;
  max-width:68ch;
  color:var(--body);
  font-size:1.02rem;
  line-height:1.66;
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

.sp-stickyGive{display:none;}

@media (max-width:920px){
  .sp-hero,
  .sp-closeBand{grid-template-columns:1fr;}
  .sp-saints{grid-template-columns:1fr;gap:22px;}
  .sp-saint{
    display:grid;
    grid-template-columns:92px minmax(0,1fr);
    gap:4px 14px;
    align-items:start;
  }
  .sp-saintArt,
  .sp-saintQuote{grid-row:1 / span 3;margin:0;}
  .sp-saintArt img,
  .sp-saintQuote{
    width:92px;
    height:92px;
    aspect-ratio:1/1;
  }
  .sp-saintArt img{object-position:var(--thumb-pos, 50% 30%);}
  .sp-saintQuote{
    gap:0;
    padding:8px;
    box-shadow:inset 0 2px 0 var(--crimson);
  }
  .sp-saintMono{
    width:100%;
    height:100%;
    border:0;
    font-size:1.35rem;
  }
  .sp-saintQuote p,
  .sp-saintQuote footer,
  .sp-saintRule{display:none;}
  .sp-saintArt figcaption{display:none;}
  .sp-artCredits{
    display:block;
    margin:12px 0 0;
    color:var(--muted);
    font-size:11.5px;
    line-height:1.45;
  }
  .sp-watch{padding:20px 14px 18px;}
  .sp-videos{
    grid-template-columns:repeat(2,minmax(0,1fr));
    gap:16px 12px;
  }
  .sp-videoCap{font-size:1.02rem;}
  .sp-thumb{min-height:44px;}
  .sp-stickyGive{
    display:inline-flex;
    position:fixed;
    right:14px;
    bottom:14px;
    z-index:40;
    align-items:center;
    justify-content:center;
    min-height:42px;
    padding:8px 14px;
    background:var(--crimson);
    color:#FFFFFF;
    text-decoration:none;
    font-size:14px;
    font-weight:700;
    box-shadow:0 8px 18px rgba(26,20,16,.16);
  }
  .sp a.sp-stickyGive,
  .sp a.sp-stickyGive:link,
  .sp a.sp-stickyGive:visited,
  .sp a.sp-stickyGive:hover,
  .sp a.sp-stickyGive:active,
  .sp a.sp-stickyGive:focus{
    color:#FFFFFF;
  }
}
@media (max-width:520px){
  .sp-main{padding:12px 12px 84px;}
  .sp-sheet{padding:14px 14px 22px;}
  .sp-h1{font-size:2.05rem;margin-bottom:10px;}
  .sp-giveCard{padding:18px 16px 16px;}
  .sp-closeBand{padding:20px 14px;}
  .sp-chips{grid-template-columns:repeat(2,minmax(0,1fr));}
  .sp-playIcon{width:42px;height:42px;}
  .sp-saint{grid-template-columns:78px minmax(0,1fr);}
  .sp-saintArt img,
  .sp-saintQuote{width:78px;height:78px;}
  .sp-behind{padding:20px 14px 18px;}
  .sp-watch{padding-bottom:36px;}
  .sp-videoCap{padding-right:2px;}
}

@media (prefers-reduced-motion:reduce){
  .sp-giveCta,.sp-thumb:hover .sp-playIcon{transition:none;transform:none;}
}
`;

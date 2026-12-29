import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SAINT_PATHS, saintPath, saintSlug, type Saint } from "../_lib/saints";
import { PATHS, SITE, type Lang } from "../_lib/seo";
import { exploreSaints } from "../_lib/saintEditorial";
import { saintOgPageCredit } from "../_lib/saintOgPortraits";
import { publishedPrintableLinksForSaint } from "../../../lib/saintPrintableLinks";
import { getPublishedPrintables } from "../../../lib/publicPrintables";
import { saintStoryView } from "../_lib/saintStoryView";
import type { LoadedSaint } from "../_lib/saintStoryLoader";
import type { SaintImage } from "../_lib/saintStorySchema";
import { ShareBar } from "./ShareBar";
import { SaintCard } from "./SaintDirectory";
import { SaintReelEmbed } from "./SaintReelEmbed";
import { SaintPrayerActions } from "./SaintPrayerActions";
import SiteNav from "../../../components/SiteNav";

const GIVE_ONCE_LINK = "https://buy.stripe.com/28EbJ0ekEa5jdKE3Ks0Ba06";
const PATRON_LINK = "https://buy.stripe.com/bJe7sK5O8cdr7mggxe0Ba04";

const CP_LOGO = "/brand/catholicprojects-logo.png";
const CP_CROSS = "/brand/catholicprojects-crucifix.png";
const CONTACT = "team@catholicprojects.org";

const COPY = {
  en: {
    stories: "Stories",
    support: "Support",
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
    afterPrayerEyebrow: "After the prayer",
    afterPrayerH2: "Keep these stories free",
    afterPrayerText: "If this saint has drawn you closer to Christ, you can help carry the next life to someone who has not heard it. A gift keeps the bilingual saint films free on the feeds where young people live, and it helps keep fresh, free resources available across subjects for catechists and parish leaders.",
    giveOnce: "Give once",
    patron: "$15/mo Patron",
    allOptions: "See all monthly options",
    watch: "Watch the film",
    instagram: "Instagram",
    facebook: "Facebook",
    sources: "Sources",
    more: "Explore more saints",
    related: "Related saints",
    back: "← All saint stories",
    quickFacts: "Quick facts",
    born: "Born",
    died: "Died",
    canonized: "Canonized",
    symbols: "Symbols",
    faq: "Questions and answers",
    kids: "For kids",
    teach: "Teach this saint",
    reel: "Watch the saint story",
    playReel: "Play",
    prayerSource: "Source",
    copyPrayer: "Copy prayer",
    copiedPrayer: "Prayer copied",
    printPrayer: "Print",
    scripture: "Sacred Scripture",
    catechism: "Catechism of the Catholic Church",
    catechismShort: "Catechism",
    imageCredit: "Image",
    footLine: "All you holy men and women of God, pray for us.",
    footProject: "A project of",
    otherLang: "Español",
  },
  es: {
    stories: "Historias",
    support: "Apoyar",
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
    afterPrayerEyebrow: "Después de la oración",
    afterPrayerH2: "Que estas historias sigan gratis",
    afterPrayerText: "Si este santo te ha acercado a Cristo, puedes ayudar a llevar la próxima vida a alguien que aún no la ha oído. Un aporte mantiene gratis las películas bilingües de los santos en las redes donde viven los jóvenes, y ayuda a conservar recursos frescos y gratuitos de muchos temas para catequistas y líderes parroquiales.",
    giveOnce: "Donar una vez",
    patron: "$15/mes Patrono",
    allOptions: "Ver todas las opciones mensuales",
    watch: "Ver la película",
    instagram: "Instagram",
    facebook: "Facebook",
    sources: "Fuentes",
    more: "Seguir con otros santos",
    related: "Santos relacionados",
    back: "← Todas las historias de santos",
    quickFacts: "Datos principales",
    born: "Nacimiento",
    died: "Muerte",
    canonized: "Canonización",
    symbols: "Símbolos",
    faq: "Preguntas y respuestas",
    kids: "Para niños",
    teach: "Enseñar a este santo",
    reel: "Ver la historia del santo",
    playReel: "Reproducir",
    prayerSource: "Fuente",
    copyPrayer: "Copiar la oración",
    copiedPrayer: "Oración copiada",
    printPrayer: "Imprimir",
    scripture: "Sagrada Escritura",
    catechism: "Catecismo de la Iglesia católica",
    catechismShort: "Catecismo",
    imageCredit: "Imagen",
    footLine: "Santos y santas de Dios, rueguen por nosotros.",
    footProject: "Un proyecto de",
    otherLang: "English",
  },
} as const;

function Shell({ lang, children }: { lang: Lang; otherHref?: string; children: ReactNode }) {
  const t = COPY[lang];
  return (
    <div className="cst" lang={lang}>
      <style>{CSS}</style>
      <div className="cst-grain" aria-hidden="true" />
      <SiteNav variant="site" />
      {children}
      <footer className="cst-foot">
        <Image className="cst-footLogo" src={CP_LOGO} alt="CatholicProjects.org" width={217} height={72} />
        <p className="cst-footLine">{t.footLine}</p>
        <p className="cst-footMeta">{t.footProject} <a href="https://www.catholicprojects.org/">CatholicProjects.org</a> · <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
      </footer>
    </div>
  );
}

function SaintImageCredit({ image, lang, credit }: { image: SaintImage; lang: Lang; credit: string }) {
  const cc = /CC BY-SA/i.test(image.license);
  if (!cc) {
    return (
      <a href={image.source_url} target="_blank" rel="noopener noreferrer">
        {credit}
      </a>
    );
  }
  const text = credit.replace(/\s*\(https?:\/\/[^)]+\)/g, "");
  const licenseAt = text.indexOf(image.license);
  if (licenseAt < 0) {
    return (
      <a href={image.source_url} target="_blank" rel="noopener noreferrer">
        {text}
      </a>
    );
  }
  const before = text.slice(0, licenseAt);
  const after = text.slice(licenseAt + image.license.length);
  const commons = after.match(/^(.*?)(Wikimedia Commons)(.*)$/);
  return (
    <>
      {before}
      <a href={image.license_url} target="_blank" rel="noopener noreferrer">{image.license}</a>
      {commons ? (
        <>
          {commons[1]}
          <a href={image.source_url} target="_blank" rel="noopener noreferrer">{commons[2]}</a>
          {commons[3]}
        </>
      ) : (
        after
      )}
    </>
  );
}

function catechismInlineLabel(label: string, index: number) {
  if (index === 0) return label;
  return label.replace(/^(CCC|CIC)\s+/i, "");
}

function saintNameLines(name: string) {
  const lower = name.toLowerCase();
  for (const marker of [" of the ", " of ", " del ", " de "]) {
    const index = lower.indexOf(marker);
    if (index <= 0) continue;
    const first = name.slice(0, index).trim();
    const second = name.slice(index).trim();
    if (first && second) return [first, second];
  }
  return [name];
}

const FACT_LABELS = {
  en: { feast: "Feast day", born: "Born", died: "Died", canonized: "Canonized", beatified: "Beatified", patron_of: "Patron of", symbols: "Symbols" },
  es: { feast: "Fiesta", born: "Nacimiento", died: "Muerte", canonized: "Canonización", beatified: "Beatificación", patron_of: "Patrocinio", symbols: "Símbolos" },
} as const;

export async function SaintStoryPage({ lang, saint }: { lang: Lang; saint: LoadedSaint | Saint }) {
  const t = COPY[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const c = saint[lang];
  const view = saintStoryView(saint, lang);
  const copy = view.editorial[lang];
  const pageUrl = `${SITE}${saintPath(lang, saintSlug(saint, lang))}`;
  const quoteText = view.quoteText ?? c.quote;
  const shareText = quoteText ? `${quoteText} — ${view.quoteLabel ?? c.name}` : `${c.name}. ${copy.hook}`;
  const more = view.showRelated ? view.related.slice(0, 3) : exploreSaints(saint, 3);
  const quoteLabel = view.quoteLabel ?? (c.quote ? t.quote : t.share);
  let printableBlock: ReturnType<typeof publishedPrintableLinksForSaint> = null;
  try {
    printableBlock = publishedPrintableLinksForSaint(saint, lang, await getPublishedPrintables());
  } catch {
    printableBlock = null;
  }
  const showTeach = Boolean(view.kids || printableBlock);
  const feastKicker = view.facts.find((fact) => fact.key === "feast")?.value ?? c.feast;
  const nameLines = saintNameLines(c.name);
  const imageAlt = view.image ? (lang === "es" ? view.image.alt_es : view.image.alt_en) : "";
  const imageCredit = view.imageCredit ?? view.image?.credit ?? "";
  return (
    <Shell lang={lang} otherHref={saintPath(other, saintSlug(saint, other))}>
      <section className={`cst-hero cst-heroSaint${view.image ? " cst-heroSaintArt" : ""}`}>
        {view.image ? null : <Image className="cst-heroCross" src={CP_CROSS} alt="" width={280} height={280} />}
        <div className={`cst-heroInner${view.image ? " cst-heroSplitArt" : ""}`}>
          <div className="cst-heroCopy">
            <p className="cst-back"><Link href={SAINT_PATHS[lang]}>{t.back}</Link></p>
            <p className="cst-kicker">{feastKicker}</p>
            <h1 className="cst-heroName">
              {nameLines.map((line) => <span key={line}>{line}</span>)}
            </h1>
            <p className="cst-heroTitle">{c.title}</p>
            <p className="cst-heroHook">{copy.hook}</p>
            <Link className="cst-heroLang" href={saintPath(other, saintSlug(saint, other))} hrefLang={other}>
              {t.otherLang}
            </Link>
          </div>
          {view.image ? (
            <figure
              className="cst-saintImage"
              data-saint-section="image"
              style={view.image.aspect_ratio === "1 / 2" ? { width: "min(250px, 100%)" } : undefined}
            >
              <div
                className="cst-saintFrame"
                style={{ aspectRatio: view.image.aspect_ratio ?? "3 / 4" }}
              >
                <Image
                  src={view.image.src}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 900px) 78vw, 360px"
                  style={{
                    objectFit: view.image.object_fit ?? "cover",
                    objectPosition: view.imageObjectPosition,
                  }}
                  priority
                />
              </div>
              <figcaption>
                <SaintImageCredit image={view.image} lang={lang} credit={imageCredit} />
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {view.showQuickFacts ? (
        <section className="cst-quickFacts" data-saint-section="quick-facts" aria-labelledby="saint-quick-facts">
          <h2 id="saint-quick-facts">{t.quickFacts}</h2>
          <dl>
            {view.facts.map((fact, index) => (
              <div key={fact.key} className={index === view.facts.length - 1 && view.facts.length % 2 === 1 ? "cst-factSpan" : undefined}>
                <dt>{FACT_LABELS[lang][fact.key]}</dt>
                <dd>{fact.value}{fact.note ? <span className="cst-factNote">{fact.note}</span> : null}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : (
        <div className="cst-facts" role="list">
          <div className="cst-fact" role="listitem"><span>{t.feast}</span><strong>{c.feast}</strong></div>
          <div className="cst-fact" role="listitem"><span>{t.lived}</span><strong>{copy.lived}</strong></div>
          <div className="cst-fact" role="listitem"><span>{t.patronage}</span><strong>{c.patronage}</strong></div>
        </div>
      )}

      <main className="cst-main">
        <figure className="cst-quoteCard">
          <p className="cst-kicker">{quoteLabel}</p>
          <blockquote>
            <p>{quoteText ?? copy.hook}</p>
          </blockquote>
          <figcaption>{view.quoteSpeaker ?? c.name}</figcaption>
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
          {view.answer ? <p className="cst-answer" data-saint-section="answer">{view.answer}</p> : null}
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

        {view.showScripture ? (
          <section className="cst-block" data-saint-section="scripture">
            <h2>{t.scripture}</h2>
            <ul className="cst-sources">
              {view.scripture.map((ref) => {
                const label = lang === "es" ? ref.label_es : ref.label_en;
                const href = lang === "es" ? ref.href_es ?? ref.href : ref.href;
                const why = lang === "es" ? ref.why_es : ref.why_en;
                return <li key={label}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{label}</a> : label}{why ? <span className="cst-refWhy"> {why}</span> : null}</li>;
              })}
            </ul>
          </section>
        ) : null}

        {view.showCatechism ? (
          <section className="cst-block" data-saint-section="catechism">
            <h2>{t.catechism}</h2>
            <ul className="cst-sources">
              {view.catechism.map((ref) => {
                const label = lang === "es" ? ref.label_es : ref.label_en;
                const href = lang === "es" ? ref.href_es ?? ref.href : ref.href;
                const why = lang === "es" ? ref.why_es : ref.why_en;
                return <li key={label}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{label}</a> : label}{why ? <span className="cst-refWhy"> {why}</span> : null}</li>;
              })}
            </ul>
          </section>
        ) : null}

        {view.showPrayerBlock ? (
          <section className="cst-holyCard" data-saint-section="prayer-full">
            <p className="cst-holyOrnament" aria-hidden="true">✠</p>
            <p className="cst-holyKicker">{view.prayerTitle || t.prayer}</p>
            <p className="cst-holyPrayer">{view.prayerText}</p>
            {view.prayerSource ? <p className="cst-holySource">{t.prayerSource}: {view.prayerSource}</p> : null}
            <SaintPrayerActions text={view.prayerText!} copyLabel={t.copyPrayer} copiedLabel={t.copiedPrayer} printLabel={t.printPrayer} />
          </section>
        ) : (
          <section className="cst-holyCard">
            <p className="cst-holyOrnament" aria-hidden="true">✠</p>
            <p className="cst-holyKicker">{t.prayer}</p>
            <p className="cst-holyPrayer">{c.prayer}</p>
          </section>
        )}

        {showTeach ? (
          <section className="cst-teach" data-saint-section="teach">
            <h2>{t.teach}</h2>
            {view.kids ? (
              <div className="cst-kids" data-saint-section="kids">
                <p className="cst-kicker">{t.kids}</p>
                <p>{view.kids}</p>
              </div>
            ) : null}
            {printableBlock ? (
              <section className="cst-printables" aria-labelledby="saint-printables-heading">
                <h2 id="saint-printables-heading">{printableBlock.heading}</h2>
                <p className="cst-printablesLead">{printableBlock.subline}</p>
                <ul className="cst-printableGrid">
                  {printableBlock.links.map((item) => (
                    <li key={item.slug}>
                      <Link href={item.href} className="cst-printableCard">
                        <span className="cst-printableThumb">
                          {item.previewUrl ? (
                            <Image
                              src={item.previewUrl}
                              alt={item.alt}
                              fill
                              sizes="(max-width: 680px) 78px, 220px"
                              loading="lazy"
                            />
                          ) : null}
                        </span>
                        <span className="cst-printableCopy">
                          <span className="cst-printableLabel">{item.label}</span>
                          <span className="cst-printableFree">{item.freeLabel}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </section>
        ) : null}

        {view.showReel && view.reelId ? (
          <section className="cst-block" data-saint-section="reel">
            <h2>{t.reel}</h2>
            <SaintReelEmbed videoId={view.reelId} title={c.name} playLabel={t.playReel} />
            {view.reelCaption ? <p className="cst-reelCaption" data-saint-section="reel-caption">{view.reelCaption}</p> : null}
          </section>
        ) : null}

        {view.showFaq ? (
          <section className="cst-block cst-faq" data-saint-section="faq">
            <h2>{t.faq}</h2>
            {view.faq.map((item) => (
              <article key={item.q} className="cst-faqItem">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </section>
        ) : null}

        {view.showSources ? (
          <section className="cst-sourcesBlock" data-saint-section="sources">
            <h2>{t.sources}</h2>
            {view.sources.length ? (
              <ul className="cst-sourceList">
                {view.sources.map((s) => {
                  const name = lang === "es" ? s.name_es : s.name_en;
                  return (
                    <li key={`${name}-${s.url ?? ""}`}>
                      {s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{name}</a> : name}
                    </li>
                  );
                })}
              </ul>
            ) : null}
            {view.showScripture ? (
              <div className="cst-sourceGroup">
                <h3>{t.scripture}</h3>
                <p className="cst-sourceRefs">
                  {view.scripture.map((ref, index) => {
                    const label = lang === "es" ? ref.label_es : ref.label_en;
                    const href = lang === "es" ? ref.href_es ?? ref.href : ref.href;
                    return (
                      <span key={label}>
                        {index > 0 ? <span className="cst-sourceDot" aria-hidden="true"> · </span> : null}
                        {href ? <a href={href} target="_blank" rel="noopener noreferrer">{label}</a> : label}
                      </span>
                    );
                  })}
                </p>
              </div>
            ) : null}
            {view.showCatechism ? (
              <div className="cst-sourceGroup">
                <h3>{t.catechismShort}</h3>
                <p className="cst-sourceRefs">
                  {view.catechism.map((ref, index) => {
                    const label = catechismInlineLabel(lang === "es" ? ref.label_es : ref.label_en, index);
                    const href = lang === "es" ? ref.href_es ?? ref.href : ref.href;
                    return (
                      <span key={`${label}-${index}`}>
                        {index > 0 ? <span className="cst-sourceDot" aria-hidden="true"> · </span> : null}
                        {href ? <a href={href} target="_blank" rel="noopener noreferrer">{label}</a> : label}
                      </span>
                    );
                  })}
                </p>
              </div>
            ) : null}
            {saintOgPageCredit(saint.slug, lang) ? <p className="cst-sourceCredit">{saintOgPageCredit(saint.slug, lang)}</p> : null}
          </section>
        ) : saintOgPageCredit(saint.slug, lang) ? (
          <p className="cst-sourceCredit">{saintOgPageCredit(saint.slug, lang)}</p>
        ) : null}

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

        <section className="cst-moreWrap" data-saint-section={view.showRelated ? "related" : undefined}>
          <h2>{view.showRelated ? t.related : t.more}</h2>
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
  --serif:var(--cst-serif),var(--font-cormorant),"Cormorant Garamond",Georgia,serif;--sans:var(--lp-sans),var(--font-dm-sans),"DM Sans",system-ui,sans-serif;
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
.cst-heroSaint{padding:64px 20px 56px;}
.cst-heroSaint .cst-heroInner{width:min(720px,100%);}
.cst-heroSaint .cst-heroCross{opacity:.16;}
.cst-heroSaintArt .cst-heroInner{width:min(1080px,100%);}
.cst-heroSplitArt{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(240px,.78fr);gap:40px;align-items:center;}
.cst-heroCopy{min-width:0;}
.cst-heroFeast{margin:0 0 10px;color:var(--gold);font-size:13px;letter-spacing:.18em;text-transform:uppercase;}
.cst-heroName{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:clamp(2.4rem,6.4vw,4.4rem);line-height:1.02;letter-spacing:-.01em;text-wrap:balance;}
.cst-heroName span{display:block;}
.cst-heroTitle{margin:0 0 10px;color:var(--gold-bright);font-family:var(--serif);font-style:italic;font-size:clamp(1.15rem,2.2vw,1.45rem);}
.cst-heroHook{margin:0 0 22px;max-width:36rem;color:var(--muted);font-family:var(--sans);font-size:1.05rem;line-height:1.6;}
.cst-answer{margin:0 0 22px;max-width:40rem;color:var(--text);font-family:var(--sans);font-size:1.05rem;line-height:1.65;}
.cst-saintImage{margin:0;width:min(360px,100%);justify-self:end;}
.cst-saintFrame{position:relative;width:100%;aspect-ratio:3/4;max-height:500px;overflow:hidden;border:1px solid rgba(196,161,90,.48);background:#1A140F;}
.cst-saintFrame img{object-fit:cover;}
.cst-saintImage figcaption{margin-top:10px;color:var(--faint);font-family:var(--sans);font-size:12px;line-height:1.45;text-wrap:pretty;}
.cst-saintImage figcaption a{color:var(--faint);text-decoration:none;}
.cst-saintImage figcaption a:hover,.cst-saintImage figcaption a:focus-visible{color:var(--muted);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px;}
.cst-cardThumb{position:relative;display:block;width:72px;height:96px;overflow:hidden;border:1px solid var(--gold-dim);background:#1A140F;flex:0 0 72px;}
.cst-cardThumb img{object-fit:cover;}
.cst-quickFacts{width:min(860px,calc(100% - 40px));margin:0 auto;padding:28px 0 8px;}
.cst-quickFacts h2{margin:0 0 16px;font-family:var(--serif);font-weight:600;font-size:1.5rem;}
.cst-quickFacts dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:0;border:1px solid var(--hair);background:#16110D;}
.cst-quickFacts dl div{padding:16px 18px;border-bottom:1px solid var(--hair);border-right:1px solid var(--hair);}
.cst-quickFacts dl div.cst-factSpan{grid-column:1 / -1;border-right:0;}
.cst-quickFacts dt{margin:0 0 6px;color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;}
.cst-quickFacts dd{margin:0;font-family:var(--sans);font-size:1.02rem;line-height:1.4;color:var(--text);}
.cst-factNote{display:block;margin-top:6px;color:var(--muted);font-size:13.5px;line-height:1.45;}
.cst-refWhy{color:var(--faint);}
.cst-reelCaption{margin:12px 0 0;max-width:320px;color:var(--muted);font-family:var(--sans);font-size:14.5px;line-height:1.5;}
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
.cst-mono{display:inline-flex;align-items:center;justify-content:center;width:72px;height:96px;border:1px solid var(--gold-dim);color:var(--gold-bright);font-family:var(--serif);font-size:1.55rem;}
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
.cst-shareBtn{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:8px 14px;border:1px solid var(--gold-dim);color:var(--gold-bright);font:inherit;font-size:13px;font-weight:700;background:none;cursor:pointer;white-space:nowrap;}
.cst-shareBtn:hover{background:var(--gold);color:#17110A;}
.cst-beats{margin-top:48px;}
.cst-beat{padding:26px 0;border-top:1px solid var(--hair);}
.cst-beat h2{margin:0 0 10px;font-family:var(--serif);font-weight:600;font-size:1.7rem;}
.cst-beat p{margin:0;color:var(--muted);font-family:var(--sans);font-size:16.5px;line-height:1.7;}
.cst-why{margin-top:12px;padding:24px 22px;border-left:2px solid var(--gold);background:rgba(196,161,90,.06);}
.cst-why p:last-child{margin:0;color:var(--text);font-family:var(--sans);font-size:1.08rem;line-height:1.65;}
.cst-teach{margin-top:40px;padding-top:28px;border-top:1px solid var(--hair);}
.cst-teach h2{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:1.7rem;}
.cst-kids{margin:0 0 20px;}
.cst-kids p:last-child{margin:0;color:var(--muted);font-family:var(--sans);font-size:16px;line-height:1.7;}
.cst-faqItem{padding:18px 0;border-top:1px solid var(--hair);}
.cst-faqItem h3{margin:0 0 8px;font-family:var(--serif);font-weight:600;font-size:1.25rem;}
.cst-faqItem p{margin:0;color:var(--muted);font-family:var(--sans);font-size:16px;line-height:1.7;}
.cst-holySource{margin:16px auto 0;max-width:32rem;color:var(--ink-soft);font-family:var(--sans);font-size:14px;}
.cst-prayerActions{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:18px;}
.cst-holyCard .cst-shareBtn{border-color:#B8924A;color:#5A3E16;}
.cst-holyCard .cst-shareBtn:hover{background:#C4A15A;color:#17110A;}
.cst-reelFrame{position:relative;width:min(320px,100%);aspect-ratio:9/16;overflow:hidden;border:1px solid var(--hair);background:#16110D;}
.cst-reelFrame iframe,.cst-reelFacade,.cst-reelFacade img{position:absolute;inset:0;width:100%;height:100%;border:0;}
.cst-reelFacade{padding:0;cursor:pointer;background:#16110D;}
.cst-reelFacade img{object-fit:cover;}
.cst-reelPlay{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);padding:10px 16px;border:1px solid var(--gold);background:rgba(16,12,9,.78);color:var(--gold-bright);font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;}
.cst-printables{margin-top:40px;padding-top:28px;border-top:1px solid var(--hair);}
.cst-printables h2{margin:0 0 8px;font-family:var(--serif);font-weight:600;font-size:1.7rem;line-height:1.2;}
.cst-printablesLead{margin:0 0 20px;color:var(--muted);font-family:var(--sans);font-size:15px;line-height:1.55;}
.cst-printableGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:0;padding:0;list-style:none;}
.cst-printableCard{display:flex;flex-direction:column;gap:10px;min-width:0;color:var(--text);text-decoration:none;}
.cst-printableThumb{position:relative;display:block;width:100%;aspect-ratio:3/4;overflow:hidden;border:1px solid rgba(196,161,90,.38);background:#1A140F;
  box-shadow:0 12px 28px rgba(0,0,0,.32);}
.cst-printableThumb img{object-fit:cover;object-position:center;}
.cst-printableCopy{display:flex;flex-direction:column;gap:3px;min-width:0;}
.cst-printableLabel{color:var(--text);font-family:var(--sans);font-size:14px;font-weight:600;line-height:1.35;}
.cst-printableFree{color:var(--faint);font-family:var(--sans);font-size:12.5px;line-height:1.3;}
.cst-printableCard:hover .cst-printableLabel{color:var(--gold-bright);}
.cst-printableCard:hover .cst-printableThumb{border-color:var(--gold-dim);}
.cst-holyCard{margin-top:42px;padding:36px 28px 32px;background:var(--parchment);color:var(--ink);text-align:center;
  border:1px solid #B8924A;box-shadow:inset 0 0 0 6px var(--parchment), inset 0 0 0 7px #B8924A;}
.cst-holyOrnament{margin:0 0 10px;color:#8A6A32;font-size:22px;letter-spacing:.2em;}
.cst-holyKicker{margin:0 0 14px;color:#8A6A32;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;}
.cst-holyPrayer{margin:0 auto;max-width:36rem;font-family:var(--sans);font-style:normal;font-size:1.05rem;line-height:1.65;color:var(--ink);white-space:pre-line;text-align:left;}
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
.cst-sourcesBlock{width:100%;max-width:100%;margin-top:64px;padding-top:32px;border-top:1px solid var(--hair);}
.cst-sourcesBlock h2,.cst-sourceGroup h3{margin:0 0 12px;color:var(--faint);font-family:var(--sans);font-weight:600;letter-spacing:.14em;text-transform:uppercase;}
.cst-sourcesBlock h2{font-size:12px;}
.cst-sourceGroup{margin-top:22px;}
.cst-sourceGroup h3{margin-bottom:8px;font-size:11px;}
.cst-sourceList{display:flex;flex-direction:column;gap:10px;margin:0;padding:0;list-style:none;color:var(--muted);font-family:var(--sans);font-size:15px;line-height:1.55;}
.cst-sourceList li{margin:0;overflow-wrap:anywhere;}
.cst-sourceList a,.cst-sourceRefs a{color:var(--muted);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:rgba(196,161,90,.42);}
.cst-sourceList a:hover,.cst-sourceRefs a:hover{color:var(--gold-bright);text-decoration-color:var(--gold);}
.cst-sourceList a:focus-visible,.cst-sourceRefs a:focus-visible{color:var(--gold-bright);text-decoration-color:var(--gold);outline:2px solid var(--gold);outline-offset:3px;}
.cst-sourceRefs{margin:0;color:var(--muted);font-family:var(--sans);font-size:13.5px;line-height:1.7;}
.cst-sourceDot{color:var(--faint);}
.cst-sourceCredit{margin:16px 0 0;color:var(--faint);font-family:var(--sans);font-size:12px;line-height:1.45;}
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
.cst-back a{color:var(--gold-bright);font-size:14px;font-weight:600;letter-spacing:.01em;text-transform:none;}
.cst-foot{margin-top:auto;padding:40px 20px 48px;border-top:1px solid var(--hair-soft);text-align:center;}
.cst-footLogo{display:block;height:36px;width:auto;margin:0 auto 14px;}
.cst-footLine{margin:0 0 10px;font-family:var(--serif);font-style:italic;font-size:18px;color:var(--muted);}
.cst-footMeta{margin:0;color:var(--faint);font-size:13px;}
.cst-footMeta a{color:var(--muted);}
@media (max-width:900px){
  .cst-grid,.cst-gridThree{grid-template-columns:repeat(2,1fr);}
  .cst-heroSplit,.cst-heroSplitArt{grid-template-columns:1fr;gap:22px;}
  .cst-saintImage{justify-self:start;width:min(320px,100%);}
  .cst-heroCross{opacity:.1;width:min(220px,42vw);}
}
@media (max-width:680px){
  .cst-markText,.cst-markDivider,.cst-barLink{display:none;}
  .cst-markLogo{height:30px;}
  .cst-hero{padding:48px 20px 40px;}
  .cst-heroCross{display:none;}
  .cst-saintImage{width:min(280px,100%);}
  .cst-facts{grid-template-columns:1fr;}
  .cst-fact{border-right:0;border-bottom:1px solid var(--hair);}
  .cst-quickFacts dl{grid-template-columns:1fr;}
  .cst-quickFacts dl div{border-right:0;}
  .cst-grid,.cst-gridThree{grid-template-columns:1fr;}
  .cst-quoteCard,.cst-holyCard{padding-left:18px;padding-right:18px;}
  .cst-printables h2{font-size:1.5rem;}
  .cst-sourcesBlock{margin-top:52px;padding-top:28px;}
  .cst-sourceList{gap:10px;font-size:16px;line-height:1.55;}
  .cst-sourceList a{display:block;padding-block:10px;}
  .cst-sourceList li:not(:has(> a)){padding-block:10px;}
  .cst-sourceRefs a{display:inline-flex;align-items:center;min-height:44px;}
  .cst-sourceRefs{line-height:1.4;}
  .cst-printableGrid{grid-template-columns:1fr;gap:12px;}
  .cst-printableCard{flex-direction:row;align-items:center;gap:14px;min-height:44px;}
  .cst-printableThumb{width:78px;flex:0 0 78px;}
  .cst-printableLabel{font-size:15px;}
}
`;

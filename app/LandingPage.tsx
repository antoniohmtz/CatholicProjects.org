"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import ParishPrepCard from "../components/ParishPrepCard";
import CategoryBanner from "../components/CategoryBanner";
import styles from "./landing.module.css";
import {
  LANDING_COPY,
  SEASON_LABEL,
  observanceLabel,
  type Lang,
} from "./landingCopy";
import { formatLongDate, getWeekInTheChurch, type WeekInTheChurch } from "../lib/liturgicalCalendar";
import { SAINTS, saintPath } from "./catholic-saint-stories/_lib/saints";
import ReachStrip from "./catholic-saint-stories/_components/ReachStrip";
import type { LandingPrintable } from "../lib/landingPrintables";
import { printableCategoryPath, printableDetailPath, printableHubPath } from "../lib/publicPrintables";
import type { ResourceCategory } from "../lib/resources";
import ProtectedWorksheetPreview from "../components/printables/ProtectedWorksheetPreview";

function discoverHref(item: LandingPrintable, lang: Lang) {
  return printableDetailPath(lang, item.category, item.slug);
}

function printablesDirectoryHref(lang: Lang) {
  return printableHubPath(lang);
}

function createAccountHref(lang: Lang) {
  return `/portal/login?tab=create&next=${encodeURIComponent(printableHubPath(lang))}`;
}

function categoryHref(category: ResourceCategory, lang: Lang) {
  return printableCategoryPath(lang, category);
}

const CRUCIFIX = "/brand/catholicprojects-crucifix.png";
const LANG_KEY = "cp-lang";

const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61592672761916" },
  { name: "Instagram", href: "https://www.instagram.com/catholicsaintstories/" },
  { name: "YouTube", href: "https://www.youtube.com/@catholicsaintstories2" },
  { name: "TikTok", href: "https://www.tiktok.com/@catholicsaintstories2" },
];

const FEATURED_SAINTS = [
  "carlo-acutis",
  "joseph",
  "therese-of-lisieux",
] as const;

const CATEGORIES = [
  {
    kind: "prayers" as const,
    category: "prayers" as const,
    title: "catPrayersTitle",
    text: "catPrayersText",
  },
  {
    kind: "mass" as const,
    category: "mass" as const,
    title: "catMassTitle",
    text: "catMassText",
  },
  {
    kind: "sacraments" as const,
    category: "sacraments" as const,
    title: "catSacramentTitle",
    text: "catSacramentText",
  },
  {
    kind: "saints" as const,
    category: "saints" as const,
    title: "catSaintsTitle",
    text: "catSaintsText",
  },
  {
    kind: "advent" as const,
    category: "advent-christmas" as const,
    title: "catAdventTitle",
    text: "catAdventText",
  },
  {
    kind: "lent" as const,
    category: "lent-easter" as const,
    title: "catLentTitle",
    text: "catLentText",
  },
  {
    kind: "year" as const,
    category: "liturgical-year" as const,
    title: "catYearTitle",
    text: "catYearText",
  },
] as const;

function printableTitle(item: LandingPrintable, lang: Lang) {
  return lang === "es" ? item.titleEs : item.titleEn;
}

function printableDescription(item: LandingPrintable, lang: Lang) {
  return lang === "es" ? item.descriptionEs : item.descriptionEn;
}

function printableCategory(item: LandingPrintable, lang: Lang) {
  return lang === "es" ? item.categoryLabelEs : item.categoryLabelEn;
}

function printableType(item: LandingPrintable, lang: Lang) {
  return lang === "es" ? item.resourceTypeLabelEs : item.resourceTypeLabelEn;
}

function printableKindLabel(item: LandingPrintable, lang: Lang) {
  return `${printableType(item, lang)} · ${printableCategory(item, lang)}`;
}

function showcaseSwitchLabel(item: LandingPrintable, lang: Lang) {
  const t = LANDING_COPY[lang];
  if (item.category === "prayers") return t.showcaseCatPrayers;
  if (item.category === "sacraments") return t.showcaseCatSacraments;
  if (item.category === "saints") return t.showcaseCatSaints;
  if (item.category === "mass") return t.showcaseCatMass;
  if (item.category === "advent-christmas") return t.showcaseCatAdvent;
  if (item.category === "lent-easter") return t.showcaseCatLent;
  if (item.category === "liturgical-year") return t.showcaseCatYear;
  return printableCategory(item, lang);
}

function firstUrl(...urls: Array<string | undefined>) {
  return urls.find((url) => Boolean(url)) || "";
}

function printablePreviews(item: LandingPrintable, lang: Lang) {
  if (lang === "es") {
    return {
      color: firstUrl(item.preview_es_color_path, item.preview_en_color_path, item.coverEs, item.coverEn),
      bw: firstUrl(item.preview_es_bw_path, item.preview_en_bw_path),
    };
  }
  return {
    color: firstUrl(item.preview_en_color_path, item.preview_es_color_path, item.coverEn, item.coverEs),
    bw: firstUrl(item.preview_en_bw_path, item.preview_es_bw_path),
  };
}

function PrintableSheet({
  lang,
  title,
  colorSrc,
  bwSrc,
  priority = false,
  size = "card",
}: {
  lang: Lang;
  title: string;
  colorSrc: string;
  bwSrc: string;
  priority?: boolean;
  size?: "hero" | "card" | "feature";
}) {
  const t = LANDING_COPY[lang];
  const canFlip = Boolean(colorSrc && bwSrc && colorSrc !== bwSrc);
  const restSrc = colorSrc || bwSrc;
  const [pinned, setPinned] = useState<"color" | "bw" | null>(null);
  const [hovering, setHovering] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const [colorLandscape, setColorLandscape] = useState(false);
  const [bwLandscape, setBwLandscape] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    setPinned(null);
    setHovering(false);
    setColorLandscape(false);
    setBwLandscape(false);
  }, [lang, colorSrc, bwSrc]);

  const showBw = canFlip && (pinned === "bw" || (pinned === null && hovering && canHover));
  const active = showBw ? "bw" : "color";
  const landscape = showBw ? bwLandscape : colorLandscape;
  const colorAlt = title;
  const bwAlt = `${title} · ${t.previewBw}`;

  return (
    <div className={`${styles.sheetBlock} ${styles[`sheetBlock_${size}`] ?? ""}`}>
      <div
        className={`${styles.sheetFrame} ${showBw ? styles.sheetFrameBw : ""} ${landscape ? styles.sheetFrameLandscape : ""}`}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {restSrc ? (
          <ProtectedWorksheetPreview lang={lang}>
            {colorSrc ? (
              <Image
                src={colorSrc}
                alt={showBw ? "" : colorAlt}
                fill
                sizes={size === "hero" ? "(max-width: 980px) 80vw, 340px" : "(max-width: 767px) 90vw, 420px"}
                draggable={false}
                className={`${styles.sheetLayer} ${styles.sheetProtected} ${colorLandscape ? styles.sheetLayerLandscape : ""} ${showBw ? styles.sheetLayerHidden : styles.sheetLayerVisible}`}
                priority={priority}
                onLoad={(event) => {
                  const image = event.currentTarget;
                  setColorLandscape(image.naturalWidth > image.naturalHeight * 1.05);
                }}
              />
            ) : null}
            {bwSrc ? (
              <Image
                src={bwSrc}
                alt={showBw ? bwAlt : ""}
                fill
                sizes={size === "hero" ? "(max-width: 980px) 80vw, 340px" : "(max-width: 767px) 90vw, 420px"}
                draggable={false}
                className={`${styles.sheetLayer} ${styles.sheetProtected} ${bwLandscape ? styles.sheetLayerLandscape : ""} ${showBw ? styles.sheetLayerVisible : styles.sheetLayerHidden}`}
                priority={priority}
                onLoad={(event) => {
                  const image = event.currentTarget;
                  setBwLandscape(image.naturalWidth > image.naturalHeight * 1.05);
                }}
              />
            ) : null}
          </ProtectedWorksheetPreview>
        ) : (
          <span className={styles.previewFallback}>{title}</span>
        )}
      </div>
      {canFlip ? (
        <div className={styles.previewToggle} role="group" aria-label={t.previewToggle}>
          <button
            type="button"
            className={active === "color" ? styles.previewPillOn : styles.previewPill}
            aria-pressed={active === "color"}
            onClick={() => setPinned("color")}
          >
            {t.previewColor}
          </button>
          <button
            type="button"
            className={active === "bw" ? styles.previewPillOn : styles.previewPill}
            aria-pressed={active === "bw"}
            onClick={() => setPinned("bw")}
          >
            {t.previewBw}
          </button>
        </div>
      ) : null}
      {canFlip ? <p className={styles.previewTrust}>{t.libraryIncludes}</p> : null}
    </div>
  );
}

function PrintablePreview({
  lang,
  printable,
}: {
  lang: Lang;
  printable: LandingPrintable | null;
}) {
  const t = LANDING_COPY[lang];
  const title = printable ? printableTitle(printable, lang) : t.libraryPreviewSoon;
  const previews = printable ? printablePreviews(printable, lang) : { color: "", bw: "" };

  return (
    <PrintableSheet
      lang={lang}
      title={title}
      colorSrc={previews.color}
      bwSrc={previews.bw}
      priority
      size="hero"
    />
  );
}

function peekPreviewSrc(item: LandingPrintable, lang: Lang) {
  const previews = printablePreviews(item, lang);
  return previews.color || previews.bw;
}

function PeekSheet({
  className,
  src,
  title,
  label,
  onSelect,
}: {
  className: string;
  src: string;
  title: string;
  label: string;
  onSelect: () => void;
}) {
  const [landscape, setLandscape] = useState(false);

  useEffect(() => {
    setLandscape(false);
  }, [src]);

  return (
    <button type="button" className={className} onClick={onSelect} aria-label={label}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="(max-width: 980px) 62vw, 260px"
          draggable={false}
          className={`${styles.paperPeekImage} ${landscape ? styles.paperPeekImageLandscape : ""}`}
          onLoad={(event) => {
            const image = event.currentTarget;
            setLandscape(image.naturalWidth > image.naturalHeight * 1.05);
          }}
        />
      ) : (
        <span className={styles.previewFallback}>{title}</span>
      )}
    </button>
  );
}

function HeroPrintableStack({
  lang,
  printables,
  activeIndex,
  onSelect,
}: {
  lang: Lang;
  printables: LandingPrintable[];
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const t = LANDING_COPY[lang];
  const sheets = printables.slice(0, 3);
  const count = sheets.length;
  const featured = sheets[activeIndex] ?? sheets[0] ?? null;

  if (count <= 1) {
    return (
      <div className={styles.paperStack}>
        <div className={styles.letterSheet}>
          <PrintablePreview lang={lang} printable={featured} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.paperStack} data-count={count}>
      {sheets.map((item, index) => {
        const offset = (index - activeIndex + count) % count;
        if (offset === 0) {
          return (
            <div className={styles.letterSheet} key={item.slug}>
              <PrintablePreview lang={lang} printable={item} />
            </div>
          );
        }

        const peekClass = offset === 1 ? styles.paperMid : styles.paperBack;
        const src = peekPreviewSrc(item, lang);
        const title = printableTitle(item, lang);

        return (
          <PeekSheet
            key={item.slug}
            className={peekClass}
            src={src}
            title={title}
            label={`${t.showcaseSwitch}: ${title}`}
            onSelect={() => onSelect(index)}
          />
        );
      })}
      <div className={styles.showcaseSwitch} role="tablist" aria-label={t.showcaseSheets}>
        {sheets.map((item, index) => {
          const selected = index === activeIndex;
          return (
            <button
              type="button"
              key={`switch-${item.slug}`}
              role="tab"
              aria-selected={selected}
              aria-label={`${showcaseSwitchLabel(item, lang)}: ${printableTitle(item, lang)}`}
              className={selected ? styles.showcaseSwitchOn : styles.showcaseSwitchBtn}
              onClick={() => onSelect(index)}
            >
              {showcaseSwitchLabel(item, lang)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function dateBadge(isoDate: string, lang: Lang) {
  const date = new Date(`${isoDate}T12:00:00`);
  const month = date.toLocaleString(lang === "es" ? "es-US" : "en-US", { month: "short" }).replace(".", "").toUpperCase();
  return `${month} ${date.getDate()}`;
}

function colorName(lang: Lang, color: WeekInTheChurch["seasonColor"] | WeekInTheChurch["todayColor"]) {
  const t = LANDING_COPY[lang];
  if (color === "purple") return t.colorPurple;
  if (color === "green") return t.colorGreen;
  if (color === "red") return t.colorRed;
  if (color === "rose") return t.colorRose;
  if (color === "gold") return t.colorGold;
  return t.colorWhite;
}

export default function LandingPage({
  printables,
}: {
  printables: LandingPrintable[];
}) {
  const [lang, setLang] = useState<Lang>("en");
  const [week, setWeek] = useState<WeekInTheChurch | null>(null);
  const [activeSheet, setActiveSheet] = useState(0);
  const t = LANDING_COPY[lang];
  const featuredSaints = FEATURED_SAINTS.map((slug) => SAINTS.find((saint) => saint.slug === slug)).filter(Boolean);
  const showcasePrintables = printables.slice(0, 3);
  const featuredPrintable = showcasePrintables[activeSheet] ?? showcasePrintables[0] ?? null;
  const featuredTitle = featuredPrintable ? printableTitle(featuredPrintable, lang) : t.showcaseKicker;
  const featuredKind = featuredPrintable ? printableKindLabel(featuredPrintable, lang) : "";
  const featuredHref = featuredPrintable ? discoverHref(featuredPrintable, lang) : printablesDirectoryHref(lang);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("lang");
    const stored = window.localStorage.getItem(LANG_KEY);
    if (query === "es" || query === "en") {
      setLang(query);
      window.localStorage.setItem(LANG_KEY, query);
      window.dispatchEvent(new CustomEvent("cp-lang", { detail: query }));
    } else if (stored === "es" || stored === "en") setLang(stored);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail;
      if (next === "es" || next === "en") setLang(next);
    };
    window.addEventListener("cp-lang", onLang);
    return () => window.removeEventListener("cp-lang", onLang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    setWeek(getWeekInTheChurch(new Date()));
  }, []);

  useEffect(() => {
    if (activeSheet >= showcasePrintables.length) setActiveSheet(0);
  }, [activeSheet, showcasePrintables.length]);

  const colorClass = useMemo(() => {
    const color = !week || week.seasonColor === "white" ? "gold" : week.seasonColor;
    return styles[`color_${color}`] ?? styles.color_gold;
  }, [week]);

  return (
    <div className={styles.page}>
      <SiteNav variant="site" />

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.kicker}>{t.heroKicker}</p>
              <h1>
                <span>{t.heroTitle}</span>
                <span className={styles.heroAccent}>{t.heroTitleLine}</span>
              </h1>
              <p className={styles.lede}>{t.heroLede}</p>
              <div className={styles.heroActions}>
                <Link href={printablesDirectoryHref(lang)} className={styles.heroPrimary}>{t.browsePrintables}</Link>
                <Link href={createAccountHref(lang)} className={styles.heroSecondary}>{t.createAccount}</Link>
              </div>
              <p className={styles.heroTrust}>{t.heroTrust}</p>
            </div>

            <aside className={styles.showcase} aria-label={featuredTitle}>
              <p className={styles.showcaseKicker}>{t.showcaseKicker}</p>
              <div className={styles.paperMat}>
                <HeroPrintableStack
                  lang={lang}
                  printables={showcasePrintables}
                  activeIndex={Math.min(activeSheet, Math.max(showcasePrintables.length - 1, 0))}
                  onSelect={setActiveSheet}
                />
              </div>
              {featuredKind ? <p className={styles.showcaseMeta}>{featuredKind}</p> : null}
              <p className={styles.showcaseTitle}>
                {featuredPrintable ? <Link href={featuredHref}>{featuredTitle}</Link> : featuredTitle}
              </p>
              <Link href={featuredPrintable ? featuredHref : printablesDirectoryHref(lang)} className={styles.showcaseCta}>
                {featuredPrintable ? t.openPage : t.openPrint}
              </Link>
            </aside>
          </div>
        </section>

        <section className={styles.direction} id="audience" aria-labelledby="audience-title">
          <h2 className={styles.directionKicker} id="audience-title">{t.directionKicker}</h2>
          <div className={styles.directionGrid}>
            <Link href={printablesDirectoryHref(lang)} className={styles.directionCard}>
              <span className={styles.directionBadge} aria-hidden="true">✠</span>
              <strong>{t.dirCatechistTitle}</strong>
              <span>{t.dirCatechistText}</span>
              <em>{t.dirCatechistCta}</em>
            </Link>
            <Link href={t.familyHref} className={styles.directionCard}>
              <span className={styles.directionBadge} aria-hidden="true">✠</span>
              <strong>{t.dirFamilyTitle}</strong>
              <span>{t.dirFamilyText}</span>
              <em>{t.dirFamilyCta}</em>
            </Link>
            <Link href={t.supportHref} className={styles.directionCard}>
              <span className={styles.directionBadge} aria-hidden="true">✠</span>
              <strong>{t.dirSupportTitle}</strong>
              <span>{t.dirSupportText}</span>
              <em>{t.dirSupportCta}</em>
            </Link>
          </div>
        </section>

        <section className={styles.week} id="this-week" aria-labelledby="week-title">
          <div className={`${styles.vestment} ${colorClass}`} aria-hidden="true" />
          <div className={styles.weekInner}>
            <div className={styles.weekHead}>
              <h2 className={styles.eyebrow} id="week-title">{t.weekKicker}</h2>
              {week ? <p className={styles.weekDate}>{formatLongDate(week.isoDate, lang)}</p> : null}
            </div>
            {week ? (
            <div className={styles.weekGrid}>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekSeason}</p>
                  <span className={`${styles.colorBadge} ${colorClass}`}>
                    {week.seasonColor === "white" ? `${t.colorWhite} / ${t.colorGold}` : colorName(lang, week.seasonColor)}
                  </span>
                </div>
                <strong>{SEASON_LABEL[lang][week.season]}</strong>
                {week.todayColor !== week.seasonColor ? (
                  <span className={styles.weekNote}>
                    <i className={`${styles.colorDot} ${styles[`color_${week.todayColor}`] ?? ""}`} aria-hidden="true" />
                    {t.weekToday}: {colorName(lang, week.todayColor)}
                  </span>
                ) : null}
              </article>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekToday}</p>
                  <span className={styles.dateBadge}>{dateBadge(week.today.isoDate, lang)}</span>
                </div>
                <Link href={lang === "es" ? week.today.hrefEs : week.today.hrefEn}>
                  <strong>{observanceLabel(lang, week.today.id)}</strong>
                </Link>
                <span className={styles.weekNote}>{formatLongDate(week.today.isoDate, lang)}</span>
              </article>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekSunday}</p>
                  <span className={styles.dateBadge}>{dateBadge(week.sunday.isoDate, lang)}</span>
                </div>
                <Link href={lang === "es" ? week.sunday.hrefEs : week.sunday.hrefEn}>
                  <strong>{observanceLabel(lang, week.sunday.id)}</strong>
                </Link>
                <span className={styles.weekNote}>{formatLongDate(week.sunday.isoDate, lang)}</span>
              </article>
              <article className={styles.weekCard}>
                <div className={styles.weekCardTop}>
                  <p className={styles.weekLabel}>{t.weekComing}</p>
                </div>
                <ul className={styles.weekFeasts}>
                  {week.upcoming.map((feast) => (
                    <li key={`${feast.id}-${feast.isoDate}`}>
                      <span className={styles.dateBadge}>{dateBadge(feast.isoDate, lang)}</span>
                      <Link href={lang === "es" ? feast.hrefEs : feast.hrefEn}>
                        {observanceLabel(lang, feast.id)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
            ) : null}
          </div>
        </section>

        <section className={styles.categories} id="categories">
          <div className={styles.categoriesInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.categoriesEyebrow}</p>
                <h2>{t.categoriesTitle}</h2>
              </div>
            </div>
            <ul className={styles.categoryGrid}>
              {CATEGORIES.map((item) => (
                <li key={item.kind}>
                  <Link href={categoryHref(item.category, lang)} className={styles.categoryCard}>
                    <CategoryBanner kind={item.kind} lang={lang} />
                    <span className={styles.categoryBody}>
                      <h3>{t[item.title]}</h3>
                      <span>{t[item.text]}</span>
                      <span className={styles.categoryFooter}>
                        <span className={styles.categoryPill}>{t.categoryPill}</span>
                        <em>{t.categoryCta}</em>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.library} id="library">
          <div className={styles.libraryInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.libraryEyebrow}</p>
                <h2>{t.libraryTitle}</h2>
              </div>
              <Link href={printablesDirectoryHref(lang)} className={styles.textLink}>{t.libraryAll}</Link>
            </div>
            {printables.length === 0 ? (
              <p className={styles.libraryEmpty}>{t.libraryEmpty}</p>
            ) : printables.length === 1 ? (
              <article className={styles.libraryFeature}>
                <div className={styles.libraryFeatureArt}>
                  <PrintableSheet
                    lang={lang}
                    title={printableTitle(printables[0], lang)}
                    colorSrc={printablePreviews(printables[0], lang).color}
                    bwSrc={printablePreviews(printables[0], lang).bw}
                    size="feature"
                  />
                </div>
                <div className={styles.libraryFeatureCopy}>
                  <p className={styles.libraryBadge}>{printableKindLabel(printables[0], lang)}</p>
                  <h3>
                    <Link href={discoverHref(printables[0], lang)}>
                      {printableTitle(printables[0], lang)}
                    </Link>
                  </h3>
                  {printableDescription(printables[0], lang) ? (
                    <p>{printableDescription(printables[0], lang)}</p>
                  ) : null}
                  <Link href={discoverHref(printables[0], lang)} className={styles.libraryFeatureCta}>
                    {t.libraryFree}
                  </Link>
                  <p className={styles.libraryMore}>{t.libraryMoreSoon}</p>
                </div>
              </article>
            ) : (
              <ul
                className={`${styles.libraryGrid} ${printables.length === 2 ? styles.libraryGridTwo : ""}`}
                data-count={printables.length}
              >
                {printables.map((item) => {
                  const previews = printablePreviews(item, lang);
                  return (
                    <li key={item.slug}>
                      <article className={styles.libraryCard}>
                        <div className={styles.libraryArt}>
                          <PrintableSheet
                            lang={lang}
                            title={printableTitle(item, lang)}
                            colorSrc={previews.color}
                            bwSrc={previews.bw}
                            size="card"
                          />
                        </div>
                        <p className={styles.libraryBadge}>{printableKindLabel(item, lang)}</p>
                        <h3>
                          <Link href={discoverHref(item, lang)}>{printableTitle(item, lang)}</Link>
                        </h3>
                        {printableDescription(item, lang) ? <span>{printableDescription(item, lang)}</span> : null}
                        <Link href={discoverHref(item, lang)} className={styles.libraryCardCta}>
                          {t.libraryFree} →
                        </Link>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        <section className={styles.stories} id="saint-stories" aria-labelledby="saint-stories-title">
          <div className={styles.storiesInner}>
            <aside className={styles.storiesBrandCard}>
              <p className={styles.storiesBrandTitle}>Catholic Saint Stories</p>
              <p className={styles.storiesBrandSub}>by CatholicProjects.org</p>
            </aside>
            <div className={styles.storiesCopy}>
              <p className={styles.eyebrow}>{t.storiesEyebrow}</p>
              <h2 id="saint-stories-title">{t.storiesTitle}</h2>
              <p>{t.storiesBody}</p>
              <ReachStrip lang={lang} compact />
              <div className={styles.storiesActions}>
                <Link href={t.storiesHref} className={styles.storiesPrimary}>{t.storiesCta}</Link>
                <Link href={t.supportHref} className={styles.storiesSecondary}>{t.storiesSupport}</Link>
              </div>
              <nav className={styles.storiesLinks} aria-label={t.storiesEyebrow}>
                {SOCIAL.map((item, index) => (
                  <span className={styles.storiesLinkItem} key={item.name}>
                    {index > 0 ? <span className={styles.storiesDot} aria-hidden="true">·</span> : null}
                    <a href={item.href} target="_blank" rel="noreferrer">{item.name}</a>
                  </span>
                ))}
              </nav>
            </div>
          </div>
        </section>

        <section className={styles.gallery} id="saints">
          <div className={styles.galleryInner}>
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.eyebrow}>{t.saintsEyebrow}</p>
                <h2>{t.saintsTitle}</h2>
              </div>
              <Link href={t.storiesHref} className={styles.textLink}>{t.saintsAll}</Link>
            </div>
            <ul className={styles.saintGrid}>
              {featuredSaints.map((saint) => {
                if (!saint) return null;
                const copy = saint[lang];
                return (
                  <li key={saint.slug}>
                    <Link href={saintPath(lang, saint.slug)} className={styles.saintCard}>
                      <div className={styles.saintPlate}>
                        <p className={styles.saintFeast}>{t.feastLabel} · {copy.feast}</p>
                        <h3>{copy.name}</h3>
                        <p className={styles.saintTitle}>{copy.title}</p>
                      </div>
                      <p className={styles.saintHook}>{copy.summary}</p>
                      <p className={styles.saintPatron}>{t.patronageLabel}: {copy.patronage}</p>
                      <em>{t.saintRead}</em>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className={styles.mission} id="mission">
          <div className={styles.missionInner}>
            <div className={styles.missionCopy}>
              <Image src={CRUCIFIX} alt="" width={180} height={180} className={styles.missionCrucifix} />
              <p className={styles.eyebrow}>{t.missionEyebrow}</p>
              <blockquote className={styles.pullQuote}>
                <p>“{t.missionQuote}”</p>
                <cite>{t.missionCite}</cite>
              </blockquote>
              <h2>{t.missionTitle}</h2>
              <p>{t.missionBody}</p>
            </div>
            <div className={styles.missionSide}>
              <aside className={styles.patronBox}>
                <h3>{t.patronTitle}</h3>
                <p>{t.patronText}</p>
                <Link href={t.supportHref} className={styles.goldBtn}>{t.patronCta}</Link>
              </aside>
            </div>
          </div>
        </section>

        <ParishPrepCard variant="band" />
      </main>

      <SiteFooter />
    </div>
  );
}

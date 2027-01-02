"use client";

import Image from "next/image";
import Link from "next/link";
import { Cinzel } from "next/font/google";
import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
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
import ReachStrip from "./catholic-saint-stories/_components/ReachStrip";
import type { LandingPrintable } from "../lib/landingPrintables";
import { printableCategoryPath, printableDetailPath, printableHubPath } from "../lib/printablePaths";
import type { ResourceCategory } from "../lib/resources";
import { LIBRARY_NEEDS, type LibraryNeedId } from "../lib/libraryNeeds";
import { firstQuotedSentence } from "../lib/sheetCopy";
import ProtectedWorksheetPreview from "../components/printables/ProtectedWorksheetPreview";
import StudioPreviewFrame from "../components/printables/StudioPreviewFrame";
import { usePreviewOrientation } from "../components/printables/usePreviewOrientation";
import type { PreviewOrientation } from "../lib/previewOrientation";
import type { FeaturedSaintCard } from "../lib/featuredSaintCards";

function discoverHref(item: LandingPrintable, lang: Lang) {
  return printableDetailPath(lang, item.category, item.slug);
}

function printablesDirectoryHref(lang: Lang) {
  return printableHubPath(lang);
}

function createAccountHref(lang: Lang) {
  return `${lang === "es" ? "/es/portal/login" : "/portal/login"}?tab=create&next=${encodeURIComponent(printableHubPath(lang))}`;
}

function categoryHref(category: ResourceCategory, lang: Lang) {
  return printableCategoryPath(lang, category);
}

const cinzel = Cinzel({ subsets: ["latin"], weight: "400", display: "swap" });

const CRUCIFIX = "/brand/catholicprojects-crucifix.png";

const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61592672761916" },
  { name: "Instagram", href: "https://www.instagram.com/catholicsaintstories/" },
  { name: "YouTube", href: "https://www.youtube.com/@catholicsaintstories2" },
  { name: "TikTok", href: "https://www.tiktok.com/@catholicsaintstories2" },
];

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
    kind: "bible" as const,
    category: "bible-stories" as const,
    title: "catBibleTitle",
    text: "catBibleText",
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
  const sentence = firstQuotedSentence(lang === "es" ? item.descriptionEs : item.descriptionEn);
  return sentence;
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
  if (item.category === "bible-stories") return t.showcaseCatBible;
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

function stopCardNavigation(event: { preventDefault: () => void; stopPropagation: () => void }) {
  event.preventDefault();
  event.stopPropagation();
}

function PrintableSheet({
  lang,
  title,
  colorSrc,
  bwSrc,
  priority = false,
  size = "card",
  href,
  stretch = false,
  initialOrientation = "pending",
}: {
  lang: Lang;
  title: string;
  colorSrc: string;
  bwSrc: string;
  priority?: boolean;
  size?: "hero" | "card" | "feature";
  href?: string;
  stretch?: boolean;
  initialOrientation?: PreviewOrientation;
}) {
  const t = LANDING_COPY[lang];
  const canFlip = Boolean(colorSrc && bwSrc && colorSrc !== bwSrc);
  const restSrc = colorSrc || bwSrc;
  const [pinned, setPinned] = useState<"color" | "bw" | null>(null);
  const [hovering, setHovering] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const colorOrient = usePreviewOrientation(`${colorSrc}-${lang}`, priority ? initialOrientation : "pending");
  const bwOrient = usePreviewOrientation(`${bwSrc}-${lang}`);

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
  }, [lang, colorSrc, bwSrc]);

  const showBw = canFlip && (pinned === "bw" || (pinned === null && hovering && canHover));
  const active = showBw ? "bw" : "color";
  const orientation = showBw
    ? bwOrient.orientation !== "pending"
      ? bwOrient.orientation
      : colorOrient.orientation
    : colorOrient.orientation !== "pending"
      ? colorOrient.orientation
      : bwOrient.orientation;
  const colorAlt = title;
  const bwAlt = `${title} · ${t.previewBw}`;
  const frame = (
    <StudioPreviewFrame
      orientation={orientation}
      variant={size === "hero" ? "hero" : "card"}
      className={styles.studioSheet}
    >
      <div
        className={styles.studioFill}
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
                sizes={size === "hero" ? "(max-width: 980px) 86vw, 400px" : "(max-width: 767px) 90vw, 420px"}
                quality={85}
                draggable={false}
                className={`${styles.sheetLayer} ${styles.sheetProtected} ${showBw ? styles.sheetLayerHidden : styles.sheetLayerVisible}`}
                priority={priority}
                fetchPriority={priority ? "high" : "auto"}
                loading={priority ? "eager" : "lazy"}
                ref={colorOrient.setImageNode}
                onLoad={colorOrient.onLoad}
              />
            ) : null}
            {bwSrc ? (
              <Image
                src={bwSrc}
                alt={showBw ? bwAlt : ""}
                fill
                sizes={size === "hero" ? "(max-width: 980px) 86vw, 400px" : "(max-width: 767px) 90vw, 420px"}
                quality={85}
                draggable={false}
                className={`${styles.sheetLayer} ${styles.sheetProtected} ${showBw ? styles.sheetLayerVisible : styles.sheetLayerHidden}`}
                loading="lazy"
                ref={bwOrient.setImageNode}
                onLoad={bwOrient.onLoad}
              />
            ) : null}
          </ProtectedWorksheetPreview>
        ) : (
          <span className={styles.previewFallback}>{title}</span>
        )}
      </div>
    </StudioPreviewFrame>
  );

  return (
    <div className={`${styles.sheetBlock} ${styles[`sheetBlock_${size}`] ?? ""}`}>
      {href ? (
        <Link
          href={href}
          className={stretch ? styles.sheetHitStretch : styles.sheetHit}
          aria-label={title}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {frame}
        </Link>
      ) : (
        frame
      )}
      {canFlip ? (
        <div className={styles.previewToggle} role="group" aria-label={t.previewToggle}>
          <button
            type="button"
            className={active === "color" ? styles.previewPillOn : styles.previewPill}
            aria-pressed={active === "color"}
            onClick={(event) => {
              stopCardNavigation(event);
              setPinned("color");
            }}
          >
            {t.previewColor}
          </button>
          <button
            type="button"
            className={active === "bw" ? styles.previewPillOn : styles.previewPill}
            aria-pressed={active === "bw"}
            onClick={(event) => {
              stopCardNavigation(event);
              setPinned("bw");
            }}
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
  href,
  initialOrientation = "pending",
}: {
  lang: Lang;
  printable: LandingPrintable | null;
  href?: string;
  initialOrientation?: PreviewOrientation;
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
      href={href}
      initialOrientation={initialOrientation}
    />
  );
}

function HeroPrintableStack({
  lang,
  printables,
  activeIndex,
  onSelect,
  initialOrientation = "pending",
}: {
  lang: Lang;
  printables: LandingPrintable[];
  activeIndex: number;
  onSelect: (index: number) => void;
  initialOrientation?: PreviewOrientation;
}) {
  const t = LANDING_COPY[lang];
  const sheets = printables;
  const count = sheets.length;
  const featured = sheets[activeIndex] ?? sheets[0] ?? null;
  const categoryPills = sheets.reduce<Array<{ category: LandingPrintable["category"]; index: number; item: LandingPrintable }>>(
    (pills, item, index) => {
      if (pills.some((pill) => pill.category === item.category)) return pills;
      pills.push({ category: item.category, index, item });
      return pills;
    },
    [],
  ).sort((a, b) => {
    const order = ["saints", "prayers", "sacraments", "mass", "bible-stories", "advent-christmas", "lent-easter", "liturgical-year"];
    return order.indexOf(a.category) - order.indexOf(b.category);
  });
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const showNav = count > 1;

  const goTo = useCallback(
    (index: number) => {
      if (!count) return;
      onSelect((index + count) % count);
    },
    [count, onSelect],
  );

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !showNav) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true;
    if (dx < 0) goTo(activeIndex + 1);
    else goTo(activeIndex - 1);
  };

  const featuredHref = featured ? discoverHref(featured, lang) : undefined;

  return (
    <div className={styles.paperStack} data-count={count}>
      <div
        className={styles.heroStage}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {showNav ? (
          <button
            type="button"
            className={`${styles.heroNav} ${styles.heroNavPrev}`}
            onClick={() => goTo(activeIndex - 1)}
            aria-label={t.showcasePrev}
          >
            <span aria-hidden="true">‹</span>
          </button>
        ) : null}
        <div
          className={styles.letterSheet}
          onClickCapture={(event) => {
            if (!swiped.current) return;
            event.preventDefault();
            event.stopPropagation();
            swiped.current = false;
          }}
        >
          <PrintablePreview
            lang={lang}
            printable={featured}
            href={featuredHref}
            initialOrientation={activeIndex === 0 ? initialOrientation : "pending"}
          />
        </div>
        {showNav ? (
          <button
            type="button"
            className={`${styles.heroNav} ${styles.heroNavNext}`}
            onClick={() => goTo(activeIndex + 1)}
            aria-label={t.showcaseNext}
          >
            <span aria-hidden="true">›</span>
          </button>
        ) : null}
      </div>
      {categoryPills.length > 1 ? (
        <div className={styles.showcaseSwitch} role="tablist" aria-label={t.showcaseSheets}>
          {categoryPills.map((pill) => {
            const selected = featured?.category === pill.category;
            const labelItem = selected && featured ? featured : pill.item;
            return (
              <button
                type="button"
                key={`switch-${pill.category}`}
                role="tab"
                aria-selected={selected}
                aria-label={`${showcaseSwitchLabel(labelItem, lang)}: ${printableTitle(labelItem, lang)}`}
                className={selected ? styles.showcaseSwitchOn : styles.showcaseSwitchBtn}
                onClick={() => onSelect(pill.index)}
              >
                {showcaseSwitchLabel(pill.item, lang)}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

const SAINT_STORIES_CARD_CSS = `
.cssCard {
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 472px;
  aspect-ratio: 4 / 5;
  margin-inline: auto;
  background:
    radial-gradient(48% 58% at 50% -6%, rgba(214, 180, 108, 0.36) 0%, rgba(190, 150, 82, 0.2) 32%, rgba(150, 112, 56, 0.07) 66%, transparent 100%),
    radial-gradient(95% 78% at 50% 0%, rgba(120, 88, 44, 0.16), transparent 100%),
    #070605;
  text-align: center;
  text-decoration: none;
}

.cssCard_frame {
  position: absolute;
  inset: 16px;
  z-index: -1;
  border: 1px solid rgba(201, 164, 92, 0.38);
  transition: border-color 220ms ease;
}

.cssCard_name {
  display: grid;
  justify-items: center;
  gap: 1.6cqw;
  text-transform: uppercase;
}

.cssCard_catholic {
  padding-left: 0.5em;
  font-size: 4.1cqw;
  line-height: 1.1;
  letter-spacing: 0.5em;
  color: #f7f1e4;
}

.cssCard_stories {
  padding-left: 0.08em;
  font-size: 8.6cqw;
  line-height: 1.1;
  letter-spacing: 0.08em;
  white-space: nowrap;
  color: #ecd6a0;
  background: linear-gradient(180deg, #fffaf0 12%, #f3e1b6 52%, #d3ad61 92%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cssCard_handle {
  margin-top: 9cqw;
  font-size: max(13px, 3cqw);
  font-weight: 500;
  letter-spacing: 0.06em;
  color: #c9a45c;
  transition: color 220ms ease;
}

.cssCard:hover .cssCard_frame {
  border-color: rgba(236, 214, 160, 0.8);
}

.cssCard:hover .cssCard_handle {
  color: #f3e1b6;
}

.cssCard:focus-visible {
  outline: 2px solid #c9a45c;
  outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .cssCard_frame,
  .cssCard_handle { transition: none; }
}

@media (min-width: 981px) {
  .cssSection.cssSection {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 56px;
    align-items: stretch;
  }

  .cssSection_media.cssSection_media {
    align-self: stretch;
    width: 100%;
    max-width: none;
  }

  .cssSection_copy.cssSection_copy,
  .cssSection_copy.cssSection_copy > p {
    max-width: none;
  }

  .cssSection .cssCard {
    height: 100%;
    max-width: none;
    aspect-ratio: auto;
  }
}
`;

function SaintStoriesCard({ lang }: { lang: Lang }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SAINT_STORIES_CARD_CSS }} />
      <a
        href="https://www.instagram.com/catholicsaintstories/"
        target="_blank"
        rel="noreferrer"
        className="cssCard"
        aria-label={
          lang === "es"
            ? "Catholic Saint Stories en Instagram, se abre en una pestaña nueva"
            : "Catholic Saint Stories on Instagram, opens in a new tab"
        }
        data-track="cta:Saint Stories Card"
      >
        <span className="cssCard_frame" aria-hidden="true" />
        <span className={`cssCard_name ${cinzel.className}`}>
          <span className="cssCard_catholic">Catholic</span>
          <span className="cssCard_stories">Saint Stories</span>
        </span>
        <span className="cssCard_handle">@catholicsaintstories</span>
      </a>
    </>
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

const GOLD_ICON_CSS = `
.cssIcon {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 13 / 8;
}

.cssIcon svg {
  display: block;
  width: 34%;
  height: auto;
}

.cssIcon_bible { background: #1c3f47; }
.cssIcon_request { background: #3d3820; }
`;

function GoldCardIcon({ kind }: { kind: "bible" | "request" }) {
  const gold = `cssIcon_gold_${kind}`;
  const dark = `cssIcon_dark_${kind}`;
  return (
    <span className={`cssIcon cssIcon_${kind}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E8D3A0" />
            <stop offset=".45" stopColor="#BD9A5C" />
            <stop offset="1" stopColor="#8C6C3A" />
          </linearGradient>
          <linearGradient id={dark} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9A7840" />
            <stop offset="1" stopColor="#64491F" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="96" stroke={`url(#${gold})`} strokeWidth="5" />
        <circle cx="100" cy="100" r="96" stroke="#7C5722" strokeWidth=".8" />
        {kind === "bible" ? (
          <>
            <g stroke={`url(#${gold})`} strokeWidth="1.8">
              <path d="M75 33l-9-6M70 47H58M75 60l-9 6M125 33l9-6M130 47h12M125 60l9 6" />
            </g>
            <path d="M96 25h8v15h14v8h-14v29h-8V48H82v-8h14z" fill={`url(#${gold})`} stroke="#7C5722" strokeWidth=".8" />
            <path d="M34 99l66 17 66-17v50l-66 17-66-17z" fill={`url(#${dark})`} />
            <path d="M100 113C84 99 60 92 40 93v48c20-1 44 6 60 19z" fill={`url(#${gold})`} />
            <path d="M100 113c16-14 40-21 60-20v48c-20-1-44 6-60 19z" fill={`url(#${gold})`} />
            <g stroke="#6E4A1C" strokeWidth="1.5" opacity=".85">
              <path d="M49 103c15 1 29 6 42 14M49 111c15 1 29 6 42 14M49 119c15 1 29 6 42 14M49 127c15 1 29 6 42 14" />
              <path d="M151 103c-15 1-29 6-42 14M151 111c-15 1-29 6-42 14M151 119c-15 1-29 6-42 14M151 127c-15 1-29 6-42 14" />
            </g>
            <path d="M100 113v47" stroke="#6E4A1C" strokeWidth="2" />
            <path d="M112 151l9-4v29l-5-5-4 8z" fill={`url(#${gold})`} stroke="#6E4A1C" strokeWidth=".9" />
          </>
        ) : (
          <>
            <path d="M58 52h62l18 18v82H58z" fill={`url(#${gold})`} stroke="#6E4A1C" strokeWidth="1" />
            <path d="M120 52v18h18z" fill={`url(#${dark})`} />
            <path d="M70 76h38M70 89h54M70 102h44M70 115h30" stroke="#6E4A1C" strokeWidth="2" opacity=".85" />
            <path d="M93 142c14-37 34-68 68-93-3 40-21 70-55 88z" fill={`url(#${gold})`} stroke="#5E3F18" strokeWidth="1.6" />
            <path d="M84 154c16-34 38-64 68-93" stroke="#5E3F18" strokeWidth="2" />
            <path d="M112 124l5-18M122 111l5-19M133 97l5-19M118 127l17-4M128 115l16-5M138 101l13-5" stroke="#6E4A1C" strokeWidth="1.2" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function LandingPage({
  printables,
  carouselPrintables,
  lang,
  populatedCategories,
  availableNeeds,
  featuredSaints,
  heroOrientation = "pending",
}: {
  printables: LandingPrintable[];
  carouselPrintables?: LandingPrintable[];
  lang: Lang;
  populatedCategories: ResourceCategory[];
  availableNeeds: LibraryNeedId[];
  featuredSaints: FeaturedSaintCard[];
  heroOrientation?: PreviewOrientation;
}) {
  const [week, setWeek] = useState<WeekInTheChurch | null>(null);
  const [activeSheet, setActiveSheet] = useState(0);
  const t = LANDING_COPY[lang];
  const showcasePrintables =
    carouselPrintables && carouselPrintables.length > 0 ? carouselPrintables : printables.slice(0, 3);
  const familyHref = lang === "es" ? "/es#library" : "/#library";
  const featuredPrintable = showcasePrintables[activeSheet] ?? showcasePrintables[0] ?? null;
  const featuredTitle = featuredPrintable ? printableTitle(featuredPrintable, lang) : t.showcaseKicker;
  const featuredKind = featuredPrintable ? printableKindLabel(featuredPrintable, lang) : "";
  const featuredHref = featuredPrintable ? discoverHref(featuredPrintable, lang) : printablesDirectoryHref(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    setWeek(getWeekInTheChurch(new Date()));
  }, []);

  useEffect(() => {
    if (activeSheet >= showcasePrintables.length) setActiveSheet(0);
  }, [activeSheet, showcasePrintables.length]);

  /* Categories people can open today come first. "Coming soon" stays last. */
  const orderedCategories = [
    ...CATEGORIES.filter((item) => populatedCategories.includes(item.category)),
    ...CATEGORIES.filter((item) => !populatedCategories.includes(item.category)),
  ];

  const colorClass = useMemo(() => {
    const color = !week || week.seasonColor === "white" ? "gold" : week.seasonColor;
    return styles[`color_${color}`] ?? styles.color_gold;
  }, [week]);

  return (
    <div className={styles.page}>
      <style dangerouslySetInnerHTML={{ __html: GOLD_ICON_CSS }} />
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
                <Link href={printablesDirectoryHref(lang)} className={styles.heroPrimary} data-track="cta:Browse Free Library">{t.browsePrintables}</Link>
                <Link href={createAccountHref(lang)} className={styles.heroSecondary} data-track="cta:Create Free Account">{t.createAccount}</Link>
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
                  initialOrientation={heroOrientation}
                />
              </div>
              {featuredKind ? (
                <p className={styles.showcaseMeta}>
                  {featuredPrintable?.slug === "jonah-cootie-catcher-wks" ? `${lang === "es" ? "Nuevo" : "New"} · ${featuredKind}` : featuredKind}
                </p>
              ) : null}
              <p className={styles.showcaseTitle}>
                {featuredPrintable ? <Link href={featuredHref}>{featuredTitle}</Link> : featuredTitle}
              </p>
              <Link
                href={featuredPrintable ? featuredHref : printablesDirectoryHref(lang)}
                className={styles.showcaseCta}
                data-track={featuredPrintable ? `sheet:${featuredPrintable.slug}` : "cta:Browse Free Library"}
              >
                {featuredPrintable ? t.openPage : t.openPrint}
              </Link>
            </aside>
          </div>
        </section>

        <section className={styles.antonio} aria-labelledby="antonio-title">
          <div className={styles.antonioInner}>
            <h2 id="antonio-title">{t.antonioTitle}</h2>
            <p>{t.antonioBody}</p>
          </div>
        </section>

        {availableNeeds.length ? (
          <section className={styles.needToday} aria-labelledby="need-today-title">
            <div className={styles.needTodayInner}>
              <h2 id="need-today-title">{t.needTitle}</h2>
              <ul className={styles.needTodayList}>
                {LIBRARY_NEEDS.filter((need) => availableNeeds.includes(need.id)).map((need) => (
                  <li key={need.id}>
                    <Link href={`${printableHubPath(lang)}?need=${need.id}`} data-track={`need:${need.en}`}>{lang === "es" ? need.es : need.en}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className={styles.direction} id="audience" aria-labelledby="audience-title">
          <h2 className={styles.directionKicker} id="audience-title">{t.directionKicker}</h2>
          <div className={styles.directionGrid}>
            <Link href={printablesDirectoryHref(lang)} className={styles.directionCard}>
              <span className={styles.directionBadge} aria-hidden="true">✠</span>
              <strong>{t.dirCatechistTitle}</strong>
              <span>{t.dirCatechistText}</span>
              <em>{t.dirCatechistCta}</em>
            </Link>
            <Link href={familyHref} className={styles.directionCard}>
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
                <h2>{t.categoriesTitle}</h2>
              </div>
            </div>
            <ul className={styles.categoryGrid}>
              {orderedCategories.map((item) => {
                const populated = populatedCategories.includes(item.category);
                return (
                <li key={item.kind}>
                  <Link href={categoryHref(item.category, lang)} className={styles.categoryCard}>
                    {item.kind === "bible" ? <GoldCardIcon kind="bible" /> : <CategoryBanner kind={item.kind} lang={lang} />}
                    <span className={styles.categoryBody}>
                      <h3>{t[item.title]}</h3>
                      <span>{t[item.text]}</span>
                      <span className={styles.categoryFooter}>
                        <span className={styles.categoryPill}>{populated ? t.categoryPill : t.categorySoon}</span>
                        {populated ? <em>{t.categoryCta}</em> : null}
                      </span>
                    </span>
                  </Link>
                </li>
                );
              })}
              <li>
                <Link href={`${printablesDirectoryHref(lang)}#ask`} className={styles.categoryCard} data-track="cta:Request a Worksheet">
                  <GoldCardIcon kind="request" />
                  <span className={styles.categoryBody}>
                    <h3>{lang === "es" ? "¿Necesitas algo más?" : "Need something else?"}</h3>
                    <span>{lang === "es" ? "Dinos qué necesitas para tu clase o tu familia." : "Tell us what you need for your class or your family."}</span>
                    <span className={styles.categoryFooter}>
                      <span className={styles.categoryPill}>{lang === "es" ? "Gratis" : "Free"}</span>
                      <em>{lang === "es" ? "Pide una hoja →" : "Request a worksheet →"}</em>
                    </span>
                  </span>
                </Link>
              </li>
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
              <article className={`${styles.libraryFeature} ${styles.libraryFeatureInteractive}`}>
                <div className={styles.libraryFeatureArt}>
                  <PrintableSheet
                    lang={lang}
                    title={printableTitle(printables[0], lang)}
                    colorSrc={printablePreviews(printables[0], lang).color}
                    bwSrc={printablePreviews(printables[0], lang).bw}
                    size="feature"
                    href={discoverHref(printables[0], lang)}
                    stretch
                  />
                </div>
                <div className={styles.libraryFeatureCopy}>
                  <p className={styles.libraryBadge}>{printableKindLabel(printables[0], lang)}</p>
                  <h3>{printableTitle(printables[0], lang)}</h3>
                  {printableDescription(printables[0], lang) ? (
                    <p>{printableDescription(printables[0], lang)}</p>
                  ) : null}
                  <span className={styles.libraryFeatureCta}>
                    {t.libraryFree}
                  </span>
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
                      <article className={`${styles.libraryCard} ${styles.libraryCardInteractive}`}>
                        <div className={styles.libraryArt}>
                          <PrintableSheet
                            lang={lang}
                            title={printableTitle(item, lang)}
                            colorSrc={previews.color}
                            bwSrc={previews.bw}
                            size="card"
                            href={discoverHref(item, lang)}
                            stretch
                          />
                        </div>
                        <p className={styles.libraryBadge}>{printableKindLabel(item, lang)}</p>
                        <h3>{printableTitle(item, lang)}</h3>
                        {printableDescription(item, lang) ? <span>{printableDescription(item, lang)}</span> : null}
                        <span className={styles.libraryCardCta}>
                          {t.libraryFree} →
                        </span>
                      </article>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>

        <section className={styles.stories} id="saint-stories" aria-labelledby="saint-stories-title">
          <div className={`${styles.storiesInner} cssSection`}>
            <div className={`${styles.storiesMediaCol} cssSection_media`}>
              <SaintStoriesCard lang={lang} />
            </div>
            <div className={`${styles.storiesCopy} cssSection_copy`}>
              <p className={styles.eyebrow}>{t.storiesEyebrow}</p>
              <h2 id="saint-stories-title">{t.storiesTitle}</h2>
              {t.storiesBody.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className={styles.storiesPull}>{t.storiesPull}</p>
              <p className={styles.storiesClose}>{t.storiesClose}</p>
              <ReachStrip lang={lang} compact />
              <div className={styles.storiesActions}>
                <Link href={t.supportHref} className={styles.storiesPrimary}>{t.storiesCta}</Link>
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
              <div className={styles.sectionLinks}>
                <Link href={t.saintsHref} className={styles.textLink}>{t.saintsAll}</Link>
                <Link href={t.saintsCalendarHref} className={styles.textLink}>{t.saintsCalendar}</Link>
              </div>
            </div>
            <ul className={styles.saintGrid}>
              {featuredSaints.map((saint) => (
                  <li key={saint.slug}>
                    <article className={styles.saintCard}>
                      <Link href={saint.href} className={styles.saintCardMain}>
                        <div className={styles.saintPlate}>
                          <p className={styles.saintFeast}>{saint.feastLabel}</p>
                          <h3>{saint.name}</h3>
                          <p className={styles.saintTitle}>{saint.title}</p>
                        </div>
                        <p className={styles.saintHook}>{saint.summary}</p>
                        <p className={styles.saintPatron}>{t.patronageLabel}: {saint.patronage}</p>
                        <em>{t.saintRead}</em>
                      </Link>
                      {saint.printables.length ? (
                        <p className={styles.saintPrintables}>
                          {saint.printables.map((item) => (
                            <Link key={item.href} href={item.href}>
                              {item.label}
                            </Link>
                          ))}
                        </p>
                      ) : null}
                    </article>
                  </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.mission} id="mission">
          <div className={styles.missionInner}>
            <div className={styles.missionCopy}>
              <Image src={CRUCIFIX} alt="" width={180} height={180} className={styles.missionCrucifix} />
              <p className={styles.eyebrow}>{t.missionEyebrow}</p>
              <blockquote className={styles.pullQuote}>
                <p>{lang === "es" ? t.missionQuote : `“${t.missionQuote}”`}</p>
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

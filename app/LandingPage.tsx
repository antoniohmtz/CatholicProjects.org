"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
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
import {
  isLandingFeaturedWorksheet,
  landingFeaturedWorksheetCopy,
} from "../lib/landingFeaturedWorksheet";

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

function printableSheetSizes(size: "hero" | "card" | "feature" | "lead") {
  if (size === "hero") return "(max-width: 980px) 86vw, 400px";
  if (size === "lead") return "(max-width: 767px) 92vw, (max-width: 980px) 86vw, 720px";
  if (size === "feature") return "(max-width: 767px) 90vw, 380px";
  return "(max-width: 767px) 90vw, 420px";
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
  size?: "hero" | "card" | "feature" | "lead";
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
                sizes={printableSheetSizes(size)}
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
                sizes={printableSheetSizes(size)}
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
      {canFlip && size !== "lead" ? <p className={styles.previewTrust}>{t.libraryIncludes}</p> : null}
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
  );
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

const STORIES_REEL_POSTER = "/media/saint-stories/st-tarcisius-poster.jpg";
const STORIES_REEL_WEBM = "/media/saint-stories/st-tarcisius-loop.webm";
const STORIES_REEL_MP4 = "/media/saint-stories/st-tarcisius-loop.mp4";
const STORIES_STORY_EN = "/media/saint-stories/st-tarcisius-story.mp4";
const STORIES_STORY_ES = "/media/saint-stories/st-tarcisius-story_es.mp4";

function storyFocusable(root: HTMLElement) {
  return Array.from(
    root.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((node) => node.tabIndex !== -1 && !node.hasAttribute("disabled"));
}

function StoriesReel({ lang }: { lang: Lang }) {
  const t = LANDING_COPY[lang];
  const mediaRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const watchRef = useRef<HTMLButtonElement>(null);
  const reelButtonRef = useRef<HTMLButtonElement>(null);
  const storyOpenerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const storyRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [reelNear, setReelNear] = useState(false);
  const [reelReady, setReelReady] = useState(false);
  const storySrc = lang === "es" ? STORIES_STORY_ES : STORIES_STORY_EN;

  const closeStory = useCallback(() => {
    const story = storyRef.current;
    if (story) {
      story.pause();
      story.removeAttribute("src");
      story.load();
    }
    setStoryOpen(false);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const root = mediaRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setReelNear(true);
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!reelNear) return;
    let idle = 0;
    const start = () => setReelReady(true);
    if (window.requestIdleCallback) idle = window.requestIdleCallback(start, { timeout: 1500 });
    else idle = window.setTimeout(start, 200);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [reelNear]);

  useEffect(() => {
    const video = videoRef.current;
    const root = mediaRef.current;
    if (!video || !root || !reelReady) return;

    video.muted = true;
    video.defaultMuted = true;

    if (reduceMotion || storyOpen) {
      video.pause();
      video.removeAttribute("autoplay");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "160px 0px", threshold: 0.15 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [reelReady, reduceMotion, storyOpen]);

  useEffect(() => {
    if (!storyOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;

    const story = storyRef.current;
    if (story) {
      story.muted = false;
      story.defaultMuted = false;
      void story.play().catch(() => {});
    }

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeStory();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const nodes = storyFocusable(dialog);
      if (!nodes.length) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      (storyOpenerRef.current ?? watchRef.current)?.focus();
    };
  }, [storyOpen, closeStory]);

  const openStory = (opener: HTMLElement | null) => {
    storyOpenerRef.current = opener;
    setStoryOpen(true);
  };

  return (
    <figure ref={mediaRef} className={styles.storiesMedia}>
      <button
        ref={reelButtonRef}
        type="button"
        className={styles.storiesReelFrame}
        aria-label={t.storiesWatch}
        onClick={() => openStory(reelButtonRef.current)}
      >
        {reduceMotion || !reelReady ? (
          <Image
            src={STORIES_REEL_POSTER}
            alt={lang === "es" ? "Vista previa de la historia de San Tarsicio" : "St. Tarcisius saint story preview"}
            width={720}
            height={1280}
            sizes="(max-width: 620px) 66vw, (max-width: 980px) 340px, (max-width: 1023px) 360px, 472px"
          />
        ) : (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="none"
            poster={STORIES_REEL_POSTER}
            aria-hidden="true"
            disablePictureInPicture
          >
            <source src={STORIES_REEL_WEBM} type="video/webm" />
            <source src={STORIES_REEL_MP4} type="video/mp4" />
          </video>
        )}
      </button>
      <figcaption className={styles.storiesReelMeta}>
        <span className={styles.storiesReelCaption}>{t.storiesReelCaption}</span>
        <button
          ref={watchRef}
          type="button"
          className={styles.storiesWatch}
          onClick={() => openStory(watchRef.current)}
        >
          <svg className={styles.storiesWatchGlyph} viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3.1 1.7v8.6L10.4 6 3.1 1.7z" />
          </svg>
          {t.storiesWatch}
        </button>
      </figcaption>
      {storyOpen
        ? createPortal(
            <div className={styles.storyLightbox}>
              <div className={styles.storyLightboxBackdrop} onClick={closeStory} />
              <div
                ref={dialogRef}
                className={styles.storyLightboxDialog}
                role="dialog"
                aria-modal="true"
                aria-labelledby="saint-story-title"
              >
                <h2 id="saint-story-title" className={styles.storyLightboxTitle}>
                  {t.storiesStoryTitle}
                </h2>
                <button
                  ref={closeRef}
                  type="button"
                  className={styles.storyLightboxClose}
                  onClick={closeStory}
                >
                  {t.storiesWatchClose}
                </button>
                <video
                  ref={storyRef}
                  className={styles.storyLightboxVideo}
                  src={storySrc}
                  controls
                  playsInline
                  preload="none"
                  poster={STORIES_REEL_POSTER}
                  aria-label={t.storiesStoryTitle}
                />
              </div>
            </div>,
            document.body,
          )
        : null}
    </figure>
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
  const featuredWorksheet =
    printables.find((item) => item.featured || isLandingFeaturedWorksheet(item.slug)) ?? null;
  const libraryExamples = featuredWorksheet
    ? printables.filter((item) => item.slug !== featuredWorksheet.slug)
    : printables;
  const featuredWorksheetCopy = landingFeaturedWorksheetCopy(lang);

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
                <Link href={printablesDirectoryHref(lang)} className={styles.heroPrimary} data-track="cta:Browse Free Library">{t.browsePrintables}</Link>
                <Link href={createAccountHref(lang)} className={styles.heroSecondary} data-track="cta:Create Free Account">{t.createAccount}</Link>
              </div>
              <p className={styles.heroTrust}>{t.heroTrust}</p>
            </div>

            {featuredWorksheet ? (
              <aside className={styles.jonahHero} aria-labelledby="jonah-hero-title">
                <Link
                  href={discoverHref(featuredWorksheet, lang)}
                  className={styles.jonahHeroImage}
                  aria-label={printableTitle(featuredWorksheet, lang)}
                >
                  <Image
                    src={printablePreviews(featuredWorksheet, lang).color}
                    alt={printableTitle(featuredWorksheet, lang)}
                    fill
                    sizes="(max-width: 980px) 92vw, 540px"
                    quality={85}
                    priority
                    fetchPriority="high"
                    className={styles.jonahHeroCover}
                  />
                </Link>
                <div className={styles.jonahHeroCopy}>
                  <p className={styles.jonahHeroLabels}>
                    <span className={styles.libraryNewBadge}>{featuredWorksheetCopy.badge}</span>
                    <span>{printableCategory(featuredWorksheet, lang)}</span>
                  </p>
                  <h2 id="jonah-hero-title">{printableTitle(featuredWorksheet, lang)}</h2>
                  <p>{featuredWorksheetCopy.description}</p>
                  <Link
                    href={discoverHref(featuredWorksheet, lang)}
                    className={styles.jonahHeroCta}
                    data-track={`sheet:${featuredWorksheet.slug}`}
                  >
                    {featuredWorksheetCopy.open}
                  </Link>
                </div>
              </aside>
            ) : (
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
                {featuredKind ? <p className={styles.showcaseMeta}>{featuredKind}</p> : null}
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
            )}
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
                <p className={styles.eyebrow}>{t.categoriesEyebrow}</p>
                <h2>{t.categoriesTitle}</h2>
              </div>
            </div>
            <ul className={styles.categoryGrid}>
              {CATEGORIES.map((item) => {
                const populated = populatedCategories.includes(item.category);
                return (
                <li key={item.kind}>
                  <Link href={categoryHref(item.category, lang)} className={styles.categoryCard}>
                    <CategoryBanner kind={item.kind} lang={lang} />
                    <span className={styles.categoryBody}>
                      <h3>{t[item.title]}</h3>
                      <span>{t[item.text]}</span>
                      <span className={styles.categoryFooter}>
                        <span className={styles.categoryPill}>{populated ? t.categoryPill : t.categorySoon}</span>
                        <em>{populated ? t.categoryCta : t.categorySoon}</em>
                      </span>
                    </span>
                  </Link>
                </li>
                );
              })}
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
            ) : libraryExamples.length === 1 && !featuredWorksheet ? (
              <article className={`${styles.libraryFeature} ${styles.libraryFeatureInteractive}`}>
                <div className={styles.libraryFeatureArt}>
                  <PrintableSheet
                    lang={lang}
                    title={printableTitle(libraryExamples[0], lang)}
                    colorSrc={printablePreviews(libraryExamples[0], lang).color}
                    bwSrc={printablePreviews(libraryExamples[0], lang).bw}
                    size="feature"
                    href={discoverHref(libraryExamples[0], lang)}
                    stretch
                  />
                </div>
                <div className={styles.libraryFeatureCopy}>
                  <p className={styles.libraryBadge}>{printableKindLabel(libraryExamples[0], lang)}</p>
                  <h3>{printableTitle(libraryExamples[0], lang)}</h3>
                  {printableDescription(libraryExamples[0], lang) ? (
                    <p>{printableDescription(libraryExamples[0], lang)}</p>
                  ) : null}
                  <span className={styles.libraryFeatureCta}>
                    {t.libraryFree}
                  </span>
                  <p className={styles.libraryMore}>{t.libraryMoreSoon}</p>
                </div>
              </article>
            ) : (
              <ul
                className={`${styles.libraryGrid} ${libraryExamples.length === 2 ? styles.libraryGridTwo : ""}`}
                data-count={libraryExamples.length}
              >
                {libraryExamples.map((item) => {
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
          <div className={styles.storiesInner}>
            <div className={styles.storiesMediaCol}>
              <StoriesReel lang={lang} />
            </div>
            <div className={styles.storiesCopy}>
              <p className={styles.eyebrow}>{t.storiesEyebrow}</p>
              <h2 id="saint-stories-title">{t.storiesTitle}</h2>
              {t.storiesBody.map((paragraph) => (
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
              <Link href={t.saintsHref} className={styles.textLink}>{t.saintsAll}</Link>
            </div>
            <ul className={styles.saintGrid}>
              {featuredSaints.map((saint) => (
                  <li key={saint.slug}>
                    <Link href={saint.href} className={styles.saintCard}>
                      <div className={styles.saintPlate}>
                        <p className={styles.saintFeast}>{saint.feastLabel}</p>
                        <h3>{saint.name}</h3>
                        <p className={styles.saintTitle}>{saint.title}</p>
                      </div>
                      <p className={styles.saintHook}>{saint.summary}</p>
                      <p className={styles.saintPatron}>{t.patronageLabel}: {saint.patronage}</p>
                      <em>{t.saintRead}</em>
                    </Link>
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

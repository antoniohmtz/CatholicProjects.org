import { saintsWithFeastDates, MONTH_NAMES, CALENDAR_PATHS } from "../app/catholic-saint-stories/_lib/saintCalendar";
import { SAINT_EDITORIAL } from "../app/catholic-saint-stories/_lib/saintEditorial";
import { saintCardFeastLabel, saintPath, saintSlug } from "../app/catholic-saint-stories/_lib/saints";
import { saintImageObjectPosition } from "../app/catholic-saint-stories/_lib/saintStorySchema";
import { publishedPrintableLinksForSaint } from "./saintPrintableLinks";
import type { ResourceLang, ResourceRecord } from "./resources";

export const FEAST_TIME_ZONE = "America/Los_Angeles";

export type MonthSaintPrintable = {
  href: string;
  label: string;
};

export type MonthSaintItem = {
  slug: string;
  href: string;
  name: string;
  feastLabel: string;
  day: number;
  imageSrc: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  imagePosition: string;
  monogram: string;
  printables: MonthSaintPrintable[];
};

export const MONTH_SAINTS_LIMIT = 8;
export const MONTH_SAINTS_COLUMNS = 4;

export function losAngelesYearMonth(now: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: FEAST_TIME_ZONE,
    year: "numeric",
    month: "numeric",
  }).formatToParts(now);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);
  return { year, month };
}

export function currentFeastMonth(now: Date = new Date()) {
  return losAngelesYearMonth(now).month;
}

export function monthName(lang: ResourceLang, month: number) {
  const name = MONTH_NAMES[lang][month - 1] ?? "";
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : "";
}

export function saintsForFeastMonth(month: number) {
  return saintsWithFeastDates()
    .filter((row) => row.month === month)
    .sort((a, b) => a.day - b.day || a.saint.en.name.localeCompare(b.saint.en.name, "en"));
}

/** Fill a 4-column grid: keep this month's feasts, then the next months' first feasts. */
export function saintsForMonthBlock(month: number, cap = MONTH_SAINTS_LIMIT) {
  const rows = [...saintsForFeastMonth(month)];
  let next = month;
  while (rows.length < cap && rows.length % MONTH_SAINTS_COLUMNS !== 0) {
    next = next === 12 ? 1 : next + 1;
    if (next === month) break;
    for (const row of saintsForFeastMonth(next)) {
      if (rows.length >= cap || rows.length % MONTH_SAINTS_COLUMNS === 0) break;
      if (rows.some((item) => item.saint.slug === row.saint.slug)) continue;
      rows.push(row);
    }
  }
  if (rows.length > cap) return rows.slice(0, cap - (cap % MONTH_SAINTS_COLUMNS));
  if (rows.length % MONTH_SAINTS_COLUMNS === 0) return rows;
  const even = rows.length - (rows.length % 2);
  return even ? rows.slice(0, even) : rows;
}

export function monthSaintItems(
  lang: ResourceLang,
  published: ResourceRecord[],
  now: Date = new Date(),
): { month: number; monthLabel: string; saints: MonthSaintItem[]; calendarHref: string } {
  const month = currentFeastMonth(now);
  const saints = saintsForMonthBlock(month)
    .map((row) => {
      const block = publishedPrintableLinksForSaint(row.saint, lang, published);
      const image = row.saint.image?.src ? row.saint.image : null;
      const name = row.saint[lang].name;
      return {
        slug: row.saint.slug,
        href: saintPath(lang, saintSlug(row.saint, lang)),
        name,
        feastLabel: saintCardFeastLabel(row.saint, lang),
        day: row.day,
        imageSrc: image?.src ?? "",
        imageAlt: image ? (lang === "es" ? image.alt_es : image.alt_en) : "",
        imageFit: image?.object_fit === "contain" ? ("contain" as const) : ("cover" as const),
        imagePosition: saintImageObjectPosition(image ?? undefined),
        monogram:
          SAINT_EDITORIAL[row.saint.slug]?.monogram ??
          name.replace(/^(Saint|San|Santa|Holy|Blessed|Beato|Nuestra Señora de|Our Lady of)\s+/i, "").slice(0, 1),
        printables: (block?.links ?? []).map((link) => ({ href: link.href, label: link.label })),
      };
    });
  return { month, monthLabel: monthName(lang, month), saints, calendarHref: CALENDAR_PATHS[lang] };
}

export function saintPrintableLinksForCalendar(
  lang: ResourceLang,
  saint: Parameters<typeof publishedPrintableLinksForSaint>[0],
  published: ResourceRecord[],
) {
  return publishedPrintableLinksForSaint(saint, lang, published)?.links ?? [];
}

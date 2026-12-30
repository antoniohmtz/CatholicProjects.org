import { SAINT_EDITORIAL } from "./saintEditorial";
import { loadAllSaints, type LoadedSaint } from "./saintStoryLoader";
import type { Lang } from "./seo";

export const CALENDAR_PATHS = {
  en: "/catholic-saint-stories/calendar",
  es: "/catholic-saint-stories/calendario",
} as const;

export const MONTH_NAMES: Record<Lang, string[]> = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
};

export type CalendarSaint = {
  saint: LoadedSaint;
  month: number;
  day: number;
  feast: string;
};

export function saintsWithFeastDates(): CalendarSaint[] {
  return loadAllSaints().flatMap((saint) => {
    const editorial = SAINT_EDITORIAL[saint.slug];
    const month = editorial?.feastMonth;
    const day = editorial?.feastDay;
    if (!month || !day) return [];
    return [{ saint, month, day, feast: saint.en.feast }];
  });
}

export function calendarHasFeastData() {
  return saintsWithFeastDates().length > 0;
}

/** Next feast days on or after today, wrapping into the new year. Same order in both languages. */
export function upcomingSaints(count = 3, now: Date = new Date()): LoadedSaint[] {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const year = today.getFullYear();
  return saintsWithFeastDates()
    .map((row) => {
      let feast = new Date(year, row.month - 1, row.day);
      if (feast < today) feast = new Date(year + 1, row.month - 1, row.day);
      return { saint: row.saint, feast };
    })
    .sort((a, b) => a.feast.getTime() - b.feast.getTime() || a.saint.en.name.localeCompare(b.saint.en.name, "en"))
    .slice(0, count)
    .map((row) => row.saint);
}

export function calendarByMonth(lang: Lang) {
  const rows = saintsWithFeastDates().sort((a, b) => a.month - b.month || a.day - b.day || a.saint[lang].name.localeCompare(b.saint[lang].name, lang));
  return MONTH_NAMES[lang]
    .map((name, index) => ({
      month: index + 1,
      name,
      saints: rows.filter((row) => row.month === index + 1),
    }))
    .filter((group) => group.saints.length > 0);
}

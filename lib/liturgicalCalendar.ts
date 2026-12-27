/* Roman Catholic liturgical calendar for the landing-page strip.
   Dates use local calendar days (year, month, date) so a feast does not
   slip because of UTC. Movable days follow the Gregorian computus. */

export type SeasonId = "advent" | "christmas" | "ordinary" | "lent" | "triduum" | "easter";
export type ColorId = "purple" | "white" | "gold" | "green" | "red" | "rose";

export type CalendarLink = {
  id: string;
  hrefEn: string;
  hrefEs: string;
};

export type Observance = {
  id: string;
  isoDate: string;
  hrefEn: string;
  hrefEs: string;
};

export type WeekInTheChurch = {
  isoDate: string;
  season: SeasonId;
  seasonColor: ColorId;
  todayColor: ColorId;
  today: Observance;
  sunday: Observance;
  upcoming: Observance[];
  links: CalendarLink[];
};

const DAY_MS = 24 * 60 * 60 * 1000;

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function isoDate(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function parseIsoDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function inRange(day: Date, start: Date, end: Date) {
  const t = startOfDay(day).getTime();
  return t >= startOfDay(start).getTime() && t <= startOfDay(end).getTime();
}

/** Gregorian computus: Easter Sunday in the given year. */
export function easterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

/** First Sunday of Advent: four Sundays before Christmas. */
export function adventSunday(year: number) {
  const christmas = new Date(year, 11, 25);
  const weekday = christmas.getDay();
  const daysBack = weekday === 0 ? 28 : weekday + 21;
  return addDays(christmas, -daysBack);
}

/** United States: Epiphany is the Sunday from January 2 through January 8. */
export function epiphanySunday(year: number) {
  const jan2 = new Date(year, 0, 2);
  const add = (7 - jan2.getDay()) % 7;
  return addDays(jan2, add);
}

/** Baptism of the Lord: Sunday after Epiphany, or Monday when Epiphany is January 7 or 8. */
export function baptismOfTheLord(year: number) {
  const epiphany = epiphanySunday(year);
  if (epiphany.getDate() >= 7) return addDays(epiphany, 1);
  return addDays(epiphany, 7);
}

export function holyFamily(year: number) {
  const christmas = new Date(year, 11, 25);
  if (christmas.getDay() === 0) return new Date(year, 11, 30);
  const daysUntilSunday = (7 - christmas.getDay()) % 7;
  return addDays(christmas, daysUntilSunday === 0 ? 7 : daysUntilSunday);
}

function sundayOnOrAfter(date: Date) {
  const day = startOfDay(date);
  const add = (7 - day.getDay()) % 7;
  return addDays(day, add);
}

function nextSunday(date: Date) {
  const day = startOfDay(date);
  if (day.getDay() === 0) return day;
  return addDays(day, 7 - day.getDay());
}

type YearKeys = {
  year: number;
  advent: Date;
  christmas: Date;
  holyFamily: Date;
  maryMotherOfGod: Date;
  epiphany: Date;
  baptism: Date;
  ashWednesday: Date;
  palmSunday: Date;
  holyThursday: Date;
  goodFriday: Date;
  easter: Date;
  ascension: Date;
  pentecost: Date;
  joseph: Date;
  annunciation: Date;
  assumption: Date;
  allSaints: Date;
  immaculateConception: Date;
  guadalupe: Date;
};

function yearKeys(year: number): YearKeys {
  const easter = easterSunday(year);
  return {
    year,
    advent: adventSunday(year),
    christmas: new Date(year, 11, 25),
    holyFamily: holyFamily(year),
    maryMotherOfGod: new Date(year, 0, 1),
    epiphany: epiphanySunday(year),
    baptism: baptismOfTheLord(year),
    ashWednesday: addDays(easter, -46),
    palmSunday: addDays(easter, -7),
    holyThursday: addDays(easter, -3),
    goodFriday: addDays(easter, -2),
    easter,
    ascension: addDays(easter, 42),
    pentecost: addDays(easter, 49),
    joseph: new Date(year, 2, 19),
    annunciation: new Date(year, 2, 25),
    assumption: new Date(year, 7, 15),
    allSaints: new Date(year, 10, 1),
    immaculateConception: new Date(year, 11, 8),
    guadalupe: new Date(year, 11, 12),
  };
}

export function seasonOn(date: Date): SeasonId {
  const day = startOfDay(date);
  const year = day.getFullYear();
  const easter = easterSunday(year);
  const ash = addDays(easter, -46);
  const holyThursday = addDays(easter, -3);
  const pentecost = addDays(easter, 49);
  const advent = adventSunday(year);
  const christmasThisYear = new Date(year, 11, 25);
  const baptism = baptismOfTheLord(year);

  if (day.getMonth() === 0 || (day.getMonth() === 11 && day >= christmasThisYear)) {
    const christmasStart = day.getMonth() === 11 ? christmasThisYear : new Date(year - 1, 11, 25);
    const christmasEnd = day.getMonth() === 11 ? baptismOfTheLord(year + 1) : baptism;
    if (inRange(day, christmasStart, christmasEnd)) return "christmas";
  }

  if (inRange(day, advent, addDays(christmasThisYear, -1))) return "advent";
  if (inRange(day, holyThursday, addDays(easter, -1))) return "triduum";
  if (inRange(day, ash, addDays(holyThursday, -1))) return "lent";
  if (inRange(day, easter, pentecost)) return "easter";
  return "ordinary";
}

export function seasonColor(season: SeasonId): ColorId {
  if (season === "advent" || season === "lent") return "purple";
  if (season === "ordinary") return "green";
  return "white";
}

const RESOURCES = {
  adventChristmas: {
    id: "seasons",
    hrefEn: "/printables/advent-christmas",
    hrefEs: "/es/imprimibles/adviento-navidad",
  },
  lentEaster: {
    id: "seasons",
    hrefEn: "/printables/lent-easter",
    hrefEs: "/es/imprimibles/cuaresma-pascua",
  },
  liturgicalYear: {
    id: "seasons",
    hrefEn: "/printables/liturgical-year",
    hrefEs: "/es/imprimibles/ano-liturgico",
  },
  saints: { id: "saints", hrefEn: "/printables/saints", hrefEs: "/es/imprimibles/santos" },
  sacraments: { id: "sacraments", hrefEn: "/printables/sacraments", hrefEs: "/es/imprimibles/sacramentos" },
  mass: { id: "mass", hrefEn: "/printables/mass", hrefEs: "/es/imprimibles/la-misa" },
  bible: {
    id: "bible",
    hrefEn: "/printables/liturgical-year",
    hrefEs: "/es/imprimibles/ano-liturgico",
  },
  augustine: {
    id: "augustine",
    hrefEn: "/printables/saints",
    hrefEs: "/es/imprimibles/santos",
  },
  hub: { id: "weekday", hrefEn: "/printables", hrefEs: "/es/imprimibles" },
};

function saintLink(slugEn: string, slugEs = slugEn): CalendarLink {
  return {
    id: slugEn,
    hrefEn: `/catholic-saint-stories/saints/${slugEn}`,
    hrefEs: `/catholic-saint-stories/santos/${slugEs}`,
  };
}

function observance(id: string, date: Date, link: CalendarLink): Observance {
  return { id, isoDate: isoDate(date), hrefEn: link.hrefEn, hrefEs: link.hrefEs };
}

function feastOn(date: Date): Observance | null {
  const day = startOfDay(date);
  const year = day.getFullYear();
  const keys = yearKeys(year);
  const prev = yearKeys(year - 1);
  const next = yearKeys(year + 1);

  const checks: Array<[Date, string, CalendarLink, ColorId?]> = [
    [keys.maryMotherOfGod, "mary-mother-of-god", saintLink("mary-mother-of-god")],
    [keys.epiphany, "epiphany", RESOURCES.adventChristmas],
    [keys.baptism, "baptism", RESOURCES.bible],
    [keys.joseph, "joseph", saintLink("joseph")],
    [keys.annunciation, "annunciation", saintLink("mary-mother-of-god")],
    [keys.ashWednesday, "ash-wednesday", RESOURCES.lentEaster],
    [keys.palmSunday, "palm-sunday", RESOURCES.bible],
    [keys.holyThursday, "holy-thursday", RESOURCES.mass],
    [keys.goodFriday, "good-friday", RESOURCES.bible],
    [addDays(keys.easter, -1), "holy-saturday", RESOURCES.lentEaster],
    [keys.easter, "easter", RESOURCES.lentEaster],
    [keys.ascension, "ascension", RESOURCES.bible],
    [keys.pentecost, "pentecost", RESOURCES.lentEaster],
    [keys.assumption, "assumption", saintLink("mary-mother-of-god")],
    [keys.allSaints, "all-saints", { id: "saints", hrefEn: "/catholic-saint-stories/saints", hrefEs: "/catholic-saint-stories/santos" }],
    [keys.immaculateConception, "immaculate-conception", saintLink("mary-mother-of-god")],
    [keys.guadalupe, "guadalupe", saintLink("our-lady-of-guadalupe", "nuestra-senora-de-guadalupe")],
    [keys.christmas, "christmas", RESOURCES.adventChristmas],
    [new Date(year, 11, 26), "stephen", RESOURCES.saints],
    [keys.holyFamily, "holy-family", saintLink("joseph")],
    [new Date(year, 11, 28), "holy-innocents", RESOURCES.bible],
    [prev.christmas, "christmas", RESOURCES.adventChristmas],
    [next.maryMotherOfGod, "mary-mother-of-god", saintLink("mary-mother-of-god")],
  ];

  if (day.getMonth() === 11 && day.getDate() === 27 && !sameDay(day, keys.holyFamily)) {
    return observance("john-evangelist", day, RESOURCES.bible);
  }

  for (const [when, id, link] of checks) {
    if (sameDay(day, when)) return observance(id, day, link);
  }
  return null;
}

function todayColorOn(date: Date, season: SeasonId): ColorId {
  const feast = feastOn(date);
  if (!feast) {
    if (season === "advent") {
      const advent = adventSunday(date.getFullYear());
      const gaudete = addDays(advent, 14);
      if (sameDay(date, gaudete)) return "rose";
    }
    if (season === "lent") {
      const laetare = addDays(easterSunday(date.getFullYear()), -21);
      if (sameDay(date, laetare)) return "rose";
    }
    if (feastOn(date) === null && startOfDay(date).getDay() === 0 && (season === "christmas" || season === "easter")) {
      return "white";
    }
    return seasonColor(season);
  }

  const whiteFeasts = new Set([
    "mary-mother-of-god",
    "epiphany",
    "baptism",
    "joseph",
    "annunciation",
    "holy-thursday",
    "holy-saturday",
    "easter",
    "ascension",
    "assumption",
    "all-saints",
    "immaculate-conception",
    "guadalupe",
    "christmas",
    "holy-family",
    "john-evangelist",
    "holy-innocents",
  ]);
  if (feast.id === "stephen" || feast.id === "palm-sunday" || feast.id === "good-friday" || feast.id === "pentecost") {
    return "red";
  }
  if (whiteFeasts.has(feast.id)) return "white";
  return seasonColor(season);
}

function sundayObservance(sunday: Date): Observance {
  const named = feastOn(sunday);
  if (named && ["holy-family", "epiphany", "baptism", "palm-sunday", "easter", "ascension", "pentecost", "christmas"].includes(named.id)) {
    return named;
  }

  const season = seasonOn(sunday);
  const year = sunday.getFullYear();

  if (season === "advent") {
    const advent = adventSunday(year);
    const week = Math.round((sunday.getTime() - advent.getTime()) / (7 * DAY_MS)) + 1;
    return observance(`advent-${week}`, sunday, RESOURCES.adventChristmas);
  }
  if (season === "lent") {
    const lent1 = addDays(easterSunday(year), -42);
    const week = Math.round((sunday.getTime() - lent1.getTime()) / (7 * DAY_MS)) + 1;
    return observance(`lent-${week}`, sunday, RESOURCES.lentEaster);
  }
  if (season === "easter") {
    const week = Math.round((sunday.getTime() - easterSunday(year).getTime()) / (7 * DAY_MS)) + 1;
    return observance(`easter-${week}`, sunday, RESOURCES.lentEaster);
  }
  if (season === "christmas") {
    return observance("christmas-sunday", sunday, RESOURCES.adventChristmas);
  }

  const baptism = baptismOfTheLord(year);
  const ordinaryStart = addDays(baptism, 1);
  if (sunday >= ordinaryStart && sunday < addDays(easterSunday(year), -46)) {
    const firstSunday = sundayOnOrAfter(ordinaryStart);
    const week = Math.round((sunday.getTime() - firstSunday.getTime()) / (7 * DAY_MS)) + 2;
    return observance(`ordinary-${week}`, sunday, RESOURCES.mass);
  }

  const pentecost = addDays(easterSunday(year), 49);
  const firstAfter = sundayOnOrAfter(addDays(pentecost, 1));
  const week = Math.round((sunday.getTime() - firstAfter.getTime()) / (7 * DAY_MS)) + 2;
  return observance(`ordinary-${Math.max(week, 2)}`, sunday, RESOURCES.mass);
}

function upcomingFeasts(from: Date, days = 16): Observance[] {
  const start = startOfDay(from);
  const sunday = nextSunday(start);
  const found: Observance[] = [];
  for (let i = 0; i <= days; i += 1) {
    const day = addDays(start, i);
    const feast = feastOn(day);
    if (!feast) continue;
    if (i === 0) continue;
    if (sameDay(day, sunday) && start.getDay() !== 0) continue;
    found.push(feast);
    if (found.length >= 4) break;
  }
  return found;
}

function linksFor(date: Date, season: SeasonId): CalendarLink[] {
  const feast = feastOn(date);
  const sunday = sundayObservance(nextSunday(date));
  const links: CalendarLink[] = [];
  const push = (link: CalendarLink) => {
    if (!links.some((item) => item.hrefEn === link.hrefEn)) links.push(link);
  };

  if (feast) push({ id: feast.id, hrefEn: feast.hrefEn, hrefEs: feast.hrefEs });
  push({ id: sunday.id, hrefEn: sunday.hrefEn, hrefEs: sunday.hrefEs });

  if (season === "christmas") {
    push(saintLink("mary-mother-of-god"));
    push(saintLink("joseph"));
    push({ id: "seasons", ...RESOURCES.adventChristmas });
  } else if (season === "advent") {
    push(saintLink("our-lady-of-guadalupe", "nuestra-senora-de-guadalupe"));
    push({ id: "seasons", ...RESOURCES.adventChristmas });
    push(saintLink("mary-mother-of-god"));
  } else if (season === "lent" || season === "triduum") {
    push({ id: "seasons", ...RESOURCES.lentEaster });
    push({ id: "sacraments", ...RESOURCES.sacraments });
    push({ id: "bible", ...RESOURCES.bible });
  } else if (season === "easter") {
    push({ id: "seasons", ...RESOURCES.lentEaster });
    push({ id: "bible", ...RESOURCES.bible });
    push(saintLink("mary-mother-of-god"));
  } else {
    push({ id: "saints", hrefEn: "/catholic-saint-stories/saints", hrefEs: "/catholic-saint-stories/santos" });
    push({ id: "augustine", ...RESOURCES.augustine });
    push({ id: "mass", ...RESOURCES.mass });
  }

  return links.slice(0, 4);
}

export function getWeekInTheChurch(input: Date = new Date()): WeekInTheChurch {
  const date = startOfDay(input);
  const season = seasonOn(date);
  const todayFeast = feastOn(date);
  const sundayDate = nextSunday(date);
  const today = todayFeast ?? observance("weekday", date, RESOURCES.hub);

  return {
    isoDate: isoDate(date),
    season,
    seasonColor: seasonColor(season),
    todayColor: todayColorOn(date, season),
    today,
    sunday: sundayObservance(sundayDate),
    upcoming: upcomingFeasts(date),
    links: linksFor(date, season),
  };
}

export function formatLongDate(iso: string, lang: "en" | "es") {
  const date = parseIsoDate(iso);
  return date.toLocaleDateString(lang === "es" ? "es-US" : "en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

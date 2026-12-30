import Link from "next/link";
import { SAINT_EDITORIAL } from "../_lib/saintEditorial";
import { saintsSortedByFeast } from "../_lib/saintStoryLoader";
import { saintImageObjectPosition } from "../_lib/saintStorySchema";
import { saintCardFeastLabel, saintPath, saintSlug } from "../_lib/saints";
import { saintSearchHaystack } from "../_lib/saintHubSearch";
import { SaintHubSearch } from "./SaintHubSearch";
import { MONTH_NAMES, calendarHasFeastData, CALENDAR_PATHS } from "../_lib/saintCalendar";
import type { Lang } from "../_lib/seo";
import type { ReactNode } from "react";

const COPY = {
  en: {
    allMonths: "All months",
    filter: "Filter by feast month",
    calendar: "Feast-day calendar",
  },
  es: {
    allMonths: "Todos los meses",
    filter: "Filtrar por mes de la fiesta",
    calendar: "Santoral por mes",
  },
} as const;

function hubHref(hub: string, month: number | undefined, query: string) {
  const params = new URLSearchParams();
  if (month) params.set("month", String(month));
  if (query.trim()) params.set("q", query.trim());
  const search = params.toString();
  return search ? `${hub}?${search}` : hub;
}

export function SaintStoryIndex({
  lang,
  month,
  query = "",
  afterSearch,
}: {
  lang: Lang;
  month?: number;
  query?: string;
  afterSearch?: ReactNode;
}) {
  const t = COPY[lang];
  const saints = saintsSortedByFeast().filter((saint) => {
    if (!month) return true;
    return SAINT_EDITORIAL[saint.slug]?.feastMonth === month;
  });
  const months = MONTH_NAMES[lang];
  const showCalendar = calendarHasFeastData();
  const hub = lang === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints";
  const empty = lang === "es" ? "No encontramos ese santo. Prueba con otro nombre." : "No saint found. Try another name.";

  return (
    <section className="ss-index" aria-label={lang === "es" ? "Santos" : "Saints"}>
      <SaintHubSearch lang={lang} initialQuery={query} />
      {afterSearch}
      <nav className="ss-monthFilter" aria-label={t.filter}>
        <Link href={hubHref(hub, undefined, query)} className={!month ? "ss-filterOn" : "ss-filter"}>
          {t.allMonths}
        </Link>
        {months.map((name, index) => {
          const value = index + 1;
          return (
            <Link key={name} href={hubHref(hub, value, query)} className={month === value ? "ss-filterOn" : "ss-filter"}>
              {name}
            </Link>
          );
        })}
      </nav>
      {showCalendar ? (
        <p className="ss-indexLead">
          <Link href={CALENDAR_PATHS[lang]}>{t.calendar}</Link>
        </p>
      ) : null}
      <ul className="ss-cardGrid">
        {saints.map((saint) => {
          const image = saint.image?.src ? saint.image : null;
          const imageAlt = image ? (lang === "es" ? image.alt_es : image.alt_en) : "";
          const copy = saint[lang];
          const monogram = SAINT_EDITORIAL[saint.slug]?.monogram ?? copy.name.replace(/^(Saint|San|Santa|Holy|Blessed|Beato|Nuestra Señora de|Our Lady of)\s+/i, "").slice(0, 1);
          return (
            <li key={saint.slug} data-saint-card="" data-saint-search={saintSearchHaystack(saint)}>
              <Link href={saintPath(lang, saintSlug(saint, lang))} className="ss-card">
                <span className="ss-cardArt">
                  {image ? (
                    <img
                      src={image.src}
                      alt={imageAlt}
                      width={84}
                      height={112}
                      loading="eager"
                      decoding="async"
                      style={{ objectFit: image.object_fit ?? "cover", objectPosition: saintImageObjectPosition(image) }}
                    />
                  ) : (
                    <span className="ss-cardMono" aria-hidden="true">{monogram}</span>
                  )}
                </span>
                <span className="ss-cardCopy">
                  <span className="ss-cardName">{copy.name}</span>
                  <span className="ss-cardTitle">{copy.title}</span>
                  <span className="ss-cardFeast">{saintCardFeastLabel(saint, lang)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="ss-searchEmpty" data-saint-search-empty="" hidden>{empty}</p>
    </section>
  );
}

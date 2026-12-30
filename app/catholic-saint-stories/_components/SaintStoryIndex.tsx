import Link from "next/link";
import { SAINT_EDITORIAL } from "../_lib/saintEditorial";
import { saintsSortedByFeast } from "../_lib/saintStoryLoader";
import { saintImageObjectPosition } from "../_lib/saintStorySchema";
import { saintCardFeastLabel, saintPath, saintSlug } from "../_lib/saints";
import { MONTH_NAMES, calendarHasFeastData, CALENDAR_PATHS } from "../_lib/saintCalendar";
import type { Lang } from "../_lib/seo";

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

export function SaintStoryIndex({ lang, month }: { lang: Lang; month?: number }) {
  const t = COPY[lang];
  const saints = saintsSortedByFeast().filter((saint) => {
    if (!month) return true;
    return SAINT_EDITORIAL[saint.slug]?.feastMonth === month;
  });
  const months = MONTH_NAMES[lang];
  const showCalendar = calendarHasFeastData();
  const hub = lang === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints";

  return (
    <section className="ss-index" aria-label={lang === "es" ? "Santos" : "Saints"}>
      <nav className="ss-monthFilter" aria-label={t.filter}>
        <Link href={hub} className={!month ? "ss-filterOn" : "ss-filter"}>
          {t.allMonths}
        </Link>
        {months.map((name, index) => {
          const value = index + 1;
          const href = `${hub}?month=${value}`;
          return (
            <Link key={name} href={href} className={month === value ? "ss-filterOn" : "ss-filter"}>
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
            <li key={saint.slug}>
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
    </section>
  );
}

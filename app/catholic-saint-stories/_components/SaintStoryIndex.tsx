import Link from "next/link";
import { SAINT_EDITORIAL } from "../_lib/saintEditorial";
import { saintsSortedByName } from "../_lib/saintStoryLoader";
import { saintImageObjectPosition } from "../_lib/saintStorySchema";
import { saintPath, saintSlug } from "../_lib/saints";
import { MONTH_NAMES, calendarHasFeastData, CALENDAR_PATHS } from "../_lib/saintCalendar";
import type { Lang } from "../_lib/seo";

const COPY = {
  en: {
    heading: "All saint stories",
    lead: "Every Catholic Saint Stories life, listed by name.",
    feast: "Feast",
    allMonths: "All months",
    filter: "Filter by feast month",
    calendar: "Feast-day calendar",
  },
  es: {
    heading: "Todas las historias de santos",
    lead: "Cada vida de Catholic Saint Stories, en orden alfabético.",
    feast: "Fiesta",
    allMonths: "Todos los meses",
    filter: "Filtrar por mes de la fiesta",
    calendar: "Santoral por mes",
  },
} as const;

export function SaintStoryIndex({ lang, month }: { lang: Lang; month?: number }) {
  const t = COPY[lang];
  const saints = saintsSortedByName(lang).filter((saint) => {
    if (!month) return true;
    return SAINT_EDITORIAL[saint.slug]?.feastMonth === month;
  });
  const months = MONTH_NAMES[lang];
  const showCalendar = calendarHasFeastData();

  return (
    <section className="ss-index" aria-labelledby="saint-story-index-heading">
      <h2 id="saint-story-index-heading" className="ss-h2">{t.heading}</h2>
      <p className="ss-indexLead">{t.lead}</p>
      <nav className="ss-monthFilter" aria-label={t.filter}>
        <Link href={lang === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints"} className={!month ? "ss-filterOn" : "ss-filter"}>
          {t.allMonths}
        </Link>
        {months.map((name, index) => {
          const value = index + 1;
          const href = `${lang === "es" ? "/catholic-saint-stories/santos" : "/catholic-saint-stories/saints"}?month=${value}`;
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
      <ol className="ss-storyList">
        {saints.map((saint) => {
          const image = saint.image?.src ? saint.image : null;
          const imageAlt = image ? (lang === "es" ? image.alt_es : image.alt_en) : "";
          return (
            <li key={saint.slug}>
              <Link href={saintPath(lang, saintSlug(saint, lang))} className={image ? "ss-storyRow" : undefined}>
                {image ? (
                  <span className="ss-storyThumb">
                    <img src={image.src} alt={imageAlt} width={48} height={62} loading="lazy" decoding="async" style={{ objectFit: image.object_fit ?? "cover", objectPosition: saintImageObjectPosition(image) }} />
                  </span>
                ) : (
                  <span className="ss-storyThumb ss-storyThumbEmpty" aria-hidden="true">{saint[lang].name.slice(0, 1)}</span>
                )}
                <span className="ss-storyCopy">
                  <span className="ss-storyName">{saint[lang].name}</span>
                  <span className="ss-storyFeast">{t.feast}: {saint[lang].feast}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

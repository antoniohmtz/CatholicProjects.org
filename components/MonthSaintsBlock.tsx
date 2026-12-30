import Link from "next/link";
import type { MonthSaintItem } from "../lib/monthSaints";
import type { ResourceLang } from "../lib/resources";
import styles from "./monthSaints.module.css";

const COPY = {
  en: {
    kicker: "Feast days this month",
    heading: (month: string) => `Saints of ${month}`,
    calendar: "See the feast calendar",
    empty: "Saint pages for this month will appear here when feast dates are recorded.",
  },
  es: {
    kicker: "Fiestas de este mes",
    heading: (month: string) => `Santos de ${month.toLocaleLowerCase("es")}`,
    calendar: "Ver el santoral",
    empty: "Las páginas de santos de este mes aparecerán aquí cuando estén registradas las fechas.",
  },
} as const;

type Props = {
  lang: ResourceLang;
  monthLabel: string;
  saints: MonthSaintItem[];
  calendarHref: string;
};

export function MonthSaintsBlock({ lang, monthLabel, saints, calendarHref }: Props) {
  const t = COPY[lang];
  const heading = t.heading(monthLabel);

  return (
    <section
      className={`${styles.block} ${styles.hub}`}
      id="this-month-saints"
      aria-labelledby="this-month-saints-title"
    >
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}>{t.kicker}</p>
          <h2 id="this-month-saints-title">{heading}</h2>
        </div>
        <Link href={calendarHref} className={`${styles.calendarLink} ss-monthCalendarLink`}>
          {t.calendar}
        </Link>
      </div>
      {saints.length ? (
        <ul className={styles.grid}>
          {saints.map((saint) => (
            <li key={saint.slug} className={styles.item}>
              <Link href={saint.href} className={styles.card}>
                <span className={styles.art}>
                  {saint.imageSrc ? (
                    <img
                      src={saint.imageSrc}
                      alt={saint.imageAlt}
                      width={72}
                      height={96}
                      loading="lazy"
                      decoding="async"
                      style={{ objectFit: saint.imageFit, objectPosition: saint.imagePosition }}
                    />
                  ) : (
                    <span className={styles.mono} aria-hidden="true">
                      {saint.monogram}
                    </span>
                  )}
                </span>
                <span className={styles.copy}>
                  <span className={styles.name}>{saint.name}</span>
                  <span className={styles.feast}>{saint.feastLabel}</span>
                </span>
              </Link>
              {saint.printables.length ? (
                <p className={styles.printables}>
                  {saint.printables.map((item) => (
                    <Link key={item.href} href={item.href} className="ss-monthPrintableLink">
                      {item.label}
                    </Link>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{t.empty}</p>
      )}
    </section>
  );
}

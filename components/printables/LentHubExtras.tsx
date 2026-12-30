import Link from "next/link";
import { LENT_HUB_COPY, lentDateRows, lentPrintableLinks, lentSaintLinks } from "../../lib/lentHub";
import type { ResourceLang, ResourceRecord } from "../../lib/resources";
import styles from "./printables.module.css";

export function LentHubExtras({ lang, printables }: { lang: ResourceLang; printables: ResourceRecord[] }) {
  const t = LENT_HUB_COPY[lang];
  const dates = lentDateRows(lang);
  const sheets = lentPrintableLinks(lang, printables);
  const saints = lentSaintLinks(lang);

  return (
    <>
      <section className={styles.section} aria-labelledby="lent-dates-heading">
        <h2 id="lent-dates-heading">{t.datesTitle}</h2>
        <p>{t.datesLead}</p>
        <dl className={styles.lentDates}>
          {dates.map((row) => (
            <div key={row.key} className={styles.lentDateRow}>
              <dt>{row.label}</dt>
              <dd>
                <time dateTime={row.iso}>{row.value}</time>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="lent-ash-heading">
        <h2 id="lent-ash-heading">{t.ashTitle}</h2>
        <p>{t.ashBody}</p>
      </section>

      <section className={styles.section} aria-labelledby="lent-stations-heading">
        <h2 id="lent-stations-heading">{t.stationsTitle}</h2>
        <p>{t.stationsBody}</p>
      </section>

      {sheets.length ? (
        <section className={styles.section} aria-labelledby="lent-printables-heading">
          <h2 id="lent-printables-heading">{t.printablesTitle}</h2>
          <ul className={styles.exploreList}>
            {sheets.map((sheet) => (
              <li key={sheet.slug}>
                <Link href={sheet.href}>{sheet.title}</Link>
              </li>
            ))}
          </ul>
          <p className={styles.sectionFollow}>{t.morePrintables}</p>
        </section>
      ) : (
        <p className={styles.sectionFollow}>{t.morePrintables}</p>
      )}

      <section className={styles.section} aria-labelledby="lent-saints-heading">
        <h2 id="lent-saints-heading">{t.saintsTitle}</h2>
        <p>{t.saintsLead}</p>
        <ul className={styles.exploreList}>
          {saints.map((saint) => (
            <li key={saint.href}>
              <Link href={saint.href}>{saint.name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

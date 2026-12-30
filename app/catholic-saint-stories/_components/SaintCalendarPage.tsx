import Link from "next/link";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";
import { calendarByMonth, calendarHasFeastData, CALENDAR_PATHS } from "../_lib/saintCalendar";
import { SAINT_PATHS, saintPath, saintSlug } from "../_lib/saints";
import type { Lang } from "../_lib/seo";
import { saintPrintableLinksForCalendar } from "../../../lib/monthSaints";
import type { ResourceRecord } from "../../../lib/resources";

const COPY = {
  en: {
    h1: "Catholic feast days by month",
    lead: "The saint lives on this site, listed by the feast day already named on each page.",
    empty: "The feast-day calendar will appear here when feast dates are recorded.",
    back: "All saints",
    other: "Español",
    printables: "Free Catholic Worksheets",
  },
  es: {
    h1: "Santoral por mes",
    lead: "Las vidas de los santos de este sitio, según el día de fiesta que ya figura en cada página.",
    empty: "El santoral aparecerá aquí cuando estén registradas las fechas de las fiestas.",
    back: "Todos los santos",
    other: "English",
    printables: "Hojas gratis para catecismo",
  },
} as const;

export function SaintCalendarPage({ lang, printables = [] }: { lang: Lang; printables?: ResourceRecord[] }) {
  const t = COPY[lang];
  const other: Lang = lang === "en" ? "es" : "en";
  const groups = calendarByMonth(lang);
  const ready = calendarHasFeastData();

  return (
    <div className="ss" lang={lang}>
      <style>{CSS}</style>
      <SiteNav variant="site" />
      <main className="ss-main">
        <article className="ss-sheet">
          <p className="ss-calBack"><Link href={SAINT_PATHS[lang]}>{t.back}</Link></p>
          <h1 className="ss-h1">{t.h1}</h1>
          <p className="ss-lead">{t.lead}</p>
          <p className="ss-calLang"><Link href={CALENDAR_PATHS[other]} hrefLang={other}>{t.other}</Link></p>
          {!ready ? (
            <p className="ss-lead">{t.empty}</p>
          ) : (
            groups.map((group) => (
              <section key={group.month} className="ss-calMonth">
                <h2 className="ss-h2">{group.name}</h2>
                <ol className="ss-calList">
                  {group.saints.map((row) => {
                    const sheets = saintPrintableLinksForCalendar(lang, row.saint, printables);
                    return (
                      <li key={row.saint.slug}>
                        <div className="ss-calRow">
                          <Link href={saintPath(lang, saintSlug(row.saint, lang))}>
                            <span className="ss-calDay">{row.day}</span>
                            <span>
                              <span className="ss-storyName">{row.saint[lang].name}</span>
                              <span className="ss-storyFeast">{row.saint[lang].feast}</span>
                            </span>
                          </Link>
                          {sheets.length ? (
                            <p className="ss-calPrintables">
                              {sheets.map((sheet) => (
                                <Link key={sheet.slug} href={sheet.href}>
                                  {sheet.label}
                                </Link>
                              ))}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))
          )}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

const CSS = `
.ss{
  --bg:#FAF8F4;--paper:#FFFFFF;--ink:#1F1B18;--body:#3B3530;--muted:#5F5348;--line:#E6DFD5;--crimson:#6E1926;
  --serif:var(--cst-serif),"Cormorant Garamond",Georgia,serif;--sans:var(--lp-sans),"DM Sans",system-ui,sans-serif;
  min-height:100svh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);font-family:var(--sans);
}
.ss,.ss *,.ss *::before,.ss *::after{box-sizing:border-box;}
.ss a{color:inherit;}
.ss-main{flex:1;width:100%;padding:clamp(20px,3.5vw,36px) 20px clamp(36px,6vw,56px);}
.ss-sheet{width:min(760px,100%);margin:0 auto;padding:clamp(22px,3.2vw,32px) clamp(18px,3vw,36px);background:var(--paper);border:1px solid var(--line);}
.ss-h1{margin:0 0 12px;font-family:var(--serif);font-weight:600;font-size:clamp(1.75rem,2.6vw,2.15rem);line-height:1.2;}
.ss-h2{margin:0 0 10px;font-family:var(--serif);font-weight:600;font-size:1.3rem;}
.ss-lead{margin:0 0 12px;color:var(--body);font-size:1rem;line-height:1.6;}
.ss-calBack,.ss-calLang{margin:0 0 14px;}
.ss-calBack a,.ss-calLang a{color:var(--crimson);font-weight:600;text-decoration:none;}
.ss-calMonth{margin-top:28px;padding-top:18px;border-top:1px solid var(--line);}
.ss-calList{margin:0;padding:0;list-style:none;}
.ss-calRow{padding:10px 0;border-bottom:1px solid var(--line);}
.ss-calList a{display:flex;gap:14px;align-items:baseline;text-decoration:none;}
.ss-calDay{min-width:2rem;color:var(--crimson);font-weight:700;}
.ss-storyName{display:block;font-weight:600;}
.ss-storyFeast{display:block;color:var(--muted);font-size:13px;}
.ss-calPrintables{display:flex;flex-wrap:wrap;gap:8px 12px;margin:8px 0 0 2.9rem;}
.ss-calPrintables a{color:var(--crimson);font-weight:650;font-size:13px;}
`;

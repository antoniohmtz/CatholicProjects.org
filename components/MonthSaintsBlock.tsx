import Link from "next/link";
import type { MonthSaintItem } from "../lib/monthSaints";
import type { ResourceLang } from "../lib/resources";

const COPY = {
  en: {
    heading: "This month's saints",
    lead: "Feast days this month, from the saint pages already on this site.",
    printables: "Free Catholic Worksheets",
    empty: "Saint pages for this month will appear here when feast dates are recorded.",
  },
  es: {
    heading: "Santos de este mes",
    lead: "Fiestas de este mes, según las páginas de santos que ya están en este sitio.",
    printables: "Hojas gratis para catecismo",
    empty: "Las páginas de santos de este mes aparecerán aquí cuando estén registradas las fechas.",
  },
} as const;

type Props = {
  lang: ResourceLang;
  monthLabel: string;
  saints: MonthSaintItem[];
  variant?: "home" | "hub";
};

export function MonthSaintsBlock({ lang, monthLabel, saints, variant = "home" }: Props) {
  const t = COPY[lang];
  const heading = `${t.heading}: ${monthLabel}`;

  return (
    <section
      className={variant === "hub" ? "ss-monthSaints" : "monthSaints"}
      id="this-month-saints"
      aria-labelledby="this-month-saints-title"
    >
      <h2 id="this-month-saints-title">{heading}</h2>
      <p>{t.lead}</p>
      {saints.length ? (
        <ul>
          {saints.map((saint) => (
            <li key={saint.slug}>
              <Link href={saint.href}>{saint.name}</Link>
              <span>{saint.feastLabel}</span>
              {saint.printables.length ? (
                <span className={variant === "hub" ? "ss-monthPrintables" : "monthSaintsPrintables"}>
                  {saint.printables.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p>{t.empty}</p>
      )}
    </section>
  );
}

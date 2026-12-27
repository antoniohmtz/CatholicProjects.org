import Link from "next/link";
import styles from "./printables.module.css";

export type Crumb = {
  label: string;
  href?: string;
};

export function PrintableBreadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <ol className={styles.crumbs} aria-label="Breadcrumb">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <li key={`${item.label}-${index}`}>
            {index > 0 ? <span className={styles.crumbSep} aria-hidden="true">/</span> : null}{" "}
            {item.href && !last ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span className={styles.crumbCurrent} aria-current={last ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function PrintableLangSwitch({
  enHref,
  esHref,
  lang,
}: {
  enHref: string;
  esHref: string;
  lang: "en" | "es";
}) {
  return (
    <div className={styles.langSwitch} role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
      {lang === "en" ? (
        <span className={styles.langOn} aria-current="true">
          EN
        </span>
      ) : (
        <Link className={styles.langOff} href={enHref} hrefLang="en">
          EN
        </Link>
      )}
      {lang === "es" ? (
        <span className={styles.langOn} aria-current="true">
          ES
        </span>
      ) : (
        <Link className={styles.langOff} href={esHref} hrefLang="es">
          ES
        </Link>
      )}
    </div>
  );
}

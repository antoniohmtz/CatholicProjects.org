import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import {
  categoryLabel,
  printableCategoryPath,
  printableDetailPath,
  printableHubPath,
  printablePreviewUrls,
} from "../../lib/publicPrintables";
import {
  RESOURCE_CATEGORIES,
  resourceDescription,
  resourceTitle,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
} from "../../lib/resources";
import { PrintableBreadcrumbs, PrintableLangSwitch } from "./PrintableChrome";
import styles from "./printables.module.css";

const UI = {
  en: {
    home: "Home",
    printables: "Printables",
    title: "Free Catholic Printable Worksheets",
    lede: "Simple Color Cover and B&W Activity sheets for CCD, Faith Formation, Catholic school, and home. English and Spanish. Free for catechists, parishes, and families.",
    open: "Open printable",
    comingTitle: "Coming soon",
    comingBody: "More worksheets for this topic are on the way. Check back soon, or browse the prayers already ready to print.",
    empty: "No worksheets in this category yet. More are coming soon.",
  },
  es: {
    home: "Inicio",
    printables: "Imprimibles",
    title: "Hojas de Catequesis Católicas Gratis para Imprimir",
    lede: "Hojas sencillas con portada a color y actividad en blanco y negro para catequesis, Formación en la Fe, escuela católica y el hogar. Inglés y español. Gratis para catequistas, parroquias y familias.",
    open: "Abrir hoja",
    comingTitle: "Próximamente",
    comingBody: "Pronto habrá más hojas para este tema. Mientras tanto, puedes ver las oraciones que ya están listas para imprimir.",
    empty: "Aún no hay hojas en esta categoría. Pronto habrá más.",
  },
} as const;

type HubProps = {
  lang: ResourceLang;
  printables: ResourceRecord[];
  populatedCategories: ResourceCategory[];
};

export function PrintablesHubView({ lang, printables, populatedCategories }: HubProps) {
  const t = UI[lang];
  const featured = printables;

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.wrap}>
        <div className={styles.topBar}>
          <PrintableBreadcrumbs items={[{ label: t.home, href: "/" }, { label: t.printables }]} />
          <PrintableLangSwitch
            enHref={printableHubPath("en")}
            esHref={printableHubPath("es")}
            lang={lang}
          />
        </div>

        <header className={styles.hubHead}>
          <h1>{t.title}</h1>
          <p>{t.lede}</p>
        </header>

        <ul className={styles.categoryNav}>
          {RESOURCE_CATEGORIES.map((category) => {
            const populated = populatedCategories.includes(category);
            return (
              <li key={category}>
                <Link href={printableCategoryPath(lang, category)}>
                  {categoryLabel(category, lang)}
                  {!populated ? " · …" : ""}
                </Link>
              </li>
            );
          })}
        </ul>

        {featured.length ? (
          <ul className={styles.grid}>
            {featured.map((item) => {
              const title = resourceTitle(item, lang);
              const description = resourceDescription(item, lang);
              const preview = printablePreviewUrls(item, lang).color;
              return (
                <li key={item.slug}>
                  <Link href={printableDetailPath(lang, item.category, item.slug)} className={styles.card}>
                    <div className={styles.cardArt}>
                      {preview ? (
                        <Image src={preview} alt={`${title} printable worksheet`} fill sizes="(max-width: 900px) 45vw, 280px" />
                      ) : (
                        <span className={styles.previewFallback}>{title}</span>
                      )}
                    </div>
                    <p className={styles.cardBadge}>{categoryLabel(item.category, lang)}</p>
                    <h2>{title}</h2>
                    {description ? <p>{description}</p> : null}
                    <span className={styles.cardCta}>{t.open} →</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className={styles.comingSoon}>
            <strong>{t.comingTitle}</strong>
            {t.comingBody}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

type CategoryProps = {
  lang: ResourceLang;
  category: ResourceCategory;
  printables: ResourceRecord[];
  populatedCategories: ResourceCategory[];
};

export function PrintablesCategoryView({ lang, category, printables, populatedCategories }: CategoryProps) {
  const t = UI[lang];
  const label = categoryLabel(category, lang);

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.wrap}>
        <div className={styles.topBar}>
          <PrintableBreadcrumbs
            items={[
              { label: t.home, href: "/" },
              { label: t.printables, href: printableHubPath(lang) },
              { label },
            ]}
          />
          <PrintableLangSwitch
            enHref={printableCategoryPath("en", category)}
            esHref={printableCategoryPath("es", category)}
            lang={lang}
          />
        </div>

        <header className={styles.hubHead}>
          <h1>
            {lang === "es" ? `Hojas de ${label}` : `${label} Printables`}
          </h1>
          <p>
            {lang === "es"
              ? `Hojas gratis de ${label.toLowerCase()} para catequesis, Formación en la Fe y el hogar. Portada a color y actividad en blanco y negro.`
              : `Free ${label.toLowerCase()} worksheets for CCD, Faith Formation, and home. Color Cover and B&W Activity sheets ready to print.`}
          </p>
        </header>

        <ul className={styles.categoryNav}>
          {RESOURCE_CATEGORIES.map((item) => (
            <li key={item}>
              <Link
                href={printableCategoryPath(lang, item)}
                className={item === category ? styles.categoryNavCurrent : undefined}
                aria-current={item === category ? "page" : undefined}
              >
                {categoryLabel(item, lang)}
                {!populatedCategories.includes(item) ? " · …" : ""}
              </Link>
            </li>
          ))}
        </ul>

        {printables.length ? (
          <ul className={styles.grid}>
            {printables.map((item) => {
              const title = resourceTitle(item, lang);
              const description = resourceDescription(item, lang);
              const preview = printablePreviewUrls(item, lang).color;
              return (
                <li key={item.slug}>
                  <Link href={printableDetailPath(lang, item.category, item.slug)} className={styles.card}>
                    <div className={styles.cardArt}>
                      {preview ? (
                        <Image src={preview} alt={`${title} printable worksheet`} fill sizes="(max-width: 900px) 45vw, 280px" />
                      ) : (
                        <span className={styles.previewFallback}>{title}</span>
                      )}
                    </div>
                    <h2>{title}</h2>
                    {description ? <p>{description}</p> : null}
                    <span className={styles.cardCta}>{t.open} →</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className={styles.comingSoon}>
            <strong>{t.comingTitle}</strong>
            {t.empty} {t.comingBody}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

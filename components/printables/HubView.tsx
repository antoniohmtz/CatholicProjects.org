import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import WorksheetRequestCard from "../WorksheetRequestCard";
import {
  categoryAccountHref,
  categoryExploreLinks,
  categoryHubHref,
  categoryPrayersHref,
  getCategoryEditorial,
} from "../../lib/categoryEditorial";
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
  resourceTypeLabel,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
} from "../../lib/resources";
import PrintablePreviewToggle from "./PrintablePreviewToggle";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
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
              const preview = printablePreviewUrls(item, lang);
              return (
                <li key={item.slug}>
                  <Link href={printableDetailPath(lang, item.category, item.slug)} className={styles.card}>
                    <div className={styles.cardArt}>
                      {preview.color ? (
                        <ProtectedWorksheetPreview lang={lang}>
                          <Image
                            src={preview.color}
                            alt={`${title} printable worksheet`}
                            fill
                            sizes="(max-width: 900px) 45vw, 280px"
                            draggable={false}
                            className={styles.sheetProtected}
                          />
                        </ProtectedWorksheetPreview>
                      ) : (
                        <span className={styles.previewFallback}>{title}</span>
                      )}
                    </div>
                    <p className={styles.cardBadge}>{categoryLabel(item.category, lang)}</p>
                    <p className={styles.cardType}>{resourceTypeLabel(item.resource_type, lang)}</p>
                    <h2>{title}</h2>
                    {description ? <p className={styles.cardSummary}>{description}</p> : null}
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

        <div className={styles.requestBlock}>
          <WorksheetRequestCard />
        </div>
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
  const editorial = getCategoryEditorial(category, lang);
  const label = categoryLabel(category, lang);
  const explore = categoryExploreLinks(lang, category);
  const hasWorksheets = printables.length > 0;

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
          <h1>{editorial.h1}</h1>
          <p>{editorial.lede}</p>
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

        {hasWorksheets ? (
          <section className={styles.worksheetsSection} aria-labelledby="worksheets-heading">
            <h2 id="worksheets-heading" className={styles.sectionTitle}>
              {editorial.worksheetsHeading}
            </h2>
            <ul className={styles.worksheetGrid}>
              {printables.map((item) => {
                const title = resourceTitle(item, lang);
                const description = resourceDescription(item, lang);
                const preview = printablePreviewUrls(item, lang);
                return (
                  <li key={item.slug} className={styles.worksheetItem}>
                    <PrintablePreviewToggle
                      title={title}
                      colorSrc={preview.color}
                      bwSrc={preview.bw}
                      colorLabel={editorial.colorLabel}
                      bwLabel={editorial.bwLabel}
                      toggleLabel={editorial.toggleLabel}
                      lang={lang}
                      size="card"
                    />
                    <div className={styles.worksheetCopy}>
                      <p className={styles.cardType}>{resourceTypeLabel(item.resource_type, lang)}</p>
                      <h3>
                        <Link href={printableDetailPath(lang, item.category, item.slug)}>{title}</Link>
                      </h3>
                      {description ? <p className={styles.cardSummary}>{description}</p> : null}
                      <Link
                        href={printableDetailPath(lang, item.category, item.slug)}
                        className={styles.cardCta}
                      >
                        {editorial.openPrintable} →
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : (
          <>
            <section className={styles.section} aria-labelledby="building-heading">
              <h2 id="building-heading">{editorial.buildingTitle}</h2>
              <ul className={styles.buildingList}>
                {editorial.building.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <aside className={styles.convertCard} aria-label={editorial.accountTitle}>
              <h2 className={styles.convertTitle}>{editorial.accountTitle}</h2>
              <Link href={categoryAccountHref()} className={styles.ctaPrimary}>
                {editorial.accountCta}
              </Link>
              {category !== "prayers" ? (
                <Link href={categoryPrayersHref(lang)} className={styles.ctaSecondary}>
                  {editorial.prayersCta}
                </Link>
              ) : null}
            </aside>
          </>
        )}

        <section className={styles.section} aria-labelledby="why-heading">
          <h2 id="why-heading">{editorial.whyTitle}</h2>
          <p>{editorial.why[0]}</p>
          <p className={styles.sectionFollow}>{editorial.why[1]}</p>
        </section>

        <section className={styles.section} aria-labelledby="how-heading">
          <h2 id="how-heading">{editorial.howTitle}</h2>
          <ol className={styles.howList}>
            {editorial.how.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ol>
        </section>

        {hasWorksheets ? (
          <aside className={styles.convertCard} aria-label={editorial.accountTitle}>
            <h2 className={styles.convertTitle}>{editorial.accountTitle}</h2>
            <Link href={categoryAccountHref()} className={styles.ctaPrimary}>
              {editorial.accountCta}
            </Link>
          </aside>
        ) : null}

        <section className={styles.section} aria-labelledby="explore-heading">
          <h2 id="explore-heading">{editorial.exploreTitle}</h2>
          <ul className={styles.exploreList}>
            {explore.map((item) => (
              <li key={item.category}>
                <Link href={item.href}>{categoryLabel(item.category, lang)}</Link>
              </li>
            ))}
            <li>
              <Link href={categoryHubHref(lang)}>{editorial.hubLink}</Link>
            </li>
            <li>
              <Link href="/">{editorial.homeLink}</Link>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

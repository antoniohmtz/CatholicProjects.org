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
  printableHubPath,
} from "../../lib/publicPrintables";
import { homePath } from "../../lib/languageRoutes";
import {
  RESOURCE_CATEGORIES,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
} from "../../lib/resources";
import { LibraryCategoryGrid, LibraryHubGrid } from "./LibraryBrowser";
import { isLibraryNeedId, sheetMatchesNeed } from "../../lib/printableKind";
import { coloringCollectionPath } from "../../lib/printablePaths";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import { PrintableBreadcrumbs, PrintableLangSwitch } from "./PrintableChrome";
import { LentHubExtras } from "./LentHubExtras";
import styles from "./printables.module.css";

const UI = {
  en: {
    home: "Home",
    printables: "Free Catholic Worksheets",
    title: "Free Catholic Worksheets",
    lede: "Free Catholic coloring pages, saint books and prayer sheets for catechism class, Catholic school and home. In English and Spanish, free for catechists, parishes and families.",
    open: "Open printable",
    comingTitle: "Coming soon",
    comingBody: "More worksheets for this topic are on the way. Check back soon, or browse the prayers already ready to print.",
    empty: "No worksheets in this category yet. More are coming soon.",
    comingSoon: "Coming soon",
    coloring: "Catholic Coloring Pages",
    coloringLead: "Browse free Catholic coloring pages",
  },
  es: {
    home: "Inicio",
    printables: "Hojas gratis para catecismo",
    title: "Hojas gratis para catecismo",
    lede: "Páginas para colorear, libritos de santos y hojas de oración católicas gratis para el catecismo, la escuela católica y el hogar. En español e inglés, gratis para catequistas, parroquias y familias.",
    open: "Abrir hoja",
    comingTitle: "Próximamente",
    comingBody: "Pronto habrá más hojas para este tema. Mientras tanto, puedes ver las oraciones que ya están listas para imprimir.",
    empty: "Aún no hay hojas en esta categoría. Pronto habrá más.",
    comingSoon: "Próximamente",
    coloring: "Dibujos católicos para colorear",
    coloringLead: "Ver dibujos católicos para colorear",
  },
} as const;

type HubProps = {
  lang: ResourceLang;
  printables: ResourceRecord[];
  populatedCategories: ResourceCategory[];
  need?: string;
  lcpOrientation?: PreviewOrientation;
};

export function PrintablesHubView({ lang, printables, populatedCategories, need, lcpOrientation = "pending" }: HubProps) {
  const t = UI[lang];
  const activeNeed = isLibraryNeedId(need) ? need : null;
  const featured = activeNeed ? printables.filter((item) => sheetMatchesNeed(item, activeNeed)) : printables;

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.wrap}>
        <div className={styles.topBar}>
          <PrintableBreadcrumbs items={[{ label: t.home, href: homePath(lang) }, { label: t.printables }]} />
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
                  {!populated ? ` · ${t.comingSoon}` : ""}
                </Link>
              </li>
            );
          })}
        </ul>

        {featured.length ? (
          <LibraryHubGrid lang={lang} printables={featured} openLabel={t.open} lcpOrientation={lcpOrientation} />
        ) : (
          <div className={styles.comingSoon}>
            <strong>{t.comingTitle}</strong>
            {t.comingBody}
          </div>
        )}

        <p className={styles.hubCollectionLink}>
          <Link href={coloringCollectionPath(lang)}>{t.coloringLead}</Link>
        </p>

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
  lcpOrientation?: PreviewOrientation;
};

export function PrintablesCategoryView({ lang, category, printables, populatedCategories, lcpOrientation = "pending" }: CategoryProps) {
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
              { label: t.home, href: homePath(lang) },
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
                {!populatedCategories.includes(item) ? ` · ${t.comingSoon}` : ""}
              </Link>
            </li>
          ))}
        </ul>

        {hasWorksheets ? (
          <section className={styles.worksheetsSection} aria-labelledby="worksheets-heading">
            <h2 id="worksheets-heading" className={styles.sectionTitle}>
              {editorial.worksheetsHeading}
            </h2>
            <LibraryCategoryGrid
              lang={lang}
              printables={printables}
              colorLabel={editorial.colorLabel}
              bwLabel={editorial.bwLabel}
              toggleLabel={editorial.toggleLabel}
              openPrintable={editorial.openPrintable}
              lcpOrientation={lcpOrientation}
            />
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
              <Link href={categoryAccountHref(lang)} className={styles.ctaPrimary}>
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

        {category === "lent-easter" ? <LentHubExtras lang={lang} printables={printables} /> : null}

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
            <Link href={categoryAccountHref(lang)} className={styles.ctaPrimary}>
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
              <Link href={coloringCollectionPath(lang)}>{t.coloring}</Link>
            </li>
            <li>
              <Link href={categoryHubHref(lang)}>{editorial.hubLink}</Link>
            </li>
            <li>
              <Link href={homePath(lang)}>{editorial.homeLink}</Link>
            </li>
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

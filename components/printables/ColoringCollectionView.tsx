import Link from "next/link";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import {
  COLORING_COLLECTION_COPY,
  coloringCollectionPath,
  coloringDetailHref,
  groupedColoringPrintables,
  seasonSubheading,
} from "../../lib/coloringCollection";
import { printableHubPath } from "../../lib/printablePaths";
import { homePath } from "../../lib/languageRoutes";
import { displayResourceTitle } from "../../lib/printableKind";
import { printablePreviewUrls } from "../../lib/printablePreviewUrls";
import type { ResourceLang, ResourceRecord } from "../../lib/resources";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import PrintableCardArt from "./PrintableCardArt";
import { PrintableBreadcrumbs, PrintableLangSwitch } from "./PrintableChrome";
import styles from "./printables.module.css";

type Props = {
  lang: ResourceLang;
  printables: ResourceRecord[];
  lcpOrientation?: PreviewOrientation;
};

export function ColoringCollectionView({ lang, printables, lcpOrientation = "pending" }: Props) {
  const t = COLORING_COLLECTION_COPY[lang];
  const groups = groupedColoringPrintables(printables, lang);
  const startIndexes = coloringStartIndexes(groups);

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.wrap}>
        <div className={styles.topBar}>
          <PrintableBreadcrumbs
            items={[
              { label: t.home, href: homePath(lang) },
              { label: t.printables, href: printableHubPath(lang) },
              { label: t.collection },
            ]}
          />
          <PrintableLangSwitch
            enHref={coloringCollectionPath("en")}
            esHref={coloringCollectionPath("es")}
            lang={lang}
          />
        </div>

        <header className={styles.hubHead}>
          <h1>{t.h1}</h1>
          <p>{t.lede}</p>
        </header>

        <section className={styles.section} aria-labelledby="coloring-intro">
          <h2 id="coloring-intro" className={styles.sectionTitle}>
            {lang === "es" ? "Para catequistas y padres" : "For catechists and parents"}
          </h2>
          <p>{t.intro}</p>
          <p className={styles.sectionFollow}>{t.accountNote}</p>
        </section>

        {groups.length ? (
          groups.map((group, groupIndex) => (
            <section key={group.id} className={styles.worksheetsSection} aria-labelledby={`coloring-${group.id}`}>
              <h2 id={`coloring-${group.id}`} className={styles.sectionTitle}>
                {group.heading}
              </h2>
              {group.id === "seasons" ? (
                seasonBlocks(group.items, lang).map((block, blockIndex) => (
                  <div key={block.heading} className={styles.coloringSeason}>
                    <h3 className={styles.coloringSeasonTitle}>{block.heading}</h3>
                    <ColoringGrid
                      lang={lang}
                      items={block.items}
                      openLabel={t.open}
                      startIndex={startIndexes[groupIndex] + seasonOffset(group.items, lang, blockIndex)}
                      lcpOrientation={lcpOrientation}
                    />
                  </div>
                ))
              ) : (
                <ColoringGrid
                  lang={lang}
                  items={group.items}
                  openLabel={t.open}
                  startIndex={startIndexes[groupIndex]}
                  lcpOrientation={lcpOrientation}
                />
              )}
            </section>
          ))
        ) : (
          <div className={styles.comingSoon}>
            <strong>{t.empty}</strong>
          </div>
        )}

        <section className={styles.section} aria-labelledby="coloring-how">
          <h2 id="coloring-how">{t.howTitle}</h2>
          <ol className={styles.howList}>
            {t.how.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="coloring-faq">
          <h2 id="coloring-faq">{t.faqTitle}</h2>
          <dl className={styles.faqList}>
            {t.faqs.map((item) => (
              <div key={item.q} className={styles.faqItem}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className={styles.collectionBack}>
          <Link href={printableHubPath(lang)}>{t.hub}</Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}

function coloringStartIndexes(groups: ReturnType<typeof groupedColoringPrintables>) {
  const starts: number[] = [];
  let total = 0;
  for (const group of groups) {
    starts.push(total);
    total += group.items.length;
  }
  return starts;
}

function seasonOffset(items: ResourceRecord[], lang: ResourceLang, blockIndex: number) {
  return seasonBlocks(items, lang)
    .slice(0, blockIndex)
    .reduce((sum, block) => sum + block.items.length, 0);
}

function seasonBlocks(items: ResourceRecord[], lang: ResourceLang) {
  const order = ["advent-christmas", "lent-easter", "liturgical-year"] as const;
  return order.flatMap((category) => {
    const inSeason = items.filter((item) => item.category === category);
    if (!inSeason.length) return [];
    return [{ heading: seasonSubheading(category, lang), items: inSeason }];
  });
}

function ColoringGrid({
  lang,
  items,
  openLabel,
  startIndex,
  lcpOrientation,
}: {
  lang: ResourceLang;
  items: ResourceRecord[];
  openLabel: string;
  startIndex: number;
  lcpOrientation: PreviewOrientation;
}) {
  return (
    <ul className={styles.grid}>
      {items.map((item, index) => {
        const title = displayResourceTitle(item, lang);
        const preview = printablePreviewUrls(item, lang);
        const href = coloringDetailHref(lang, item);
        const alt = lang === "es" ? `Vista previa de ${title}` : `${title} preview`;
        const absoluteIndex = startIndex + index;
        return (
          <li key={item.slug}>
            <Link href={href} className={styles.card}>
              {preview.color ? (
                <PrintableCardArt
                  src={preview.color}
                  alt={alt}
                  lang={lang}
                  priority={absoluteIndex === 0}
                  initialOrientation={absoluteIndex === 0 ? lcpOrientation : "pending"}
                  sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 400px"
                />
              ) : (
                <div className={styles.cardArt}>
                  <span className={styles.previewFallback}>{title}</span>
                </div>
              )}
              <p className={styles.cardType}>{lang === "es" ? "Para colorear" : "Coloring Page"}</p>
              <h2>{title}</h2>
              <span className={styles.cardCta}>{openLabel} →</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

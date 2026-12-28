import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../SiteFooter";
import SiteNav from "../SiteNav";
import {
  categoryLabel,
  getPrintableSeoContent,
  printableCategoryPath,
  printableDetailPath,
  printableHubPath,
  printablePreviewUrls,
  type PrintableSeoContent,
} from "../../lib/publicPrintables";
import type { PrintablePreviewView } from "../../lib/printablePreviewGallery";
import { resourceTitle, type ResourceLang, type ResourceRecord } from "../../lib/resources";
import DiscoverDownloadCta from "./DiscoverDownloadCta";
import PrintablePreviewGallery from "./PrintablePreviewGallery";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import { PrintableBreadcrumbs, PrintableLangSwitch } from "./PrintableChrome";
import styles from "./printables.module.css";

const UI = {
  en: {
    home: "Home",
    printables: "Printables",
    open: "View printable",
    previewNote: "Clean, print-ready PDF available free with an account.",
  },
  es: {
    home: "Inicio",
    printables: "Imprimibles",
    open: "Ver hoja",
    previewNote: "PDF limpio y listo para imprimir, gratis con tu cuenta.",
  },
} as const;

type Props = {
  lang: ResourceLang;
  resource: ResourceRecord;
  related: ResourceRecord[];
  content: PrintableSeoContent;
  previewViews: PrintablePreviewView[];
};

export default function DiscoverView({ lang, resource, related, content, previewViews }: Props) {
  const t = UI[lang];
  const title = resourceTitle(resource, lang);
  const enHref = printableDetailPath("en", resource.category, resource.slug);
  const esHref = printableDetailPath("es", resource.category, resource.slug);
  const categoryHref = printableCategoryPath(lang, resource.category);
  const returnPath = printableDetailPath(lang, resource.category, resource.slug);

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.wrap}>
        <div className={styles.topBar}>
          <PrintableBreadcrumbs
            items={[
              { label: t.home, href: "/" },
              { label: t.printables, href: printableHubPath(lang) },
              { label: categoryLabel(resource.category, lang), href: categoryHref },
              { label: title },
            ]}
          />
          <PrintableLangSwitch enHref={enHref} esHref={esHref} lang={lang} />
        </div>

        <section className={styles.hero}>
          <div className={styles.previewCol}>
            <PrintablePreviewGallery title={title} views={previewViews} lang={lang} priority />
            <p className={styles.previewNote}>{t.previewNote}</p>
          </div>

          <div className={styles.convertCard}>
            {content.tags.length ? (
              <ul className={styles.tags}>
                {content.tags.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
            <h1>{content.h1}</h1>
            <p className={styles.summary}>{content.summary}</p>
            {content.packageNote ? <p className={styles.packageNote}>{content.packageNote}</p> : null}
            <div className={styles.heroIncluded}>
              <h2>{content.includedHeading}</h2>
              <ul className={styles.includeList}>
                {content.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <DiscoverDownloadCta lang={lang} resource={resource} returnPath={returnPath} />
          </div>
        </section>

        {content.prayerText ? (
          <section className={styles.section} aria-labelledby="prayer-heading">
            <h2 id="prayer-heading">{content.prayerHeading}</h2>
            <p className={styles.prayerBox}>{content.prayerText}</p>
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="classroom-heading">
          <h2 id="classroom-heading">{content.classroomHeading}</h2>
          <p>{content.classroom}</p>
        </section>

        <section className={styles.section} aria-labelledby="included-heading">
          <h2 id="included-heading">{content.includedHeading}</h2>
          <ul className={styles.includeList}>
            {content.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {related.length ? (
          <section className={styles.section} aria-labelledby="related-heading">
            <h2 id="related-heading">{content.relatedHeading}</h2>
            <ul className={styles.relatedGrid}>
              {related.map((item) => {
                const relatedTitle = resourceTitle(item, lang);
                const relatedPreview = printablePreviewUrls(item, lang).color;
                const relatedContent = getPrintableSeoContent(item, lang);
                return (
                  <li key={item.slug}>
                    <Link
                      href={printableDetailPath(lang, item.category, item.slug)}
                      className={styles.relatedCard}
                    >
                      <span className={styles.relatedThumb}>
                        {relatedPreview ? (
                          <ProtectedWorksheetPreview lang={lang}>
                            <Image
                              src={relatedPreview}
                              alt=""
                              fill
                              sizes="72px"
                              draggable={false}
                              className={styles.sheetProtected}
                            />
                          </ProtectedWorksheetPreview>
                        ) : null}
                      </span>
                      <span className={styles.relatedCopy}>
                        <strong>{relatedTitle}</strong>
                        <span>{relatedContent.tags[0] || t.open}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </div>
  );
}

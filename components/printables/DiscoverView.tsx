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
  absoluteUrl,
  type PrintableSeoContent,
} from "../../lib/publicPrintables";
import type { PrintablePreviewView } from "../../lib/printablePreviewGallery";
import type { PreviewOrientation } from "../../lib/previewOrientation";
import { displayResourceTitle } from "../../lib/printableKind";
import { type ResourceLang, type ResourceRecord } from "../../lib/resources";
import { homePath } from "../../lib/languageRoutes";
import DiscoverDownloadCta from "./DiscoverDownloadCta";
import SheetShareButton from "./SheetShareButton";
import PrintablePreviewGallery from "./PrintablePreviewGallery";
import RelatedPreviewThumb from "./RelatedPreviewThumb";
import { PrintableBreadcrumbs, PrintableLangSwitch } from "./PrintableChrome";
import StorybookStory from "./StorybookStory";
import type { StorybookStoryData } from "../../lib/storybooks";
import { saintStoryBackLinkForPrintable } from "../../lib/saintPrintableLinks";
import styles from "./printables.module.css";

const UI = {
  en: {
    home: "Home",
    printables: "Free Catholic Worksheets",
    open: "View printable",
    previewNote: "Clean, print-ready PDF available free with an account.",
    relatedPrintables: "Related printables",
  },
  es: {
    home: "Inicio",
    printables: "Hojas gratis para catecismo",
    open: "Ver hoja",
    previewNote: "PDF limpio y listo para imprimir, gratis con tu cuenta.",
    relatedPrintables: "Imprimibles relacionados",
  },
} as const;

type Props = {
  lang: ResourceLang;
  resource: ResourceRecord;
  related: ResourceRecord[];
  curatedRelated?: ResourceRecord[];
  story?: StorybookStoryData | null;
  content: PrintableSeoContent;
  previewViews: PrintablePreviewView[];
  previewOrientation?: PreviewOrientation;
};

function RelatedPrintableList({
  lang,
  items,
  heading,
  headingId,
  openLabel,
}: {
  lang: ResourceLang;
  items: ResourceRecord[];
  heading: string;
  headingId: string;
  openLabel: string;
}) {
  if (!items.length) return null;
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      <ul className={styles.relatedGrid}>
        {items.map((item) => {
          const relatedTitle = displayResourceTitle(item, lang);
          const relatedPreview = printablePreviewUrls(item, lang).color;
          const relatedContent = getPrintableSeoContent(item, lang);
          return (
            <li key={item.slug}>
              <Link href={printableDetailPath(lang, item.category, item.slug)} className={styles.relatedCard}>
                <span className={styles.relatedThumb}>
                  {relatedPreview ? (
                    <RelatedPreviewThumb
                      src={relatedPreview}
                      lang={lang}
                      alt={
                        lang === "es"
                          ? `Vista previa de ${relatedTitle}`
                          : `${relatedTitle} preview`
                      }
                    />
                  ) : null}
                </span>
                <span className={styles.relatedCopy}>
                  <strong>{relatedTitle}</strong>
                  <span>{relatedContent.tags[0] || openLabel}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function DiscoverView({
  lang,
  resource,
  related,
  curatedRelated = [],
  story = null,
  content,
  previewViews,
  previewOrientation = "pending",
}: Props) {
  const t = UI[lang];
  const title = displayResourceTitle(resource, lang);
  const enHref = printableDetailPath("en", resource.category, resource.slug);
  const esHref = printableDetailPath("es", resource.category, resource.slug);
  const categoryHref = printableCategoryPath(lang, resource.category);
  const returnPath = printableDetailPath(lang, resource.category, resource.slug);
  const storyBackLink = saintStoryBackLinkForPrintable(resource.slug, lang);

  return (
    <div className={styles.page}>
      <SiteNav />
      <main className={styles.wrap}>
        <div className={styles.topBar}>
          <PrintableBreadcrumbs
            items={[
              { label: t.home, href: homePath(lang) },
              { label: t.printables, href: printableHubPath(lang) },
              { label: categoryLabel(resource.category, lang), href: categoryHref },
              { label: title },
            ]}
          />
          <PrintableLangSwitch enHref={enHref} esHref={esHref} lang={lang} />
        </div>

        <section className={styles.hero}>
          <div className={styles.previewCol}>
            <PrintablePreviewGallery title={title} views={previewViews} lang={lang} priority initialOrientation={previewOrientation} />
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
            {storyBackLink ? (
              <p className={styles.storyBack}>
                <Link href={storyBackLink.href}>{storyBackLink.label}</Link>
              </p>
            ) : null}
            {content.packageNote ? <p className={styles.packageNote}>{content.packageNote}</p> : null}
            <DiscoverDownloadCta lang={lang} resource={resource} returnPath={returnPath} />
            <SheetShareButton lang={lang} title={content.h1} url={absoluteUrl(returnPath)} />
          </div>
        </section>

        {content.prayerText ? (
          <section className={styles.section} aria-labelledby="prayer-heading">
            <h2 id="prayer-heading">{content.prayerHeading}</h2>
            <p className={styles.prayerBox}>{content.prayerText}</p>
          </section>
        ) : null}

        {story ? <StorybookStory lang={lang} story={story} /> : null}

        {content.classroom ? (
          <section className={styles.section} aria-labelledby="classroom-heading">
            <h2 id="classroom-heading">{content.classroomHeading}</h2>
            <p>{content.classroom}</p>
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="included-heading">
          <h2 id="included-heading">{content.includedHeading}</h2>
          <ul className={styles.includeList}>
            {content.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <RelatedPrintableList
          lang={lang}
          items={curatedRelated}
          heading={t.relatedPrintables}
          headingId="related-printables-heading"
          openLabel={t.open}
        />

        <RelatedPrintableList
          lang={lang}
          items={related}
          heading={content.relatedHeading}
          headingId="related-heading"
          openLabel={t.open}
        />
      </main>
      <SiteFooter />
    </div>
  );
}

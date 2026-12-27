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
import { resourceTitle, type ResourceLang, type ResourceRecord } from "../../lib/resources";
import PrintablePreviewToggle from "./PrintablePreviewToggle";
import ProtectedWorksheetPreview from "./ProtectedWorksheetPreview";
import { PrintableBreadcrumbs, PrintableLangSwitch } from "./PrintableChrome";
import styles from "./printables.module.css";

const CREATE_HREF = "/portal/login?tab=create&next=/portal";
const SIGNIN_HREF = "/portal/login?next=/portal";

const UI = {
  en: {
    home: "Home",
    printables: "Printables",
    color: "Color Cover",
    bw: "B&W Activity",
    toggle: "Worksheet preview",
    download: "Download Free PDF (Create Free Account)",
    signIn: "Already have an account? Sign in to download",
    reassure: "Free forever for catechists, parishes, and families. No credit card.",
    open: "View printable",
    previewNote: "Clean, print-ready PDF available free with an account.",
  },
  es: {
    home: "Inicio",
    printables: "Imprimibles",
    color: "Portada a color",
    bw: "Actividad B&N",
    toggle: "Vista previa de la hoja",
    download: "Descargar PDF Gratis (Crear Cuenta Gratis)",
    signIn: "¿Ya tienes cuenta? Inicia sesión para descargar",
    reassure: "Gratis para siempre para catequistas, parroquias y familias. Sin tarjeta de crédito.",
    open: "Ver hoja",
    previewNote: "PDF limpio y listo para imprimir, gratis con tu cuenta.",
  },
} as const;

type Props = {
  lang: ResourceLang;
  resource: ResourceRecord;
  related: ResourceRecord[];
  content: PrintableSeoContent;
};

export default function DiscoverView({ lang, resource, related, content }: Props) {
  const t = UI[lang];
  const title = resourceTitle(resource, lang);
  const previews = printablePreviewUrls(resource, lang);
  const enHref = printableDetailPath("en", resource.category, resource.slug);
  const esHref = printableDetailPath("es", resource.category, resource.slug);
  const categoryHref = printableCategoryPath(lang, resource.category);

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
            <PrintablePreviewToggle
              title={title}
              colorSrc={previews.color}
              bwSrc={previews.bw}
              colorLabel={t.color}
              bwLabel={t.bw}
              toggleLabel={t.toggle}
              lang={lang}
              priority
            />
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
            <Link href={CREATE_HREF} className={styles.ctaPrimary}>
              {t.download}
            </Link>
            <Link href={SIGNIN_HREF} className={styles.ctaSecondary}>
              {t.signIn}
            </Link>
            <p className={styles.reassure}>{t.reassure}</p>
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

import Link from "next/link";
import { LANDING_COPY, type Lang } from "../app/landingCopy";
import { printableCategoryPath } from "../lib/publicPrintables";
import CategoryBanner, { CATEGORY_KINDS } from "./CategoryBanner";
import { RESOURCE_CATEGORIES, type ResourceCategory } from "../lib/resources";
import styles from "./categoryCards.module.css";

const COPY: Record<ResourceCategory, {
  title: "catPrayersTitle" | "catMassTitle" | "catSacramentTitle" | "catSaintsTitle" | "catAdventTitle" | "catLentTitle" | "catYearTitle";
  text: "catPrayersText" | "catMassText" | "catSacramentText" | "catSaintsText" | "catAdventText" | "catLentText" | "catYearText";
}> = {
  prayers: { title: "catPrayersTitle", text: "catPrayersText" },
  mass: { title: "catMassTitle", text: "catMassText" },
  sacraments: { title: "catSacramentTitle", text: "catSacramentText" },
  saints: { title: "catSaintsTitle", text: "catSaintsText" },
  "advent-christmas": { title: "catAdventTitle", text: "catAdventText" },
  "lent-easter": { title: "catLentTitle", text: "catLentText" },
  "liturgical-year": { title: "catYearTitle", text: "catYearText" },
};

export default function CategoryCollection({
  lang,
  headingLevel = 3,
}: {
  lang: Lang;
  headingLevel?: 2 | 3;
}) {
  const t = LANDING_COPY[lang];
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <ul className={styles.grid}>
      {RESOURCE_CATEGORIES.map((category) => {
        const kind = CATEGORY_KINDS[category];
        const featured = category === "prayers";
        return (
          <li key={category} className={featured ? styles.featuredItem : undefined}>
            <Link
              href={printableCategoryPath(lang, category)}
              className={`${styles.card} ${featured ? styles.featured : ""}`}
              data-category={kind}
            >
              <CategoryBanner kind={kind} lang={lang} variant={featured ? "featured" : "default"} />
              <span className={styles.body}>
                <Heading className={styles.title}>{t[COPY[category].title]}</Heading>
                <span className={styles.description}>{t[COPY[category].text]}</span>
                <span className={styles.footer}>
                  <span className={styles.meta}>{featured ? t.categoryPrayersMeta : t.categoryPill}</span>
                  <em className={styles.cta}>{featured ? t.categoryPrayersCta : t.categoryCta}</em>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

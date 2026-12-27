import styles from "./categoryBanner.module.css";

export type CategoryKind = "prayers" | "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const MEDALLIONS: Record<CategoryKind, string> = {
  prayers: "/images/categories/prayers.svg",
  mass: "/images/categories/mass.webp",
  sacraments: "/images/categories/sacraments.webp",
  saints: "/images/categories/saints.webp",
  advent: "/images/categories/advent-christmas.webp",
  lent: "/images/categories/lent-easter.webp",
  year: "/images/categories/liturgical-year.webp",
};

export default function CategoryBanner({
  kind,
  compact = false,
}: {
  kind: CategoryKind;
  lang?: "en" | "es";
  compact?: boolean;
}) {
  return (
    <span className={`${styles.banner} ${styles[kind]} ${compact ? styles.compact : ""}`}>
      <img className={styles.medallion} src={MEDALLIONS[kind]} alt="" width={512} height={512} />
    </span>
  );
}

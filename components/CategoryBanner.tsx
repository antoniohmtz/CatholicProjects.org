import styles from "./categoryBanner.module.css";

export type CategoryKind = "prayers" | "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const MEDALLIONS: Record<CategoryKind, string> = {
  prayers: "/images/categories/prayers.svg",
  mass: "/images/categories/mass.svg",
  sacraments: "/images/categories/sacraments.svg",
  saints: "/images/categories/saints.svg",
  advent: "/images/categories/advent-christmas.svg",
  lent: "/images/categories/lent-easter.svg",
  year: "/images/categories/liturgical-year.svg",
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

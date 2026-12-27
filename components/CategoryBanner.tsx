import type { ResourceCategory } from "../lib/resources";
import styles from "./categoryBanner.module.css";

export type CategoryKind = "prayers" | "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

export const CATEGORY_KINDS: Record<ResourceCategory, CategoryKind> = {
  prayers: "prayers",
  mass: "mass",
  sacraments: "sacraments",
  saints: "saints",
  "advent-christmas": "advent",
  "lent-easter": "lent",
  "liturgical-year": "year",
};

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
  variant = "default",
}: {
  kind: CategoryKind;
  lang?: "en" | "es";
  compact?: boolean;
  variant?: "default" | "featured" | "small";
}) {
  const variantClass = variant === "default" ? "" : styles[variant];
  return (
    <span className={`${styles.banner} ${styles[kind]} ${variantClass} ${compact ? styles.compact : ""}`}>
      <img className={styles.medallion} src={MEDALLIONS[kind]} alt="" width={512} height={512} />
    </span>
  );
}

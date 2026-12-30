import CategoryIcon, { type CategoryKind } from "./CategoryIcons";
import styles from "./categoryBanner.module.css";

export type { CategoryKind };

const MEDALLION_ALT: Record<CategoryKind, { en: string; es: string }> = {
  prayers: { en: "Catholic prayers worksheet category", es: "Categoría de hojas de oraciones católicas" },
  mass: { en: "The Mass worksheet category", es: "Categoría de hojas de la Santa Misa" },
  sacraments: { en: "Sacraments worksheet category", es: "Categoría de hojas de los sacramentos" },
  saints: { en: "Lives of the saints worksheet category", es: "Categoría de hojas de las vidas de los santos" },
  bible: { en: "Bible Stories worksheet category", es: "Categoría de hojas de historias bíblicas" },
  advent: { en: "Advent and Christmas worksheet category", es: "Categoría de hojas de Adviento y Navidad" },
  lent: { en: "Lent and Easter worksheet category", es: "Categoría de hojas de Cuaresma y Pascua" },
  year: { en: "Liturgical year worksheet category", es: "Categoría de hojas del año litúrgico" },
};

export default function CategoryBanner({
  kind,
  lang = "en",
  compact = false,
}: {
  kind: CategoryKind;
  lang?: "en" | "es";
  compact?: boolean;
}) {
  return (
    <span
      className={`${styles.banner} ${compact ? styles.compact : ""}`}
      role="img"
      aria-label={MEDALLION_ALT[kind][lang]}
    >
      <CategoryIcon kind={kind} className={styles.icon} />
    </span>
  );
}

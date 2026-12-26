import Image from "next/image";
import styles from "./categoryBanner.module.css";

export type CategoryKind = "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const SHEETS: Record<CategoryKind, { front: string; back: string }> = {
  mass: {
    front: "/resources/mass-worksheet.jpg",
    back: "/resources/sacraments-worksheet.jpg",
  },
  sacraments: {
    front: "/resources/sacraments-worksheet.jpg",
    back: "/resources/mass-worksheet.jpg",
  },
  saints: {
    front: "/resources/st-augustine-mini-stand-up-saint.png",
    back: "/resources/st-joseph-worksheet.png",
  },
  advent: {
    front: "/resources/mary-mother-of-god-worksheet.png",
    back: "/resources/our-lady-of-guadalupe-worksheet.png",
  },
  lent: {
    front: "/resources/lent-easter-worksheet.jpg",
    back: "/resources/liturgical-year-worksheet.jpg",
  },
  year: {
    front: "/resources/liturgical-year-worksheet.jpg",
    back: "/resources/lent-easter-worksheet.jpg",
  },
};

function Paper({ src, side }: { src: string; side: "front" | "back" }) {
  return (
    <span className={side === "front" ? styles.sheetFront : styles.sheetBack}>
      <Image src={src} alt="" width={432} height={576} className={styles.sheetImage} />
    </span>
  );
}

export default function CategoryBanner({ kind }: { kind: CategoryKind; lang: "en" | "es" }) {
  const sheets = SHEETS[kind];
  return (
    <span className={`${styles.banner} ${styles[kind]}`}>
      {kind === "year" ? (
        <span className={styles.ribbon} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      ) : null}
      {kind === "advent" ? <span className={styles.goldLine} aria-hidden="true" /> : null}
      <Paper src={sheets.back} side="back" />
      <Paper src={sheets.front} side="front" />
    </span>
  );
}

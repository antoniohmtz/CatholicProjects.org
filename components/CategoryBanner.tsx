import Image from "next/image";
import styles from "./categoryBanner.module.css";

export type CategoryKind = "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const SHEET_COPY = {
  en: {
    mass: "Parts of the Holy Mass",
    massItems: ["Sign of the Cross", "Liturgy of the Word", "Liturgy of the Eucharist"],
    sacraments: "The Seven Sacraments",
    sacramentItems: ["1. Baptism", "2. Reconciliation", "3. First Communion"],
    lent: "Walking Through Lent",
    lentItems: ["Pray", "Fast", "Give"],
    year: "The Church Year",
    yearItems: ["Advent", "Christmas", "Lent", "Easter"],
    name: "Name: ________",
  },
  es: {
    mass: "Partes de la Santa Misa",
    massItems: ["Señal de la Cruz", "Liturgia de la Palabra", "Liturgia Eucarística"],
    sacraments: "Los siete sacramentos",
    sacramentItems: ["1. Bautismo", "2. Reconciliación", "3. Primera Comunión"],
    lent: "Caminando por la Cuaresma",
    lentItems: ["Rezar", "Ayunar", "Dar"],
    year: "El año de la Iglesia",
    yearItems: ["Adviento", "Navidad", "Cuaresma", "Pascua"],
    name: "Nombre: ________",
  },
} as const;

function MiniSheet({ kind, lang }: { kind: CategoryKind; lang: "en" | "es" }) {
  const t = SHEET_COPY[lang];
  if (kind === "mass") {
    return (
      <div className={styles.mini}>
        <p className={styles.miniTitle}>{t.mass}</p>
        <svg viewBox="0 0 80 54" className={styles.miniArt} aria-hidden="true">
          <circle cx="40" cy="10" r="6" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <path d="M26 22h28c0 9-6 15-14 15s-14-6-14-15Z" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <path d="M40 37v8M30 48h20" fill="none" stroke="#1a1410" strokeWidth="1.4" />
        </svg>
        <ul className={styles.checks}>
          {t.massItems.map((item) => (
            <li key={item}>□ {item}</li>
          ))}
        </ul>
      </div>
    );
  }
  if (kind === "sacraments") {
    return (
      <div className={styles.mini}>
        <p className={styles.miniTitle}>{t.sacraments}</p>
        <svg viewBox="0 0 80 48" className={styles.miniArt} aria-hidden="true">
          <path d="M18 30c0-8 6-15 14-17 8 2 14 9 14 17" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <path d="M24 30c1-5 4-9 8-11 4 2 7 6 8 11" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <path d="M32 13v17" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <rect x="52" y="18" width="10" height="16" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <path d="M57 12v6M54 12c1.5-3 4.5-3 6 0" fill="none" stroke="#1a1410" strokeWidth="1.4" />
        </svg>
        <ul className={styles.lines}>
          {t.sacramentItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
  if (kind === "lent") {
    return (
      <div className={styles.mini}>
        <p className={styles.miniTitle}>{t.lent}</p>
        <svg viewBox="0 0 80 46" className={styles.miniArt} aria-hidden="true">
          <path d="M28 6v34M18 16h20" fill="none" stroke="#1a1410" strokeWidth="1.6" />
          <path d="M48 34c8-10 16-16 24-18-2 8-8 16-18 22" fill="none" stroke="#1a1410" strokeWidth="1.4" />
          <path d="M52 28c4-2 8-3 12-3" fill="none" stroke="#1a1410" strokeWidth="1.2" />
        </svg>
        <div className={styles.boxes}>
          {t.lentItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className={styles.mini}>
      <p className={styles.miniTitle}>{t.year}</p>
      <div className={styles.wheel} aria-hidden="true">
        {t.yearItems.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <p className={styles.nameLine}>{t.name}</p>
    </div>
  );
}

function Paper({
  kind,
  lang,
  side,
}: {
  kind: CategoryKind;
  lang: "en" | "es";
  side: "front" | "back";
}) {
  const photo =
    kind === "saints"
      ? side === "front"
        ? "/resources/st-augustine-mini-stand-up-saint.png"
        : "/resources/st-joseph-worksheet.png"
      : kind === "advent"
        ? side === "front"
          ? "/resources/mary-mother-of-god-worksheet.png"
          : "/resources/our-lady-of-guadalupe-worksheet.png"
        : null;

  return (
    <span className={side === "front" ? styles.sheetFront : styles.sheetBack}>
      {photo ? (
        <Image src={photo} alt="" width={432} height={576} className={styles.sheetImage} />
      ) : (
        <MiniSheet kind={kind} lang={lang} />
      )}
    </span>
  );
}

export default function CategoryBanner({ kind, lang }: { kind: CategoryKind; lang: "en" | "es" }) {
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
      <Paper kind={kind} lang={lang} side="back" />
      <Paper kind={kind} lang={lang} side="front" />
    </span>
  );
}

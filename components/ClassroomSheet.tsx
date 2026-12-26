import styles from "./classroomSheet.module.css";

export type SheetKind = "joseph" | "mary" | "guadalupe" | "mass" | "sacraments" | "saints" | "year" | "library";

const COPY: Record<SheetKind, { en: { kicker: string; title: string; fact: string; prayer: string }; es: { kicker: string; title: string; fact: string; prayer: string } }> = {
  joseph: {
    en: { kicker: "Feast · 19 March", title: "Saint Joseph", fact: "Lily and carpenter’s square", prayer: "Saint Joseph, pray for us." },
    es: { kicker: "Fiesta · 19 de marzo", title: "San José", fact: "Azucena y escuadra de carpintero", prayer: "San José, ruega por nosotros." },
  },
  mary: {
    en: { kicker: "Solemnity · 1 January", title: "Mary, Mother of God", fact: "Marian monogram and rose", prayer: "Holy Mary, pray for us." },
    es: { kicker: "Solemnidad · 1 de enero", title: "Santa María, Madre de Dios", fact: "Monograma mariano y rosa", prayer: "Santa María, ruega por nosotros." },
  },
  guadalupe: {
    en: { kicker: "Feast · 12 December", title: "Our Lady of Guadalupe", fact: "Rays of light and roses", prayer: "Our Lady of Guadalupe, pray for us." },
    es: { kicker: "Fiesta · 12 de diciembre", title: "Nuestra Señora de Guadalupe", fact: "Rayos de luz y rosas", prayer: "Nuestra Señora de Guadalupe, ruega por nosotros." },
  },
  mass: {
    en: { kicker: "Parish CCD", title: "The Holy Mass", fact: "Chalice and host", prayer: "Lord, I am not worthy." },
    es: { kicker: "Catequesis parroquial", title: "La Santa Misa", fact: "Cáliz y hostia", prayer: "Señor, no soy digno." },
  },
  sacraments: {
    en: { kicker: "Parish CCD", title: "First Communion", fact: "Host, water, and flame", prayer: "Come, Holy Spirit." },
    es: { kicker: "Catequesis parroquial", title: "Primera Comunión", fact: "Hostia, agua y llama", prayer: "Ven, Espíritu Santo." },
  },
  saints: {
    en: { kicker: "Parish & home", title: "Lives of the Saints", fact: "Cross and halo", prayer: "All saints, pray for us." },
    es: { kicker: "Parroquia y hogar", title: "Vidas de los santos", fact: "Cruz y aureola", prayer: "Santos todos, rogad por nosotros." },
  },
  year: {
    en: { kicker: "Parish CCD", title: "The Liturgical Year", fact: "Seasons of the Church", prayer: "Glory be to the Father." },
    es: { kicker: "Catequesis parroquial", title: "El Año Litúrgico", fact: "Tiempos de la Iglesia", prayer: "Gloria al Padre." },
  },
  library: {
    en: { kicker: "Parish & home", title: "Saint Stories", fact: "Feast, patronage, prayer", prayer: "Pray for us." },
    es: { kicker: "Parroquia y hogar", title: "Historias de santos", fact: "Fiesta, patrocinio, oración", prayer: "Ruega por nosotros." },
  },
};

function Emblem({ kind }: { kind: SheetKind }) {
  if (kind === "joseph") {
    return (
      <svg viewBox="0 0 88 72" aria-hidden="true">
        <path d="M28 58c0-16 6-28 16-36 10 8 16 20 16 36" fill="none" stroke="#6E1926" strokeWidth="1.4" />
        <path d="M44 22c-2 8-8 12-14 14 6 1 11 5 14 12 3-7 8-11 14-12-6-2-12-6-14-14Z" fill="none" stroke="#9E7328" strokeWidth="1.3" />
        <path d="M44 48v14" stroke="#3F6B3A" strokeWidth="1.3" />
        <path d="M58 18h16v4H62v28h-4V18Z" fill="none" stroke="#1A1410" strokeWidth="1.3" />
      </svg>
    );
  }
  if (kind === "mary") {
    return (
      <svg viewBox="0 0 88 72" aria-hidden="true">
        <path d="M28 28h32l-4 8H32l-4-8Z" fill="none" stroke="#9E7328" strokeWidth="1.3" />
        <path d="M32 28 36 18l8 8 8-8 4 10" fill="none" stroke="#9E7328" strokeWidth="1.3" />
        <circle cx="36" cy="16" r="1.4" fill="#9E7328" />
        <circle cx="44" cy="13" r="1.4" fill="#9E7328" />
        <circle cx="52" cy="16" r="1.4" fill="#9E7328" />
        <text x="44" y="52" textAnchor="middle" fill="#6E1926" fontFamily="Georgia, serif" fontSize="16" fontWeight="700">AM</text>
        <path d="M62 50c4-6 10-6 12 0-4 2-8 2-12 0Z" fill="none" stroke="#6E1926" strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === "guadalupe") {
    return (
      <svg viewBox="0 0 88 72" aria-hidden="true">
        <circle cx="44" cy="34" r="10" fill="none" stroke="#9E7328" strokeWidth="1.3" />
        <path d="M44 14v8M44 46v8M24 34h8M56 34h8M30 20l6 6M52 42l6 6M58 20l-6 6M36 42l-6 6" stroke="#9E7328" strokeWidth="1.2" />
        <path d="M22 58c4-5 8-5 10 0M56 58c4-5 8-5 10 0" fill="none" stroke="#6E1926" strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === "mass") {
    return (
      <svg viewBox="0 0 88 72" aria-hidden="true">
        <circle cx="44" cy="18" r="7" fill="none" stroke="#6E1926" strokeWidth="1.3" />
        <path d="M30 32h28c0 12-6 18-14 18s-14-6-14-18Z" fill="none" stroke="#9E7328" strokeWidth="1.4" />
        <path d="M44 50v8M34 60h20" stroke="#9E7328" strokeWidth="1.4" />
      </svg>
    );
  }
  if (kind === "sacraments") {
    return (
      <svg viewBox="0 0 88 72" aria-hidden="true">
        <circle cx="30" cy="28" r="8" fill="none" stroke="#9E7328" strokeWidth="1.3" />
        <path d="M48 40c0-10 8-16 8-16s8 6 8 16a8 8 0 0 1-16 0Z" fill="none" stroke="#3F6B3A" strokeWidth="1.3" />
        <path d="M28 52c6-8 10-8 14 0" fill="none" stroke="#6E1926" strokeWidth="1.3" />
      </svg>
    );
  }
  if (kind === "year") {
    return (
      <svg viewBox="0 0 88 72" aria-hidden="true">
        <circle cx="44" cy="36" r="18" fill="none" stroke="#9E7328" strokeWidth="1.4" />
        <circle cx="44" cy="36" r="4" fill="none" stroke="#6E1926" strokeWidth="1.2" />
        <path d="M44 18v6M44 48v6M26 36h6M56 36h6" stroke="#1A1410" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 88 72" aria-hidden="true">
      <circle cx="44" cy="28" r="12" fill="none" stroke="#9E7328" strokeWidth="1.3" />
      <path d="M44 16v24M34 26h20" stroke="#6E1926" strokeWidth="1.5" />
      <path d="M28 54h32" stroke="#1A1410" strokeWidth="1.1" />
    </svg>
  );
}

export default function ClassroomSheet({
  kind,
  lang,
  compact = false,
}: {
  kind: SheetKind;
  lang: "en" | "es";
  compact?: boolean;
}) {
  const t = COPY[kind][lang];
  return (
    <div className={`${styles.sheet} ${compact ? styles.compact : ""}`}>
      <p className={styles.cross} aria-hidden="true">✝</p>
      <p className={styles.kicker}>{t.kicker}</p>
      <p className={styles.title}>{t.title}</p>
      <div className={styles.emblem}>
        <Emblem kind={kind} />
      </div>
      <div className={styles.block}>
        <span>{lang === "es" ? "Datos" : "Quick Facts"}</span>
        <p>{t.fact}</p>
      </div>
      <div className={styles.block}>
        <span>{lang === "es" ? "Oración" : "Prayer"}</span>
        <p>{t.prayer}</p>
      </div>
      <div className={styles.lines} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

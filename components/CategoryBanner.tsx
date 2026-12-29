"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./categoryBanner.module.css";

export type CategoryKind = "prayers" | "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const MEDALLIONS: Record<CategoryKind, string> = {
  prayers: "/images/categories/prayers.webp",
  mass: "/images/categories/mass.webp",
  sacraments: "/images/categories/sacraments.webp",
  saints: "/images/categories/saints.webp",
  advent: "/images/categories/advent-christmas.webp",
  lent: "/images/categories/lent-easter.webp",
  year: "/images/categories/liturgical-year.svg",
};

const MEDALLION_ALT: Record<CategoryKind, { en: string; es: string }> = {
  prayers: { en: "Catholic prayers worksheet category", es: "Categoría de hojas de oraciones católicas" },
  mass: { en: "The Mass worksheet category", es: "Categoría de hojas de la Santa Misa" },
  sacraments: { en: "Sacraments worksheet category", es: "Categoría de hojas de los sacramentos" },
  saints: { en: "Lives of the saints worksheet category", es: "Categoría de hojas de las vidas de los santos" },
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
  const ref = useRef<HTMLSpanElement | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || show) return;
    if (!("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [show]);

  return (
    <span ref={ref} className={`${styles.banner} ${styles[kind]} ${compact ? styles.compact : ""}`}>
      {show ? (
        <img className={styles.medallion} src={MEDALLIONS[kind]} alt={MEDALLION_ALT[kind][lang]} width={512} height={512} decoding="async" />
      ) : (
        <span className={styles.medallion} aria-hidden="true" />
      )}
    </span>
  );
}

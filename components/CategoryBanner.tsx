import styles from "./categoryBanner.module.css";

export type CategoryKind = "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const CREAM = "#F7E7C4";
const GOLD = "#E6C98A";
const WHITE = "#FFFFFF";
const STROKE = 1.75;

const line = {
  fill: "none",
  stroke: CREAM,
  strokeWidth: STROKE,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const goldLine = {
  ...line,
  stroke: GOLD,
};

function MassEmblem() {
  return (
    <svg viewBox="0 0 64 64" className={styles.emblem} aria-hidden="true">
      <g {...line}>
        <path d="M32 4.5v4" />
        <path d="M24.2 6.8 26.4 10" />
        <path d="M39.8 6.8 37.6 10" />
        <path d="M19.4 11.2 22.4 13.4" />
        <path d="M44.6 11.2 41.6 13.4" />
        <circle cx="32" cy="18.5" r="7.2" stroke={GOLD} />
        <path d="M32 14.6v7.8M28.1 18.5h7.8" stroke={GOLD} />
        <path d="M18.5 31.2h27c.4 8.6-5.4 14.2-13.5 14.2s-13.9-5.6-13.5-14.2Z" />
        <path d="M21.4 34.2c3.4 1.6 6.8 2.3 10.6 2.3s7.2-.7 10.6-2.3" />
        <path d="M32 45.4v5.4" />
        <ellipse cx="32" cy="52.2" rx="4.2" ry="1.8" />
        <path d="M22.5 58.6c0-2.6 4.2-4.2 9.5-4.2s9.5 1.6 9.5 4.2" />
        <path d="M21 60.2h22" />
      </g>
    </svg>
  );
}

function SacramentsEmblem() {
  return (
    <svg viewBox="0 0 64 64" className={styles.emblem} aria-hidden="true">
      <g {...line}>
        <path
          d="M32 42.4c-1.8 0-3.4-.8-4.2-2.2-8.6-.8-15.2-7.4-15.2-15.4 0-3.2 1.4-6.2 3.8-8.6 1.2-2.6 3.8-4.4 6.8-5.2 1.8-2.2 4.8-3.6 8.8-3.8 4 .2 7 1.6 8.8 3.8 3 .8 5.6 2.6 6.8 5.2 2.4 2.4 3.8 5.4 3.8 8.6 0 8-6.6 14.6-15.2 15.4-.8 1.4-2.4 2.2-4.2 2.2Z"
          stroke={GOLD}
        />
        <path d="M32 41.2V12.4" />
        <path d="M32 41.2 23.4 15.6" />
        <path d="M32 41.2 40.6 15.6" />
        <path d="M32 41.2 17.6 21.2" />
        <path d="M32 41.2 46.4 21.2" />
        <path d="M32 41.2 15.8 30.2" />
        <path d="M32 41.2 48.2 30.2" />
        <path d="M28.2 43h7.6" stroke={GOLD} />
        <path d="M22.4 48.6c0 2.3-1.7 3.2-1.7 4.8a1.7 1.7 0 0 0 3.4 0c0-1.6-1.7-2.5-1.7-4.8Z" stroke={GOLD} />
        <path d="M32 46.8c0 2.7-2 3.8-2 5.7a2 2 0 0 0 4 0c0-1.9-2-3-2-5.7Z" stroke={GOLD} />
        <path d="M41.6 48.6c0 2.3-1.7 3.2-1.7 4.8a1.7 1.7 0 0 0 3.4 0c0-1.6-1.7-2.5-1.7-4.8Z" stroke={GOLD} />
      </g>
    </svg>
  );
}

function SaintsEmblem() {
  return (
    <svg viewBox="0 0 64 64" className={styles.emblem} aria-hidden="true">
      <g {...line}>
        <path d="M32 7.2c-1.6 3.2-1.6 5.6 0 8.2 1.6-2.6 1.6-5 0-8.2Z" stroke={GOLD} />
        <path d="M32 15.4c-3.4-3.2-7.2-2.4-8.2.8 2.6.4 5 1.8 8.2 4.4 3.2-2.6 5.6-4 8.2-4.4-1-3.2-4.8-4-8.2-.8Z" stroke={GOLD} />
        <path d="M32 20.6v3.2" stroke={GOLD} />
        <path d="M12.5 28.4c7.2 2.8 12.8 3.8 19.5 3.8v20.4c-6.7 0-12.3-1-19.5-3.8V28.4Z" />
        <path d="M51.5 28.4c-7.2 2.8-12.8 3.8-19.5 3.8v20.4c6.7 0 12.3-1 19.5-3.8V28.4Z" />
        <path d="M32 32.2v20.4" stroke={GOLD} />
        <path d="M17.4 35.6h9.2M17.4 40.2h8.2M17.4 44.8h7.2" />
        <path d="M37.4 35.6h9.2M38.4 40.2h8.2M39.4 44.8h7.2" />
        <path d="M14.8 54.6c5.6-2.4 11.2-3.4 17.2-3.4s11.6 1 17.2 3.4" stroke={GOLD} />
      </g>
    </svg>
  );
}

function AdventEmblem() {
  return (
    <svg viewBox="0 0 64 64" className={styles.emblem} aria-hidden="true">
      <g {...line}>
        <path d="M32 4.2 33.3 8.2 37.4 7l-1.4 3.9 4.1 1.3-4.1 1.4 1.4 3.9-4.1-1.2L32 20.4l-1.3-4.1-4.1 1.2 1.4-3.9-4.1-1.4 4.1-1.3L26.6 7l4.1 1.2Z" stroke={GOLD} />
        <circle cx="32" cy="40.6" r="15.2" />
        <circle cx="32" cy="40.6" r="9.2" stroke={GOLD} />
        <path d="M23.4 35.2v8.2M29.1 34.2v9.2M34.9 34.2v9.2M40.6 35.2v8.2" />
        <path d="M23.4 33.2c0 1.3-.95 1.75-.95 2.6a.95.95 0 0 0 1.9 0c0-.85-.95-1.3-.95-2.6Z" stroke={GOLD} />
        <path d="M29.1 32.2c0 1.3-.95 1.75-.95 2.6a.95.95 0 0 0 1.9 0c0-.85-.95-1.3-.95-2.6Z" stroke={GOLD} />
        <path d="M34.9 32.2c0 1.3-.95 1.75-.95 2.6a.95.95 0 0 0 1.9 0c0-.85-.95-1.3-.95-2.6Z" stroke="#F0B7C6" />
        <path d="M40.6 33.2c0 1.3-.95 1.75-.95 2.6a.95.95 0 0 0 1.9 0c0-.85-.95-1.3-.95-2.6Z" stroke={GOLD} />
        <path d="M28.6 54.4c1.1-1.7 2.2-2.5 3.4-2.5s2.3.8 3.4 2.5" stroke={GOLD} />
        <path d="M29.8 54.6c-1.5.2-2.7 1-3.2 2.2M34.2 54.6c1.5.2 2.7 1 3.2 2.2" stroke={GOLD} />
      </g>
    </svg>
  );
}

function LentEmblem() {
  return (
    <svg viewBox="0 0 64 64" className={styles.emblem} aria-hidden="true">
      <g {...line}>
        <path d="M32 8.4v3.2M22.6 11.2l2.2 2.4M41.4 11.2l-2.2 2.4M17.8 17.6l2.8 1.6M46.2 17.6l-2.8 1.6" stroke={GOLD} />
        <path d="M29.2 12.4h5.6v12.2H47v5.6H34.8V50.6h-5.6V30.2H17v-5.6h12.2V12.4Z" stroke={WHITE} />
        <path d="M32 50.6v6.2" />
        <path d="M32 51.6c-1.4-3.8.6-6.8 3.6-7.8-.5 2.8-1.4 5.2-3.6 7.8Z" stroke={GOLD} />
        <path d="M32 51.6c1.4-3.8-.6-6.8-3.6-7.8.5 2.8 1.4 5.2 3.6 7.8Z" stroke={GOLD} />
        <path d="M32 53.2c-4.8.2-7.8 2.4-8.4 5.2 3.4-.7 5.8-1.3 8.4.4 2.6-1.7 5-1.1 8.4-.4-.6-2.8-3.6-5-8.4-5.2Z" stroke={GOLD} />
      </g>
    </svg>
  );
}

function YearEmblem() {
  return (
    <svg viewBox="0 0 64 64" className={styles.emblem} aria-hidden="true">
      <path d="M32 6a26 26 0 0 1 26 26H32V6Z" fill="#6B3A8C" />
      <path d="M58 32a26 26 0 0 1-26 26V32h26Z" fill="#C9A24D" />
      <path d="M32 58A26 26 0 0 1 6 32h26v26Z" fill="#2F6B4C" />
      <path d="M6 32A26 26 0 0 1 32 6v26H6Z" fill="#8B1E2D" />
      <circle cx="32" cy="32" r="26" fill="none" stroke={WHITE} strokeWidth={STROKE} />
      <path d="M32 6v52M6 32h52" fill="none" stroke={WHITE} strokeWidth={STROKE} strokeLinecap="round" />
      <circle cx="32" cy="32" r="8.4" fill="#FFFDF8" stroke={GOLD} strokeWidth={STROKE} />
      <path d="M32 27.2v9.6M27.2 32h9.6" fill="none" stroke="#6E1926" strokeWidth={STROKE} strokeLinecap="round" />
      <g fill="none" stroke={WHITE} strokeWidth={STROKE} strokeLinecap="round" strokeLinejoin="round">
        <path d="M45 19.2 46.1 21.6 48.6 22.2 46.6 23.8 47.1 26.3 45 25 42.9 26.3 43.4 23.8 41.4 22.2 43.9 21.6Z" />
        <path d="M45 41.2v8.4M40.8 45.4h8.4" />
        <circle cx="19" cy="45.4" r="2.3" />
        <path d="M19 40.6v1.8M19 48.4v1.8M14.2 45.4h1.8M22 45.4h1.8M15.6 42l1.3 1.3M21.1 47.5l1.3 1.3M15.6 48.8l1.3-1.3M21.1 43.3l1.3-1.3" />
        <path d="M19 14.2v11.2" />
        <path d="M19 18.6c2.8 0 4.4 1.6 4.4 3.6S21.8 25.8 19 25.8" />
        <path d="M15.4 16.6 22.6 23.8M22.6 16.6 15.4 23.8" />
      </g>
    </svg>
  );
}

function Emblem({ kind }: { kind: CategoryKind }) {
  if (kind === "mass") return <MassEmblem />;
  if (kind === "sacraments") return <SacramentsEmblem />;
  if (kind === "saints") return <SaintsEmblem />;
  if (kind === "advent") return <AdventEmblem />;
  if (kind === "lent") return <LentEmblem />;
  return <YearEmblem />;
}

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
      {kind === "year" ? (
        <span className={styles.ribbon} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      ) : null}
      {kind === "advent" ? <span className={styles.goldLine} aria-hidden="true" /> : null}
      <span className={styles.medallion}>
        <Emblem kind={kind} />
      </span>
    </span>
  );
}

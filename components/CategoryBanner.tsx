import styles from "./categoryBanner.module.css";

export type CategoryKind = "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const IVORY = "#FFFDF8";
const GOLD = "#F5D380";
const GOLD_DEEP = "#E2B24A";

function MassEmblem() {
  return (
    <svg viewBox="0 0 112 112" className={styles.emblem} aria-hidden="true">
      <g fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round">
        <path d="M56 6v8" />
        <path d="M42 10l5 7" />
        <path d="M70 10l-5 7" />
        <path d="M32 18l7 5" />
        <path d="M80 18l-7 5" />
      </g>
      <circle cx="56" cy="26" r="12" fill={IVORY} stroke={GOLD_DEEP} strokeWidth="2" />
      <path d="M56 20v12M50 26h12" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M32 44h48c1 18-9 28-24 28S31 62 32 44Z"
        fill={GOLD}
        stroke={IVORY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M38 49c6 3 12 4 18 4s12-1 18-4" fill="none" stroke={IVORY} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 72v10" fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="56" cy="84" rx="7" ry="3.5" fill={GOLD} stroke={IVORY} strokeWidth="2" />
      <path d="M40 94c0-5 7-8 16-8s16 3 16 8v3H40v-3Z" fill={GOLD} stroke={IVORY} strokeWidth="2" strokeLinejoin="round" />
      <path d="M36 99h40" fill="none" stroke={IVORY} strokeWidth="2" strokeLinecap="round" />
      <g fill="none" stroke={IVORY} strokeWidth="2" strokeLinecap="round">
        <path d="M20 70c2-12 4-20 3-30" />
        <path d="M18 52c-4-1-7 1-9 4" />
        <path d="M19 60c-5 0-8 2-10 5" />
        <path d="M20 46c-3-3-6-3-9-1" />
        <path d="M92 70c-2-12-4-20-3-30" />
        <path d="M94 52c4-1 7 1 9 4" />
        <path d="M93 60c5 0 8 2 10 5" />
        <path d="M92 46c3-3 6-3 9-1" />
      </g>
      <g fill={GOLD} stroke={GOLD_DEEP} strokeWidth="1.2">
        <circle cx="18" cy="78" r="3.4" />
        <circle cx="24" cy="82" r="3.4" />
        <circle cx="17" cy="86" r="3.4" />
        <circle cx="23" cy="90" r="3.4" />
        <circle cx="94" cy="78" r="3.4" />
        <circle cx="88" cy="82" r="3.4" />
        <circle cx="95" cy="86" r="3.4" />
        <circle cx="89" cy="90" r="3.4" />
      </g>
    </svg>
  );
}

function SacramentsEmblem() {
  return (
    <svg viewBox="0 0 112 112" className={styles.emblem} aria-hidden="true">
      <path
        d="M56 96C34 96 18 78 18 56 18 36 34 20 56 16c22 4 38 20 38 40 0 22-16 40-38 40Z"
        fill={IVORY}
        stroke={GOLD_DEEP}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M56 94V22" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 94 34 30" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 94 78 30" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 94 24 46" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 94 88 46" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 94 28 68" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 94 84 68" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="56" cy="94" rx="7" ry="4" fill={GOLD} stroke={GOLD_DEEP} strokeWidth="2" />
      <g fill={GOLD}>
        <path d="M40 12c0 4.5-3.2 6.2-3.2 9.2a3.2 3.2 0 0 0 6.4 0C43.2 18.2 40 16.5 40 12Z" />
        <path d="M56 6c0 5-3.6 7-3.6 10.4a3.6 3.6 0 0 0 7.2 0C59.6 13 56 11 56 6Z" />
        <path d="M72 12c0 4.5-3.2 6.2-3.2 9.2a3.2 3.2 0 0 0 6.4 0C75.2 18.2 72 16.5 72 12Z" />
      </g>
      <path
        d="M78 70c7-8 16-8 22-2-5 1-8 4-8 8 5-1 9 1 11 5-7 3-14 2-18-2-1 5-4 8-8 9 1-6 1-12 1-18Z"
        fill={IVORY}
        stroke={GOLD_DEEP}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M96 70c2 0 4 1 5 3" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <circle cx="94" cy="69" r="1.3" fill={GOLD_DEEP} />
    </svg>
  );
}

function SaintsEmblem() {
  return (
    <svg viewBox="0 0 112 112" className={styles.emblem} aria-hidden="true">
      <path
        d="M16 80c12-10 24-12 40-12s28 2 40 12v10c-12-7-24-9-40-9s-28 2-40 9V80Z"
        fill={GOLD}
        stroke={IVORY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M20 40c14 6 24 8 36 8v34c-12 0-22-2-36-8V40Z"
        fill={IVORY}
        stroke={GOLD_DEEP}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M92 40c-14 6-24 8-36 8v34c12 0 22-2 36-8V40Z"
        fill={IVORY}
        stroke={GOLD_DEEP}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M56 48v34" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M28 54h18M28 62h16M28 70h14" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M66 54h18M68 62h16M70 70h14" fill="none" stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
      <path d="M56 12c-3 8-3 14 0 20 3-6 3-12 0-20Z" fill={GOLD} stroke={IVORY} strokeWidth="2" strokeLinejoin="round" />
      <path d="M56 32c-8-8-16-6-18 2 6 1 11 4 18 10 7-6 12-9 18-10-2-8-10-10-18-2Z" fill={GOLD} stroke={IVORY} strokeWidth="2" strokeLinejoin="round" />
      <path d="M56 34v12" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <g fill={GOLD}>
        <path d="M32 18l1.8 3.8 4 .4-3 2.7.9 4L32 27.2 28.3 29l.9-4-3-2.7 4-.4Z" />
        <path d="M80 14l1.6 3.4 3.6.4-2.7 2.4.8 3.6L80 22.2 76.7 24l.8-3.6-2.7-2.4 3.6-.4Z" />
        <path d="M90 30l1.3 2.7 2.9.3-2.2 2 .7 2.9L90 36.6 87.3 38l.7-2.9-2.2-2 2.9-.3Z" />
      </g>
    </svg>
  );
}

function AdventEmblem() {
  return (
    <svg viewBox="0 0 112 112" className={styles.emblem} aria-hidden="true">
      <path
        d="M56 4l3.4 10.2L70 12l-4.2 9.4L76 26l-10.2 1.6L62 38l-6-8.2L50 38l-3.8-10.4L36 26l10.2-4.6L42 12l10.6 2.2Z"
        fill={GOLD}
        stroke={IVORY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="56" cy="74" r="28" fill="#2F6B4C" stroke={IVORY} strokeWidth="2" />
      <circle cx="56" cy="74" r="16" fill="#1E4D3B" stroke="#7BC49A" strokeWidth="2" />
      <g fill="#7BC49A">
        <ellipse cx="56" cy="48" rx="5" ry="8" transform="rotate(0 56 48)" />
        <ellipse cx="74" cy="56" rx="5" ry="8" transform="rotate(40 74 56)" />
        <ellipse cx="82" cy="74" rx="5" ry="8" transform="rotate(90 82 74)" />
        <ellipse cx="74" cy="92" rx="5" ry="8" transform="rotate(140 74 92)" />
        <ellipse cx="56" cy="100" rx="5" ry="8" transform="rotate(180 56 100)" />
        <ellipse cx="38" cy="92" rx="5" ry="8" transform="rotate(220 38 92)" />
        <ellipse cx="30" cy="74" rx="5" ry="8" transform="rotate(270 30 74)" />
        <ellipse cx="38" cy="56" rx="5" ry="8" transform="rotate(320 38 56)" />
      </g>
      <rect x="34" y="52" width="8" height="20" rx="2" fill="#C9A6E0" stroke={IVORY} strokeWidth="2" />
      <rect x="48" y="48" width="8" height="24" rx="2" fill="#C9A6E0" stroke={IVORY} strokeWidth="2" />
      <rect x="62" y="52" width="8" height="20" rx="2" fill="#F0A8C0" stroke={IVORY} strokeWidth="2" />
      <rect x="76" y="48" width="8" height="24" rx="2" fill="#C9A6E0" stroke={IVORY} strokeWidth="2" />
      <g fill={GOLD}>
        <path d="M38 44c0 4-3 5.2-3 8a3 3 0 0 0 6 0c0-2.8-3-4-3-8Z" />
        <path d="M52 40c0 4-3 5.2-3 8a3 3 0 0 0 6 0c0-2.8-3-4-3-8Z" />
        <path d="M66 44c0 4-3 5.2-3 8a3 3 0 0 0 6 0c0-2.8-3-4-3-8Z" />
        <path d="M80 40c0 4-3 5.2-3 8a3 3 0 0 0 6 0c0-2.8-3-4-3-8Z" />
      </g>
    </svg>
  );
}

function LentEmblem() {
  return (
    <svg viewBox="0 0 112 112" className={styles.emblem} aria-hidden="true">
      <path d="M24 92c10-16 12-34 8-54 12 10 18 26 16 44" fill="#7BC49A" stroke={IVORY} strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 78c-6-1-11 1-14 5M32 66c-7 0-12 2-15 6M34 54c-6-1-11 1-14 5" fill="none" stroke="#1E4D3B" strokeWidth="2" strokeLinecap="round" />
      <path d="M88 92c-10-16-12-34-8-54-12 10-18 26-16 44" fill={GOLD} stroke={IVORY} strokeWidth="2" strokeLinejoin="round" />
      <path d="M82 78c6-1 11 1 14 5M80 66c7 0 12 2 15 6M78 54c6-1 11 1 14 5" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M50 16h12v26h20v12H62v40H50V54H30V42h20V16Z" fill={IVORY} stroke={GOLD_DEEP} strokeWidth="2" strokeLinejoin="round" />
      <path
        d="M38 46c10 2 18 2 28 0 2 8-1 14-6 18 8 1 12 7 11 14-9-3-17-3-26 0 1-8-1-13-7-16 5-4 6-10 0-16Z"
        fill={GOLD}
        stroke={IVORY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M56 88v12" fill="none" stroke="#7BC49A" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 78c-2-7 1-12 6-14-1 5-2 9-6 14Z" fill={IVORY} stroke={GOLD_DEEP} strokeWidth="2" strokeLinejoin="round" />
      <path d="M56 78c2-7-1-12-6-14 1 5 2 9 6 14Z" fill={IVORY} stroke={GOLD_DEEP} strokeWidth="2" strokeLinejoin="round" />
      <path d="M56 80c-8 0-13 4-14 9 6-1 10-2 14 1 4-3 8-2 14-1-1-5-6-9-14-9Z" fill={IVORY} stroke={GOLD_DEEP} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function YearEmblem() {
  return (
    <svg viewBox="0 0 112 112" className={styles.emblem} aria-hidden="true">
      <path d="M56 8a48 48 0 0 1 48 48H56V8Z" fill="#9B6BCC" />
      <path d="M104 56a48 48 0 0 1-48 48V56h48Z" fill="#F2C96B" />
      <path d="M56 104A48 48 0 0 1 8 56h48v48Z" fill="#4AA878" />
      <path d="M8 56A48 48 0 0 1 56 8v48H8Z" fill="#D65A6B" />
      <circle cx="56" cy="56" r="48" fill="none" stroke={IVORY} strokeWidth="2" />
      <path d="M56 8v96M8 56h96" fill="none" stroke={IVORY} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="56" cy="56" r="17" fill={IVORY} stroke={GOLD_DEEP} strokeWidth="2" />
      <path d="M56 45v22M45 56h22" fill="none" stroke={GOLD_DEEP} strokeWidth="2" strokeLinecap="round" />
      <path d="M80 28l1.6 3.4 3.6.4-2.7 2.4.8 3.6L80 36.2 76.7 38l.8-3.6-2.7-2.4 3.6-.4Z" fill={IVORY} />
      <path d="M80 76v12M74 82h12" fill="none" stroke={IVORY} strokeWidth="2" strokeLinecap="round" />
      <path d="M28 78c5-1 8 2 9 6-4 1-7 0-9-2 1 3 0 6-2 8-2-4-1-8 2-12Z" fill={IVORY} />
      <path d="M26 28c7 2 11 7 11 13-6-1-10-4-12-9 0 5-2 8-6 10 1-6 3-10 7-14Z" fill={IVORY} />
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

export default function CategoryBanner({ kind }: { kind: CategoryKind; lang: "en" | "es" }) {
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
      <span className={styles.medallion}>
        <Emblem kind={kind} />
      </span>
    </span>
  );
}

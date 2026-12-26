type CategoryKind = "mass" | "sacraments" | "saints" | "advent" | "lent" | "year";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export default function CategoryIcon({ kind }: { kind: CategoryKind }) {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
      {kind === "mass" ? (
        <>
          <circle cx="12" cy="5.2" r="2.3" {...stroke} />
          <path d="M7.2 9.2h9.6c0 3.1-2 5.2-4.8 5.2S7.2 12.3 7.2 9.2Z" {...stroke} />
          <path d="M12 14.4v3.2" {...stroke} />
          <path d="M8.6 19.2h6.8" {...stroke} />
        </>
      ) : null}
      {kind === "sacraments" ? (
        <>
          <path d="M6.2 14.8c0-3.4 2.4-6.4 5.8-7.4 3.4 1 5.8 4 5.8 7.4" {...stroke} />
          <path d="M8.4 14.8c.4-2.2 1.8-4 3.6-4.8 1.8.8 3.2 2.6 3.6 4.8" {...stroke} />
          <path d="M12 7.4v7.4" {...stroke} />
          <path d="M8.6 18.6c.4-1.1 1.2-1.7 1.2-1.7s.8.6 1.2 1.7a1.2 1.2 0 1 1-2.4 0Z" {...stroke} />
          <path d="M13.2 18.6c.4-1.1 1.2-1.7 1.2-1.7s.8.6 1.2 1.7a1.2 1.2 0 1 1-2.4 0Z" {...stroke} />
        </>
      ) : null}
      {kind === "saints" ? (
        <>
          <path d="M4.6 8.1c2.3-.7 4.3-.4 7.4 1.1 3.1-1.5 5.1-1.8 7.4-1.1v9.4c-2.3-.7-4.3-.4-7.4 1.1-3.1-1.5-5.1-1.8-7.4-1.1V8.1Z" {...stroke} />
          <path d="M12 9.2v9.4" {...stroke} />
          <path d="M17.4 3.8v3.4" {...stroke} />
          <path d="M15.8 5.2c.8-.9 1.6-.9 1.6-.9s.8 0 1.6.9" {...stroke} />
          <path d="M16.2 7.4c.6.7 1.2.7 1.2.7s.6 0 1.2-.7" {...stroke} />
        </>
      ) : null}
      {kind === "advent" ? (
        <path d="M12 3.2 13.5 9l5.3-2.7-2.7 5.3 5.8 1.5-5.8 1.5 2.7 5.3-5.3-2.7L12 20.8l-1.5-5.8-5.3 2.7 2.7-5.3L2.1 12l5.8-1.5-2.7-5.3L10.5 9 12 3.2Z" {...stroke} />
      ) : null}
      {kind === "lent" ? (
        <>
          <path d="M12 4.2v15.6" {...stroke} />
          <path d="M7.2 9.2h9.6" {...stroke} />
        </>
      ) : null}
      {kind === "year" ? (
        <>
          <rect x="4.4" y="5.6" width="15.2" height="13.6" rx="1.6" {...stroke} />
          <path d="M4.4 9.4h15.2" {...stroke} />
          <path d="M8.2 4.4v2.6M15.8 4.4v2.6" {...stroke} />
          <path d="M8.2 13h2.2M13.6 13h2.2M8.2 16.2h2.2" {...stroke} />
        </>
      ) : null}
    </svg>
  );
}

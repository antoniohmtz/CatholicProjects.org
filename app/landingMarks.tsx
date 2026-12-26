export function SaintStoriesEmblem({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 168" role="img" aria-label="Catholic Saint Stories">
      <rect x="8" y="8" width="204" height="152" fill="none" stroke="#C9A24B" strokeWidth="1.2" />
      <rect x="13" y="13" width="194" height="142" fill="none" stroke="#C9A24B" strokeWidth="0.6" />
      <path d="M110 28c18 0 32 14 32 32v8H78v-8c0-18 14-32 32-32Z" fill="none" stroke="#C9A24B" strokeWidth="1.6" />
      <path d="M110 36v52M92 52h36" stroke="#C9A24B" strokeWidth="2.2" strokeLinecap="square" />
      <path d="M78 96h64" stroke="#C9A24B" strokeWidth="0.8" />
      <text
        x="110"
        y="122"
        textAnchor="middle"
        fill="#F6F0E4"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="18"
        fontWeight="600"
      >
        Catholic Saint Stories
      </text>
      <text
        x="110"
        y="142"
        textAnchor="middle"
        fill="#C9A24B"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontSize="9"
        letterSpacing="1.6"
      >
        @CATHOLICSAINTSTORIES
      </text>
    </svg>
  );
}

export function LibraryEmblem({ name }: { name: "mass" | "sacraments" | "saints" | "year" }) {
  const common = { viewBox: "0 0 88 88", fill: "none", "aria-hidden": true as const };
  if (name === "mass") {
    return (
      <svg {...common}>
        <circle cx="44" cy="22" r="9" stroke="#6E1D1D" strokeWidth="1.6" />
        <path d="M44 16v12M38 22h12" stroke="#6E1D1D" strokeWidth="1.4" />
        <path d="M26 40h36c0 14-8 22-18 22S26 54 26 40Z" stroke="#B68D3E" strokeWidth="1.8" />
        <path d="M44 62v10M32 76h24" stroke="#B68D3E" strokeWidth="1.8" strokeLinecap="square" />
        <path d="M22 38h44" stroke="#1A1410" strokeWidth="1.2" />
      </svg>
    );
  }
  if (name === "sacraments") {
    return (
      <svg {...common}>
        <path d="M28 58c8-18 8-30 0-40" stroke="#3F6B3A" strokeWidth="1.6" />
        <path d="M28 30c-8 2-12 8-12 14 8 0 12-4 12-14Z" stroke="#3F6B3A" strokeWidth="1.4" />
        <path d="M28 42c-7 1-11 6-11 11 7 0 11-3 11-11Z" stroke="#3F6B3A" strokeWidth="1.4" />
        <circle cx="58" cy="34" r="10" stroke="#B68D3E" strokeWidth="1.7" />
        <path d="M58 44v22M50 58h16" stroke="#B68D3E" strokeWidth="1.7" />
        <path d="M52 34h12" stroke="#6E1D1D" strokeWidth="1.4" />
      </svg>
    );
  }
  if (name === "saints") {
    return (
      <svg {...common}>
        <path d="M44 14v18M36 22h16" stroke="#6E1D1D" strokeWidth="1.7" />
        <path d="M44 32c-10 8-16 10-22 10 8 4 14 12 16 28h12c2-16 8-24 16-28-6 0-12-2-22-10Z" stroke="#B68D3E" strokeWidth="1.6" />
        <path d="M30 70h28" stroke="#1A1410" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="20" y="22" width="48" height="46" stroke="#B68D3E" strokeWidth="1.7" />
      <path d="M20 34h48M32 22v-6M56 22v-6" stroke="#B68D3E" strokeWidth="1.6" />
      <path d="M30 46h8M44 46h8M30 56h8M44 56h8" stroke="#6E1D1D" strokeWidth="1.6" />
      <circle cx="58" cy="56" r="3.2" fill="#6E1D1D" />
    </svg>
  );
}

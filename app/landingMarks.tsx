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

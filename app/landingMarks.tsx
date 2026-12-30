export function SaintStoriesEmblem({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 168 118" aria-hidden="true">
        <defs>
          <linearGradient id="storiesGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3e0b0" />
            <stop offset="38%" stopColor="#d4b36a" />
            <stop offset="72%" stopColor="#8d6a32" />
            <stop offset="100%" stopColor="#e7cc8c" />
          </linearGradient>
        </defs>
        <path
          d="M84 10c22 0 40 17 40 40v10H44V50c0-23 18-40 40-40Z"
          fill="none"
          stroke="url(#storiesGold)"
          strokeWidth="1.4"
        />
        <path d="M84 22v62M60 44h48" stroke="url(#storiesGold)" strokeWidth="1.8" strokeLinecap="square" />
        <path d="M48 98h72" stroke="url(#storiesGold)" strokeWidth="0.8" />
      </svg>
    </div>
  );
}

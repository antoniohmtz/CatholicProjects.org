import type { ReactNode } from "react";

export type CategoryKind = "prayers" | "mass" | "sacraments" | "saints" | "bible" | "advent" | "lent" | "year";

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.55,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <circle cx="48" cy="48" r="40.25" />
      {children}
    </>
  );
}

const ICONS: Record<CategoryKind, ReactNode> = {
  prayers: (
    <Frame>
      <circle cx="48.00" cy="26.40" r="1.55" />
      <circle cx="55.35" cy="28.15" r="1.55" />
      <circle cx="60.70" cy="32.95" r="1.55" />
      <circle cx="62.65" cy="39.50" r="1.55" />
      <circle cx="60.70" cy="46.05" r="1.55" />
      <circle cx="55.35" cy="50.85" r="1.55" />
      <circle cx="40.65" cy="50.85" r="1.55" />
      <circle cx="35.30" cy="46.05" r="1.55" />
      <circle cx="33.35" cy="39.50" r="1.55" />
      <circle cx="35.30" cy="32.95" r="1.55" />
      <circle cx="40.65" cy="28.15" r="1.55" />
      <path d="M48 52.4v1.6" />
      <circle cx="48.00" cy="56.55" r="2.2" />
      <path d="M48 58.85v1.7" />
      <circle cx="48.00" cy="62.85" r="1.4" />
      <circle cx="48.00" cy="66.85" r="1.4" />
      <circle cx="48.00" cy="70.85" r="1.4" />
      <path d="M48 72.45v9.3" />
      <path d="M44.4 76.15h7.2" />
    </Frame>
  ),
  mass: (
    <Frame>
      <circle cx="48" cy="23.6" r="6.3" />
      <path d="M48 20.1v7" />
      <path d="M44.5 23.6h7" />
      <path d="M32.6 35.4h30.8" />
      <path d="M34.4 35.4c.2 11.2 5.6 17.4 13.6 17.4s13.4-6.2 13.6-17.4" />
      <path d="M48 52.8v3.4" />
      <circle cx="48" cy="58.6" r="2.35" />
      <path d="M48 61v6.4" />
      <path d="M36.4 69.8h23.2" />
      <path d="M38.6 72.8h18.8" />
    </Frame>
  ),
  sacraments: (
    <Frame>
      <path d="M30.8 33.6c0-8.4 7.6-14.8 17.2-14.8s17.2 6.4 17.2 14.8c-3.4 5.6-9.4 10.2-17.2 13.6-7.8-3.4-13.8-8-17.2-13.6z" />
      <path d="M48 47.2V22.2" />
      <path d="M48 47.2 36.4 24.8" />
      <path d="M48 47.2 59.6 24.8" />
      <path d="M48 47.2 32.6 30.4" />
      <path d="M48 47.2 63.4 30.4" />
      <path d="M48 47.2 41.2 21.4" />
      <path d="M48 47.2 54.8 21.4" />
      <path d="M43.6 50.6c1.4 1.6 2.8 2.4 4.4 2.4s3-.8 4.4-2.4" />
      <path d="M33.2 60.4h29.6" />
      <path d="M35 60.4c0 7.4 5.2 11.4 13 11.4s13-4 13-11.4" />
      <path d="M48 71.8v3.6" />
      <path d="M39.4 77.4h17.2" />
    </Frame>
  ),
  saints: (
    <Frame>
      <circle cx="33.6" cy="30.2" r="6.4" />
      <circle cx="33.6" cy="30.2" r="2.45" />
      <path d="M38.2 34.6 57.6 62.2" />
      <path d="M54.2 59.4 60.8 64.2" />
      <path d="M52.4 62.2 58.8 66.8" />
      <circle cx="62.4" cy="30.2" r="6.4" />
      <circle cx="62.4" cy="30.2" r="2.45" />
      <path d="M57.8 34.6 38.4 62.2" />
      <path d="M41.8 59.4 35.2 64.2" />
      <path d="M43.6 62.2 37.2 66.8" />
    </Frame>
  ),
  bible: (
    <Frame>
      <path d="M24.8 31.4c7.2-4.2 15.2-4.2 23.2 0v34.8c-8-3.8-16-3.8-23.2 0z" />
      <path d="M71.2 31.4c-7.2-4.2-15.2-4.2-23.2 0v34.8c8-3.8 16-3.8 23.2 0z" />
      <path d="M48 31.4v34.8" />
      <path d="M30.2 40.2h12.4" />
      <path d="M30.2 46.4h12.4" />
      <path d="M30.2 52.6h9.2" />
      <path d="M53.4 40.2h12.4" />
      <path d="M53.4 46.4h12.4" />
      <path d="M53.4 52.6h9.2" />
    </Frame>
  ),
  advent: (
    <Frame>
      <circle cx="48" cy="52.2" r="15.6" />
      <path d="M35.4 43.6c1.8-1.8 3.8-2.8 6-3.2" />
      <path d="M54.6 40.4c2.2.4 4.2 1.4 6 3.2" />
      <path d="M35.4 60.8c1.8 1.8 3.8 2.8 6 3.2" />
      <path d="M54.6 64c2.2-.4 4.2-1.4 6-3.2" />
      <path d="M32.8 52.2h4.2" />
      <path d="M59 52.2h4.2" />
      <path d="M48 33.2v3.4" />
      <path d="M45.7 36.6h4.6v7.4h-4.6z" />
      <path d="M66.8 45.4v3.2" />
      <path d="M64.5 48.6h4.6v7.2h-4.6z" />
      <path d="M48 71.2v-3.2" />
      <path d="M45.7 60.6h4.6v7.4h-4.6z" />
      <path d="M29.2 45.4v3.2" />
      <path d="M26.9 48.6h4.6v7.2h-4.6z" />
      <path d="M48 29.4c.85 1.7.85 2.9 0 4.2-.85-1.3-.85-2.5 0-4.2z" />
      <path d="M66.8 41.6c.85 1.7.85 2.9 0 4.2-.85-1.3-.85-2.5 0-4.2z" />
      <path d="M48 74.8c.85-1.7.85-2.9 0-4.2-.85 1.3-.85 2.5 0 4.2z" />
      <path d="M29.2 41.6c.85 1.7.85 2.9 0 4.2-.85-1.3-.85-2.5 0-4.2z" />
    </Frame>
  ),
  lent: (
    <Frame>
      <path d="M52.6 22.6v51.2" />
      <path d="M42.2 35.4h20.8" />
      <path d="M30.2 71.6c3.6-10.4 6.4-20.2 7.2-31.4" />
      <path d="M36.6 44.8c-5.8-1.8-9.2.2-10.6 4.2" />
      <path d="M35.8 50.6c-6.2-1.2-9.8 1.2-11 5.4" />
      <path d="M34.8 56.6c-6.4-.4-10 2.2-11 6.4" />
      <path d="M33.6 62.6c-6.2.4-9.4 3.2-10 7.2" />
      <path d="M37.8 47.6c4.8.2 7.6 2.6 8.4 6.4" />
      <path d="M36.8 53.6c5.2.8 8 3.4 8.6 7.2" />
      <path d="M35.6 59.6c5.2 1.2 7.8 3.8 8.2 7.6" />
      <path d="M34.4 65.6c4.8 1.6 7.2 4.2 7.4 7.8" />
    </Frame>
  ),
  year: (
    <Frame>
      <circle cx="48" cy="48" r="24.2" />
      <circle cx="48" cy="48" r="16.6" />
      <path d="M48 23.8v4.6" />
      <path d="M60.1 27.05l-2.3 4" />
      <path d="M68.95 35.9l-4 2.3" />
      <path d="M72.2 48h-4.6" />
      <path d="M68.95 60.1l-4-2.3" />
      <path d="M60.1 68.95l-2.3-4" />
      <path d="M48 72.2v-4.6" />
      <path d="M35.9 68.95l2.3-4" />
      <path d="M27.05 60.1l4-2.3" />
      <path d="M23.8 48h4.6" />
      <path d="M27.05 35.9l4 2.3" />
      <path d="M35.9 27.05l2.3 4" />
      <path d="M48 40.6v14.8" />
      <path d="M40.6 48h14.8" />
    </Frame>
  ),
};

export default function CategoryIcon({
  kind,
  className,
}: {
  kind: CategoryKind;
  className?: string;
}) {
  return (
    <svg className={className} viewBox="0 0 96 96" aria-hidden="true" {...STROKE}>
      {ICONS[kind]}
    </svg>
  );
}

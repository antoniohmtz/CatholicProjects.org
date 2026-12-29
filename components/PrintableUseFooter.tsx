"use client";

import { useSiteLang } from "../lib/useSiteLang";

const COPY = {
  en: "Free for parish, school & home use · CatholicProjects.org · Not for resale",
  es: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa",
} as const;

export default function PrintableUseFooter() {
  const lang = useSiteLang();
  return (
    <p className="printable-use-footer">
      {COPY[lang]}
      <style>{`
        .printable-use-footer {
          margin: 18px 0 0;
          color: #8a7d70;
          font-family: var(--font-dm-sans), "DM Sans", system-ui, sans-serif;
          font-size: 11px;
          letter-spacing: 0.04em;
          line-height: 1.5;
          text-align: center;
        }
        @media print {
          .printable-use-footer {
            display: block !important;
            margin: 10px 0 0;
            color: #6b6258;
            font-size: 9px;
          }
        }
      `}</style>
    </p>
  );
}

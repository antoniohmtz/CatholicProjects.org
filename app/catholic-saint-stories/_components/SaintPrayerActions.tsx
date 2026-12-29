"use client";

import { useState } from "react";

export function SaintPrayerActions({
  text,
  copyLabel,
  copiedLabel,
  printLabel,
}: {
  text: string;
  copyLabel: string;
  copiedLabel: string;
  printLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="cst-prayerActions">
      <button type="button" className="cst-shareBtn" onClick={copy}>
        {copied ? copiedLabel : copyLabel}
      </button>
      <button type="button" className="cst-shareBtn" onClick={() => window.print()}>
        {printLabel}
      </button>
    </div>
  );
}

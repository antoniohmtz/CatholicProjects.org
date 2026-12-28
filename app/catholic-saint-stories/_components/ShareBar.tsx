"use client";

import { useEffect, useState } from "react";

export function ShareBar({
  url,
  text,
  labels,
}: {
  url: string;
  text: string;
  labels: { share: string; copy: string; copied: string; whatsapp: string; facebook: string; x: string };
}) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function"); }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  const native = async () => {
    try { await navigator.share({ title: text, text, url }); } catch {}
  };
  const message = `${text} ${url}`;

  return (
    <div className="cst-share" data-track-skip="share">
      {canShare && <button type="button" className="cst-shareBtn" onClick={native}>{labels.share}</button>}
      <a className="cst-shareBtn" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">{labels.whatsapp}</a>
      <a className="cst-shareBtn" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">{labels.facebook}</a>
      <a className="cst-shareBtn" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer">{labels.x}</a>
      <button type="button" className="cst-shareBtn" onClick={copy}>{copied ? labels.copied : labels.copy}</button>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import styles from "./printables.module.css";

const COPY = {
  en: {
    share: "Share",
    copy: "Copy link",
    copied: "Copied!",
  },
  es: {
    share: "Compartir",
    copy: "Copiar enlace",
    copied: "¡Copiado!",
  },
} as const;

export default function SheetShareButton({
  lang,
  title,
  url,
}: {
  lang: "en" | "es";
  title: string;
  url: string;
}) {
  const t = COPY[lang];
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    setCanNativeShare(typeof navigator.share === "function" && coarse);
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; leave the button label unchanged.
    }
  };

  const onClick = async () => {
    if (canNativeShare) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await copyLink();
  };

  const label = canNativeShare ? t.share : copied ? t.copied : t.copy;

  return (
    <button type="button" className={styles.shareBtn} data-track-skip="share" onClick={() => void onClick()}>
      {label}
    </button>
  );
}

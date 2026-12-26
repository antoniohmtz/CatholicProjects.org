"use client";

import { useEffect, useState } from "react";

export type Lang = "en" | "es";

const LANG_KEY = "cp-lang";

export function useSiteLang() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "es" || stored === "en") setLang(stored);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail;
      if (next === "es" || next === "en") setLang(next);
    };
    window.addEventListener("cp-lang", onLang);
    return () => window.removeEventListener("cp-lang", onLang);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return lang;
}

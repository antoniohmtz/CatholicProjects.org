"use client";

import { useEffect, useId, useRef } from "react";
import { saintMatchesHubQuery, saintSearchNeedles } from "../_lib/saintHubSearch";
import type { Lang } from "../_lib/seo";

const COPY = {
  en: {
    label: "Search for a saint",
    placeholder: "Search for a saint",
    empty: "No saint found. Try another name.",
  },
  es: {
    label: "Busca un santo",
    placeholder: "Busca un santo",
    empty: "No encontramos ese santo. Prueba con otro nombre.",
  },
} as const;

function applySaintSearch(query: string) {
  const cards = document.querySelectorAll<HTMLElement>("[data-saint-card]");
  let visible = 0;
  cards.forEach((card) => {
    const haystack = card.dataset.saintSearch ?? "";
    const show = saintMatchesHubQuery(haystack, query);
    card.hidden = !show;
    if (show) visible += 1;
  });
  const empty = document.querySelector<HTMLElement>("[data-saint-search-empty]");
  if (empty) empty.hidden = visible !== 0 || saintSearchNeedles(query).length === 0;

  const url = new URL(window.location.href);
  if (query.trim()) url.searchParams.set("q", query.trim());
  else url.searchParams.delete("q");
  window.history.replaceState(null, "", `${url.pathname}${url.search}`);

  document.querySelectorAll<HTMLAnchorElement>(".ss-monthFilter a").forEach((link) => {
    const next = new URL(link.href);
    if (query.trim()) next.searchParams.set("q", query.trim());
    else next.searchParams.delete("q");
    link.href = `${next.pathname}${next.search}`;
  });
}

export function SaintHubSearch({ lang, initialQuery }: { lang: Lang; initialQuery: string }) {
  const t = COPY[lang];
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    applySaintSearch(inputRef.current?.value ?? initialQuery);
  }, [initialQuery]);

  return (
    <form className="ss-search" role="search" action="" method="get">
      <label className="ss-searchLabel" htmlFor={id}>{t.label}</label>
      <span className="ss-searchField">
        <svg className="ss-searchIcon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          id={id}
          className="ss-searchInput"
          type="search"
          name="q"
          defaultValue={initialQuery}
          placeholder={t.placeholder}
          autoComplete="off"
          enterKeyHint="search"
          onInput={(event) => applySaintSearch(event.currentTarget.value)}
        />
      </span>
    </form>
  );
}

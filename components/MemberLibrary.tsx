"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BUNDLED_PRINTABLES, mergePublishedWithBundled } from "../lib/bundledPrintables";
import { filterLibraryResources } from "../lib/librarySearch";
import {
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_LABELS,
  asResourceRecord,
  type ResourceCategory,
  type ResourceRecord,
} from "../lib/resources";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import { languageSwitchHref } from "../lib/languageRoutes";
import { compareLibraryOrder, librarySheetKind, type LibrarySheetKind } from "../lib/printableKind";
import { useSiteLang, type Lang } from "../lib/useSiteLang";
import ResourceCard from "./ResourceCard";
import LoadingMark from "./loading/LoadingMark";
import styles from "./memberLibrary.module.css";

const COPY = {
  en: {
    title: "Printable Library",
    search: "Search worksheets",
    clear: "Clear search",
    all: "All",
    empty: "No worksheets match this search yet.",
    searchScope: "Showing matches from every category.",
    upcoming: "Coming soon",
    types: "Sheet type",
    storybook: "Fold-and-Color Saint Book",
    reference: "Learn About It",
    coloring: "Coloring Page",
    prayer: "Prayer",
    loading: "Loading…",
    unavailable: "The library is being connected. Please try again shortly.",
    language: "Language",
    categories: "Categories",
  },
  es: {
    title: "Biblioteca",
    search: "Buscar hojas",
    clear: "Borrar búsqueda",
    all: "Todos",
    empty: "Todavía no hay hojas que coincidan con esta búsqueda.",
    searchScope: "Mostrando coincidencias de todas las categorías.",
    upcoming: "Próximamente",
    types: "Tipo de hoja",
    storybook: "Librito para doblar y colorear",
    reference: "Para aprender",
    coloring: "Para colorear",
    prayer: "Oración",
    loading: "Cargando…",
    unavailable: "La biblioteca se está conectando. Inténtalo de nuevo en un momento.",
    language: "Idioma",
    categories: "Categorías",
  },
} as const;

function chooseLang(next: Lang) {
  const destination = languageSwitchHref(window.location.pathname, next);
  if (destination !== window.location.pathname) window.location.assign(destination);
}

export default function MemberLibrary({
  includeDrafts = false,
  preview = false,
  bundledResources = BUNDLED_PRINTABLES,
}: {
  includeDrafts?: boolean;
  preview?: boolean;
  bundledResources?: ResourceRecord[];
}) {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [resources, setResources] = useState<ResourceRecord[]>(() =>
    mergePublishedWithBundled(bundledResources).sort(compareLibraryOrder),
  );
  const [category, setCategory] = useState<ResourceCategory | "all">("all");
  const [kind, setKind] = useState<"all" | LibrarySheetKind>("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const choseCategory = useRef(false);
  const browseCategory = useRef<ResourceCategory | "all">("prayers");
  const searchInput = useRef<HTMLInputElement>(null);
  const searching = query.trim().length > 0;

  useEffect(() => {
    let active = true;

    async function load() {
      const supabase = getSupabaseBrowser();
      if (!supabase) {
        if (active) {
          setResources(mergePublishedWithBundled(bundledResources).sort(compareLibraryOrder));
          setUnavailable(false);
          setLoading(false);
        }
        return;
      }

      let request = supabase.from("resources").select("*").order("sort_order", { ascending: true }).order("title_en");
      if (!includeDrafts) request = request.eq("status", "published");
      else request = request.in("status", ["draft", "published"]);

      const { data, error } = await request;
      if (!active) return;
      if (error) {
        setResources(mergePublishedWithBundled(bundledResources).sort(compareLibraryOrder));
        setUnavailable(false);
        setLoading(false);
        return;
      }

      const published = (data || [])
        .map((row) => asResourceRecord(row as Record<string, unknown>))
        .filter((row): row is ResourceRecord => Boolean(row));

      setResources(mergePublishedWithBundled(published).sort(compareLibraryOrder));
      setUnavailable(false);
      setLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, [bundledResources, includeDrafts]);

  const searched = useMemo(() => filterLibraryResources(resources, query), [query, resources]);

  const counts = useMemo(() => {
    const next = Object.fromEntries(RESOURCE_CATEGORIES.map((id) => [id, 0])) as Record<ResourceCategory, number>;
    const pool = searching ? searched : resources;
    for (const resource of pool) next[resource.category] += 1;
    return next;
  }, [resources, searched, searching]);

  useEffect(() => {
    if (loading || unavailable || choseCategory.current) return;
    if (counts.prayers > 0) return;
    if (resources.length === 0) return;
    setCategory("all");
  }, [counts.prayers, loading, resources.length, unavailable]);

  const visible = useMemo(() => {
    const pool = searching ? searched : resources;
    const byCategory = category === "all" ? pool : pool.filter((resource) => resource.category === category);
    const byKind = kind === "all" ? byCategory : byCategory.filter((resource) => librarySheetKind(resource) === kind);
    return [...byKind].sort(compareLibraryOrder);
  }, [category, kind, resources, searched, searching]);

  const updateQuery = (next: string) => {
    const wasSearching = query.trim().length > 0;
    const nowSearching = next.trim().length > 0;
    if (!wasSearching && nowSearching) {
      browseCategory.current = category;
      choseCategory.current = true;
      setCategory("all");
    } else if (wasSearching && !nowSearching) {
      setCategory(browseCategory.current);
    }
    setQuery(next);
  };

  const clearSearch = () => {
    updateQuery("");
    searchInput.current?.focus();
  };

  const chooseCategory = (next: ResourceCategory | "all") => {
    choseCategory.current = true;
    if (!searching) browseCategory.current = next;
    setCategory(next);
  };

  const emptyCategory = !searching && category !== "all" && counts[category] === 0;
  const showUpcoming = !loading && !unavailable && (emptyCategory || (resources.length === 0 && !searching));
  const showSearchEmpty = !loading && !unavailable && !showUpcoming && visible.length === 0;
  const tabTotal = searching ? searched.length : resources.length;

  return (
    <section className={preview ? styles.preview : styles.library} aria-labelledby="library-title" aria-busy={loading}>
      <div className={styles.bar}>
        {preview ? (
          <h2 id="library-title" className={styles.title}>
            {t.title}
          </h2>
        ) : (
          <h1 id="library-title" className={styles.title}>
            {t.title}
          </h1>
        )}
        <div className={styles.barTools}>
          <label className={styles.search}>
            <span className={styles.srOnly}>{t.search}</span>
            <input
              ref={searchInput}
              type="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder={t.search}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
            />
            {searching ? (
              <button type="button" className={styles.searchClear} onClick={clearSearch} aria-label={t.clear}>
                ×
              </button>
            ) : null}
          </label>
          <div className={styles.lang} role="group" aria-label={t.language}>
            <button
              type="button"
              className={lang === "en" ? styles.langOn : styles.langBtn}
              aria-pressed={lang === "en"}
              onClick={() => chooseLang("en")}
            >
              EN
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              className={lang === "es" ? styles.langOn : styles.langBtn}
              aria-pressed={lang === "es"}
              onClick={() => chooseLang("es")}
            >
              ES
            </button>
          </div>
        </div>
      </div>

      <div className={styles.tabs} role="tablist" aria-label={t.categories}>
        <button
          type="button"
          role="tab"
          className={category === "all" ? styles.tabOn : styles.tab}
          aria-selected={category === "all"}
          onClick={() => chooseCategory("all")}
        >
          {t.all}
          {tabTotal > 0 ? <span className={styles.count}>{tabTotal}</span> : null}
        </button>
        {RESOURCE_CATEGORIES.map((id) => {
          const count = counts[id];
          const empty = count === 0;
          const selected = category === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              className={`${selected ? styles.tabOn : styles.tab} ${empty ? styles.tabQuiet : ""}`}
              aria-selected={selected}
              onClick={() => chooseCategory(id)}
            >
              {RESOURCE_CATEGORY_LABELS[id][lang]}
              {count > 0 ? <span className={styles.count}>{count}</span> : empty ? ` · ${t.upcoming}` : null}
            </button>
          );
        })}
      </div>

      <div className={styles.tabs} role="group" aria-label={t.types}>
        {(["all", "storybook", "reference", "coloring", "prayer"] as const).map((id) => (
          <button
            key={id}
            type="button"
            className={kind === id ? styles.tabOn : styles.tab}
            aria-pressed={kind === id}
            onClick={() => setKind(id)}
          >
            {id === "all" ? t.all : t[id]}
          </button>
        ))}
      </div>

      {searching && category === "all" && !loading && !unavailable ? (
        <p className={styles.scope}>{t.searchScope}</p>
      ) : null}

      {loading ? <LoadingMark label={t.loading} compact /> : null}
      {!loading && unavailable ? <p className={styles.note}>{t.unavailable}</p> : null}
      {showUpcoming ? <p className={styles.note}>{t.upcoming}</p> : null}
      {showSearchEmpty ? <p className={styles.note}>{t.empty}</p> : null}

      {!loading && !unavailable && visible.length > 0 ? (
        <div className={styles.grid}>
          {visible.map((resource) => (
            <ResourceCard
              key={resource.id || resource.slug}
              resource={resource}
              lang={lang}
              showDraftBadge={includeDrafts}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

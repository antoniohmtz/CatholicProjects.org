"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_ACCENTS,
  RESOURCE_CATEGORY_LABELS,
  asResourceRecord,
  resourceDescription,
  resourceTitle,
  type ResourceCategory,
  type ResourceRecord,
} from "../lib/resources";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import { useSiteLang } from "../lib/useSiteLang";
import ResourceCard from "./ResourceCard";
import styles from "./memberLibrary.module.css";

const COPY = {
  en: {
    kicker: "Printable library",
    title: "Free pages for class and home",
    lead: "Catholic Prayers is open now. Choose a category, search by title, and download the Color or Black & White sheet in English or Español.",
    search: "Search printables",
    all: "All",
    soon: "Soon",
    empty: "No printables match this search yet.",
    upcoming: "New printables for this section are on the way.",
    loading: "Opening the library…",
    unavailable: "The library is being connected. Please try again shortly.",
  },
  es: {
    kicker: "Biblioteca para imprimir",
    title: "Páginas gratuitas para la clase y el hogar",
    lead: "Oraciones Católicas ya está abierta. Elige una categoría, busca por título y descarga la hoja a color o en blanco y negro, en inglés o en español.",
    search: "Buscar hojas",
    all: "Todas",
    soon: "Pronto",
    empty: "Todavía no hay hojas que coincidan con esta búsqueda.",
    upcoming: "Pronto habrá nuevas hojas para esta sección.",
    loading: "Abriendo la biblioteca…",
    unavailable: "La biblioteca se está conectando. Inténtalo de nuevo en un momento.",
  },
} as const;

export default function MemberLibrary({
  includeDrafts = false,
  preview = false,
}: {
  includeDrafts?: boolean;
  preview?: boolean;
}) {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [resources, setResources] = useState<ResourceRecord[]>([]);
  const [category, setCategory] = useState<ResourceCategory | "all">("prayers");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const choseCategory = useRef(false);

  useEffect(() => {
    let active = true;

    async function load() {
      const supabase = getSupabaseBrowser();
      if (!supabase) {
        if (active) {
          setUnavailable(true);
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
        setUnavailable(true);
        setLoading(false);
        return;
      }

      setResources(
        (data || [])
          .map((row) => asResourceRecord(row as Record<string, unknown>))
          .filter((row): row is ResourceRecord => Boolean(row)),
      );
      setLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, [includeDrafts]);

  const counts = useMemo(() => {
    const next = Object.fromEntries(RESOURCE_CATEGORIES.map((id) => [id, 0])) as Record<ResourceCategory, number>;
    for (const resource of resources) next[resource.category] += 1;
    return next;
  }, [resources]);

  useEffect(() => {
    if (loading || unavailable || choseCategory.current) return;
    if (counts.prayers > 0) return;
    if (resources.length === 0) return;
    setCategory("all");
  }, [counts.prayers, loading, resources.length, unavailable]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return resources.filter((resource) => {
      if (category !== "all" && resource.category !== category) return false;
      if (!needle) return true;
      const haystack = [
        resource.slug,
        resourceTitle(resource, "en"),
        resourceTitle(resource, "es"),
        resourceDescription(resource, "en"),
        resourceDescription(resource, "es"),
        resource.grade_range || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [category, query, resources]);

  const grouped = useMemo(() => {
    return RESOURCE_CATEGORIES.map((id) => ({
      id,
      items: visible.filter((resource) => resource.category === id),
    })).filter((group) => group.items.length > 0);
  }, [visible]);

  const chooseCategory = (next: ResourceCategory | "all") => {
    choseCategory.current = true;
    setCategory(next);
  };

  const emptyCategory = category !== "all" && counts[category] === 0;
  const showUpcoming = !loading && !unavailable && (emptyCategory || (resources.length === 0 && !query.trim()));
  const showSearchEmpty = !loading && !unavailable && !showUpcoming && visible.length === 0;

  return (
    <section className={preview ? styles.preview : styles.library} aria-labelledby="library-title">
      <div className={styles.head}>
        <p className={styles.kicker}>{t.kicker}</p>
        <h2 id="library-title">{t.title}</h2>
        <p>{t.lead}</p>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label={t.all}>
          <button
            type="button"
            className={category === "all" ? styles.filterOn : styles.filter}
            aria-pressed={category === "all"}
            onClick={() => chooseCategory("all")}
          >
            {t.all}
            <span className={styles.count}>{resources.length}</span>
          </button>
          {RESOURCE_CATEGORIES.map((id) => {
            const count = counts[id];
            const empty = count === 0;
            const selected = category === id;
            return (
              <button
                key={id}
                type="button"
                className={`${selected ? styles.filterOn : styles.filter} ${empty ? styles.filterSoon : ""}`}
                aria-pressed={selected}
                onClick={() => chooseCategory(id)}
                style={
                  selected
                    ? { borderColor: RESOURCE_CATEGORY_ACCENTS[id], background: RESOURCE_CATEGORY_ACCENTS[id] }
                    : { borderColor: RESOURCE_CATEGORY_ACCENTS[id], color: RESOURCE_CATEGORY_ACCENTS[id] }
                }
              >
                {RESOURCE_CATEGORY_LABELS[id][lang]}
                {empty ? <span className={styles.soon}>{t.soon}</span> : <span className={styles.count}>{count}</span>}
              </button>
            );
          })}
        </div>
        <label className={styles.search}>
          <span>{t.search}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
        </label>
      </div>

      {loading ? <p className={styles.note}>{t.loading}</p> : null}
      {!loading && unavailable ? <p className={styles.note}>{t.unavailable}</p> : null}
      {showUpcoming ? <p className={styles.note}>{t.upcoming}</p> : null}
      {showSearchEmpty ? <p className={styles.note}>{t.empty}</p> : null}

      {!loading && !unavailable && grouped.length > 0 ? (
        <div className={styles.shelves}>
          {grouped.map((group) => (
            <section
              key={group.id}
              className={styles.shelf}
              aria-labelledby={`library-${group.id}`}
            >
              <div
                className={styles.shelfHead}
                style={{ borderBottomColor: RESOURCE_CATEGORY_ACCENTS[group.id] }}
              >
                <h3 id={`library-${group.id}`} style={{ color: RESOURCE_CATEGORY_ACCENTS[group.id] }}>
                  {RESOURCE_CATEGORY_LABELS[group.id][lang]}
                </h3>
                <span>{group.items.length}</span>
              </div>
              <div className={styles.grid}>
                {group.items.map((resource) => (
                  <ResourceCard
                    key={resource.id || resource.slug}
                    resource={resource}
                    lang={lang}
                    showDraftBadge={includeDrafts}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : null}
    </section>
  );
}

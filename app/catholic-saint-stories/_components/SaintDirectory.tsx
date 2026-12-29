"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { SAINTS, saintFeastDisplay, saintPath, saintSlug, type Saint } from "../_lib/saints";
import type { Lang } from "../_lib/seo";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  SAINT_EDITORIAL,
  saintMatchesQuery,
  type SaintCategory,
} from "../_lib/saintEditorial";

export function SaintDirectory({
  lang,
  labels,
}: {
  lang: Lang;
  labels: { search: string; searchPlaceholder: string; empty: string; feast: string };
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SaintCategory | "all">("all");

  useEffect(() => {
    const next = new URLSearchParams(window.location.search).get("q") ?? "";
    setQuery(next);
  }, []);

  const updateQuery = (value: string) => {
    setQuery(value);
    const params = new URLSearchParams(window.location.search);
    if (value.trim()) params.set("q", value);
    else params.delete("q");
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
  };

  const saints = useMemo(() => {
    return SAINTS.filter((saint) => {
      const ed = SAINT_EDITORIAL[saint.slug];
      const inCategory = category === "all" || (ed?.categories ?? []).includes(category);
      return inCategory && saintMatchesQuery(saint, lang, query);
    });
  }, [category, lang, query]);

  return (
    <section className="cst-discover" aria-label={labels.search}>
      <div className="cst-discoverBar">
        <label className="cst-search">
          <span className="cst-sr">{labels.search}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            autoComplete="off"
          />
        </label>
        <div className="cst-filters" role="tablist" aria-label={labels.search}>
          <button type="button" className={category === "all" ? "is-on" : ""} onClick={() => setCategory("all")}>
            {CATEGORY_LABELS[lang].all}
          </button>
          {CATEGORY_ORDER.map((id) => (
            <button key={id} type="button" className={category === id ? "is-on" : ""} onClick={() => setCategory(id)}>
              {CATEGORY_LABELS[lang][id]}
            </button>
          ))}
        </div>
      </div>

      {saints.length === 0 ? (
        <p className="cst-empty">{labels.empty}</p>
      ) : (
        <ul className="cst-grid">
          {saints.map((saint) => (
            <li key={saint.slug}>
              <SaintCard lang={lang} saint={saint} feastLabel={labels.feast} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function SaintCard({ lang, saint, feastLabel }: { lang: Lang; saint: Saint; feastLabel: string }) {
  const c = saint[lang];
  const ed = SAINT_EDITORIAL[saint.slug];
  const image = saint.image?.src ? saint.image : null;
  const imageAlt = image ? (lang === "es" ? image.alt_es : image.alt_en) : "";
  return (
    <Link className="cst-card" href={saintPath(lang, saintSlug(saint, lang))}>
      <span className="cst-cardTop">
        <span className="cst-feastBadge">{saintFeastDisplay(saint, lang)}</span>
        {image ? (
          <span className="cst-cardThumb">
            <Image src={image.src} alt={imageAlt} fill sizes="72px" loading="lazy" style={{ objectFit: "cover", objectPosition: image.object_position ?? "50% 20%" }} />
          </span>
        ) : (
          <span className="cst-mono" aria-hidden="true">{ed?.monogram ?? c.name.slice(0, 1)}</span>
        )}
      </span>
      <span className="cst-cardName">{c.name}</span>
      <span className="cst-cardTitle">{c.title}</span>
      <span className="cst-patronPill">{c.patronage}</span>
      <span className="cst-cardHook">{ed?.[lang].hook ?? c.summary}</span>
      <span className="cst-sr">{feastLabel}: {saintFeastDisplay(saint, lang)}</span>
    </Link>
  );
}

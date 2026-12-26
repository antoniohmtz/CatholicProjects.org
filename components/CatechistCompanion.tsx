"use client";

import { useState } from "react";
import {
  COMPANION_COPY,
  type CatechistCompanionData,
} from "../lib/catechistCompanion";
import { useSiteLang } from "../lib/useSiteLang";
import styles from "./catechistCompanion.module.css";

export default function CatechistCompanion({ data }: { data: CatechistCompanionData }) {
  const lang = useSiteLang();
  const t = COMPANION_COPY[lang];
  const [open, setOpen] = useState(true);

  return (
    <aside className={styles.companion} aria-labelledby="catechist-companion-title">
      <p className={styles.kicker}>{lang === "es" ? "Para catequistas y familias parroquiales" : "For catechists and parish families"}</p>
      <h2 id="catechist-companion-title" className={styles.title}>{t.title}</h2>
      <p className={styles.lede}>{t.lede}</p>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? t.collapse : t.expand}
      </button>
      <div className={open ? undefined : styles.bodyClosed}>
        <section className={styles.block}>
          <h3>{t.glance}</h3>
          <dl className={styles.glance}>
            <div>
              <dt>{t.grades}</dt>
              <dd>{data.glance.grades[lang]}</dd>
            </div>
            <div>
              <dt>{t.time}</dt>
              <dd>{data.glance.time[lang]}</dd>
            </div>
            <div>
              <dt>{t.materials}</dt>
              <dd>{data.glance.materials[lang]}</dd>
            </div>
          </dl>
        </section>

        <section className={styles.block}>
          <h3>{t.prayers}</h3>
          <p className={styles.prayer}>
            <strong>{t.opening}</strong>
            {data.prayers.opening[lang]}
          </p>
          <p className={styles.prayer}>
            <strong>{t.closing}</strong>
            {data.prayers.closing[lang]}
          </p>
        </section>

        <section className={styles.block}>
          <h3>{t.questions}</h3>
          <ol className={styles.questions}>
            {data.questions.map((question) => (
              <li key={question.en}>{question[lang]}</li>
            ))}
          </ol>
        </section>

        <section className={styles.block}>
          <h3>{t.faith}</h3>
          <p className={styles.verse}>“{data.faithAnchor.verse[lang]}”</p>
          <p className={styles.cite}>
            {t.scripture} · {data.faithAnchor.citation[lang]}
          </p>
          <p className={styles.ccc}>
            {t.catechism} · {data.faithAnchor.ccc[lang]}
          </p>
        </section>
      </div>
    </aside>
  );
}

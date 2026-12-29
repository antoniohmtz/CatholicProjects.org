import type { StorybookStoryData } from "../../lib/storybooks";
import type { ResourceLang } from "../../lib/resources";
import styles from "./printables.module.css";

const HEADING = {
  en: "The story in this book",
  es: "La historia de este librito",
} as const;

const BACK_HEADING = {
  en: "Back panel",
  es: "Contraportada",
} as const;

type Props = {
  lang: ResourceLang;
  story: StorybookStoryData;
};

export default function StorybookStory({ lang, story }: Props) {
  const pages = story[lang];
  const back = story.back[lang];
  const sources = story.sources[lang];
  if (!pages.length) return null;

  return (
    <section className={styles.section} aria-labelledby="storybook-story-heading">
      <h2 id="storybook-story-heading">{HEADING[lang]}</h2>
      <div className={styles.storyPages}>
        {pages.map((page) => (
          <article key={page.heading} className={styles.storyPage}>
            <h3>{page.heading}</h3>
            <p>{page.text}</p>
            {page.refs.length ? (
              <p className={styles.storyRefs}>{page.refs.join(" · ")}</p>
            ) : null}
          </article>
        ))}
      </div>

      <div className={styles.storyBack}>
        <h3>{BACK_HEADING[lang]}</h3>
        <blockquote className={styles.storyQuote}>
          <p>{back.quote}</p>
          <footer>{back.quote_attribution}</footer>
        </blockquote>
        <p className={styles.storyPrayer}>{back.prayer}</p>
        <p>
          <strong>{back.my_prayer_title}</strong>
          {" — "}
          {back.my_prayer_prompt}
        </p>
        <p className={styles.storyCredit}>{back.credit}</p>
      </div>

      {sources ? <p className={styles.storySources}>{sources}</p> : null}
    </section>
  );
}

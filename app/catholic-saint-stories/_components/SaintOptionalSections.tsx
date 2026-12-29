import React from "react";
import type { Lang } from "../_lib/seo";
import type { LoadedSaint } from "../_lib/saintStoryLoader";
import { saintStoryView } from "../_lib/saintStoryView";

/** Presentational optional blocks, used by tests to prove empty fields render nothing. */
export function SaintOptionalSections({ saint, lang }: { saint: LoadedSaint; lang: Lang }) {
  const view = saintStoryView(saint, lang);
  return (
    <div>
      {view.answer ? <p data-saint-section="answer">{view.answer}</p> : null}
      {view.showQuickFacts ? (
        <section data-saint-section="quick-facts">
          {view.facts.map((fact) => (
            <p key={fact.key}>{fact.value}</p>
          ))}
        </section>
      ) : null}
      {view.showImage && view.image ? (
        <figure data-saint-section="image">
          <img src={view.image.src} alt="" />
          <figcaption>{view.imageCredit ?? view.image.credit}</figcaption>
        </figure>
      ) : null}
      {view.showPrayerBlock ? (
        <section data-saint-section="prayer-full">
          <p>{view.prayerText}</p>
        </section>
      ) : null}
      {view.showKids ? <section data-saint-section="kids">{view.kids}</section> : null}
      {view.showReel ? <section data-saint-section="reel">{view.reelId}</section> : null}
      {view.showFaq ? (
        <section data-saint-section="faq">
          {view.faq.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </section>
      ) : null}
      {view.showRelated ? (
        <section data-saint-section="related">
          {view.related.map((item) => (
            <span key={item.slug}>{item[lang].name}</span>
          ))}
        </section>
      ) : null}
      {view.showScripture ? <section data-saint-section="scripture">{view.scripture.length}</section> : null}
      {view.showCatechism ? <section data-saint-section="catechism">{view.catechism.length}</section> : null}
      {view.showSources ? <section data-saint-section="sources">{view.sources.length}</section> : null}
    </div>
  );
}

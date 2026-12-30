import { getSaint, saintCardFeastLabel, saintPath, saintSlug } from "../app/catholic-saint-stories/_lib/saints";
import type { Lang } from "../app/landingCopy";

export type FeaturedSaintCard = {
  slug: string;
  href: string;
  feastLabel: string;
  name: string;
  title: string;
  summary: string;
  patronage: string;
};

export function featuredSaintCards(lang: Lang, slugs: string[]): FeaturedSaintCard[] {
  return slugs.flatMap((slug) => {
    const saint = getSaint(slug);
    if (!saint) return [];
    const copy = saint[lang];
    return [{
      slug: saint.slug,
      href: saintPath(lang, saintSlug(saint, lang)),
      feastLabel: saintCardFeastLabel(saint, lang),
      name: copy.name,
      title: copy.title,
      summary: copy.summary,
      patronage: copy.patronage,
    }];
  });
}

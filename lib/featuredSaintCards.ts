import { getSaint, saintCardFeastLabel, saintPath, saintSlug } from "../app/catholic-saint-stories/_lib/saints";
import type { Lang } from "../app/landingCopy";
import { publishedPrintableLinksForSaint } from "./saintPrintableLinks";
import type { ResourceRecord } from "./resources";

export type FeaturedSaintPrintable = {
  href: string;
  label: string;
};

export type FeaturedSaintCard = {
  slug: string;
  href: string;
  feastLabel: string;
  name: string;
  title: string;
  summary: string;
  patronage: string;
  printables: FeaturedSaintPrintable[];
};

export function featuredSaintCards(
  lang: Lang,
  slugs: string[],
  published: ResourceRecord[] = [],
): FeaturedSaintCard[] {
  return slugs.flatMap((slug) => {
    const saint = getSaint(slug);
    if (!saint) return [];
    const copy = saint[lang];
    const printables = publishedPrintableLinksForSaint(saint, lang, published)?.links ?? [];
    return [{
      slug: saint.slug,
      href: saintPath(lang, saintSlug(saint, lang)),
      feastLabel: saintCardFeastLabel(saint, lang),
      name: copy.name,
      title: copy.title,
      summary: copy.summary,
      patronage: copy.patronage,
      printables: printables.map((link) => ({ href: link.href, label: link.label })),
    }];
  });
}

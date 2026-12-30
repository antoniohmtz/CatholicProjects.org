import type { Lang } from "../app/landingCopy";

/**
 * Homepage worksheet-example featured slot.
 * Change `slug` (and the one-line copy) to feature a different published printable
 * without redesigning the library section.
 */
export const LANDING_FEATURED_WORKSHEET = {
  slug: "jonah-cootie-catcher-wks",
  copy: {
    en: {
      badge: "New",
      description:
        "Fold it, open the great fish, and find Jonah inside. Includes a one-page Story of Jonah.",
      open: "Open the free printable",
    },
    es: {
      badge: "Nuevo",
      description:
        "Dóblalo, abre el gran pez y encuentra a Jonás dentro. Incluye una página con la Historia de Jonás.",
      open: "Abrir la hoja gratis",
    },
  },
} as const;

export function landingFeaturedWorksheetCopy(lang: Lang) {
  return LANDING_FEATURED_WORKSHEET.copy[lang];
}

export function isLandingFeaturedWorksheet(slug: string) {
  return slug === LANDING_FEATURED_WORKSHEET.slug;
}

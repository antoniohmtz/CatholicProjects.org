import { librarySheetKind, displayResourceTitle, saintNameFromRecord } from "./printableKind";
import {
  COLORING_COLLECTION_EN,
  COLORING_COLLECTION_ES,
  coloringCollectionPath,
  printableDetailPath,
  printableHubPath,
} from "./printablePaths";
import type { ResourceCategory, ResourceLang, ResourceRecord } from "./resources";

export { COLORING_COLLECTION_EN, COLORING_COLLECTION_ES, coloringCollectionPath };

export type ColoringGroupId = "saints" | "prayers" | "sacraments-mass" | "seasons";

export type ColoringGroup = {
  id: ColoringGroupId;
  heading: string;
  items: ResourceRecord[];
};

const GROUP_ORDER: ColoringGroupId[] = ["saints", "prayers", "sacraments-mass", "seasons"];

const GROUP_HEADING: Record<ColoringGroupId, { en: string; es: string }> = {
  saints: { en: "Saints", es: "Santos" },
  prayers: { en: "Prayers", es: "Oraciones" },
  "sacraments-mass": { en: "Sacraments & Mass", es: "Sacramentos y Misa" },
  seasons: { en: "Seasons", es: "Tiempos litúrgicos" },
};

const SEASON_HEADING: Record<"advent-christmas" | "lent-easter" | "liturgical-year", { en: string; es: string }> = {
  "advent-christmas": { en: "Advent & Christmas", es: "Adviento y Navidad" },
  "lent-easter": { en: "Lent & Easter", es: "Cuaresma y Pascua" },
  "liturgical-year": { en: "Liturgical Year", es: "Año Litúrgico" },
};

export function coloringCollectionAlternates() {
  return {
    en: COLORING_COLLECTION_EN,
    es: COLORING_COLLECTION_ES,
    "x-default": COLORING_COLLECTION_EN,
  };
}

export function isColoringCollectionPath(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === COLORING_COLLECTION_EN || path === COLORING_COLLECTION_ES;
}

export function coloringPrintables(printables: ResourceRecord[]) {
  return printables.filter((item) => item.status === "published" && librarySheetKind(item) === "coloring");
}

function coloringSortName(resource: ResourceRecord, lang: ResourceLang) {
  if (resource.category === "saints") {
    return saintNameFromRecord(resource, lang) || displayResourceTitle(resource, lang);
  }
  return displayResourceTitle(resource, lang);
}

function sortColoring(items: ResourceRecord[], lang: ResourceLang) {
  return [...items].sort((a, b) => coloringSortName(a, lang).localeCompare(coloringSortName(b, lang), lang));
}

function groupIdForCategory(category: ResourceCategory): ColoringGroupId | null {
  if (category === "saints") return "saints";
  if (category === "prayers") return "prayers";
  if (category === "sacraments" || category === "mass") return "sacraments-mass";
  if (category === "advent-christmas" || category === "lent-easter" || category === "liturgical-year") return "seasons";
  return null;
}

export function groupedColoringPrintables(printables: ResourceRecord[], lang: ResourceLang): ColoringGroup[] {
  const coloring = coloringPrintables(printables);
  return GROUP_ORDER.flatMap((id) => {
    const items = sortColoring(
      coloring.filter((item) => groupIdForCategory(item.category) === id),
      lang,
    );
    if (!items.length) return [];
    return [{ id, heading: GROUP_HEADING[id][lang], items }];
  });
}

export function seasonSubheading(category: ResourceCategory, lang: ResourceLang) {
  if (category === "advent-christmas" || category === "lent-easter" || category === "liturgical-year") {
    return SEASON_HEADING[category][lang];
  }
  return "";
}

export const COLORING_COLLECTION_COPY = {
  en: {
    title: "Free Catholic Coloring Pages | CatholicProjects.org",
    description:
      "Free Catholic coloring pages for catechism class and home. Saint coloring pages, prayers, and seasons, ready to print in English and Spanish.",
    h1: "Free Catholic Coloring Pages",
    lede: "Free Catholic coloring pages for catechists and parents. Children can color a saint, a prayer, or a feast while they listen to the story, then take the page home.",
    intro:
      "These pages are for CCD and catechism class, Catholic school, and the kitchen table. A coloring page gives a child something quiet to do with his hands while the class hears who the saint was, what the prayer means, or why the Church keeps a feast. Print the Color Version to show, then hand out the Coloring Page.",
    howTitle: "How to use these pages in class",
    how: [
      "Tell one short story or read the prayer aloud before the crayons come out, so the picture has a name and a meaning.",
      "Let children color while you retell one virtue, one petition, or one moment from the feast.",
      "Send the finished page home in the folder, with a one-line prayer the family can say during the week.",
    ],
    faqTitle: "Questions catechists ask",
    faqs: [
      {
        q: "Are these Catholic coloring pages free?",
        a: "Yes. The coloring pages on this site are free for catechists, parishes, Catholic schools, and families.",
      },
      {
        q: "Do I need an account to download the clean PDF?",
        a: "Yes. You can see the page here. The clean, print-ready PDF needs a free account.",
      },
      {
        q: "Are the pages in English and Spanish?",
        a: "Yes. Each coloring page is prepared in English and Spanish, with a Color Version and a Coloring Page.",
      },
      {
        q: "Can I use these in CCD or at home?",
        a: "Yes. Catechists use them in class, and parents use the same pages at home after the lesson.",
      },
    ],
    saintsHeading: "Saints",
    empty: "Coloring pages will appear here as they are added to the library.",
    open: "Open coloring page",
    hub: "All Free Catholic Worksheets",
    home: "Home",
    printables: "Free Catholic Worksheets",
    collection: "Catholic Coloring Pages",
    accountNote: "The clean, print-ready PDF needs a free account.",
  },
  es: {
    title: "Dibujos católicos para colorear | CatholicProjects.org",
    description:
      "Dibujos católicos para colorear e imprimir, para el catecismo y el hogar. Dibujos de santos para colorear, oraciones y tiempos litúrgicos, en español e inglés.",
    h1: "Dibujos católicos para colorear",
    lede: "Dibujos católicos para colorear, pensados para catequistas y padres. Los niños pueden colorear a un santo, una oración o una fiesta mientras escuchan la historia, y luego llevar la hoja a casa.",
    intro:
      "Estas páginas sirven para el catecismo, la escuela católica y la mesa de la casa. Un dibujo para colorear da al niño algo sereno que hacer con las manos mientras la clase oye quién fue el santo, qué dice la oración o por qué la Iglesia celebra una fiesta. Muestra la versión a color y reparte la hoja para colorear, lista para imprimir.",
    howTitle: "Cómo usarlos en clase",
    how: [
      "Cuenta una historia breve o lee la oración en voz alta antes de sacar los colores, para que el dibujo tenga nombre y sentido.",
      "Deja que los niños coloreen mientras retomas una virtud, una petición o un momento de la fiesta.",
      "Envía la hoja terminada a casa en la carpeta, con una oración de una línea que la familia pueda rezar en la semana.",
    ],
    faqTitle: "Preguntas de los catequistas",
    faqs: [
      {
        q: "¿Estos dibujos católicos para colorear son gratis?",
        a: "Sí. Los dibujos para colorear de este sitio son gratis para catequistas, parroquias, escuelas católicas y familias.",
      },
      {
        q: "¿Hace falta una cuenta para bajar el PDF limpio?",
        a: "Sí. Aquí puedes ver la página. El PDF limpio y listo para imprimir necesita una cuenta gratuita.",
      },
      {
        q: "¿Están en español y en inglés?",
        a: "Sí. Cada dibujo para colorear está en español y en inglés, con versión a color y página para colorear.",
      },
      {
        q: "¿Puedo usarlos en el catecismo o en casa?",
        a: "Sí. Los catequistas los usan en clase, y los padres usan las mismas hojas en casa después de la lección.",
      },
    ],
    saintsHeading: "Santos",
    empty: "Los dibujos para colorear aparecerán aquí cuando se añadan a la biblioteca.",
    open: "Abrir dibujo para colorear",
    hub: "Todas las hojas gratis para catecismo",
    home: "Inicio",
    printables: "Hojas gratis para catecismo",
    collection: "Dibujos católicos para colorear",
    accountNote: "El PDF limpio y listo para imprimir necesita una cuenta gratuita.",
  },
} as const;

export function coloringCollectionHubHref(lang: ResourceLang) {
  return printableHubPath(lang);
}

export function coloringDetailHref(lang: ResourceLang, resource: ResourceRecord) {
  return printableDetailPath(lang, resource.category, resource.slug);
}

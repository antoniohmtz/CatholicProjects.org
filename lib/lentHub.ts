import { printableDetailPath } from "./printablePaths";
import { displayResourceTitle } from "./printableKind";
import { saintPath } from "../app/catholic-saint-stories/_lib/saints";
import type { ResourceLang, ResourceRecord } from "./resources";

/** USCCB Liturgical Calendar for the Dioceses of the United States, 2027. */
export const LENT_2027_DATES = {
  ashWednesday: { iso: "2027-02-10", en: "Wednesday, February 10, 2027", es: "miércoles 10 de febrero de 2027" },
  firstSunday: { iso: "2027-02-14", en: "Sunday, February 14, 2027", es: "domingo 14 de febrero de 2027" },
  palmSunday: { iso: "2027-03-21", en: "Sunday, March 21, 2027", es: "domingo 21 de marzo de 2027" },
  holyThursday: { iso: "2027-03-25", en: "Thursday, March 25, 2027", es: "jueves 25 de marzo de 2027" },
  goodFriday: { iso: "2027-03-26", en: "Friday, March 26, 2027", es: "viernes 26 de marzo de 2027" },
  holySaturday: { iso: "2027-03-27", en: "Saturday, March 27, 2027", es: "sábado 27 de marzo de 2027" },
  easter: { iso: "2027-03-28", en: "Sunday, March 28, 2027", es: "domingo 28 de marzo de 2027" },
} as const;

const LENT_PRINTABLE_SLUGS = [
  "lent-words-wks",
  "stations-of-the-cross-spinner-wks",
  "three-pillars-of-lent-wks",
] as const;

const LENT_SAINTS = [
  { slug: "patrick", en: "Saint Patrick", es: "San Patricio" },
  { slug: "joseph", en: "Saint Joseph", es: "San José" },
  { slug: "dominic-savio", en: "Saint Dominic Savio", es: "Santo Domingo Savio" },
] as const;

export const LENT_HUB_COPY = {
  en: {
    seoTitle: "Lent Activities for Kids: Ash Wednesday and Stations | CatholicProjects.org",
    seoDescription:
      "Lent activities for kids, Ash Wednesday for kids, and Stations of the Cross for kids. Free Catholic printables for catechism class and home.",
    h1: "Lent Activities for Kids",
    lede: "Lent activities for kids, from Ash Wednesday to Easter. Simple Catholic pages for catechism class and home: prayer, fasting, almsgiving, and the road to the Resurrection.",
    datesTitle: "Lent and Easter 2027",
    datesLead: "These dates follow the USCCB liturgical calendar for the dioceses of the United States.",
    dateLabels: {
      ashWednesday: "Ash Wednesday",
      firstSunday: "First Sunday of Lent",
      palmSunday: "Palm Sunday",
      holyThursday: "Holy Thursday",
      goodFriday: "Good Friday",
      holySaturday: "Holy Saturday",
      easter: "Easter Sunday",
    },
    ashTitle: "Ash Wednesday for kids",
    ashBody:
      "Ash Wednesday opens Lent. Children can hear why the Church marks the forehead with ashes, then choose one small act of prayer, fasting, or charity for the forty days ahead.",
    stationsTitle: "Stations of the Cross for kids",
    stationsBody:
      "The Stations help children walk with Jesus from Pilate's hall to the tomb. A simple classroom page or spinner gives each station a picture and a short prayer.",
    printablesTitle: "Lent printables ready now",
    saintsTitle: "Saints near Lent and Holy Week",
    saintsLead: "March feast days fall during Lent in 2027. These saint pages can open a class or a family conversation.",
    morePrintables: "When a new Lent page is added to this library, it will appear with the worksheets below.",
  },
  es: {
    seoTitle: "Cuaresma para niños: Miércoles de Ceniza y Vía Crucis | CatholicProjects.org",
    seoDescription:
      "Cuaresma para niños, Miércoles de Ceniza y Vía Crucis para niños. Hojas católicas gratis para imprimir, para el catecismo y el hogar.",
    h1: "Cuaresma para niños",
    lede: "Cuaresma para niños, desde el Miércoles de Ceniza hasta la Pascua. Hojas católicas sencillas para el catecismo y el hogar: oración, ayuno, limosna y el camino a la Resurrección.",
    datesTitle: "Cuaresma y Pascua 2027",
    datesLead: "Estas fechas siguen el calendario litúrgico de la USCCB para las diócesis de Estados Unidos.",
    dateLabels: {
      ashWednesday: "Miércoles de Ceniza",
      firstSunday: "Primer Domingo de Cuaresma",
      palmSunday: "Domingo de Ramos",
      holyThursday: "Jueves Santo",
      goodFriday: "Viernes Santo",
      holySaturday: "Sábado Santo",
      easter: "Domingo de Pascua",
    },
    ashTitle: "Miércoles de Ceniza para niños",
    ashBody:
      "El Miércoles de Ceniza abre la Cuaresma. Los niños pueden oír por qué la Iglesia marca la frente con ceniza, y luego elegir un acto pequeño de oración, ayuno o caridad para los cuarenta días.",
    stationsTitle: "Vía Crucis para niños",
    stationsBody:
      "El Vía Crucis ayuda a los niños a caminar con Jesús desde el pretorio hasta el sepulcro. Una hoja sencilla o una rueda da a cada estación una imagen y una oración breve.",
    printablesTitle: "Hojas de Cuaresma listas para imprimir",
    saintsTitle: "Santos cerca de la Cuaresma y la Semana Santa",
    saintsLead: "En 2027, varias fiestas de marzo caen en Cuaresma. Estas páginas de santos pueden abrir una clase o una conversación en familia.",
    morePrintables: "Cuando se añada una nueva hoja de Cuaresma a esta biblioteca, aparecerá con las hojas de abajo.",
  },
} as const;

export function lentDateRows(lang: ResourceLang) {
  const copy = LENT_HUB_COPY[lang];
  return (Object.keys(LENT_2027_DATES) as Array<keyof typeof LENT_2027_DATES>).map((key) => ({
    key,
    label: copy.dateLabels[key],
    value: LENT_2027_DATES[key][lang],
    iso: LENT_2027_DATES[key].iso,
  }));
}

export function lentPrintableLinks(lang: ResourceLang, printables: ResourceRecord[]) {
  const bySlug = new Map(printables.filter((item) => item.status === "published").map((item) => [item.slug, item]));
  return LENT_PRINTABLE_SLUGS.flatMap((slug) => {
    const resource = bySlug.get(slug);
    if (!resource) return [];
    return [
      {
        slug,
        href: printableDetailPath(lang, resource.category, resource.slug),
        title: displayResourceTitle(resource, lang),
      },
    ];
  });
}

export function lentSaintLinks(lang: ResourceLang) {
  return LENT_SAINTS.map((saint) => ({
    href: saintPath(lang, saint.slug),
    name: saint[lang],
  }));
}

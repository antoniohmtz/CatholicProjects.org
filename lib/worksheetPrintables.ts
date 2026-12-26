export type WorksheetPrintable = {
  slug: string;
  image: string;
  width: number;
  height: number;
  title: { en: string; es: string };
  lede: { en: string; es: string };
  meta: { en: string; es: string };
  prayer: { en: string; es: string };
  alt: { en: string; es: string };
};

export const WORKSHEET_PRINTABLES: WorksheetPrintable[] = [
  {
    slug: "st-joseph-worksheet",
    image: "/resources/st-joseph-worksheet.png",
    width: 864,
    height: 1152,
    title: {
      en: "Saint Joseph Classroom Sheet",
      es: "Hoja de San José para el aula",
    },
    lede: {
      en: "Color Saint Joseph, read Matthew 1:18-25, and pray for your family. Always free to print for parish catechists, parishioners, and the home. No account needed.",
      es: "Colorea a San José, lee Mateo 1:18-25 y reza por tu familia. Siempre gratis para imprimir, para catequistas, feligreses y el hogar. Sin registro.",
    },
    meta: {
      en: "Grades K–5 · Feast · 19 March · Patron of families",
      es: "Grados K–5 · Fiesta · 19 de marzo · Patrono de las familias",
    },
    prayer: {
      en: "Saint Joseph, pray for us.",
      es: "San José, ruega por nosotros.",
    },
    alt: {
      en: "Saint Joseph classroom worksheet with Quick Facts and a coloring illustration",
      es: "Hoja de San José para el aula, con datos y una ilustración para colorear",
    },
  },
  {
    slug: "mary-mother-of-god-worksheet",
    image: "/resources/mary-mother-of-god-worksheet.png",
    width: 864,
    height: 1152,
    title: {
      en: "Mary, Mother of God Classroom Sheet",
      es: "Hoja de Santa María, Madre de Dios",
    },
    lede: {
      en: "Color the illustration, read Luke 2:16-21, and pray one Hail Mary. Always free to print for parish catechists, parishioners, and the home. No account needed.",
      es: "Colorea la ilustración, lee Lucas 2:16-21 y reza un Ave María. Siempre gratis para imprimir, para catequistas, feligreses y el hogar. Sin registro.",
    },
    meta: {
      en: "Grades K–5 · Solemnity · 1 January · Holy Day of Obligation",
      es: "Grados K–5 · Solemnidad · 1 de enero · Día de precepto",
    },
    prayer: {
      en: "Holy Mary, Mother of God, pray for us.",
      es: "Santa María, Madre de Dios, ruega por nosotros.",
    },
    alt: {
      en: "Mary, Mother of God classroom worksheet with Quick Facts and a coloring illustration",
      es: "Hoja de Santa María, Madre de Dios, con datos y una ilustración para colorear",
    },
  },
  {
    slug: "our-lady-of-guadalupe-worksheet",
    image: "/resources/our-lady-of-guadalupe-worksheet.png",
    width: 864,
    height: 1152,
    title: {
      en: "Our Lady of Guadalupe Classroom Sheet",
      es: "Hoja de Nuestra Señora de Guadalupe",
    },
    lede: {
      en: "Color the tilma and roses, read the story of Saint Juan Diego, and pray for the Americas. Always free to print for parish catechists, parishioners, and the home. No account needed.",
      es: "Colorea la tilma y las rosas, lee la historia de san Juan Diego y reza por las Américas. Siempre gratis para imprimir, para catequistas, feligreses y el hogar. Sin registro.",
    },
    meta: {
      en: "Grades K–5 · Feast · 12 December · Patroness of the Americas",
      es: "Grados K–5 · Fiesta · 12 de diciembre · Patrona de las Américas",
    },
    prayer: {
      en: "Our Lady of Guadalupe, pray for us.",
      es: "Nuestra Señora de Guadalupe, ruega por nosotros.",
    },
    alt: {
      en: "Our Lady of Guadalupe classroom worksheet with Quick Facts and a coloring illustration",
      es: "Hoja de Nuestra Señora de Guadalupe, con datos y una ilustración para colorear",
    },
  },
];

export function worksheetBySlug(slug: string) {
  return WORKSHEET_PRINTABLES.find((item) => item.slug === slug);
}

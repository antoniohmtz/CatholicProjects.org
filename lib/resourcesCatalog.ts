import type { Localized } from "./catechistCompanion";

export type TopicId = "all" | "mass" | "reconciliation" | "communion" | "confirmation" | "saints" | "year";
export type GradeId = "all" | "k2" | "g35" | "g68";
export type ResourceKind = "printable" | "story" | "library";

export type CatalogItem = {
  id: string;
  kind: ResourceKind;
  featured?: boolean;
  topics: Exclude<TopicId, "all">[];
  grades: Exclude<GradeId, "all">[];
  time: Localized;
  title: Localized;
  summary: Localized;
  href: Localized;
  image?: string;
  action: "print" | "open";
};

export const TOPICS: { id: TopicId; label: Localized }[] = [
  { id: "all", label: { en: "All", es: "Todos" } },
  { id: "mass", label: { en: "Holy Mass", es: "Santa Misa" } },
  { id: "reconciliation", label: { en: "First Reconciliation", es: "Primera Reconciliación" } },
  { id: "communion", label: { en: "First Holy Communion", es: "Primera Comunión" } },
  { id: "confirmation", label: { en: "Confirmation", es: "Confirmación" } },
  { id: "saints", label: { en: "Lives of the Saints", es: "Vidas de los santos" } },
  { id: "year", label: { en: "Liturgical Year", es: "Año Litúrgico" } },
];

export const GRADES: { id: GradeId; label: Localized }[] = [
  { id: "all", label: { en: "All grades", es: "Todos los grados" } },
  { id: "k2", label: { en: "K–2", es: "K–2" } },
  { id: "g35", label: { en: "3–5", es: "3–5" } },
  { id: "g68", label: { en: "6–8", es: "6–8" } },
];

export const CATALOG: CatalogItem[] = [
  {
    id: "augustine",
    kind: "printable",
    featured: true,
    topics: ["saints"],
    grades: ["k2", "g35"],
    time: { en: "15–20 minutes", es: "15–20 minutos" },
    title: {
      en: "St. Augustine Mini Stand-Up Saint",
      es: "San Agustín, santo miniatura para armar",
    },
    summary: {
      en: "Color, cut, fold, and stand. A ready-to-print saint for the parish table or the home altar.",
      es: "Colorea, recorta, dobla y ponlo de pie. Un santo listo para imprimir, para la mesa parroquial o el altar de casa.",
    },
    href: {
      en: "/resources/st-augustine-mini-stand-up-saint",
      es: "/resources/st-augustine-mini-stand-up-saint",
    },
    image: "/resources/st-augustine-mini-stand-up-saint.png",
    action: "print",
  },
  {
    id: "joseph",
    kind: "printable",
    topics: ["saints", "year"],
    grades: ["k2", "g35"],
    time: { en: "15–20 minutes", es: "15–20 minutos" },
    title: {
      en: "Saint Joseph Classroom Sheet",
      es: "Hoja de San José para el aula",
    },
    summary: {
      en: "Color Saint Joseph, read Matthew 1:18-25, and pray for your family. Ready to print for the March 19 feast.",
      es: "Colorea a San José, lee Mateo 1:18-25 y reza por tu familia. Lista para imprimir en la fiesta del 19 de marzo.",
    },
    href: {
      en: "/resources/st-joseph-worksheet",
      es: "/resources/st-joseph-worksheet",
    },
    image: "/resources/st-joseph-worksheet.png",
    action: "print",
  },
  {
    id: "mary",
    kind: "printable",
    topics: ["saints", "year"],
    grades: ["k2", "g35"],
    time: { en: "15–20 minutes", es: "15–20 minutos" },
    title: {
      en: "Mary, Mother of God Classroom Sheet",
      es: "Hoja de Santa María, Madre de Dios",
    },
    summary: {
      en: "Color the illustration, read Luke 2:16-21, and pray one Hail Mary for the January 1 solemnity.",
      es: "Colorea la ilustración, lee Lucas 2:16-21 y reza un Ave María en la solemnidad del 1 de enero.",
    },
    href: {
      en: "/resources/mary-mother-of-god-worksheet",
      es: "/resources/mary-mother-of-god-worksheet",
    },
    image: "/resources/mary-mother-of-god-worksheet.png",
    action: "print",
  },
  {
    id: "guadalupe",
    kind: "printable",
    topics: ["saints", "year"],
    grades: ["k2", "g35"],
    time: { en: "15–20 minutes", es: "15–20 minutos" },
    title: {
      en: "Our Lady of Guadalupe Classroom Sheet",
      es: "Hoja de Nuestra Señora de Guadalupe",
    },
    summary: {
      en: "Color the tilma and roses, read the story of Saint Juan Diego, and pray for the Americas on December 12.",
      es: "Colorea la tilma y las rosas, lee la historia de san Juan Diego y reza por las Américas el 12 de diciembre.",
    },
    href: {
      en: "/resources/our-lady-of-guadalupe-worksheet",
      es: "/resources/our-lady-of-guadalupe-worksheet",
    },
    image: "/resources/our-lady-of-guadalupe-worksheet.png",
    action: "print",
  },
  {
    id: "saint-library",
    kind: "library",
    topics: ["saints"],
    grades: ["k2", "g35", "g68"],
    time: { en: "Pick one life", es: "Elige una vida" },
    title: {
      en: "Catholic Saint Stories library",
      es: "Biblioteca de Catholic Saint Stories",
    },
    summary: {
      en: "Short lives of the saints, in English and Spanish, shared so their witness can lead someone back to the parish.",
      es: "Vidas breves de los santos, en inglés y en español, compartidas para que su testimonio pueda llevar a alguien de vuelta a la parroquia.",
    },
    href: {
      en: "/catholic-saint-stories/saints",
      es: "/catholic-saint-stories/santos",
    },
    action: "open",
  },
];

const CATEGORY_TO_TOPIC: Record<string, TopicId> = {
  "the-mass": "mass",
  mass: "mass",
  sacraments: "all",
  "first-reconciliation": "reconciliation",
  reconciliation: "reconciliation",
  "first-communion": "communion",
  communion: "communion",
  confirmation: "confirmation",
  "first-confirmation": "confirmation",
  saints: "saints",
  "saint-stories": "saints",
  "liturgical-seasons": "year",
  "liturgical-year": "year",
  "advent-christmas": "year",
  "lent-easter": "year",
  year: "year",
  "bible-stories": "year",
};

const GRADE_QUERY: Record<string, GradeId> = {
  prek: "k2",
  early: "k2",
  k2: "k2",
  middle: "g35",
  g35: "g35",
  "3-5": "g35",
  upper: "g68",
  g68: "g68",
  "6-8": "g68",
};

export function topicFromQuery(value: string | null): TopicId {
  if (!value) return "all";
  return CATEGORY_TO_TOPIC[value] ?? (TOPICS.some((topic) => topic.id === value) ? (value as TopicId) : "all");
}

export function gradeFromQuery(value: string | null): GradeId {
  if (!value) return "all";
  return GRADE_QUERY[value] ?? "all";
}

export function sacramentsFromQuery(category: string | null) {
  return category === "sacraments";
}

export function matchesFilters(
  item: CatalogItem,
  topic: TopicId,
  grade: GradeId,
  sacramentsOnly: boolean,
) {
  const topicOk = sacramentsOnly
    ? item.topics.includes("reconciliation") || item.topics.includes("communion") || item.topics.includes("confirmation") || item.topics.includes("mass")
    : topic === "all" || item.topics.includes(topic);
  const gradeOk = grade === "all" || item.grades.includes(grade);
  return topicOk && gradeOk;
}

export function gradeLabel(item: CatalogItem, lang: "en" | "es") {
  if (item.grades.length === 3) return lang === "es" ? "Todos los grados" : "All grades";
  if (item.grades.includes("k2") && item.grades.includes("g35") && !item.grades.includes("g68")) {
    return lang === "es" ? "Grados K–5" : "Grades K–5";
  }
  return item.grades
    .map((grade) => (grade === "k2" ? "K–2" : grade === "g35" ? "3–5" : "6–8"))
    .join(" · ");
}

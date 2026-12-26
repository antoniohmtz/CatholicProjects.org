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
  { id: "all", label: { en: "All Grades", es: "Todos los grados" } },
  { id: "k2", label: { en: "K–2 (Early Elementary)", es: "K–2 (Primaria inicial)" } },
  { id: "g35", label: { en: "3–5 (Upper Elementary)", es: "3–5 (Primaria superior)" } },
  { id: "g68", label: { en: "6–8 (Middle School)", es: "6–8 (Secundaria)" } },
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
    kind: "story",
    topics: ["saints", "year"],
    grades: ["k2", "g35", "g68"],
    time: { en: "8–10 minutes", es: "8–10 minutos" },
    title: {
      en: "Saint Joseph, Guardian of the Redeemer",
      es: "San José, custodio del Redentor",
    },
    summary: {
      en: "A short, sourced life for Holy Family Sunday, Saint Joseph’s feast, and any class on the Holy Family.",
      es: "Una vida breve, tomada de fuentes católicas, para el domingo de la Sagrada Familia, la fiesta de San José y cualquier clase sobre la Sagrada Familia.",
    },
    href: {
      en: "/catholic-saint-stories/saints/joseph",
      es: "/catholic-saint-stories/santos/joseph",
    },
    action: "open",
  },
  {
    id: "mary",
    kind: "story",
    topics: ["saints", "year"],
    grades: ["k2", "g35", "g68"],
    time: { en: "8–10 minutes", es: "8–10 minutos" },
    title: {
      en: "Holy Mary, Mother of God",
      es: "Santa María, Madre de Dios",
    },
    summary: {
      en: "The January 1 solemnity, told simply from the Gospels, for the classroom and the home.",
      es: "La solemnidad del 1 de enero, contada con sencillez desde los Evangelios, para el aula y el hogar.",
    },
    href: {
      en: "/catholic-saint-stories/saints/mary-mother-of-god",
      es: "/catholic-saint-stories/santos/mary-mother-of-god",
    },
    action: "open",
  },
  {
    id: "guadalupe",
    kind: "story",
    topics: ["saints", "year"],
    grades: ["k2", "g35", "g68"],
    time: { en: "8–10 minutes", es: "8–10 minutos" },
    title: {
      en: "Our Lady of Guadalupe",
      es: "Nuestra Señora de Guadalupe",
    },
    summary: {
      en: "The December 12 feast, with the Church’s own sources, ready to share with English and Spanish families.",
      es: "La fiesta del 12 de diciembre, con las fuentes de la Iglesia, lista para compartir con familias de habla inglesa y española.",
    },
    href: {
      en: "/catholic-saint-stories/saints/our-lady-of-guadalupe",
      es: "/catholic-saint-stories/santos/nuestra-senora-de-guadalupe",
    },
    action: "open",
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
      en: "Every saint page already published, in English and Spanish, with feast, patronage, and prayer.",
      es: "Todas las páginas de santos ya publicadas, en inglés y en español, con fiesta, patrocinio y oración.",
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

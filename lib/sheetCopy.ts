import type { ResourceLang } from "./resources";

const SENTENCE_END = new Set([".", "!", "?"]);
const CLAUSE_END_FOLLOWERS = new Set([" ", '"', "'", "”", "’", "»"]);

type QuoteScan = {
  straight: boolean;
  curly: number;
  guillemet: number;
};

function scanQuotes(text: string, end = text.length): QuoteScan {
  const state: QuoteScan = { straight: false, curly: 0, guillemet: 0 };
  for (let index = 0; index < end; index += 1) {
    const char = text[index];
    if (char === '"') state.straight = !state.straight;
    else if (char === "“") state.curly += 1;
    else if (char === "”") state.curly -= 1;
    else if (char === "«") state.guillemet += 1;
    else if (char === "»") state.guillemet -= 1;
  }
  return state;
}

export function quotesBalanced(text: string) {
  const state = scanQuotes(text);
  return !state.straight && state.curly === 0 && state.guillemet === 0;
}

export function indexInsideQuote(text: string, index: number) {
  const state = scanQuotes(text, index);
  return state.straight || state.curly > 0 || state.guillemet > 0;
}

function isAbbreviationPeriod(text: string, index: number) {
  if (text[index] !== ".") return false;
  const before = text.slice(0, index + 1);
  return /\b(?:Sts|St|Sta|Ste|Mr|Mrs|Ms|Dr|Fr|Sr|Jr|Mt|Rev|cf|etc)\.$/i.test(before.trim());
}

export function splitQuotedSentences(text: string) {
  const value = text.trim();
  if (!value) return [];
  const sentences: string[] = [];
  let start = 0;
  for (let index = 0; index < value.length; index += 1) {
    const char = value[index];
    if (!SENTENCE_END.has(char)) continue;
    if (indexInsideQuote(value, index)) continue;
    const next = value[index + 1];
    if (next && !CLAUSE_END_FOLLOWERS.has(next)) continue;
    if (isAbbreviationPeriod(value, index)) continue;
    let end = index + 1;
    while (end < value.length && (value[end] === '"' || value[end] === "”" || value[end] === "»" || value[end] === "'")) {
      end += 1;
    }
    sentences.push(value.slice(start, end).trim());
    start = end;
  }
  const tail = value.slice(start).trim();
  if (tail) sentences.push(tail);
  return sentences.filter(Boolean);
}

export function firstQuotedSentence(text: string) {
  return splitQuotedSentences(text)[0] || text.trim();
}

function firstSentenceLocal(text: string) {
  return firstQuotedSentence(text);
}

export function twoSentenceDescription(text: string) {
  const value = text.trim();
  if (!value) return "";
  const sentences = splitQuotedSentences(value);
  return sentences.slice(0, 2).join(" ") || value;
}

type SheetCopy = { en: string; es: string };

export const SHEET_DESCRIPTIONS: Record<string, SheetCopy> = {
  "the-hail-mary": {
    en: "The Hail Mary, prayed line by line with children. Great for First Communion classes and family prayer at home.",
    es: "El Ave María, rezada línea por línea con los niños. Ideal para clases de Primera Comunión y la oración en familia.",
  },
  "the-lords-prayer": {
    en: "The Our Father, practiced one petition at a time. Great for catechism class, Mass prep, and family prayer.",
    es: "El Padre Nuestro, practicado petición por petición. Ideal para el catecismo, la preparación a la Misa y la oración en familia.",
  },
  "the-glory-be": {
    en: "The Glory Be, a short prayer of praise to the Holy Trinity. Great for younger catechism classes and the Rosary at home.",
    es: "El Gloria al Padre, una oración breve de alabanza a la Santísima Trinidad. Ideal para catecismo de los más pequeños y el Rosario en casa.",
  },
  "guardian-angel-prayer": {
    en: "The Guardian Angel prayer for morning and bedtime. Great for young children in catechism class and at home.",
    es: "La oración al Ángel de la Guarda para la mañana y la noche. Ideal para los niños pequeños en el catecismo y en casa.",
  },
  "act-of-contrition": {
    en: "The Act of Contrition for asking God's forgiveness. Great for Confession (Reconciliation) prep and catechism class.",
    es: "El Acto de Contrición para pedir perdón a Dios. Ideal para la preparación a la Confesión (Reconciliación) y el catecismo.",
  },
  "grace-before-meals": {
    en: "A short Grace Before Meals to thank God at the table. Great for catechism class, Catholic school, and family meals.",
    es: "Una breve bendición de los alimentos para dar gracias a Dios en la mesa. Ideal para el catecismo, la escuela católica y las comidas en familia.",
  },
  "prayer-to-st-michael": {
    en: "The Prayer to St. Michael, asking his protection. Great for older catechism classes, Confirmation prep, and home.",
    es: "La Oración a San Miguel Arcángel, pidiendo su protección. Ideal para catecismo de mayores, Confirmación y el hogar.",
  },
  "the-apostles-creed": {
    en: "The Apostles' Creed, the essentials of the Catholic faith. Great for catechism class and First Communion prep.",
    es: "El Credo de los Apóstoles, lo esencial de la fe católica. Ideal para el catecismo y la preparación a la Primera Comunión.",
  },
  "st-tarcisius-storybook-wks": {
    en: "The story of St. Tarcisius, the boy who died protecting the Eucharist. Great for altar servers and First Communion classes.",
    es: "La historia de San Tarsicio, el niño que murió por proteger la Eucaristía. Ideal para monaguillos y clases de Primera Comunión.",
  },
  "st-tarcisius-ref": {
    en: "Who St. Tarcisius was, and why he is the patron of altar servers. Great for Grades 5–6 catechism and First Communion classes.",
    es: "Quién fue San Tarsicio y por qué es el patrono de los monaguillos. Ideal para catecismo de 5.º y 6.º y clases de Primera Comunión.",
  },
  "st-tarcisius-coloring-wks": {
    en: "A coloring page of St. Tarcisius holding the Eucharist. Great for altar servers and First Communion classes.",
    es: "Un dibujo de San Tarsicio sosteniendo la Eucaristía. Ideal para monaguillos y clases de Primera Comunión.",
  },
  "st-augustine-storybook-wks": {
    en: "The story of St. Augustine, from his restless youth to his conversion. Great for Grades 5–6 catechism and family reading.",
    es: "La historia de San Agustín, desde su juventud inquieta hasta su conversión. Ideal para catecismo de 5.º y 6.º y la lectura en familia.",
  },
  "st-augustine-ref": {
    en: "Who St. Augustine was, and why the Church still reads his Confessions. Great for Grades 5–8 catechism classes.",
    es: "Quién fue San Agustín y por qué la Iglesia sigue leyendo sus Confesiones. Ideal para clases de catecismo de 5.º a 8.º.",
  },
  "st-augustine-coloring-wks": {
    en: "A coloring page of St. Augustine with his crozier, miter, and flaming heart. Great for catechism class and home.",
    es: "Un dibujo de San Agustín con su báculo, mitra y corazón en llamas. Ideal para el catecismo y el hogar.",
  },
  "st-francis-of-assisi-storybook-wks": {
    en: "The story of St. Francis, the rich merchant’s son who gave up everything to follow Jesus. Print one sheet, color it, and fold it into a little book. Great for his feast on October 4, catechism class, or home.",
    es: "La historia de San Francisco, el hijo de un rico mercader que lo dejó todo para seguir a Jesús. Imprime una hoja, coloréala y dóblala para hacer un librito. Ideal para su fiesta el 4 de octubre, el catecismo o la casa.",
  },
  "st-francis-of-assisi-ref": {
    en: "Who St. Francis of Assisi was, and why he loved every creature. Great for Grades 5–6 catechism classes.",
    es: "Quién fue San Francisco de Asís y por qué amaba a cada criatura. Ideal para clases de catecismo de 5.º y 6.º.",
  },
  "st-francis-of-assisi-coloring-wks": {
    en: "A coloring page of St. Francis of Assisi with a bird and a lamb. Great for catechism class and home.",
    es: "Un dibujo de San Francisco de Asís con un pajarito y un cordero. Ideal para el catecismo y el hogar.",
  },
  "anointing-of-the-sick-ref": {
    en: "What the Anointing of the Sick is, and how a priest celebrates it. Great for Grades 5–8 catechism and family questions.",
    es: "Qué es la Unción de los Enfermos y cómo la celebra el sacerdote. Ideal para catecismo de 5.º a 8.º y preguntas en familia.",
  },
  "reconciliation-ref": {
    en: "What Confession (Reconciliation) is, and how to make a good confession. Great for First Confession prep and catechism class.",
    es: "Qué es la Confesión (Reconciliación) y cómo hacer una buena confesión. Ideal para la Primera Confesión y el catecismo.",
  },
};

export function catalogSheetDescription(slug: string, lang: ResourceLang) {
  return SHEET_DESCRIPTIONS[slug]?.[lang] || "";
}

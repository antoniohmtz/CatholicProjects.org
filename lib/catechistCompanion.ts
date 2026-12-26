export type Localized = { en: string; es: string };

export type CatechistCompanionData = {
  id: string;
  glance: {
    grades: Localized;
    time: Localized;
    materials: Localized;
  };
  prayers: {
    opening: Localized;
    closing: Localized;
  };
  questions: [Localized, Localized, Localized];
  faithAnchor: {
    verse: Localized;
    citation: Localized;
    ccc: Localized;
  };
};

export const AUGUSTINE_COMPANION: CatechistCompanionData = {
  id: "st-augustine-mini-stand-up-saint",
  glance: {
    grades: { en: "Grades 1–5", es: "Grados 1–5" },
    time: { en: "15–20 minutes", es: "15–20 minutos" },
    materials: {
      en: "Crayons or colored pencils, scissors, cardstock or regular paper",
      es: "Crayones o lápices de colores, tijeras, cartulina o papel común",
    },
  },
  prayers: {
    opening: {
      en: "Come, Holy Spirit, fill our hearts. Saint Augustine, pray for us.",
      es: "Ven, Espíritu Santo, llena nuestros corazones. San Agustín, ruega por nosotros.",
    },
    closing: {
      en: "Lord Jesus, You made us for Yourself. Help us rest in You. Amen.",
      es: "Señor Jesús, nos hiciste para Ti. Ayúdanos a descansar en Ti. Amén.",
    },
  },
  questions: [
    {
      en: "Saint Augustine said our hearts are restless until they rest in God. When do you feel closest to Jesus — at Holy Mass, in prayer, or with your family?",
      es: "San Agustín dijo que nuestro corazón está inquieto hasta que descansa en Dios. ¿Cuándo te sientes más cerca de Jesús: en la Santa Misa, en la oración o con tu familia?",
    },
    {
      en: "Augustine searched for happiness in many places before he found Christ. Where does the world look for happiness, and where does the Church invite us to look?",
      es: "Agustín buscó la felicidad en muchos lugares antes de encontrar a Cristo. ¿Dónde busca el mundo la felicidad, y adónde nos invita a mirar la Iglesia?",
    },
    {
      en: "How can our Faith Formation class help one another seek God this week, at home and at Holy Mass?",
      es: "¿Cómo puede nuestra clase de catequesis ayudarse a buscar a Dios esta semana, en casa y en la Santa Misa?",
    },
  ],
  faithAnchor: {
    verse: {
      en: "You will seek me and find me, when you seek me with all your heart.",
      es: "Me buscaréis y me encontraréis, cuando me busquéis de todo corazón.",
    },
    citation: {
      en: "Jeremiah 29:13",
      es: "Jeremías 29:13",
    },
    ccc: {
      en: "Catechism of the Catholic Church, 27: The desire for God is written in the human heart.",
      es: "Catecismo de la Iglesia Católica, 27: El deseo de Dios está inscrito en el corazón del hombre.",
    },
  },
};

export const COMPANION_COPY = {
  en: {
    title: "30-Second Catechist’s Companion",
    lede: "A calm card for the parish catechist or the family at home. The student sheet stays clean and ready to print.",
    glance: "At a Glance",
    grades: "Grade band",
    time: "Class time",
    materials: "Materials",
    prayers: "Opening & Closing Prayer",
    opening: "Opening",
    closing: "Closing",
    questions: "3 Simple Discussion Questions",
    faith: "Faith Anchor",
    scripture: "Sacred Scripture",
    catechism: "Catechism",
    expand: "Show the companion",
    collapse: "Hide the companion",
  },
  es: {
    title: "Compañero del catequista en 30 segundos",
    lede: "Una ficha serena para el catequista parroquial o la familia en casa. La hoja del alumno permanece limpia y lista para imprimir.",
    glance: "De un vistazo",
    grades: "Grados",
    time: "Tiempo de clase",
    materials: "Materiales",
    prayers: "Oración de inicio y de cierre",
    opening: "Inicio",
    closing: "Cierre",
    questions: "3 preguntas sencillas para conversar",
    faith: "Ancla de la fe",
    scripture: "Sagrada Escritura",
    catechism: "Catecismo",
    expand: "Mostrar el compañero",
    collapse: "Ocultar el compañero",
  },
} as const;

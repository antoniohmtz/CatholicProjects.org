import {
  addDays,
  formatLongDate,
  getWeekInTheChurch,
  startOfDay,
  type Observance,
  type WeekInTheChurch,
} from "./liturgicalCalendar";
import { observanceLabel } from "../app/landingCopy";
import type { Localized } from "./catechistCompanion";

const MAJOR_FEASTS = new Set([
  "christmas",
  "holy-family",
  "mary-mother-of-god",
  "epiphany",
  "baptism",
  "joseph",
  "annunciation",
  "ash-wednesday",
  "palm-sunday",
  "holy-thursday",
  "good-friday",
  "easter",
  "ascension",
  "pentecost",
  "assumption",
  "all-saints",
  "immaculate-conception",
  "guadalupe",
]);

export type SpotlightLink = {
  href: Localized;
  label: Localized;
};

export type SpotlightCard = {
  kicker: Localized;
  title: Localized;
  dateLabel: Localized;
  badge: Localized;
  tip: Localized;
  links: SpotlightLink[];
};

function dateBadge(isoDate: string): Localized {
  const date = new Date(`${isoDate}T12:00:00`);
  const day = String(date.getDate());
  return {
    en: `${date.toLocaleString("en-US", { month: "short" }).toUpperCase()} ${day}`,
    es: `${date.toLocaleString("es-US", { month: "short" }).replace(".", "").toUpperCase()} ${day}`,
  };
}

export type CatechistSpotlight = {
  sunday: SpotlightCard;
  feast: SpotlightCard;
};

const TIPS: Record<string, Localized> = {
  "holy-family": {
    en: "Invite the children to name one way their own family can pray together this week, as Jesus, Mary, and Joseph lived in Nazareth.",
    es: "Invita a los niños a nombrar un modo en que su propia familia puede orar junta esta semana, como Jesús, María y José vivieron en Nazaret.",
  },
  "mary-mother-of-god": {
    en: "On this solemnity, a simple page can help the children hear Mary’s own words: “Behold the handmaid of the Lord.”",
    es: "En esta solemnidad, una hoja sencilla puede ayudar a que los niños escuchen las palabras de María: “He aquí la esclava del Señor.”",
  },
  epiphany: {
    en: "Let the children follow the Magi: they sought Christ, found Him with Mary, and went home by another way.",
    es: "Deja que los niños sigan a los Magos: buscaron a Cristo, lo encontraron con María y regresaron por otro camino.",
  },
  christmas: {
    en: "Keep the wonder simple: the Word became flesh and dwelt among us, and the shepherds went in haste to find Him.",
    es: "Guarda el asombro con sencillez: el Verbo se hizo carne y habitó entre nosotros, y los pastores fueron de prisa a encontrarlo.",
  },
  joseph: {
    en: "Show Saint Joseph as a just man who listened to God in silence and protected the Holy Family.",
    es: "Muestra a San José como un hombre justo que escuchó a Dios en silencio y protegió a la Sagrada Familia.",
  },
  guadalupe: {
    en: "Tell the children that Our Lady of Guadalupe came as a mother for all the peoples of the Americas.",
    es: "Cuenta a los niños que Nuestra Señora de Guadalupe vino como madre de todos los pueblos de América.",
  },
  "all-saints": {
    en: "Remind the class that every saint began as a child who learned to say yes to God.",
    es: "Recuerda a la clase que cada santo comenzó siendo un niño que aprendió a decir sí a Dios.",
  },
  easter: {
    en: "Let Easter be the center: Christ is risen, and the children can greet one another with that joy.",
    es: "Que la Pascua sea el centro: Cristo ha resucitado, y los niños pueden saludarse con esa alegría.",
  },
  pentecost: {
    en: "Ask the Holy Spirit to come, then let the children name one gift they can use to help the Church.",
    es: "Pide al Espíritu Santo que venga, y deja que los niños nombren un don que puedan usar para ayudar a la Iglesia.",
  },
};

const SEASON_TIPS: Record<WeekInTheChurch["season"], Localized> = {
  advent: {
    en: "Keep Advent quiet and hopeful: the Church waits for Christ, and the children can prepare a small place for Him at home.",
    es: "Guarda el Adviento en silencio y esperanza: la Iglesia espera a Cristo, y los niños pueden prepararle un pequeño lugar en casa.",
  },
  christmas: {
    en: "Stay with the Christmas mystery a little longer: God is with us, and Mary pondered these things in her heart.",
    es: "Permanece un poco más en el misterio de Navidad: Dios está con nosotros, y María guardaba estas cosas en su corazón.",
  },
  ordinary: {
    en: "Use this Sunday to help the children listen to the Gospel and take one sentence home to their family.",
    es: "Usa este domingo para que los niños escuchen el Evangelio y lleven una frase a casa, a su familia.",
  },
  lent: {
    en: "Keep Lent concrete: prayer, a small sacrifice, and one kindness the children can offer before Sunday.",
    es: "Haz concreta la Cuaresma: oración, un pequeño sacrificio y una bondad que los niños puedan ofrecer antes del domingo.",
  },
  triduum: {
    en: "Walk slowly through these holy days: the Last Supper, the Cross, and the silence of Holy Saturday.",
    es: "Camina despacio por estos días santos: la Última Cena, la Cruz y el silencio del Sábado Santo.",
  },
  easter: {
    en: "Keep the fifty days joyful: Christ is risen, and the children can practice the greeting, “He is risen indeed.”",
    es: "Guarda alegres estos cincuenta días: Cristo ha resucitado, y los niños pueden practicar el saludo: “En verdad ha resucitado.”",
  },
};

function tipFor(id: string, season: WeekInTheChurch["season"]): Localized {
  return TIPS[id] ?? SEASON_TIPS[season];
}

function linksFor(observance: Observance): SpotlightLink[] {
  const links: SpotlightLink[] = [];
  const push = (link: SpotlightLink) => {
    if (!links.some((item) => item.href.en === link.href.en)) links.push(link);
  };

  if (observance.hrefEn.includes("/catholic-saint-stories/")) {
    push({
      href: { en: observance.hrefEn, es: observance.hrefEs },
      label: { en: "Open the saint story", es: "Abrir la historia del santo" },
    });
  }

  if (observance.id === "holy-family" || observance.id === "joseph") {
    push({
      href: {
        en: "/catholic-saint-stories/saints/joseph",
        es: "/catholic-saint-stories/santos/joseph",
      },
      label: { en: "Saint Joseph story", es: "Historia de San José" },
    });
    push({
      href: {
        en: "/catholic-saint-stories/saints/mary-mother-of-god",
        es: "/catholic-saint-stories/santos/mary-mother-of-god",
      },
      label: { en: "Holy Mary, Mother of God", es: "Santa María, Madre de Dios" },
    });
  }

  if (
    observance.id === "mary-mother-of-god" ||
    observance.id === "annunciation" ||
    observance.id === "assumption" ||
    observance.id === "immaculate-conception"
  ) {
    push({
      href: {
        en: "/catholic-saint-stories/saints/mary-mother-of-god",
        es: "/catholic-saint-stories/santos/mary-mother-of-god",
      },
      label: { en: "Holy Mary, Mother of God", es: "Santa María, Madre de Dios" },
    });
  }

  if (observance.id === "guadalupe") {
    push({
      href: {
        en: "/catholic-saint-stories/saints/our-lady-of-guadalupe",
        es: "/catholic-saint-stories/santos/nuestra-senora-de-guadalupe",
      },
      label: { en: "Our Lady of Guadalupe", es: "Nuestra Señora de Guadalupe" },
    });
  }

  if (observance.id === "all-saints" || observance.id === "stephen") {
    push({
      href: {
        en: "/catholic-saint-stories/saints",
        es: "/catholic-saint-stories/santos",
      },
      label: { en: "Saint stories", es: "Historias de los santos" },
    });
  }

  if (observance.hrefEn.includes("st-augustine-mini-stand-up-saint")) {
    push({
      href: {
        en: "/resources/st-augustine-mini-stand-up-saint",
        es: "/resources/st-augustine-mini-stand-up-saint",
      },
      label: { en: "St. Augustine printable", es: "Hoja de San Agustín" },
    });
  }

  if (observance.hrefEn.startsWith("/resources")) {
    push({
      href: { en: observance.hrefEn, es: observance.hrefEs },
      label: { en: "Matching classroom pages", es: "Páginas para el aula" },
    });
  }

  return links.slice(0, 3);
}

function nextMajorFeast(from: Date, sundayIso: string): Observance {
  const start = startOfDay(from);
  for (let i = 0; i <= 60; i += 1) {
    const day = addDays(start, i);
    const week = getWeekInTheChurch(day);
    if (week.today.id === "weekday") continue;
    if (!MAJOR_FEASTS.has(week.today.id)) continue;
    if (week.today.isoDate === sundayIso && i > 0) continue;
    if (i === 0 && week.today.isoDate === sundayIso) continue;
    if (week.today.isoDate === sundayIso) continue;
    return week.today;
  }
  return getWeekInTheChurch(addDays(start, 7)).sunday;
}

function cardFor(
  observance: Observance,
  kicker: Localized,
  season: WeekInTheChurch["season"],
): SpotlightCard {
  return {
    kicker,
    title: {
      en: observanceLabel("en", observance.id),
      es: observanceLabel("es", observance.id),
    },
    dateLabel: {
      en: formatLongDate(observance.isoDate, "en"),
      es: formatLongDate(observance.isoDate, "es"),
    },
    badge: dateBadge(observance.isoDate),
    tip: tipFor(observance.id, season),
    links: linksFor(observance),
  };
}

export function getCatechistSpotlight(input: Date = new Date()): CatechistSpotlight {
  const week = getWeekInTheChurch(input);
  const feast = nextMajorFeast(input, week.sunday.isoDate);
  return {
    sunday: cardFor(
      week.sunday,
      { en: "This Sunday", es: "Este domingo" },
      week.season,
    ),
    feast: cardFor(
      feast,
      { en: "Next feast day", es: "Próxima fiesta litúrgica" },
      week.season,
    ),
  };
}

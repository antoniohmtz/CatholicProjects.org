import type { Lang } from "./seo";
import type { SaintStoryFields } from "./saintStorySchema";

/* Catholic Saint Stories saint pages.
   Add a saint by appending one record: slug, titles, video links, a sourced bio, and the sources used.
   Bios stay within what the listed Catholic sources actually say.
   Optional upgrade fields may sit on the record or in saintStoryExtras.ts. */

export type SaintVideo = { kind: "instagram" | "facebook"; href: string };
export type SaintSource = { name: string; href?: string };

export type SaintCopy = {
  name: string;
  title: string;
  feast: string;
  patronage: string;
  summary: string;
  bio: string[];
  quote?: string;
  prayer: string;
  seoTitle: string;
  seoDescription: string;
};

export type Saint = {
  slug: string;
  slugEs?: string;
  related: string[];
  videos: SaintVideo[];
  sources: SaintSource[];
  aliases?: string[];
  en: SaintCopy;
  es: SaintCopy;
} & Omit<SaintStoryFields, "sources">;

export const SAINT_PATHS = {
  en: "/catholic-saint-stories/saints",
  es: "/catholic-saint-stories/santos",
} as const;

export function saintSlug(saint: Saint, lang: Lang) {
  return lang === "es" && saint.slugEs ? saint.slugEs : saint.slug;
}

export function saintPath(lang: Lang, slug: string) {
  const saint = getSaint(slug);
  return `${SAINT_PATHS[lang]}/${saint ? saintSlug(saint, lang) : slug}`;
}

function englishFeastDate(feast: string) {
  const match = feast.trim().match(/^(\d{1,2})\s+([A-Za-z]+)$/);
  return match ? `${match[2]} ${match[1]}` : feast;
}

function saintFeastRank(saint: Saint, lang: Lang) {
  const title = saint[lang].seoTitle;
  if (lang === "es") {
    const match = title.match(/\|\s*(Solemnidad|Fiesta|Memoria libre|Memoria)\b/i);
    if (!match) return null;
    const rank = match[1].toLocaleLowerCase("es");
    if (rank === "solemnidad") return "Solemnidad";
    if (rank === "fiesta") return "Fiesta";
    if (rank === "memoria libre") return "Memoria libre";
    return "Memoria";
  }
  const match = title.match(/\|\s*(Solemnity|Optional Memorial|Memorial|Feast Day|Feast)\b/i);
  if (!match) return null;
  const rank = match[1].toLocaleLowerCase("en");
  if (rank === "solemnity") return "Solemnity";
  if (rank === "optional memorial") return "Optional Memorial";
  if (rank === "memorial") return "Memorial";
  return "Feast";
}

/** Visible feast date: "October 12" in English, "12 de octubre" in Spanish. */
export function saintFeastDisplay(saint: Saint, lang: Lang) {
  return lang === "es" ? saint.es.feast : englishFeastDate(saint.en.feast);
}

/** Card line from the page-title rank: "Feast: December 12", "Optional Memorial: March 17", or just the date. */
export function saintCardFeastLabel(saint: Saint, lang: Lang) {
  const rank = saintFeastRank(saint, lang);
  const date = saintFeastDisplay(saint, lang);
  return rank ? `${rank}: ${date}` : date;
}

export const SAINTS: Saint[] = [
  {
    slug: "sebastian",
    related: ["genesius", "vincent-de-paul"],
    videos: [
      { kind: "instagram", href: "https://www.instagram.com/reel/DdmraoEBnF8/" },
      { kind: "facebook", href: "https://fb.watch/v/79fkexHl-/" },
    ],
    sources: [
      { name: "Roman Martyrology, January 20" },
      { name: "Catholic Encyclopedia, St. Sebastian", href: "https://www.newadvent.org/cathen/13668a.htm" },
    ],
    en: {
      name: "Saint Sebastian",
      title: "Martyr of Rome",
      feast: "January 20",
      patronage: "Invoked as a protector against plague",
      summary: "A Roman martyr, buried on the Via Appia, remembered by the Church on January 20.",
      prayer: "Saint Sebastian, martyr of Christ, pray for us.",
      seoTitle: "Saint Sebastian, Martyr of Rome | Optional Memorial: January 20",
      seoDescription: "Who was Saint Sebastian? A Roman martyr buried on the Via Appia, invoked against plague. Optional memorial January 20. A short life from Catholic sources.",
      bio: [
        "The Roman Martyrology remembers Saint Sebastian as a martyr who, according to Saint Ambrose, was born at Milan, went to Rome while the persecutions were raging, and suffered martyrdom there. He was buried at Rome on the same day.",
        "The Catholic Encyclopedia states that little more than the fact of his martyrdom can be proved. The Depositio martyrum of 354 records that he was buried on the Via Appia. Saint Ambrose also says that Sebastian came from Milan and was already venerated there in his time.",
        "Later Acts, written about the beginning of the fifth century, tell a fuller account: that he was an officer in the imperial bodyguard, helped Christians in secret, was shot with arrows, and was later beaten to death. The Catholic Encyclopedia judged those later details unhistorical. The earliest known image of him, a mosaic from about 682, shows a grown, bearded man in court dress and does not show arrows.",
        "In 367 a basilica was built over his grave. He is invoked as a protector against plague. His feast is January 20.",
      ],
    },
    es: {
      name: "San Sebastián",
      title: "Mártir de Roma",
      feast: "20 de enero",
      patronage: "Invocado como protector contra la peste",
      summary: "Mártir romano, sepultado en la Vía Apia, recordado por la Iglesia el 20 de enero.",
      prayer: "San Sebastián, mártir de Cristo, ruega por nosotros.",
      seoTitle: "San Sebastián, mártir de Roma | Memoria libre 20 de enero",
      seoDescription: "¿Quién fue San Sebastián? Mártir romano sepultado en la Vía Apia, invocado contra la peste. Memoria libre el 20 de enero. Una vida breve desde fuentes católicas.",
      bio: [
        "El Martirologio Romano recuerda a San Sebastián como mártir que, según San Ambrosio, nació en Milán, fue a Roma cuando arreciaban las persecuciones y allí padeció el martirio. Fue sepultado en Roma ese mismo día.",
        "La Enciclopedia Católica afirma que poco más puede probarse, fuera del hecho de su martirio. El Depositio martyrum del año 354 registra que fue sepultado en la Vía Apia. San Ambrosio dice también que Sebastián venía de Milán y que ya era venerado allí en su tiempo.",
        "Unas Actas posteriores, escritas hacia comienzos del siglo V, cuentan un relato más amplio: que era oficial de la guardia imperial, que ayudaba en secreto a los cristianos, que fue asaeteado y más tarde muerto a golpes. La Enciclopedia Católica juzgó esos detalles posteriores como no históricos. La imagen más antigua que se conoce de él, un mosaico de hacia el año 682, muestra a un hombre adulto, barbado y en traje de corte, sin flechas.",
        "En el año 367 se construyó una basílica sobre su tumba. Se le invoca como protector contra la peste. Su fiesta es el 20 de enero.",
      ],
    },
  },
  {
    slug: "vincent-de-paul",
    related: ["damien-of-molokai", "pier-giorgio-frassati"],
    videos: [
      { kind: "facebook", href: "https://fb.watch/v/8TdVcu_P_/" },
    ],
    sources: [
      { name: "Roman Martyrology, September 27" },
      { name: "Catholic Encyclopedia, St. Vincent de Paul", href: "https://www.newadvent.org/cathen/15434c.htm" },
    ],
    en: {
      name: "Saint Vincent de Paul",
      title: "Priest, servant of the poor",
      feast: "September 27",
      patronage: "The poor, and works of charity",
      summary: "A priest who served the poor in Paris, formed the clergy, and founded works of charity that still bear his name.",
      prayer: "Saint Vincent de Paul, servant of the poor, pray for us.",
      seoTitle: "Saint Vincent de Paul, Patron of Charity | Memorial: September 27",
      seoDescription: "Saint Vincent de Paul served the poor in Paris and founded the Congregation of the Mission and the Daughters of Charity. Memorial September 27.",
      bio: [
        "The Roman Martyrology remembers Saint Vincent de Paul as a priest who, full of priestly spirit, devoted himself to the poor in Paris. In anyone who suffered, he recognized the countenance of his Lord. To restore the pattern of the early Church, to form the clergy in holiness, and to assist the poor, he founded the Congregation of the Mission and, with Saint Louise de Marillac, the Daughters of Charity.",
        "The Catholic Encyclopedia records that he was born at Pouy in Gascony in 1580, though some authorities have said 1576, and that he died in Paris on September 27, 1660. He came from a peasant family, studied at Dax and Toulouse, and was ordained in 1600. In 1605 he was captured by pirates and sold as a slave in Tunis. He escaped in 1607.",
        "In France he served as a parish priest, including at Clichy and Châtillon-les-Dombes, where he founded the first conference of charity for the poor. He preached missions in the countryside, cared for galley convicts, and later founded the Congregation of the Mission. He also helped form priests through retreats and seminaries, and with Saint Louise de Marillac gathered the Daughters of Charity for the service of the sick poor.",
        "He was declared Blessed by Benedict XIII in 1729 and canonized by Clement XII on June 16, 1737. His feast is September 27.",
      ],
    },
    es: {
      name: "San Vicente de Paúl",
      title: "Sacerdote, siervo de los pobres",
      feast: "27 de septiembre",
      patronage: "Los pobres y las obras de caridad",
      summary: "Sacerdote que sirvió a los pobres en París, formó al clero y fundó obras de caridad que aún llevan su nombre.",
      prayer: "San Vicente de Paúl, siervo de los pobres, ruega por nosotros.",
      seoTitle: "San Vicente de Paúl, patrono de la caridad | Memoria 27 de septiembre",
      seoDescription: "San Vicente de Paúl sirvió a los pobres en París y fundó la Congregación de la Misión y las Hijas de la Caridad. Memoria el 27 de septiembre.",
      bio: [
        "El Martirologio Romano recuerda a San Vicente de Paúl como sacerdote que, lleno de espíritu sacerdotal, se entregó a los pobres en París. En cualquiera que sufría reconocía el rostro de su Señor. Para restaurar el modelo de la Iglesia primera, formar al clero en la santidad y socorrer a los pobres, fundó la Congregación de la Misión y, con Santa Luisa de Marillac, las Hijas de la Caridad.",
        "La Enciclopedia Católica recoge que nació en Pouy, en Gascuña, en 1580, aunque algunos autores han dicho 1576, y que murió en París el 27 de septiembre de 1660. Venía de una familia campesina, estudió en Dax y Toulouse, y fue ordenado en 1600. En 1605 lo capturaron unos piratas y fue vendido como esclavo en Túnez. Escapó en 1607.",
        "En Francia sirvió como párroco, entre otros lugares en Clichy y en Châtillon-les-Dombes, donde fundó la primera conferencia de caridad para los pobres. Predicó misiones en el campo, atendió a los galeotes y más tarde fundó la Congregación de la Misión. También ayudó a formar sacerdotes con retiros y seminarios, y con Santa Luisa de Marillac reunió a las Hijas de la Caridad para el servicio de los pobres enfermos.",
        "Fue declarado Beato por Benedicto XIII en 1729 y canonizado por Clemente XII el 16 de junio de 1737. Su fiesta es el 27 de septiembre.",
      ],
    },
  },
  {
    slug: "margaret-mary-alacoque",
    related: ["therese-of-lisieux", "carlo-acutis"],
    videos: [
      { kind: "instagram", href: "https://www.instagram.com/reel/Dd4tluZBbbc/" },
      { kind: "facebook", href: "https://fb.watch/v/84XezVsW2/" },
    ],
    sources: [
      { name: "Roman Martyrology, October 16" },
      { name: "Catholic Encyclopedia, St. Margaret Mary Alacoque", href: "https://www.newadvent.org/cathen/09653a.htm" },
    ],
    en: {
      name: "Saint Margaret Mary Alacoque",
      title: "Visitation nun, apostle of the Sacred Heart",
      feast: "October 16",
      patronage: "Devotion to the Sacred Heart of Jesus",
      summary: "A Visitation nun of Paray-le-Monial whose life was given to the love of the Sacred Heart of Jesus.",
      quote: "What have I in heaven and what do I desire on earth, but Thee alone, O my God",
      prayer: "Saint Margaret Mary, apostle of the Sacred Heart, pray for us.",
      seoTitle: "Saint Margaret Mary Alacoque and the Sacred Heart | Optional Memorial: October 16",
      seoDescription: "Saint Margaret Mary Alacoque was a Visitation nun of Paray-le-Monial, entrusted with making known devotion to the Sacred Heart of Jesus. Optional memorial October 16.",
      bio: [
        "The Roman Martyrology remembers Saint Margaret Mary Alacoque as a virgin who entered the Order of the Visitation of the Blessed Virgin Mary, advanced in holiness, and, endowed with mystical gifts, was especially devoted to the Most Sacred Heart of Jesus. She died at Paray-le-Monial on October 17. Her memorial is kept on October 16.",
        "The Catholic Encyclopedia records that she was born at Lhautecour, France, on July 22, 1647, and died at Paray-le-Monial on October 17, 1690. From childhood she loved the Blessed Sacrament. After her first Communion she practiced severe penance until paralysis confined her to bed for four years. She vowed to the Blessed Virgin that she would enter religious life, and she recovered.",
        "On May 25, 1671 she entered the Visitation convent at Paray, and in November 1672 she made her final vows. The Encyclopedia recounts that Christ entrusted her with the mission of making known the devotion to His Sacred Heart. She was told to establish the Holy Hour and to receive Holy Communion on the first Friday of each month. The Friday after the octave of Corpus Christi was appointed as the feast of the Sacred Heart.",
        "Her community at first treated her as a visionary. Her obedience, humility, and charity toward those who opposed her eventually prevailed. Leo XII declared her Venerable in 1824, Pius IX declared her Blessed in 1864, and Benedict XV canonized her in 1920.",
      ],
    },
    es: {
      name: "Santa Margarita María Alacoque",
      title: "Religiosa de la Visitación, apóstol del Sagrado Corazón",
      feast: "16 de octubre",
      patronage: "La devoción al Sagrado Corazón de Jesús",
      summary: "Religiosa de la Visitación en Paray-le-Monial, cuya vida se entregó al amor del Sagrado Corazón de Jesús.",
      quote: "¿Qué tengo yo en el cielo y qué deseo en la tierra, sino a Ti solo, Dios mío?",
      prayer: "Santa Margarita María, apóstol del Sagrado Corazón, ruega por nosotros.",
      seoTitle: "Santa Margarita María Alacoque y el Sagrado Corazón | Memoria libre 16 de octubre",
      seoDescription: "Santa Margarita María Alacoque fue religiosa de la Visitación en Paray-le-Monial, llamada a dar a conocer la devoción al Sagrado Corazón. Memoria libre el 16 de octubre.",
      bio: [
        "El Martirologio Romano recuerda a Santa Margarita María Alacoque como virgen que entró en la Orden de la Visitación de la Bienaventurada Virgen María, avanzó en la santidad y, adornada con dones místicos, se dedicó de modo especial al Sacratísimo Corazón de Jesús. Murió en Paray-le-Monial el 17 de octubre. Su memoria se celebra el 16 de octubre.",
        "La Enciclopedia Católica recoge que nació en Lhautecour, Francia, el 22 de julio de 1647, y murió en Paray-le-Monial el 17 de octubre de 1690. Desde niña amó el Santísimo Sacramento. Después de su primera Comunión practicó una penitencia severa, hasta que una parálisis la tuvo en cama cuatro años. Hizo voto a la Santísima Virgen de entrar en la vida religiosa, y sanó.",
        "El 25 de mayo de 1671 entró en el convento de la Visitación de Paray, y en noviembre de 1672 hizo sus votos finales. La Enciclopedia cuenta que Cristo le confió la misión de dar a conocer la devoción a su Sagrado Corazón. Se le pidió establecer la Hora Santa y recibir la Sagrada Comunión el primer viernes de cada mes. El viernes después de la octava de Corpus Christi fue señalado como fiesta del Sagrado Corazón.",
        "Al principio su comunidad la trató como visionaria. Su obediencia, su humildad y su caridad hacia quienes se le oponían acabaron prevaleciendo. León XII la declaró Venerable en 1824, Pío IX la declaró Beata en 1864, y Benedicto XV la canonizó en 1920.",
      ],
    },
  },
  {
    slug: "damien-of-molokai",
    related: ["vincent-de-paul", "maximilian-kolbe"],
    videos: [
      { kind: "instagram", href: "https://www.instagram.com/reel/DeAb99UBwNT/" },
      { kind: "facebook", href: "https://www.facebook.com/reel/2563206477478130" },
    ],
    sources: [
      { name: "Holy See, biography of St Jozef Damien De Veuster", href: "https://www.vatican.va/news_services/liturgy/saints/2009/ns_lit_doc_20091011_de-veuster_en.html" },
      { name: "Benedict XVI, canonization homily, October 11, 2009", href: "https://www.vatican.va/content/benedict-xvi/en/homilies/2009/documents/hf_ben-xvi_hom_20091011_canonizzazioni.html" },
      { name: "Dicastery for the Causes of Saints", href: "https://www.causesanti.va/it/santi-e-beati/josef-daamian-de-veuster.html" },
    ],
    en: {
      name: "Saint Damien of Molokai",
      title: "Priest of the Sacred Hearts, missionary to the lepers",
      feast: "May 10",
      patronage: "People with leprosy, and missionaries",
      summary: "A Belgian priest who went to Molokai and remained with the people quarantined there with leprosy.",
      prayer: "Saint Damien of Molokai, servant of the abandoned, pray for us.",
      seoTitle: "Saint Damien of Molokai, Missionary to the Lepers | Optional Memorial: May 10",
      seoDescription: "Saint Damien de Veuster went to Molokai in 1873 and remained with people quarantined with leprosy. Optional memorial May 10 in the United States. A short life from Holy See sources.",
      bio: [
        "The Holy See's biography records that Jozef Damien De Veuster was born at Tremelo, Belgium, on January 3, 1840. He entered the Congregation of the Sacred Hearts of Jesus and Mary in 1859 and took the name Damien. In 1863 his brother, who was to leave for the Hawaiian Islands, fell ill, and Damien received permission to take his place. He landed in Honolulu on March 19, 1864 and was ordained a priest on May 21.",
        "The Hawaiian government had ordered that people with leprosy be sent to Molokai. Bishop Louis Maigret did not want to send anyone under obedience, because the assignment could mean death. Four brothers volunteered. Damien was the first to leave, on May 10, 1873, for Kalaupapa. At his own request and that of the people there, he remained on Molokai.",
        "He contracted leprosy himself and died on April 15, 1889, at the age of 49, after sixteen years among the lepers. He was buried under the same pandanus tree where he had first slept on arriving. In 1936 his remains were taken to Louvain. The Holy See describes him above all as a Catholic missionary who identified closely with those abandoned on the island.",
        "Pope John Paul II beatified him in Brussels on June 4, 1995. Pope Benedict XVI canonized him on October 11, 2009. In the canonization homily, Benedict XVI said that Damien chose to go to Molokai, not without fear, and became a leper with the lepers in the last four years of his life.",
      ],
    },
    es: {
      name: "San Damián de Molokai",
      title: "Sacerdote de los Sagrados Corazones, misionero de los leprosos",
      feast: "10 de mayo",
      patronage: "Las personas con lepra y los misioneros",
      summary: "Sacerdote belga que fue a Molokai y permaneció con las personas allí recluidas por la lepra.",
      prayer: "San Damián de Molokai, servidor de los abandonados, ruega por nosotros.",
      seoTitle: "San Damián de Molokai, misionero de los leprosos | Memoria libre 10 de mayo",
      seoDescription: "San Damián de Veuster fue a Molokai en 1873 y permaneció con las personas recluidas por la lepra. Memoria libre el 10 de mayo en Estados Unidos. Una vida breve desde fuentes de la Santa Sede.",
      bio: [
        "La biografía de la Santa Sede recoge que Jozef Damien De Veuster nació en Tremelo, Bélgica, el 3 de enero de 1840. Entró en la Congregación de los Sagrados Corazones de Jesús y de María en 1859 y tomó el nombre de Damián. En 1863 su hermano, que debía partir hacia las islas Hawái, enfermó, y Damián obtuvo permiso para ocupar su lugar. Llegó a Honolulu el 19 de marzo de 1864 y fue ordenado sacerdote el 21 de mayo.",
        "El gobierno hawaiano había ordenado enviar a Molokai a las personas con lepra. El obispo Louis Maigret no quiso enviar a nadie por obediencia, porque aquel encargo podía significar la muerte. Cuatro hermanos se ofrecieron. Damián fue el primero en partir, el 10 de mayo de 1873, hacia Kalaupapa. A petición suya y de las personas de allí, permaneció en Molokai.",
        "Él mismo contrajo la lepra y murió el 15 de abril de 1889, a los 49 años, después de dieciséis años entre los leprosos. Fue sepultado bajo el mismo árbol de pandano donde había dormido al llegar. En 1936 sus restos fueron llevados a Lovaina. La Santa Sede lo describe ante todo como un misionero católico que se identificó de cerca con quienes habían sido abandonados en la isla.",
        "El Papa Juan Pablo II lo beatificó en Bruselas el 4 de junio de 1995. El Papa Benedicto XVI lo canonizó el 11 de octubre de 2009. En la homilía de canonización, Benedicto XVI dijo que Damián eligió ir a Molokai, no sin temor, y que en los últimos cuatro años de su vida se hizo leproso con los leprosos.",
      ],
    },
  },
  {
    slug: "fulton-sheen",
    related: ["anthony-of-padua", "carlo-acutis"],
    videos: [
      { kind: "instagram", href: "https://www.instagram.com/reel/DduZyldBW9M/" },
      { kind: "facebook", href: "https://fb.watch/v/6tDwOkXld/" },
    ],
    sources: [
      { name: "Dicastery for the Causes of Saints, Fulton John Sheen", href: "https://www.causesanti.va/it/santi-e-beati/fulton-john-sheen.html" },
      { name: "Vatican News, Who was Archbishop Fulton J. Sheen?", href: "https://www.vaticannews.va/en/church/news/2026-09/who-was-archbishop-fulton-sheen-jason-gray-beatification.html" },
      { name: "Vatican Radio, decree of heroic virtue, 2012", href: "https://www.archivioradiovaticana.va/storico/2012/06/30/the_venerable_fulton_j_sheen_a_model_of_virtue_for_our_time/en1-600785" },
    ],
    en: {
      name: "Blessed Fulton Sheen",
      title: "Archbishop, preacher of the Gospel",
      feast: "December 9",
      patronage: "Preaching the Gospel through modern media",
      summary: "An American bishop who preached the Gospel by radio and television, and who kept a daily Holy Hour before the Blessed Sacrament.",
      prayer: "Blessed Fulton Sheen, preacher of the Gospel, pray for us.",
      seoTitle: "Blessed Fulton Sheen, Preacher of the Gospel | Memorial: December 9",
      seoDescription: "Blessed Fulton Sheen was an American bishop who preached by radio and television and kept a daily Holy Hour. Memorial December 9. Beatified September 24, 2026.",
      bio: [
        "The Dicastery for the Causes of Saints records that Fulton John Sheen was born on May 8, 1895 in El Paso, Illinois, and died in New York on December 9, 1979. He was ordained a priest for the Diocese of Peoria on September 20, 1919. He later earned a doctorate in philosophy at the University of Louvain and taught at the Catholic University of America.",
        "From 1930 he hosted the radio program The Catholic Hour. In 1950 he became National Director of the Society for the Propagation of the Faith. In 1951 he was named auxiliary bishop of New York and began the television program Life Is Worth Living. The Dicastery notes that the program reached about thirty million viewers a week. In 1966 he was appointed Bishop of Rochester. In 1969 he retired and was named titular Archbishop of Newport.",
        "Vatican News records that a daily Holy Hour before the Eucharist marked his priesthood from the day of his ordination. Pope Benedict XVI declared him Venerable on June 28, 2012. The Dicastery records his beatification on September 24, 2026 in St. Louis, under Pope Leo XIV. His liturgical memorial is December 9.",
      ],
    },
    es: {
      name: "Beato Fulton Sheen",
      title: "Arzobispo, predicador del Evangelio",
      feast: "9 de diciembre",
      patronage: "La predicación del Evangelio por los medios modernos",
      summary: "Obispo estadounidense que predicó el Evangelio por radio y televisión, y que guardaba cada día una Hora Santa ante el Santísimo Sacramento.",
      prayer: "Beato Fulton Sheen, predicador del Evangelio, ruega por nosotros.",
      seoTitle: "Beato Fulton Sheen, predicador del Evangelio | Memoria 9 de diciembre",
      seoDescription: "El Beato Fulton Sheen fue un obispo estadounidense que predicó por radio y televisión y guardó una Hora Santa diaria. Memoria el 9 de diciembre. Beatificado el 24 de septiembre de 2026.",
      bio: [
        "El Dicasterio de las Causas de los Santos recoge que Fulton John Sheen nació el 8 de mayo de 1895 en El Paso, Illinois, y murió en Nueva York el 9 de diciembre de 1979. Fue ordenado sacerdote para la Diócesis de Peoria el 20 de septiembre de 1919. Más tarde obtuvo el doctorado en filosofía en la Universidad de Lovaina y enseñó en la Catholic University of America.",
        "Desde 1930 dirigió el programa de radio The Catholic Hour. En 1950 fue nombrado director nacional de la Sociedad para la Propagación de la Fe. En 1951 fue nombrado obispo auxiliar de Nueva York y comenzó el programa de televisión Life Is Worth Living. El Dicasterio señala que el programa llegó a unos treinta millones de espectadores por semana. En 1966 fue nombrado obispo de Rochester. En 1969 se retiró y fue nombrado arzobispo titular de Newport.",
        "Vatican News recoge que una Hora Santa diaria ante la Eucaristía marcó su sacerdocio desde el día de su ordenación. El Papa Benedicto XVI lo declaró Venerable el 28 de junio de 2012. El Dicasterio registra su beatificación el 24 de septiembre de 2026 en San Luis, bajo el Papa León XIV. Su memoria litúrgica es el 9 de diciembre.",
      ],
    },
  },
  {
    slug: "mary-mother-of-god",
    aliases: ["Virgin Mary", "Virgen María", "Virgen Maria", "Mary", "María", "Maria", "Mother of God", "Madre de Dios"],
    related: ["our-lady-of-guadalupe", "joseph", "therese-of-lisieux"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Luke 1-2 and John 19" },
      { name: "Catholic Encyclopedia, The Blessed Virgin Mary", href: "https://www.newadvent.org/cathen/15464b.htm" },
    ],
    en: {
      name: "Holy Mary, Mother of God",
      title: "Mother of Jesus Christ",
      feast: "January 1",
      patronage: "Mother of God, and mother of the faithful",
      summary: "The Virgin Mary, Mother of Jesus Christ, whom the Church confesses as Mother of God.",
      bio: [
        "The Blessed Virgin Mary is the mother of Jesus Christ. Because the Son she conceived is the eternal Son of the Father, the Church confesses that she is truly Mother of God, Theotokos. The Council of Ephesus confessed this faith in 431.",
        "At Nazareth the angel Gabriel greeted Mary, and she answered, \"Behold the handmaid of the Lord.\" She conceived by the Holy Spirit, gave birth to Jesus, and remained ever-virgin. At Cana she told the servants, \"Do whatever he tells you.\" At the Cross, Jesus entrusted her to the beloved disciple.",
        "From the first moment of her conception she was preserved from original sin, as Pope Pius IX defined in Ineffabilis Deus in 1854. At the end of her earthly life she was assumed body and soul into heavenly glory, as Pope Pius XII defined in Munificentissimus Deus in 1950. The Church honors her as Mother of the Church. Catholics venerate her; they do not give her the adoration that belongs to God alone. Her intercession always points to Christ. The Solemnity of Mary, Mother of God, is January 1.",
      ],
      quote: "Behold the handmaid of the Lord; be it done to me according to thy word.",
      prayer: "Holy Mary, Mother of God, pray for us sinners.",
      seoTitle: "Holy Mary, Mother of God | Solemnity: January 1",
      seoDescription: "Holy Mary, Mother of God: the Virgin Mary, Mother of Jesus Christ. Solemnity on January 1. A short life from Scripture and Catholic sources.",
    },
    es: {
      name: "Santa María, Madre de Dios",
      title: "Madre de Jesucristo",
      feast: "1 de enero",
      patronage: "Madre de Dios y madre de los fieles",
      summary: "La Virgen María, Madre de Jesucristo, a quien la Iglesia confiesa como Madre de Dios.",
      bio: [
        "La Bienaventurada Virgen María es la madre de Jesucristo. Porque el Hijo que concibió es el Hijo eterno del Padre, la Iglesia confiesa que ella es verdaderamente Madre de Dios, Theotokos. El Concilio de Éfeso confesó esta fe en el año 431.",
        "En Nazaret el ángel Gabriel saludó a María, y ella respondió: \"He aquí la esclava del Señor.\" Concibió por obra del Espíritu Santo, dio a luz a Jesús y permaneció siempre virgen. En Caná dijo a los sirvientes: \"Haced lo que él os diga.\" Junto a la Cruz, Jesús la confió al discípulo amado.",
        "Desde el primer instante de su concepción fue preservada del pecado original, como definió el papa Pío IX en Ineffabilis Deus en 1854. Al terminar su vida terrena fue asunta en cuerpo y alma a la gloria del cielo, como definió el papa Pío XII en Munificentissimus Deus en 1950. La Iglesia la honra como Madre de la Iglesia. Los católicos la veneran; no le dan la adoración que pertenece solo a Dios. Su intercesión señala siempre a Cristo. La Solemnidad de Santa María, Madre de Dios, es el 1 de enero.",
      ],
      quote: "He aquí la esclava del Señor; hágase en mí según tu palabra.",
      prayer: "Santa María, Madre de Dios, ruega por nosotros, pecadores.",
      seoTitle: "Santa María, Madre de Dios | Solemnidad 1 de enero",
      seoDescription: "Santa María, Madre de Dios: la Virgen María, Madre de Jesucristo. Solemnidad el 1 de enero. Una vida breve desde la Escritura y fuentes católicas.",
    },
  },
  {
    slug: "joseph",
    related: ["mary-mother-of-god", "vincent-de-paul"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Matthew 1-2 and Luke 2" },
      { name: "Catholic Encyclopedia, St. Joseph", href: "https://www.newadvent.org/cathen/08504a.htm" },
    ],
    en: {
      name: "Saint Joseph",
      title: "Spouse of the Blessed Virgin Mary",
      feast: "March 19",
      patronage: "Patron of the Catholic Church",
      summary: "The spouse of the Blessed Virgin Mary and foster-father of Jesus, a just man and a workman.",
      bio: [
        "The Catholic Encyclopedia calls Saint Joseph the spouse of the Blessed Virgin Mary and the foster-father of Our Lord Jesus Christ. The chief sources for his life are the first chapters of Matthew and Luke. Apocryphal stories about him are not reliable.",
        "Matthew calls Joseph a just man. When he learned that Mary was with child, he resolved to put her away privately, until an angel told him not to fear to take Mary as his wife. He took Mary into his home, went to Bethlehem, and later fled with the Child and his mother into Egypt. After Herod's death the family settled at Nazareth.",
        "The Gospels call him a tekton, a craftsman. The Encyclopedia notes that tradition, following Saint Justin, understands this as carpenter. Joseph is not mentioned during the public life of Jesus, and the Encyclopedia judges it likely that he died before that ministry began.",
        "In December 1870 Pope Pius IX declared Saint Joseph patron of the Catholic Church. His feast is March 19.",
      ],
      prayer: "Saint Joseph, guardian of the Redeemer, pray for us.",
      seoTitle: "Saint Joseph, Patron of the Catholic Church | Solemnity: March 19",
      seoDescription: "Saint Joseph, spouse of Mary and foster-father of Jesus. Patron of the Catholic Church. Solemnity March 19. A short life from Scripture and Catholic sources.",
    },
    es: {
      name: "San José",
      title: "Esposo de la Bienaventurada Virgen María",
      feast: "19 de marzo",
      patronage: "Patrono de la Iglesia católica",
      summary: "Esposo de la Bienaventurada Virgen María y padre nutricio de Jesús, hombre justo y trabajador.",
      bio: [
        "La Enciclopedia Católica llama a San José esposo de la Bienaventurada Virgen María y padre nutricio de Nuestro Señor Jesucristo. Las fuentes principales de su vida son los primeros capítulos de Mateo y Lucas. Los relatos apócrifos sobre él no son fiables.",
        "Mateo llama a José hombre justo. Cuando supo que María esperaba un hijo, resolvió dejarla en secreto, hasta que un ángel le dijo que no temiera recibir a María como esposa. La tomó consigo, fue a Belén y más tarde huyó a Egipto con el Niño y su madre. Después de la muerte de Herodes, la familia se estableció en Nazaret.",
        "Los Evangelios lo llaman tekton, artesano. La Enciclopedia señala que la tradición, siguiendo a San Justino, entiende esto como carpintero. José no aparece durante la vida pública de Jesús, y la Enciclopedia juzga probable que muriera antes de ese ministerio.",
        "En diciembre de 1870 el Papa Pío IX declaró a San José patrono de la Iglesia católica. Su fiesta es el 19 de marzo.",
      ],
      prayer: "San José, custodio del Redentor, ruega por nosotros.",
      seoTitle: "San José, patrono de la Iglesia católica | Solemnidad 19 de marzo",
      seoDescription: "San José, esposo de María y padre nutricio de Jesús. Patrono de la Iglesia católica. Solemnidad el 19 de marzo. Una vida breve desde la Escritura y fuentes católicas.",
    },
  },
  {
    slug: "genesius",
    related: ["sebastian", "anthony-of-padua"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, Genesius of Rome", href: "https://www.newadvent.org/cathen/06413c.htm" },
    ],
    en: {
      name: "Saint Genesius of Rome",
      title: "Martyr",
      feast: "August 25",
      patronage: "Theatrical performers and musicians",
      summary: "A Roman martyr whose feast is August 25, honored as patron of actors and musicians.",
      bio: [
        "The Catholic Encyclopedia records that Genesius of Rome was a comedian, martyred under Diocletian in 286 or 303. His feast is August 25. He is invoked against epilepsy and honored as patron of theatrical performers and of musicians.",
        "A later legend says that while performing before Diocletian he pretended to receive Baptism in order to mock Christian rites, then declared himself a Christian, and was tortured and beheaded. The Encyclopedia says the historic value of those Acts, dating from the seventh century, is very doubtful, and that even his existence has been questioned. He was nevertheless venerated at Rome in the fourth century, and a church in his honor was repaired by Gregory III in 741.",
      ],
      prayer: "Saint Genesius, martyr, pray for us.",
      seoTitle: "Saint Genesius of Rome, Patron of Actors | August 25",
      seoDescription: "Saint Genesius of Rome, martyr, remembered on August 25, honored as patron of theatrical performers and musicians. What Catholic sources can and cannot prove.",
    },
    es: {
      name: "San Ginés de Roma",
      title: "Mártir",
      feast: "25 de agosto",
      patronage: "Los actores y los músicos",
      summary: "Mártir romano cuya fiesta es el 25 de agosto, honrado como patrono de actores y músicos.",
      bio: [
        "La Enciclopedia Católica recoge que Ginés de Roma fue un comediante, martirizado bajo Diocleciano en 286 o 303. Su fiesta es el 25 de agosto. Se le invoca contra la epilepsia y se le honra como patrono de los actores y de los músicos.",
        "Una leyenda posterior dice que, actuando ante Diocleciano, fingió recibir el Bautismo para burlarse de los ritos cristianos, luego se declaró cristiano, y fue torturado y decapitado. La Enciclopedia dice que el valor histórico de esas Actas, del siglo VII, es muy dudoso, y que incluso se ha puesto en duda su existencia. Aun así, fue venerado en Roma en el siglo IV, y Gregorio III restauró en 741 una iglesia en su honor.",
      ],
      prayer: "San Ginés, mártir, ruega por nosotros.",
      seoTitle: "San Ginés de Roma, patrono de los actores | 25 de agosto",
      seoDescription: "San Ginés de Roma, mártir, recordado el 25 de agosto, honrado como patrono de actores y músicos. Lo que las fuentes católicas pueden y no pueden probar.",
    },
  },
  {
    slug: "pier-giorgio-frassati",
    related: ["carlo-acutis", "vincent-de-paul"],
    videos: [],
    sources: [
      { name: "Dicastery for the Causes of Saints, Pier Giorgio Frassati", href: "https://www.causesanti.va/it/santi-e-beati/pier-giorgio-frassati.html" },
      { name: "Leo XIV, canonization homily, September 7, 2025", href: "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20250907-omelia-frassati-acutis.html" },
    ],
    en: {
      name: "Saint Pier Giorgio Frassati",
      title: "Lay Dominican, servant of the poor",
      feast: "July 4",
      patronage: "Young lay Catholics",
      summary: "A young man of Turin who served the poor, loved the mountains, and died in 1925.",
      bio: [
        "The Dicastery for the Causes of Saints records that Pier Giorgio Frassati was born in Turin on April 6, 1901 and died there on July 4, 1925. He was a layman, active in Catholic associations, who gave himself to social work and to charity toward the poor and the sick, until a sudden paralysis took his life.",
        "The Holy See's canonization booklet records that he received First Communion as a child, studied mining engineering at the Polytechnic of Turin, and joined the Saint Vincent de Paul conferences. He spent much of his free time visiting poor families. In 1922 he entered the Dominican Third Order. He loved the mountains and belonged to the Italian Alpine Club.",
        "Pope John Paul II beatified him on May 20, 1990. Pope Leo XIV canonized him on September 7, 2025, together with Saint Carlo Acutis. In that homily, Leo XIV said Pier Giorgio met the Lord through school and church groups and witnessed to God by prayer, friendship, and charity. His liturgical memorial is July 4.",
      ],
      prayer: "Saint Pier Giorgio Frassati, friend of the poor, pray for us.",
      seoTitle: "Saint Pier Giorgio Frassati | July 4",
      seoDescription: "Saint Pier Giorgio Frassati of Turin served the poor and died in 1925. Canonized September 7, 2025. Remembered on July 4. A short life from Holy See sources.",
    },
    es: {
      name: "San Pier Giorgio Frassati",
      title: "Laico dominico, servidor de los pobres",
      feast: "4 de julio",
      patronage: "Los jóvenes laicos católicos",
      summary: "Un joven de Turín que sirvió a los pobres, amó la montaña y murió en 1925.",
      bio: [
        "El Dicasterio de las Causas de los Santos recoge que Pier Giorgio Frassati nació en Turín el 6 de abril de 1901 y murió allí el 4 de julio de 1925. Fue un laico, activo en asociaciones católicas, que se entregó al trabajo social y a la caridad con los pobres y los enfermos, hasta que una parálisis fulminante le quitó la vida.",
        "El folleto de canonización de la Santa Sede recoge que recibió la Primera Comunión de niño, estudió ingeniería de minas en el Politécnico de Turín y entró en las conferencias de San Vicente de Paúl. Gran parte de su tiempo libre lo usaba para visitar a familias pobres. En 1922 recibió el hábito de la Tercera Orden dominicana. Amaba la montaña y perteneció al Club Alpino Italiano.",
        "El Papa Juan Pablo II lo beatificó el 20 de mayo de 1990. El Papa León XIV lo canonizó el 7 de septiembre de 2025, junto con San Carlo Acutis. En esa homilía, León XIV dijo que Pier Giorgio encontró al Señor en la escuela y en los grupos eclesiales, y dio testimonio de Dios con la oración, la amistad y la caridad. Su memoria litúrgica es el 4 de julio.",
      ],
      prayer: "San Pier Giorgio Frassati, amigo de los pobres, ruega por nosotros.",
      seoTitle: "San Pier Giorgio Frassati | 4 de julio",
      seoDescription: "San Pier Giorgio Frassati, de Turín, sirvió a los pobres y murió en 1925. Canonizado el 7 de septiembre de 2025. Se le recuerda el 4 de julio. Una vida breve desde fuentes de la Santa Sede.",
    },
  },
  {
    slug: "carlo-acutis",
    related: ["pier-giorgio-frassati", "margaret-mary-alacoque"],
    videos: [],
    sources: [
      { name: "Dicastery for the Causes of Saints, Carlo Acutis", href: "https://www.causesanti.va/it/santi-e-beati/carlo-acutis.html" },
      { name: "Leo XIV, canonization homily, September 7, 2025", href: "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20250907-omelia-frassati-acutis.html" },
    ],
    en: {
      name: "Saint Carlo Acutis",
      title: "Young apostle of the Eucharist",
      feast: "October 12",
      patronage: "Young people drawn to the Eucharist",
      summary: "A teenager of Milan who loved the Eucharist and died of leukemia in 2006.",
      bio: [
        "The Dicastery for the Causes of Saints records that Carlo Acutis was born in London on May 3, 1991 and died on October 12, 2006, at the age of fifteen. He was devoted to the Virgin Mary and the Eucharist, used computers for works of faith, and served the homeless and the poor.",
        "The family returned to Milan in 1991. He received First Communion on June 16, 1998 and Confirmation in 2003. The Dicastery records that the center of his life was daily encounter with the Lord in the Eucharist, and that he often repeated that the Eucharist was his highway to heaven. He created a traveling exhibition on Eucharistic miracles recognized by the Church, taught catechism, and helped with parish websites.",
        "In October 2006 he fell ill with leukemia and offered his life for the Pope and the Church. Pope Francis declared him Venerable in 2018 and beatified him in Assisi on October 10, 2020. Pope Leo XIV canonized him on September 7, 2025. His liturgical memorial is October 12.",
      ],
      quote: "The Eucharist is my highway to heaven.",
      prayer: "Saint Carlo Acutis, friend of the Eucharist, pray for us.",
      seoTitle: "Saint Carlo Acutis, Apostle of the Eucharist | October 12",
      seoDescription: "Saint Carlo Acutis loved the Eucharist and died in 2006 at age 15. Canonized September 7, 2025. Remembered on October 12. A short life from Holy See sources.",
    },
    es: {
      name: "San Carlo Acutis",
      title: "Joven apóstol de la Eucaristía",
      feast: "12 de octubre",
      patronage: "Los jóvenes que se acercan a la Eucaristía",
      summary: "Un adolescente de Milán que amó la Eucaristía y murió de leucemia en 2006.",
      bio: [
        "El Dicasterio de las Causas de los Santos recoge que Carlo Acutis nació en Londres el 3 de mayo de 1991 y murió el 12 de octubre de 2006, a los quince años. Fue muy devoto de la Virgen y de la Eucaristía, usó la informática para obras de fe y sirvió a las personas sin hogar y a los pobres.",
        "La familia volvió a Milán en 1991. Recibió la Primera Comunión el 16 de junio de 1998 y la Confirmación en 2003. El Dicasterio recoge que el centro de su vida era el encuentro diario con el Señor en la Eucaristía, y que repetía a menudo que la Eucaristía era su autopista al cielo. Preparó una muestra sobre milagros eucarísticos reconocidos por la Iglesia, enseñó catecismo y ayudó con sitios web parroquiales.",
        "En octubre de 2006 enfermó de leucemia y ofreció su vida por el Papa y por la Iglesia. El Papa Francisco lo declaró Venerable en 2018 y lo beatificó en Asís el 10 de octubre de 2020. El Papa León XIV lo canonizó el 7 de septiembre de 2025. Su memoria litúrgica es el 12 de octubre.",
      ],
      quote: "La Eucaristía es mi autopista al cielo.",
      prayer: "San Carlo Acutis, amigo de la Eucaristía, ruega por nosotros.",
      seoTitle: "San Carlo Acutis, apóstol de la Eucaristía | 12 de octubre",
      seoDescription: "San Carlo Acutis amó la Eucaristía y murió en 2006 a los 15 años. Canonizado el 7 de septiembre de 2025. Se le recuerda el 12 de octubre. Una vida breve desde fuentes de la Santa Sede.",
    },
  },
  {
    slug: "padre-pio",
    slugEs: "san-pio-de-pietrelcina",
    aliases: ["Padre Pio", "Padre Pío", "Pio", "Pío", "Saint Pio", "San Pío"],
    related: ["francis-of-assisi", "maximilian-kolbe", "anthony-of-padua"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Padre Pio", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020616_padre-pio_en.html" },
      { name: "Roman Martyrology, September 23" },
    ],
    en: {
      name: "Saint Pio of Pietrelcina",
      title: "Padre Pio, Capuchin priest",
      feast: "September 23",
      patronage: "The sick, and those who seek confession",
      summary: "A Capuchin priest who spent his life at San Giovanni Rotondo, hearing confessions and celebrating Mass.",
      bio: [
        "The Holy See's biography records that Padre Pio was born Francesco Forgione on May 25, 1887 at Pietrelcina, in the Archdiocese of Benevento, the son of Grazio Forgione and Maria Giuseppa De Nunzio. He was baptized the next day. At twelve he received Confirmation and made his First Holy Communion.",
        "On January 6, 1903 he entered the Capuchin novitiate at Morcone, took the name Brother Pio, and made solemn profession on January 27, 1907. He was ordained a priest on August 10, 1910 at Benevento. From September 1916 he lived at the friary of San Giovanni Rotondo until his death.",
        "His ministry was the spiritual direction of the faithful, the hearing of confessions, and the celebration of the Eucharist. The Holy See says the pinnacle of his apostolic activity was Holy Mass. In 1956 he opened the Casa Sollievo della Sofferenza, a house for the relief of suffering. For many years he bore the wounds of the stigmata. He died on September 23, 1968.",
        "Amid the admiration around him, the Holy See records that he would say: \"I only want to be a poor friar who prays.\" Pope John Paul II beatified him on May 2, 1999 and canonized him on June 16, 2002. His feast is September 23.",
      ],
      quote: "I only want to be a poor friar who prays.",
      prayer: "Saint Pio of Pietrelcina, pray for us.",
      seoTitle: "Saint Pio of Pietrelcina (Padre Pio) | Memorial: September 23",
      seoDescription: "Saint Pio of Pietrelcina, Padre Pio, was a Capuchin priest of San Giovanni Rotondo, known for confession, the Mass, and care for the sick. Memorial September 23.",
    },
    es: {
      name: "San Pío de Pietrelcina",
      title: "Padre Pío, sacerdote capuchino",
      feast: "23 de septiembre",
      patronage: "Los enfermos y quienes buscan la confesión",
      summary: "Sacerdote capuchino que pasó su vida en San Giovanni Rotondo, confesando y celebrando la Misa.",
      bio: [
        "La biografía de la Santa Sede recoge que el Padre Pío nació como Francesco Forgione el 25 de mayo de 1887 en Pietrelcina, en la archidiócesis de Benevento, hijo de Grazio Forgione y Maria Giuseppa De Nunzio. Fue bautizado al día siguiente. A los doce años recibió la Confirmación y la Primera Comunión.",
        "El 6 de enero de 1903 entró en el noviciado capuchino de Morcone, tomó el nombre de fray Pío e hizo la profesión solemne el 27 de enero de 1907. Fue ordenado sacerdote el 10 de agosto de 1910 en Benevento. Desde septiembre de 1916 vivió en el convento de San Giovanni Rotondo hasta su muerte.",
        "Su ministerio fue la dirección espiritual de los fieles, la confesión y la celebración de la Eucaristía. La Santa Sede dice que la cumbre de su actividad apostólica fue la Santa Misa. En 1956 abrió la Casa Sollievo della Sofferenza, una casa para el alivio del sufrimiento. Durante muchos años llevó las llagas de los estigmas. Murió el 23 de septiembre de 1968.",
        "En medio de la admiración que lo rodeaba, la Santa Sede recoge que decía: \"Solo quiero ser un pobre fraile que reza.\" El Papa Juan Pablo II lo beatificó el 2 de mayo de 1999 y lo canonizó el 16 de junio de 2002. Su fiesta es el 23 de septiembre.",
      ],
      quote: "Solo quiero ser un pobre fraile que reza.",
      prayer: "San Pío de Pietrelcina, ruega por nosotros.",
      seoTitle: "San Pío de Pietrelcina | Memoria 23 de septiembre",
      seoDescription: "San Pío de Pietrelcina fue un sacerdote capuchino de San Giovanni Rotondo, conocido por la confesión, la Misa y el cuidado de los enfermos. Memoria el 23 de septiembre.",
    },
  },
  {
    slug: "anthony-of-padua",
    slugEs: "san-antonio-de-padua",
    related: ["francis-of-assisi", "padre-pio", "jude-thaddeus"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Anthony of Padua", href: "https://www.newadvent.org/cathen/01556a.htm" },
      { name: "Pius XII, Exulta, Lusitania felix, January 16, 1946", href: "https://www.vatican.va/content/pius-xii/la/apost_letters/documents/hf_p-xii_apl_19460116_antonio-di-padova.html" },
      { name: "Roman Martyrology, June 13" },
    ],
    en: {
      name: "Saint Anthony of Padua",
      title: "Franciscan preacher, Doctor of the Church",
      feast: "June 13",
      patronage: "Invoked for the recovery of things lost",
      summary: "A Franciscan preacher born in Lisbon, Doctor of the Church, who taught, preached, and died near Padua in 1231.",
      bio: [
        "The Catholic Encyclopedia records that Anthony was born at Lisbon in 1195 and baptized Ferdinand. He joined the Canons Regular of Saint Augustine, then in 1220 became a Friar Minor and took the name Anthony, desiring to preach to the Saracens.",
        "While living retired at Montepaolo, he was asked to preach when no one else was prepared. His learning astonished the friars, and his public preaching began. Saint Francis directed him to teach theology to the brethren. He taught at Bologna, Montpellier, and Toulouse, and became known as a preacher against the vices of his time.",
        "He died on June 13, 1231, at the age of thirty-six. The Encyclopedia notes the editor's correction that he died at Arcella, near Padua. Gregory IX inscribed him among the saints on May 30, 1232. Pope Pius XII declared him a Doctor of the Church on January 16, 1946.",
        "The Encyclopedia says he is especially invoked for the recovery of things lost, as the responsory of Friar Julian of Speyer already expressed: lost things are restored through his prayer. His feast is June 13.",
      ],
      prayer: "Saint Anthony of Padua, pray for us.",
      seoTitle: "Saint Anthony of Padua, Finder of the Lost | Optional Memorial: June 13",
      seoDescription: "Saint Anthony of Padua was a Franciscan preacher and Doctor of the Church, invoked for things lost. Optional memorial June 13. A short life from Catholic sources.",
    },
    es: {
      name: "San Antonio de Padua",
      title: "Predicador franciscano, Doctor de la Iglesia",
      feast: "13 de junio",
      patronage: "Invocado para hallar lo perdido",
      summary: "Predicador franciscano nacido en Lisboa, Doctor de la Iglesia, que enseñó, predicó y murió cerca de Padua en 1231.",
      bio: [
        "La Enciclopedia Católica recoge que Antonio nació en Lisboa en 1195 y fue bautizado como Fernando. Entró entre los Canónigos Regulares de San Agustín y en 1220 se hizo fraile menor y tomó el nombre de Antonio, deseando predicar a los sarracenos.",
        "Mientras vivía retirado en Montepaolo, le pidieron que predicara cuando nadie más estaba preparado. Su saber asombró a los frailes, y comenzó su predicación pública. San Francisco le encargó enseñar teología a los hermanos. Enseñó en Bolonia, Montpellier y Toulouse, y fue conocido como predicador contra los vicios de su tiempo.",
        "Murió el 13 de junio de 1231, a los treinta y seis años. La Enciclopedia recoge la corrección del editor: murió en Arcella, cerca de Padua. Gregorio IX lo inscribió entre los santos el 30 de mayo de 1232. El Papa Pío XII lo declaró Doctor de la Iglesia el 16 de enero de 1946.",
        "La Enciclopedia dice que se le invoca de modo especial para recuperar lo perdido, como ya expresaba el responsorio de fray Julián de Espira: por su oración se recobran las cosas perdidas. Su fiesta es el 13 de junio.",
      ],
      prayer: "San Antonio de Padua, ruega por nosotros.",
      seoTitle: "San Antonio de Padua, hallador de lo perdido | Memoria libre 13 de junio",
      seoDescription: "San Antonio de Padua fue un predicador franciscano y Doctor de la Iglesia, invocado para hallar lo perdido. Memoria libre el 13 de junio. Una vida breve desde fuentes católicas.",
    },
  },
  {
    slug: "maximilian-kolbe",
    related: ["padre-pio", "damien-of-molokai"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Maximilian Kolbe", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19821010_massimiliano_kolbe_it.html" },
      { name: "John Paul II, canonization homily, October 10, 1982", href: "https://www.causesanti.va/it/santi-e-beati/massimiliano-maria-kolbe.html" },
    ],
    en: {
      name: "Saint Maximilian Kolbe",
      title: "Franciscan priest and martyr of charity",
      feast: "August 14",
      patronage: "Prisoners, and those devoted to the Immaculata",
      summary: "A Polish Franciscan priest who gave his life at Auschwitz in place of another prisoner.",
      bio: [
        "The Holy See's biography records that Maximilian Maria Kolbe was born at Zdunska Wola, Poland, on January 8, 1894, and baptized Raymond. He entered the Conventual Franciscans, was ordained a priest on April 28, 1918, and founded the Militia of the Immaculata on October 16, 1917.",
        "He founded the friary of Niepokalanow near Warsaw and, in 1930, a mission at Nagasaki. After the invasion of Poland he sheltered refugees at Niepokalanow. He was arrested on February 17, 1941 and later sent to Auschwitz.",
        "When prisoners were chosen to die of hunger, he offered himself in place of another man. After more than two weeks in the starvation bunker he was killed by injection on August 14, 1941. Pope Paul VI beatified him on October 17, 1971. Pope John Paul II canonized him as a martyr on October 10, 1982. His feast is August 14.",
      ],
      prayer: "Saint Maximilian Kolbe, martyr of charity, pray for us.",
      seoTitle: "Saint Maximilian Kolbe, Martyr of Auschwitz | Memorial: August 14",
      seoDescription: "Saint Maximilian Kolbe was a Polish Franciscan priest who died at Auschwitz in 1941 after offering his life for another prisoner. Memorial August 14.",
    },
    es: {
      name: "San Maximiliano Kolbe",
      title: "Sacerdote franciscano y mártir de la caridad",
      feast: "14 de agosto",
      patronage: "Los prisioneros y quienes se consagran a la Inmaculada",
      summary: "Sacerdote franciscano polaco que dio su vida en Auschwitz en lugar de otro prisionero.",
      bio: [
        "La biografía de la Santa Sede recoge que Maximiliano María Kolbe nació en Zdunska Wola, Polonia, el 8 de enero de 1894, y fue bautizado con el nombre de Raimundo. Entró entre los franciscanos conventuales, fue ordenado sacerdote el 28 de abril de 1918 y fundó la Milicia de la Inmaculada el 16 de octubre de 1917.",
        "Fundó el convento de Niepokalanow, cerca de Varsovia, y en 1930 una misión en Nagasaki. Después de la invasión de Polonia acogió a refugiados en Niepokalanow. Fue arrestado el 17 de febrero de 1941 y más tarde enviado a Auschwitz.",
        "Cuando eligieron a unos prisioneros para morir de hambre, se ofreció en lugar de otro hombre. Después de más de dos semanas en el búnker del hambre, fue muerto con una inyección el 14 de agosto de 1941. El Papa Pablo VI lo beatificó el 17 de octubre de 1971. El Papa Juan Pablo II lo canonizó como mártir el 10 de octubre de 1982. Su fiesta es el 14 de agosto.",
      ],
      prayer: "San Maximiliano Kolbe, mártir de la caridad, ruega por nosotros.",
      seoTitle: "San Maximiliano Kolbe, mártir de Auschwitz | Memoria 14 de agosto",
      seoDescription: "San Maximiliano Kolbe fue un sacerdote franciscano polaco que murió en Auschwitz en 1941 después de ofrecer su vida por otro prisionero. Memoria el 14 de agosto.",
    },
  },
  {
    slug: "therese-of-lisieux",
    slugEs: "santa-teresita-del-nino-jesus",
    related: ["mary-mother-of-god", "margaret-mary-alacoque", "rita-of-cascia"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Therese of Lisieux", href: "https://www.newadvent.org/cathen/17721a.htm" },
      { name: "John Paul II, apostolic letter Divini Amoris Scientia, October 19, 1997", href: "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html" },
      { name: "John Paul II, homily proclaiming St. Therese a Doctor of the Church, October 19, 1997", href: "https://www.vatican.va/content/john-paul-ii/en/homilies/1997/documents/hf_jp-ii_hom_19101997.html" },
    ],
    en: {
      name: "Saint Thérèse of Lisieux",
      title: "Carmelite, Doctor of the Church",
      feast: "October 1",
      patronage: "The missions",
      summary: "A Carmelite of Lisieux, known as the Little Flower, who died in 1897 and was later named a Doctor of the Church.",
      bio: [
        "The Catholic Encyclopedia records that Therese Martin was born at Alencon, France, on January 2, 1873, and died at Lisieux on September 30, 1897. She was the ninth child of Louis and Zelie Martin. Five of their children entered religious life.",
        "At fifteen she entered the Carmel of Lisieux, where two of her sisters had gone before her. The account of her religious life is given in her autobiography, written in obedience to her superior and published after her death. The Encyclopedia says the book spread devotion to this saint of simplicity and of the perfect accomplishment of small duties.",
        "Pope Pius XI beatified her on April 29, 1923 and canonized her on May 17, 1925. On December 14, 1927 he proclaimed her patron of the missions, with Saint Francis Xavier. Pope John Paul II proclaimed her a Doctor of the Church on October 19, 1997.",
        "In that proclamation, John Paul II quoted her manuscript: \"at last I have found my vocation; my vocation is Love.\" He also recalled her desire to \"spend her heaven doing good on earth.\" Her feast is October 1.",
      ],
      quote: "My vocation is Love.",
      prayer: "Saint Therese of the Child Jesus, pray for us.",
      seoTitle: "Saint Therese of Lisieux, the Little Flower | Memorial: October 1",
      seoDescription: "Saint Therese of Lisieux was a Carmelite nun, the Little Flower, and a Doctor of the Church. Memorial October 1. A short life from Catholic sources.",
    },
    es: {
      name: "Santa Teresita del Niño Jesús",
      title: "Carmelita de Lisieux, Doctora de la Iglesia",
      feast: "1 de octubre",
      patronage: "Las misiones",
      summary: "Carmelita de Lisieux, conocida como la Florecita, que murió en 1897 y más tarde fue nombrada Doctora de la Iglesia.",
      bio: [
        "La Enciclopedia Católica recoge que Teresa Martin nació en Alencon, Francia, el 2 de enero de 1873, y murió en Lisieux el 30 de septiembre de 1897. Fue la novena hija de Luis y Celia Martin. Cinco de sus hijos entraron en la vida religiosa.",
        "A los quince años entró en el Carmelo de Lisieux, donde ya estaban dos de sus hermanas. El relato de su vida religiosa está en su autobiografía, escrita por obediencia a su superiora y publicada después de su muerte. La Enciclopedia dice que el libro difundió la devoción a esta santa de la sencillez y del cumplimiento perfecto de los deberes pequeños.",
        "El Papa Pío XI la beatificó el 29 de abril de 1923 y la canonizó el 17 de mayo de 1925. El 14 de diciembre de 1927 la proclamó patrona de las misiones, junto con San Francisco Javier. El Papa Juan Pablo II la proclamó Doctora de la Iglesia el 19 de octubre de 1997.",
        "En esa proclamación, Juan Pablo II citó su manuscrito: \"por fin he encontrado mi vocación; ¡mi vocación es el Amor!\" También recordó su deseo de \"pasar su cielo haciendo el bien en la tierra.\" Su fiesta es el 1 de octubre.",
      ],
      quote: "Mi vocación es el Amor.",
      prayer: "Santa Teresita del Niño Jesús, ruega por nosotros.",
      seoTitle: "Santa Teresita del Niño Jesús, la Florecita | Memoria 1 de octubre",
      seoDescription: "Santa Teresita del Niño Jesús, de Lisieux, fue carmelita, la Florecita y Doctora de la Iglesia. Memoria el 1 de octubre. Una vida breve desde fuentes católicas.",
    },
  },
  {
    slug: "our-lady-of-guadalupe",
    slugEs: "nuestra-senora-de-guadalupe",
    aliases: ["Guadalupe", "Virgin Mary", "Virgen María", "Virgen Maria", "Mary", "María", "Maria", "Juan Diego"],
    related: ["juan-diego", "mary-mother-of-god", "joseph"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, Shrine of Guadalupe", href: "https://www.newadvent.org/cathen/07043a.htm" },
      { name: "Vatican News, Blessed Virgin Mary of Guadalupe, December 12", href: "https://www.vaticannews.va/en/saints/12/12/b--mary-virgin-of--guadalupe.html" },
      { name: "Holy See, biography of Saint Juan Diego", href: "https://www.vatican.va/content/dam/wss/news_services/liturgy/saints/ns_lit_doc_20020731_juan-diego_en.html" },
      { name: "Holy See, decree Prot. 803/99/L on the Feast of Our Lady of Guadalupe in the Americas (1999)", href: "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20000628_guadalupe_sp.html" },
    ],
    en: {
      name: "Our Lady of Guadalupe",
      title: "Mother of the true God",
      feast: "December 12",
      patronage: "Mexico, and the Americas",
      summary: "The Blessed Virgin Mary, who appeared at Tepeyac in 1531 and left her image on the tilma of Saint Juan Diego.",
      bio: [
        "According to a tradition the Church has long received, in 1531 the Blessed Virgin Mary appeared to Juan Diego, an indigenous convert, on Tepeyac Hill near what is now Mexico City. She presented herself as the Mother of the true God and asked that a sanctuary be built where he had seen her. The bishop did not at first believe him.",
        "On December 12, 1531, the tradition says, Juan Diego found roses blooming on the hill in winter. When he opened his tilma before Bishop Zumárraga, the roses fell, and the image of the Virgin Mother appeared on the cloak. Benedict XIV later declared Our Lady of Guadalupe the national patron and made December 12 a feast.",
        "The image remained on Juan Diego's mantle. He was canonized by Pope John Paul II on July 31, 2002. The Guadalupe apparitions are a private revelation. They do not add to the deposit of faith; they help the faithful live the Gospel more fully.",
        "In 1999 the Holy See established December 12 as a feast of Our Lady of Guadalupe throughout the Americas. Catholics honor Mary as Mother of God. They do not adore her. Her feast is December 12.",
      ],
      quote: "What road is this thou takest, son?",
      prayer: "Our Lady of Guadalupe, Mother of the true God, pray for us.",
      seoTitle: "Our Lady of Guadalupe | Feast Day: December 12",
      seoDescription: "According to tradition, Our Lady of Guadalupe appeared at Tepeyac in 1531 and left her image on the tilma of Saint Juan Diego. Feast day December 12.",
    },
    es: {
      name: "Nuestra Señora de Guadalupe",
      title: "Madre del Dios verdadero",
      feast: "12 de diciembre",
      patronage: "México y las Américas",
      summary: "La Bienaventurada Virgen María, que se apareció en el Tepeyac en 1531 y dejó su imagen en la tilma de San Juan Diego.",
      bio: [
        "Según una tradición que la Iglesia ha recibido desde hace siglos, en 1531 la Bienaventurada Virgen María se apareció a Juan Diego, un indígena convertido, en el cerro del Tepeyac, cerca de la actual Ciudad de México. Se presentó como la Madre del Dios verdadero y pidió que se construyera un santuario en el lugar donde la había visto. El obispo al principio no le creyó.",
        "El 12 de diciembre de 1531, dice la tradición, Juan Diego halló rosas florecidas en el cerro en pleno invierno. Cuando abrió su tilma ante el obispo Zumárraga, cayeron las rosas y apareció en el manto la imagen de la Virgen Madre. Más tarde Benedicto XIV declaró a Nuestra Señora de Guadalupe patrona nacional e hizo fiesta el 12 de diciembre.",
        "La imagen quedó en el manto de Juan Diego. Él fue canonizado por el papa Juan Pablo II el 31 de julio de 2002. Las apariciones de Guadalupe son una revelación privada. No añaden nada al depósito de la fe; ayudan a los fieles a vivir más plenamente el Evangelio.",
        "En 1999 la Santa Sede estableció el 12 de diciembre como fiesta de Nuestra Señora de Guadalupe en todo el continente americano. Los católicos honran a María como Madre de Dios. No la adoran. Su fiesta es el 12 de diciembre.",
      ],
      quote: "¿Qué camino es este que tomas, hijo?",
      prayer: "Nuestra Señora de Guadalupe, Madre del Dios verdadero, ruega por nosotros.",
      seoTitle: "Nuestra Señora de Guadalupe | Fiesta 12 de diciembre",
      seoDescription: "Según la tradición, Nuestra Señora de Guadalupe se apareció en el Tepeyac en 1531 y dejó su imagen en la tilma de San Juan Diego. Fiesta el 12 de diciembre.",
    },
  },
  {
    slug: "jude-thaddeus",
    slugEs: "san-judas-tadeo",
    related: ["michael-the-archangel", "our-lady-of-guadalupe", "anthony-of-padua"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Luke 6:16, Acts 1:13, John 14:22, and the Epistle of Jude" },
      { name: "Roman Martyrology, October 28" },
      { name: "Catholic Encyclopedia, Epistle of St. Jude", href: "https://www.newadvent.org/cathen/08542b.htm" },
      { name: "Catholic Encyclopedia, The Brethren of the Lord", href: "https://www.newadvent.org/cathen/02767a.htm" },
    ],
    en: {
      name: "Saint Jude Thaddeus",
      title: "Apostle",
      feast: "October 28",
      patronage: "Widely invoked in desperate and difficult causes",
      summary: "One of the Twelve Apostles, called Thaddeus in Matthew and Mark, and Jude in Luke and Acts.",
      bio: [
        "The Gospels name this apostle among the Twelve. Matthew and Mark call him Thaddeus. Luke and Acts call him Jude of James. John calls him Judas, not the Iscariot. The Catholic Encyclopedia judges it most highly probable that this Jude is the author of the Epistle of Jude, who styles himself the servant of Jesus Christ and the brother of James.",
        "The Encyclopedia notes that most Catholic commentators identify him with the Jude named among the brethren of the Lord. Beyond the apostolic lists and the Epistle, the New Testament gives little further detail about his life.",
        "The Roman Martyrology keeps his feast with Saint Simon on October 28. It records that Thaddeus, who is called Jude, preached the Gospel in Mesopotamia, and that the two apostles later entered Persia, converted a great multitude, and underwent martyrdom. The Encyclopedia treats later traditional details of his preaching with caution, while affirming his place among the Apostles and the canonicity of his Epistle.",
        "The faithful widely invoke Saint Jude in desperate and difficult causes. His feast is October 28.",
      ],
      quote: "Jude, the servant of Jesus Christ and brother of James.",
      prayer: "Saint Jude Thaddeus, apostle of hope, pray for us.",
      seoTitle: "Saint Jude Thaddeus, Apostle | Feast Day: October 28",
      seoDescription: "Saint Jude Thaddeus was one of the Twelve Apostles, author of the Epistle of Jude. Feast day October 28. A short life from Scripture and Catholic sources.",
    },
    es: {
      name: "San Judas Tadeo",
      title: "Apóstol",
      feast: "28 de octubre",
      patronage: "Invocado ampliamente en causas difíciles y desesperadas",
      summary: "Uno de los Doce Apóstoles, llamado Tadeo en Mateo y Marcos, y Judas en Lucas y Hechos.",
      bio: [
        "Los Evangelios nombran a este apóstol entre los Doce. Mateo y Marcos lo llaman Tadeo. Lucas y Hechos lo llaman Judas de Santiago. Juan lo llama Judas, no el Iscariote. La Enciclopedia Católica juzga altamente probable que este Judas sea el autor de la Carta de San Judas, que se presenta como siervo de Jesucristo y hermano de Santiago.",
        "La Enciclopedia señala que la mayoría de los comentaristas católicos lo identifican con el Judas nombrado entre los hermanos del Señor. Fuera de las listas apostólicas y de la Carta, el Nuevo Testamento da pocos detalles más sobre su vida.",
        "El Martirologio Romano celebra su fiesta con San Simón el 28 de octubre. Recoge que Tadeo, llamado Judas, predicó el Evangelio en Mesopotamia, y que los dos apóstoles entraron después en Persia, convirtieron a una gran multitud y padecieron el martirio. La Enciclopedia trata con cautela los detalles tradicionales posteriores de su predicación, y afirma su lugar entre los Apóstoles y la canonicidad de su Carta.",
        "Los fieles invocan ampliamente a San Judas en causas difíciles y desesperadas. Su fiesta es el 28 de octubre.",
      ],
      quote: "Judas, siervo de Jesucristo y hermano de Santiago.",
      prayer: "San Judas Tadeo, apóstol de la esperanza, ruega por nosotros.",
      seoTitle: "San Judas Tadeo, apóstol | Fiesta 28 de octubre",
      seoDescription: "San Judas Tadeo fue uno de los Doce Apóstoles, autor de la Carta de San Judas. Fiesta el 28 de octubre. Una vida breve desde la Escritura y fuentes católicas.",
    },
  },
  {
    slug: "michael-the-archangel",
    slugEs: "san-miguel-arcangel",
    related: ["mary-mother-of-god", "jude-thaddeus", "joseph"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Daniel 10 and 12, Jude 9, and Revelation 12" },
      { name: "Catholic Encyclopedia, St. Michael the Archangel", href: "https://www.newadvent.org/cathen/10275b.htm" },
      { name: "Roman Martyrology, September 29" },
    ],
    en: {
      name: "Saint Michael the Archangel",
      title: "Prince of the heavenly host",
      feast: "September 29",
      patronage: "The Church, and protection against evil",
      summary: "The archangel named in Scripture, who fought the dragon and stands for the people of God.",
      bio: [
        "The Catholic Encyclopedia explains that the name Michael means \"Who is like God?\" Scripture names him four times. In Daniel he is one of the chief princes, the helper of God's people. In the Epistle of Jude he is the archangel who contended with the devil. In Revelation, Michael and his angels fight the dragon.",
        "Following these passages, Christian tradition gives him four offices: to fight against Satan, to rescue the souls of the faithful especially at the hour of death, to be the champion of God's people, and to call souls to judgment. The Roman Liturgy calls him Prince of the heavenly host.",
        "The Encyclopedia records early veneration at Rome, including the dedication of a basilica of Saint Michael on September 29. In the Middle Ages that day was kept as a holy day. He is represented as an angelic warrior, often with the words Quis ut Deus on his shield.",
        "The Church keeps the feast of Saints Michael, Gabriel, and Raphael on September 29.",
      ],
      prayer: "Saint Michael the Archangel, defend us in battle.",
      seoTitle: "Saint Michael the Archangel | Feast Day: September 29",
      seoDescription: "Saint Michael the Archangel is named in Scripture as the prince who stands for God's people. Feast day September 29. A short account from Catholic sources.",
    },
    es: {
      name: "San Miguel Arcángel",
      title: "Príncipe de la milicia celestial",
      feast: "29 de septiembre",
      patronage: "La Iglesia y la protección contra el mal",
      summary: "El arcángel nombrado en la Escritura, que combatió al dragón y defiende al pueblo de Dios.",
      bio: [
        "La Enciclopedia Católica explica que el nombre Miguel significa \"¿Quién como Dios?\". La Escritura lo nombra cuatro veces. En Daniel es uno de los príncipes principales, el auxiliador del pueblo de Dios. En la Carta de San Judas es el arcángel que contendió con el diablo. En el Apocalipsis, Miguel y sus ángeles combaten al dragón.",
        "A partir de estos pasajes, la tradición cristiana le atribuye cuatro oficios: combatir a Satanás, rescatar las almas de los fieles especialmente en la hora de la muerte, ser el campeón del pueblo de Dios y llamar a las almas al juicio. La liturgia romana lo llama Príncipe de la milicia celestial.",
        "La Enciclopedia recoge la veneración antigua en Roma, incluida la dedicación de una basílica de San Miguel el 29 de septiembre. En la Edad Media ese día se guardaba como fiesta de precepto. Se le representa como guerrero angélico, a menudo con las palabras Quis ut Deus en el escudo.",
        "La Iglesia celebra la fiesta de los santos Miguel, Gabriel y Rafael el 29 de septiembre.",
      ],
      prayer: "San Miguel Arcángel, defiéndenos en la batalla.",
      seoTitle: "San Miguel Arcángel | Fiesta 29 de septiembre",
      seoDescription: "San Miguel Arcángel es nombrado en la Escritura como el príncipe que defiende al pueblo de Dios. Fiesta el 29 de septiembre. Un relato breve desde fuentes católicas.",
    },
  },
  {
    slug: "francis-of-assisi",
    slugEs: "san-francisco-de-asis",
    related: ["clare-of-assisi", "anthony-of-padua", "padre-pio"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Francis of Assisi", href: "https://www.newadvent.org/cathen/06221a.htm" },
      { name: "Roman Martyrology, October 4" },
    ],
    en: {
      name: "Saint Francis of Assisi",
      title: "Founder of the Friars Minor",
      feast: "October 4",
      patronage: "The Franciscan Order, and the poor",
      summary: "The poor man of Assisi who rebuilt the Church by the Gospel, founded the Friars Minor, and died in 1226.",
      bio: [
        "The Catholic Encyclopedia records that Francis was born at Assisi in 1181 or 1182, the son of the merchant Pietro Bernardone, and died there on October 3, 1226. In youth he loved pleasure and display. After captivity in Perugia and a failed military venture, he began to seek God in prayer.",
        "While praying before the crucifix in the ruined chapel of San Damiano, he heard Christ speaking from the San Damiano crucifix: \"Go, Francis, and repair my Church in ruins.\" He later understood that call as a mission to the Church. In 1208, hearing the Gospel of the sending of the disciples, he took poverty as his rule of life and began to preach penance.",
        "Pope Innocent III gave verbal approval to his way of life. Francis founded the Friars Minor, received Saint Clare at the Porziuncola, and later formed the Brothers and Sisters of Penance. The Encyclopedia notes that the legend of his birth in a stable dates only from the fifteenth century.",
        "He died at the Porziuncola on October 3, 1226. His feast is October 4.",
      ],
      quote: "Go, Francis, and repair my Church in ruins.",
      prayer: "Saint Francis of Assisi, pray for us.",
      seoTitle: "Saint Francis of Assisi | Memorial: October 4",
      seoDescription: "Saint Francis of Assisi founded the Friars Minor and died in 1226. Memorial October 4. A short life from the Catholic Encyclopedia.",
    },
    es: {
      name: "San Francisco de Asís",
      title: "Fundador de los Frailes Menores",
      feast: "4 de octubre",
      patronage: "La Orden franciscana y los pobres",
      summary: "El pobre de Asís que reparó la Iglesia por el Evangelio, fundó a los Frailes Menores y murió en 1226.",
      bio: [
        "La Enciclopedia Católica recoge que Francisco nació en Asís en 1181 o 1182, hijo del mercader Pietro Bernardone, y murió allí el 3 de octubre de 1226. En su juventud amó el placer y el lucimiento. Después del cautiverio en Perugia y de un intento militar fallido, comenzó a buscar a Dios en la oración.",
        "Mientras rezaba ante el crucifijo de la capilla en ruinas de San Damiano, oyó a Cristo hablar desde el crucifijo de San Damiano: «Ve, Francisco, y repara mi Iglesia en ruinas». Más tarde entendió esa llamada como una misión hacia la Iglesia. En 1208, al oír el Evangelio del envío de los discípulos, tomó la pobreza como regla de vida y comenzó a predicar la penitencia.",
        "El Papa Inocencio III aprobó de viva voz su forma de vida. Francisco fundó a los Frailes Menores, recibió a Santa Clara en la Porciúncula y más tarde formó a los Hermanos y Hermanas de la Penitencia. La Enciclopedia señala que la leyenda de su nacimiento en un establo data solo del siglo XV.",
        "Murió en la Porciúncula el 3 de octubre de 1226. Su fiesta es el 4 de octubre.",
      ],
      quote: "Ve, Francisco, y repara mi Iglesia en ruinas.",
      prayer: "San Francisco de Asís, ruega por nosotros.",
      seoTitle: "San Francisco de Asís | Memoria 4 de octubre",
      seoDescription: "San Francisco de Asís fundó a los Frailes Menores y murió en 1226. Memoria el 4 de octubre. Una vida breve desde la Enciclopedia Católica.",
    },
  },
  {
    slug: "rita-of-cascia",
    slugEs: "santa-rita-de-casia",
    related: ["therese-of-lisieux", "jude-thaddeus", "padre-pio"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Rita of Cascia", href: "https://www.newadvent.org/cathen/13064a.htm" },
      { name: "Dicastery for the Causes of Saints, Rita da Cascia", href: "https://www.causesanti.va/it/santi-e-beati/rita-da-cascia.html" },
    ],
    en: {
      name: "Saint Rita of Cascia",
      title: "Augustinian nun",
      feast: "May 22",
      patronage: "Impossible and desperate causes",
      summary: "An Augustinian nun of Cascia, known in Spain as the saint of impossible causes.",
      bio: [
        "The Catholic Encyclopedia records that Rita was born at Rocca Porena, in the Diocese of Spoleto, in 1386, and died at the Augustinian convent of Cascia in 1456. The Dicastery for the Causes of Saints gives the years 1381 to 1457. The sources differ on the dates; both keep her feast on May 22.",
        "The Encyclopedia says she wished to become a nun, but in obedience to her parents she married. After her husband's death she tried to dissuade her sons from revenge. She later entered the Augustinian convent at Cascia, excelled in mortification, and became widely known for the efficacy of her prayers.",
        "Urban VIII permitted her Mass and Office in 1637. Because of the miracles reported at her intercession, she received in Spain the title La Santa de los imposibles, the saint of impossible causes. Pope Leo XIII canonized her on May 24, 1900.",
        "She is represented holding roses, and sometimes with a wound in her forehead. Her feast is May 22.",
      ],
      prayer: "Saint Rita of Cascia, pray for us.",
      seoTitle: "Saint Rita of Cascia, Saint of Impossible Causes | Optional Memorial: May 22",
      seoDescription: "Saint Rita of Cascia was an Augustinian nun, invoked in impossible causes. Canonized in 1900. Optional memorial May 22. A short life from Catholic sources.",
    },
    es: {
      name: "Santa Rita de Casia",
      title: "Religiosa agustina",
      feast: "22 de mayo",
      patronage: "Las causas imposibles y desesperadas",
      summary: "Religiosa agustina de Casia, conocida en España como la santa de los imposibles.",
      bio: [
        "La Enciclopedia Católica recoge que Rita nació en Rocca Porena, en la diócesis de Spoleto, en 1386, y murió en el convento agustino de Casia en 1456. El Dicasterio de las Causas de los Santos da los años 1381 a 1457. Las fuentes difieren en las fechas; ambas guardan su fiesta el 22 de mayo.",
        "La Enciclopedia dice que deseaba ser religiosa, pero por obediencia a sus padres se casó. Después de la muerte de su marido intentó disuadir a sus hijos de la venganza. Más tarde entró en el convento agustino de Casia, sobresalió en la mortificación y fue ampliamente conocida por la eficacia de sus oraciones.",
        "Urbano VIII permitió su Misa y Oficio en 1637. Por los milagros atribuidos a su intercesión, recibió en España el título de La Santa de los imposibles. El Papa León XIII la canonizó el 24 de mayo de 1900.",
        "Se la representa con rosas, y a veces con una herida en la frente. Su fiesta es el 22 de mayo.",
      ],
      prayer: "Santa Rita de Casia, ruega por nosotros.",
      seoTitle: "Santa Rita de Casia, santa de los imposibles | Memoria libre 22 de mayo",
      seoDescription: "Santa Rita de Casia fue una religiosa agustina, invocada en las causas imposibles. Canonizada en 1900. Memoria libre el 22 de mayo. Una vida breve desde fuentes católicas.",
    },
  },
  {
    slug: "john-paul-ii",
    slugEs: "san-juan-pablo-ii",
    related: ["our-lady-of-guadalupe", "padre-pio", "therese-of-lisieux"],
    videos: [],
    sources: [
      { name: "Holy See, biographical profile of John Paul II", href: "https://www.vatican.va/special/canonizzazione-27042014/documents/biografia_gpii_canonizzazione_en.html" },
      { name: "USCCB, Saint John Paul II", href: "https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/saint-john-paul-ii" },
    ],
    en: {
      name: "Saint John Paul II",
      title: "Pope",
      feast: "October 22",
      patronage: "World Youth Day, and the new evangelization",
      summary: "The Polish pope who served the Church from 1978 to 2005, and who was canonized in 2014.",
      bio: [
        "The Holy See's biographical profile records that Karol Jozef Wojtyla was born in Wadowice, Poland, on May 18, 1920. During the Nazi occupation he worked in a quarry and a chemical factory, and began clandestine seminary studies in 1942. He was ordained a priest in Krakow on November 1, 1946.",
        "Pius XII named him auxiliary bishop of Krakow in 1958. Paul VI named him archbishop of Krakow in 1964 and a cardinal in 1967. He took part in the Second Vatican Council. On October 16, 1978 he was elected Pope, and on October 22 he began his ministry as universal Pastor.",
        "The Holy See records 104 international apostolic journeys, the promulgation of the Catechism of the Catholic Church, and the beginning of World Youth Day. On May 13, 1981 an attempt was made on his life in Saint Peter's Square. He died on April 2, 2005.",
        "Pope Benedict XVI beatified him on May 1, 2011. Pope Francis canonized him on April 27, 2014. His memorial is October 22.",
      ],
      prayer: "Saint John Paul II, pray for us.",
      seoTitle: "Saint John Paul II, Pope | Optional Memorial: October 22",
      seoDescription: "Saint John Paul II was pope from 1978 to 2005 and was canonized on April 27, 2014. Optional memorial October 22. A short life from Holy See sources.",
    },
    es: {
      name: "San Juan Pablo II",
      title: "Papa",
      feast: "22 de octubre",
      patronage: "La Jornada Mundial de la Juventud y la nueva evangelización",
      summary: "El papa polaco que sirvió a la Iglesia de 1978 a 2005, y que fue canonizado en 2014.",
      bio: [
        "El perfil biográfico de la Santa Sede recoge que Karol Józef Wojtyla nació en Wadowice, Polonia, el 18 de mayo de 1920. Durante la ocupación nazi trabajó en una cantera y en una fábrica química, y comenzó en 1942 los estudios clandestinos de seminario. Fue ordenado sacerdote en Cracovia el 1 de noviembre de 1946.",
        "Pío XII lo nombró obispo auxiliar de Cracovia en 1958. Pablo VI lo nombró arzobispo de Cracovia en 1964 y cardenal en 1967. Participó en el Concilio Vaticano II. El 16 de octubre de 1978 fue elegido Papa, y el 22 de octubre comenzó su ministerio como Pastor universal.",
        "La Santa Sede recoge 104 viajes apostólicos internacionales, la promulgación del Catecismo de la Iglesia católica y el comienzo de la Jornada Mundial de la Juventud. El 13 de mayo de 1981 sufrió un atentado en la Plaza de San Pedro. Murió el 2 de abril de 2005.",
        "El Papa Benedicto XVI lo beatificó el 1 de mayo de 2011. El Papa Francisco lo canonizó el 27 de abril de 2014. Su memoria es el 22 de octubre.",
      ],
      prayer: "San Juan Pablo II, ruega por nosotros.",
      seoTitle: "San Juan Pablo II, papa | Memoria libre 22 de octubre",
      seoDescription: "San Juan Pablo II fue papa de 1978 a 2005 y fue canonizado el 27 de abril de 2014. Memoria libre el 22 de octubre. Una vida breve desde fuentes de la Santa Sede.",
    },
  },
  {
    slug: "agnes",
    slugEs: "santa-ines",
    related: ["lucy", "sebastian", "tarcisius"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Agnes of Rome", href: "https://www.newadvent.org/cathen/01214a.htm" },
      { name: "USCCB Liturgical Calendar, January 21" }
    ],
    en: {
      name: "Saint Agnes",
      title: "Virgin and martyr of Rome",
      feast: "January 21",
      patronage: "Girls",
      summary: "A young Roman martyr, buried on the Via Nomentana, remembered on January 21.",
      prayer: "Saint Agnes, virgin and martyr, pray for us.",
      seoTitle: "Saint Agnes, Virgin and Martyr | Memorial: January 21",
      seoDescription: "Saint Agnes was a young Roman martyr buried on the Via Nomentana. Her memorial is January 21.",
      bio: [
        "The Catholic Encyclopedia records that, from the fourth century, no virgin martyr of Rome was held in higher honor than Saint Agnes. The Depositio martyrum of 354 places her feast on January 21 and names the Via Nomentana, near her grave.",
        "Saint Ambrose gives her age as twelve, and Saint Augustine as thirteen. The Encyclopedia says there is no reason to doubt that tradition of her youth. The earliest accounts do not agree on the details of her martyrdom, and the year of her death is not certain.",
        "In the reign of Constantine a basilica was built over her grave. Since the Middle Ages she has been shown with a lamb. On her feast two lambs are blessed, and from their wool are made the palliums the Pope sends to archbishops. Her memorial is January 21."
      ],
    },
    es: {
      name: "Santa Inés",
      title: "Virgen y mártir de Roma",
      feast: "21 de enero",
      patronage: "Las niñas",
      summary: "Joven mártir romana, sepultada en la Vía Nomentana, recordada el 21 de enero.",
      prayer: "Santa Inés, virgen y mártir, ruega por nosotros.",
      seoTitle: "Santa Inés, virgen y mártir | Memoria 21 de enero",
      seoDescription: "Santa Inés fue una joven mártir romana sepultada en la Vía Nomentana. Su memoria es el 21 de enero.",
      bio: [
        "La Enciclopedia Católica recoge que, desde el siglo IV, ninguna virgen mártir de Roma fue tan honrada como Santa Inés. El Depositio martyrum del año 354 pone su fiesta el 21 de enero y nombra la Vía Nomentana, cerca de su sepultura.",
        "San Ambrosio le da doce años, y San Agustín trece. La Enciclopedia dice que no hay razón para dudar de esa tradición sobre su juventud. Los relatos más antiguos no coinciden en los detalles de su martirio, y el año de su muerte no es seguro.",
        "En tiempos de Constantino se construyó una basílica sobre su tumba. Desde la Edad Media se la representa con un cordero. En su fiesta se bendicen dos corderos, y con su lana se hacen los palios que el Papa envía a los arzobispos. Su memoria es el 21 de enero."
      ],
    },
  },
  {
    slug: "thomas-aquinas",
    slugEs: "santo-tomas-de-aquino",
    related: ["augustine", "catherine-of-siena", "benedict"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Thomas Aquinas", href: "https://www.newadvent.org/cathen/14663b.htm" }
    ],
    en: {
      name: "Saint Thomas Aquinas",
      title: "Dominican priest, Doctor of the Church",
      feast: "January 28",
      patronage: "Catholic schools and students",
      summary: "A Dominican priest and Doctor of the Church, who taught that faith and reason belong together.",
      prayer: "Saint Thomas Aquinas, Doctor of the Church, pray for us.",
      seoTitle: "Saint Thomas Aquinas, Doctor of the Church | Memorial: January 28",
      seoDescription: "Saint Thomas Aquinas was a Dominican priest and Doctor of the Church. His memorial is January 28.",
      bio: [
        "The Catholic Encyclopedia records that Thomas Aquinas was born at Roccasecca in the Kingdom of Naples in 1225 or 1227, and died at Fossanova on March 7, 1274. As a boy he was sent to Monte Cassino, and later he studied at Naples.",
        "Between 1240 and 1243 he received the habit of the Order of Saint Dominic. His family opposed his vocation and held him for a time at Roccasecca. He later studied under Saint Albert the Great and taught at Paris. His commentaries and the Summa theologiae became a lasting school of Catholic teaching.",
        "The Encyclopedia calls him a Doctor of the Church and patron of Catholic universities, colleges, and schools. His memorial is January 28."
      ],
    },
    es: {
      name: "Santo Tomás de Aquino",
      title: "Sacerdote dominico, Doctor de la Iglesia",
      feast: "28 de enero",
      patronage: "Las escuelas y los estudiantes católicos",
      summary: "Sacerdote dominico y Doctor de la Iglesia, que enseñó que la fe y la razón van juntas.",
      prayer: "Santo Tomás de Aquino, Doctor de la Iglesia, ruega por nosotros.",
      seoTitle: "Santo Tomás de Aquino, Doctor de la Iglesia | Memoria 28 de enero",
      seoDescription: "Santo Tomás de Aquino fue sacerdote dominico y Doctor de la Iglesia. Su memoria es el 28 de enero.",
      bio: [
        "La Enciclopedia Católica recoge que Tomás de Aquino nació en Roccasecca, en el Reino de Nápoles, en 1225 o 1227, y murió en Fossanova el 7 de marzo de 1274. De niño fue enviado a Montecasino, y más tarde estudió en Nápoles.",
        "Entre 1240 y 1243 recibió el hábito de la Orden de Santo Domingo. Su familia se opuso a su vocación y lo retuvo un tiempo en Roccasecca. Después estudió con San Alberto Magno y enseñó en París. Sus comentarios y la Suma teológica quedaron como escuela duradera de enseñanza católica.",
        "La Enciclopedia lo llama Doctor de la Iglesia y patrono de universidades, colegios y escuelas católicas. Su memoria es el 28 de enero."
      ],
    },
  },
  {
    slug: "john-bosco",
    slugEs: "san-juan-bosco",
    related: ["francis-of-assisi", "anthony-of-padua", "clare-of-assisi"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. John Bosco", href: "https://www.newadvent.org/cathen/02689d.htm" }
    ],
    en: {
      name: "Saint John Bosco",
      title: "Priest, father of young people",
      feast: "January 31",
      patronage: "Youth",
      summary: "A priest of Turin who gathered poor boys, taught them the faith, and founded the Salesians.",
      prayer: "Saint John Bosco, father of the young, pray for us.",
      seoTitle: "Saint John Bosco, Father of the Young | Memorial: January 31",
      seoDescription: "Saint John Bosco gathered poor boys in Turin and founded the Salesians. His memorial is January 31.",
      bio: [
        "The Catholic Encyclopedia records that John Bosco was born of poor parents at Becchi, near Castelnuovo in Piedmont, on August 16, 1815, and died in Turin on January 31, 1888. His father died when John was little more than two. He entered the seminary at Chieri in 1835 and was ordained by Archbishop Franzoni.",
        "In Turin, visits to the prisons with Don Cafasso showed him the condition of abandoned boys. On December 8, 1841 he began to instruct a ragged boy, Bartolomeo Garelli. That friendship was the first seed of the Oratory. By 1846 the Oratory counted four hundred boys. His mother, Margaret, later known as Mama Margaret, gave her last years to the first Salesian home.",
        "Pius IX approved the Salesian Society provisionally in 1869 and finally in 1874. The Encyclopedia notes that Don Bosco held that a teacher should be father, adviser, and friend, and that he sought to gain love before inspiring fear. He was declared Venerable by Pius X in 1907. The Encyclopedia notes that Pius XI beatified him in 1929 and canonized him in 1934. His memorial is January 31."
      ],
    },
    es: {
      name: "San Juan Bosco",
      title: "Sacerdote, padre de los jóvenes",
      feast: "31 de enero",
      patronage: "Los jóvenes",
      summary: "Sacerdote de Turín que reunió a muchachos pobres, les enseñó la fe y fundó a los salesianos.",
      prayer: "San Juan Bosco, padre de los jóvenes, ruega por nosotros.",
      seoTitle: "San Juan Bosco, padre de los jóvenes | Memoria 31 de enero",
      seoDescription: "San Juan Bosco reunió a muchachos pobres en Turín y fundó a los salesianos. Su memoria es el 31 de enero.",
      bio: [
        "La Enciclopedia Católica recoge que Juan Bosco nació de padres pobres en Becchi, cerca de Castelnuovo, en el Piamonte, el 16 de agosto de 1815, y murió en Turín el 31 de enero de 1888. Su padre murió cuando Juan tenía poco más de dos años. Entró en el seminario de Chieri en 1835 y fue ordenado por el arzobispo Franzoni.",
        "En Turín, las visitas a las cárceles con Don Cafasso le mostraron la situación de muchachos abandonados. El 8 de diciembre de 1841 comenzó a instruir a un niño harapiento, Bartolomé Garelli. Esa amistad fue la primera semilla del Oratorio. En 1846 el Oratorio contaba con cuatrocientos muchachos. Su madre, Margarita, conocida después como Mamá Margarita, dio sus últimos años al primer hogar salesiano.",
        "Pío IX aprobó la Sociedad Salesiana de modo provisional en 1869 y de modo definitivo en 1874. La Enciclopedia señala que Don Bosco quería que el maestro fuera padre, consejero y amigo, y que buscaba ganar el amor antes de inspirar temor. Pío X lo declaró Venerable en 1907. La Enciclopedia anota que Pío XI lo beatificó en 1929 y lo canonizó en 1934. Su memoria es el 31 de enero."
      ],
    },
  },
  {
    slug: "valentine",
    slugEs: "san-valentin",
    related: ["agnes", "lucy", "sebastian"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Valentine", href: "https://www.newadvent.org/cathen/15254a.htm" }
    ],
    en: {
      name: "Saint Valentine",
      title: "Martyr remembered on February 14",
      feast: "February 14",
      patronage: "Martyr remembered on February 14",
      summary: "A martyr named in the early martyrologies on February 14. Later legends are not reliable history.",
      prayer: "Saint Valentine, martyr, pray for us.",
      seoTitle: "Saint Valentine, Martyr | February 14",
      seoDescription: "Saint Valentine is a martyr named on February 14. The Catholic Encyclopedia treats the later legends with caution.",
      bio: [
        "The Catholic Encyclopedia records that at least three different Saint Valentines, all martyrs, are mentioned in the early martyrologies under February 14. One is described as a priest at Rome, another as bishop of Interamna, modern Terni. Both seem to have suffered in the second half of the third century and to have been buried on the Flaminian Way.",
        "The Encyclopedia says the Acta of these martyrs are of relatively late date and of no historical value. Of a third Valentine, who suffered in Africa, nothing further is known.",
        "Popular customs of Saint Valentine's Day, the Encyclopedia says, grew from a medieval belief that on February 14 the birds began to pair. Those customs are tradition, not a proved part of the martyr's life. In the United States liturgical calendar for 2026, February 14 is the memorial of Saints Cyril and Methodius. Saint Valentine is not listed that day."
      ],
    },
    es: {
      name: "San Valentín",
      title: "Mártir recordado el 14 de febrero",
      feast: "14 de febrero",
      patronage: "Mártir recordado el 14 de febrero",
      summary: "Mártir nombrado en los martirologios antiguos el 14 de febrero. Las leyendas posteriores no son historia segura.",
      prayer: "San Valentín, mártir, ruega por nosotros.",
      seoTitle: "San Valentín, mártir | 14 de febrero",
      seoDescription: "San Valentín es un mártir nombrado el 14 de febrero. La Enciclopedia Católica trata con cautela las leyendas posteriores.",
      bio: [
        "La Enciclopedia Católica recoge que al menos tres mártires llamados Valentín aparecen en los martirologios antiguos el 14 de febrero. Uno es descrito como sacerdote en Roma, y otro como obispo de Interamna, la actual Terni. Ambos parecen haber padecido en la segunda mitad del siglo III y haber sido sepultados en la Vía Flaminia.",
        "La Enciclopedia dice que las Actas de estos mártires son de fecha tardía y sin valor histórico. De un tercer Valentín, que padeció en África, no se sabe más.",
        "Las costumbres populares del día de San Valentín, dice la Enciclopedia, nacieron de una creencia medieval de que el 14 de febrero las aves comenzaban a emparejarse. Esas costumbres son tradición, no un hecho probado de la vida del mártir. En el calendario litúrgico de Estados Unidos de 2026, el 14 de febrero es la memoria de los santos Cirilo y Metodio. San Valentín no aparece ese día."
      ],
    },
  },
  {
    slug: "patrick",
    slugEs: "san-patricio",
    related: ["benedict", "nicholas", "joseph"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Patrick", href: "https://www.newadvent.org/cathen/11554a.htm" }
    ],
    en: {
      name: "Saint Patrick",
      title: "Bishop, apostle of Ireland",
      feast: "March 17",
      patronage: "Ireland",
      summary: "The bishop who brought the Gospel to Ireland, remembered on March 17.",
      prayer: "Saint Patrick, apostle of Ireland, pray for us.",
      seoTitle: "Saint Patrick, Apostle of Ireland | Optional Memorial: March 17",
      seoDescription: "Saint Patrick brought the Gospel to Ireland. His optional memorial is March 17.",
      bio: [
        "The Catholic Encyclopedia calls Saint Patrick the apostle of Ireland. It gives his birth at Kilpatrick, near Dumbarton, in 387, and notes that some sources say he died in 460 or 461. In his sixteenth year he was carried into captivity in Ireland and tended flocks for six years. In his Confessio he says that during those years the love and fear of God grew in him, and that he prayed many times each day.",
        "After six years he escaped. The Encyclopedia recounts his later formation and his return to Ireland as a missionary bishop. His own Confessio is one of the few writings that can be treated as his. Many later legends, including the story of the shamrock as a lesson on the Trinity, belong to tradition and should be told as tradition.",
        "He is honored as the apostle of Ireland. On the U.S. liturgical calendar his day is an optional memorial on March 17."
      ],
    },
    es: {
      name: "San Patricio",
      title: "Obispo, apóstol de Irlanda",
      feast: "17 de marzo",
      patronage: "Irlanda",
      summary: "El obispo que llevó el Evangelio a Irlanda, recordado el 17 de marzo.",
      prayer: "San Patricio, apóstol de Irlanda, ruega por nosotros.",
      seoTitle: "San Patricio, apóstol de Irlanda | Memoria libre 17 de marzo",
      seoDescription: "San Patricio llevó el Evangelio a Irlanda. Su memoria libre es el 17 de marzo.",
      bio: [
        "La Enciclopedia Católica llama a San Patricio apóstol de Irlanda. Da su nacimiento en Kilpatrick, cerca de Dumbarton, en 387, y anota que algunas fuentes dicen que murió en 460 o 461. A los dieciséis años fue llevado cautivo a Irlanda y cuidó rebaños durante seis años. En su Confesión dice que en esos años crecieron en él el amor y el temor de Dios, y que rezaba muchas veces al día.",
        "Después de seis años escapó. La Enciclopedia cuenta su formación posterior y su regreso a Irlanda como obispo misionero. Su propia Confesión es uno de los pocos escritos que pueden tratarse como suyos. Muchas leyendas posteriores, incluida la del trébol como lección sobre la Trinidad, pertenecen a la tradición y deben contarse como tradición.",
        "Se le honra como apóstol de Irlanda. En el calendario litúrgico de Estados Unidos su día es memoria libre el 17 de marzo."
      ],
    },
  },
  {
    slug: "benedict",
    slugEs: "san-benito",
    related: ["patrick", "francis-of-assisi", "ignatius-of-loyola"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Benedict of Nursia", href: "https://www.newadvent.org/cathen/02467b.htm" }
    ],
    en: {
      name: "Saint Benedict",
      title: "Abbot, father of Western monasticism",
      feast: "July 11",
      patronage: "Western monasticism, as its founder",
      summary: "The abbot of Monte Cassino whose Rule shaped monastic life in the West.",
      prayer: "Saint Benedict, pray for us.",
      seoTitle: "Saint Benedict, Abbot of Monte Cassino | Memorial: July 11",
      seoDescription: "Saint Benedict wrote the Rule that shaped Western monastic life. His memorial is July 11.",
      bio: [
        "The Catholic Encyclopedia records that Benedict was born at Nursia about 480 and died at Monte Cassino in 543. The only authentic life is the second book of Saint Gregory's Dialogues, drawn from disciples of the saint. A tradition accepted by Saint Bede makes him a twin of Saint Scholastica.",
        "He left Rome, lived for a time at Enfide, and then as a hermit in a cave at Subiaco. Later he founded monasteries there and wrote the Rule. The Encyclopedia says the Rule was written for laymen who wished to live the Gospel, joining prayer, work, and a common household under an abbot.",
        "He spent his later years at Monte Cassino. His memorial is July 11."
      ],
    },
    es: {
      name: "San Benito",
      title: "Abad, padre del monacato occidental",
      feast: "11 de julio",
      patronage: "El monacato occidental, del que fue fundador",
      summary: "El abad de Montecasino cuya Regla dio forma a la vida monástica en Occidente.",
      prayer: "San Benito, ruega por nosotros.",
      seoTitle: "San Benito, abad de Montecasino | Memoria 11 de julio",
      seoDescription: "San Benito escribió la Regla que dio forma a la vida monástica de Occidente. Su memoria es el 11 de julio.",
      bio: [
        "La Enciclopedia Católica recoge que Benito nació en Nursia hacia el año 480 y murió en Montecasino en 543. La única vida auténtica es el segundo libro de los Diálogos de San Gregorio, tomado de discípulos del santo. Una tradición aceptada por San Beda lo hace gemelo de Santa Escolástica.",
        "Dejó Roma, vivió un tiempo en Enfide y luego como ermitaño en una cueva de Subiaco. Más tarde fundó allí monasterios y escribió la Regla. La Enciclopedia dice que la Regla fue escrita para laicos que deseaban vivir el Evangelio, uniendo oración, trabajo y una casa común bajo un abad.",
        "Pasó sus últimos años en Montecasino. Su memoria es el 11 de julio."
      ],
    },
  },
  {
    slug: "faustina",
    slugEs: "santa-faustina",
    related: ["margaret-mary-alacoque", "therese-of-lisieux", "john-paul-ii"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Mary Faustina Kowalska", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20000430_faustina_en.html" }
    ],
    en: {
      name: "Saint Faustina Kowalska",
      title: "Religious, apostle of Divine Mercy",
      feast: "October 5",
      patronage: "Apostle of Divine Mercy",
      summary: "A Polish sister who wrote of God's mercy and died in Krakow in 1938.",
      quote: "Jesus, I trust in You.",
      prayer: "Saint Faustina, apostle of Divine Mercy, pray for us.",
      seoTitle: "Saint Faustina Kowalska, Divine Mercy | Optional Memorial: October 5",
      seoDescription: "Saint Faustina Kowalska wrote of Divine Mercy and died in 1938. Her optional memorial is October 5.",
      bio: [
        "The Holy See's biography records that she was born on August 25, 1905 in Glogowiec, Poland, the third of ten children, and baptized Helena. On August 1, 1925 she entered the Congregation of the Sisters of Our Lady of Mercy and took the name Sister Mary Faustina. She lived in Krakow, Plock, and Vilnius, working as a cook, gardener, and porter.",
        "The Holy See says that through her the Lord communicated a message of God's mercy, and a pattern of Christian life based on trust in God and mercy toward others. She kept a Diary at the request of the Lord and of her confessors. The devotion includes the image with the words Jesus, I trust in You, the feast of Divine Mercy, the chaplet, and prayer at the Hour of Mercy.",
        "She died in Krakow on October 5, 1938. Pope John Paul II beatified her on April 18, 1993 and canonized her on April 30, 2000. In that canonization he called the Second Sunday of Easter Divine Mercy Sunday. Her optional memorial is October 5."
      ],
    },
    es: {
      name: "Santa Faustina Kowalska",
      title: "Religiosa, apóstol de la Divina Misericordia",
      feast: "5 de octubre",
      patronage: "Apóstol de la Divina Misericordia",
      summary: "Religiosa polaca que escribió sobre la misericordia de Dios y murió en Cracovia en 1938.",
      quote: "Jesús, en Ti confío.",
      prayer: "Santa Faustina, apóstol de la Divina Misericordia, ruega por nosotros.",
      seoTitle: "Santa Faustina Kowalska, Divina Misericordia | Memoria libre 5 de octubre",
      seoDescription: "Santa Faustina Kowalska escribió sobre la Divina Misericordia y murió en 1938. Su memoria libre es el 5 de octubre.",
      bio: [
        "La biografía de la Santa Sede recoge que nació el 25 de agosto de 1905 en Glogowiec, Polonia, la tercera de diez hijos, y fue bautizada con el nombre de Elena. El 1 de agosto de 1925 entró en la Congregación de las Hermanas de Nuestra Señora de la Misericordia y tomó el nombre de sor María Faustina. Vivió en Cracovia, Plock y Vilna, trabajando como cocinera, hortelana y portera.",
        "La Santa Sede dice que por medio de ella el Señor comunicó un mensaje de la misericordia de Dios, y un camino de vida cristiana basado en la confianza en Dios y en la misericordia hacia los demás. Llevó un Diario por pedido del Señor y de sus confesores. La devoción incluye la imagen con las palabras Jesús, en Ti confío, la fiesta de la Divina Misericordia, la coronilla y la oración a la Hora de la Misericordia.",
        "Murió en Cracovia el 5 de octubre de 1938. El papa Juan Pablo II la beatificó el 18 de abril de 1993 y la canonizó el 30 de abril de 2000. En esa canonización llamó Domingo de la Divina Misericordia al segundo domingo de Pascua. Su memoria libre es el 5 de octubre."
      ],
    },
  },
  {
    slug: "catherine-of-siena",
    slugEs: "santa-catalina-de-siena",
    related: ["rose-of-lima", "martin-de-porres", "joan-of-arc"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Catherine of Siena", href: "https://www.newadvent.org/cathen/03447a.htm" }
    ],
    en: {
      name: "Saint Catherine of Siena",
      title: "Dominican tertiary, Doctor of the Church",
      feast: "April 29",
      patronage: "Europe and Italy, and Doctor of the Church",
      summary: "A Dominican tertiary of Siena, Doctor of the Church, who served the sick and wrote to popes.",
      prayer: "Saint Catherine of Siena, Doctor of the Church, pray for us.",
      seoTitle: "Saint Catherine of Siena, Doctor of the Church | Memorial: April 29",
      seoDescription: "Saint Catherine of Siena nursed the sick and urged Pope Gregory XI to return from Avignon to Rome.",
      bio: [
        "The Catholic Encyclopedia records that Catherine was born at Siena on March 25, 1347 and died at Rome on April 29, 1380. Her father was a dyer. In her sixteenth year she took the habit of the Dominican tertiaries. She later tended the sick, served the poor, and labored for the conversion of sinners.",
        "She wrote letters to people in every condition of life, including princes and popes. She implored Pope Gregory XI to leave Avignon. In 1376 she went to Avignon, and the pope returned to Rome on January 17, 1377. In the Great Schism she adhered to Urban VI and spent her last years in Rome.",
        "She was canonized by Pius II in 1461. The Encyclopedia notes her Dialogue and her letters. Her memorial is April 29. The older feast named by the Encyclopedia was April 30."
      ],
    },
    es: {
      name: "Santa Catalina de Siena",
      title: "Terciaria dominica, Doctora de la Iglesia",
      feast: "29 de abril",
      patronage: "Europa e Italia, y Doctora de la Iglesia",
      summary: "Terciaria dominica de Siena, Doctora de la Iglesia, que sirvió a los enfermos y escribió a los papas.",
      prayer: "Santa Catalina de Siena, Doctora de la Iglesia, ruega por nosotros.",
      seoTitle: "Santa Catalina de Siena, Doctora de la Iglesia | Memoria 29 de abril",
      seoDescription: "Santa Catalina de Siena cuidó a los enfermos y pidió al papa Gregorio XI volver de Aviñón a Roma.",
      bio: [
        "La Enciclopedia Católica recoge que Catalina nació en Siena el 25 de marzo de 1347 y murió en Roma el 29 de abril de 1380. Su padre era tintorero. A los dieciséis años tomó el hábito de las terciarias dominicas. Más tarde atendió a los enfermos, sirvió a los pobres y trabajó por la conversión de los pecadores.",
        "Escribió cartas a personas de toda condición, incluidos príncipes y papas. Rogó al papa Gregorio XI que dejara Aviñón. En 1376 fue a Aviñón, y el papa volvió a Roma el 17 de enero de 1377. En el Gran Cisma se adhirió a Urbano VI y pasó sus últimos años en Roma.",
        "Fue canonizada por Pío II en 1461. La Enciclopedia señala su Diálogo y sus cartas. Su memoria es el 29 de abril. La fiesta antigua que nombra la Enciclopedia era el 30 de abril."
      ],
    },
  },
  {
    slug: "our-lady-of-fatima",
    slugEs: "nuestra-senora-de-fatima",
    aliases: ["Fatima", "Fátima", "Virgin Mary", "Virgen María", "Virgen Maria", "Mary", "María", "Maria"],
    related: ["our-lady-of-guadalupe", "mary-mother-of-god", "joseph"],
    videos: [],
    sources: [
      { name: "The Message of Fatima, Congregation for the Doctrine of the Faith", href: "https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_con_cfaith_doc_20000626_message-fatima_en.html" }
    ],
    en: {
      name: "Our Lady of Fatima",
      title: "Mother of God, honored at Fatima",
      feast: "May 13",
      patronage: "The daily Rosary, prayer and penance",
      summary: "The Blessed Virgin Mary, who appeared to three shepherd children at Fatima in 1917.",
      prayer: "Our Lady of Fatima, pray for us.",
      seoTitle: "Our Lady of Fatima | Optional Memorial: May 13",
      seoDescription: "Our Lady of Fatima appeared to three shepherd children in 1917. Her optional memorial is May 13.",
      bio: [
        "In 1917 the three shepherd children of Fatima saw, heard, and remembered. Lucia, the surviving witness, wrote the account when the Bishop of Leiria ordered her to do so. The message of Fatima is a call to conversion and penance, with its focus on the Gospel. Mary asked the children to pray the Rosary.",
        "On October 13, 1930, the Bishop of Leiria declared the visions worthy of belief and permitted public devotion to Our Lady of Fatima. This is a private revelation. It does not add to the deposit of faith. John Paul II beatified Francisco and Jacinta at Fatima on May 13, 2000, and Francis canonized them on May 13, 2017. Sister Lucia died in 2005.",
        "Catholics honor Mary as Mother of God. They do not adore her. Her intercession points to Christ. On the U.S. liturgical calendar, Our Lady of Fatima is an optional memorial on May 13."
      ],
    },
    es: {
      name: "Nuestra Señora de Fátima",
      title: "Madre de Dios, venerada en Fátima",
      feast: "13 de mayo",
      patronage: "El Rosario diario, la oración y la penitencia",
      summary: "La Bienaventurada Virgen María, que se apareció a tres pastorcitos en Fátima en 1917.",
      prayer: "Nuestra Señora de Fátima, ruega por nosotros.",
      seoTitle: "Nuestra Señora de Fátima | Memoria libre 13 de mayo",
      seoDescription: "Nuestra Señora de Fátima se apareció a tres pastorcitos en 1917. Su memoria libre es el 13 de mayo.",
      bio: [
        "En 1917 los tres pastorcitos de Fátima vieron, oyeron y recordaron. Lucía, la testigo que sobrevivió, puso el relato por escrito cuando se lo ordenó el obispo de Leiría. El mensaje de Fátima es una llamada a la conversión y a la penitencia, con el centro en el Evangelio. María pidió a los niños que rezaran el Rosario.",
        "El 13 de octubre de 1930, el obispo de Leiría declaró dignas de crédito las visiones y autorizó la devoción pública a Nuestra Señora de Fátima. Es una revelación privada. No añade nada al depósito de la fe. Juan Pablo II beatificó a Francisco y Jacinta en Fátima el 13 de mayo de 2000, y Francisco los canonizó el 13 de mayo de 2017. La hermana Lucía murió en 2005.",
        "Los católicos honran a María como Madre de Dios. No la adoran. Su intercesión señala a Cristo. En el calendario litúrgico de Estados Unidos, Nuestra Señora de Fátima es memoria libre el 13 de mayo."
      ],
    },
  },
  {
    slug: "joan-of-arc",
    slugEs: "santa-juana-de-arco",
    related: ["catherine-of-siena", "michael-the-archangel", "therese-of-lisieux"],
    videos: [],
    sources: [
      { name: "Benedict XVI, audience on Saint Joan of Arc", href: "https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20110126.html" }
    ],
    en: {
      name: "Saint Joan of Arc",
      title: "Virgin, martyr, patroness of France",
      feast: "May 30",
      patronage: "France",
      summary: "A young woman of Domremy who died at Rouen in 1431 and was canonized in 1920.",
      quote: "About Jesus Christ and the Church, I simply know they're just one thing.",
      prayer: "Saint Joan of Arc, pray for us.",
      seoTitle: "Saint Joan of Arc, the Maid of Orleans | May 30",
      seoDescription: "Saint Joan of Arc died at Rouen in 1431 and was canonized in 1920. She is remembered on May 30.",
      bio: [
        "Pope Benedict XVI, in a general audience of January 26, 2011, said that Joan was born at Domremy and died at the age of 19 in 1431. Her parents were well-off peasants, known as good Christians. From the age of 13 she lived a mystical life, and through the voice of Saint Michael she felt called to intensify her Christian life.",
        "In 1429 she met the Dauphin, later Charles VII. The liberation of Orleans followed on May 8, and the coronation at Rheims on July 17, 1429. She was taken prisoner on May 23, 1430. The trial at Rouen ended on May 30, 1431, when she was burned at the stake. She asked that a processional cross be held before her and died crying out the name of Jesus.",
        "A trial of nullity under Pope Callistus III declared the condemnation null on July 7, 1456. Benedict XV canonized her in 1920. She is not listed on the 2026 U.S. liturgical calendar. The Church remembers her on May 30, the day of her death."
      ],
    },
    es: {
      name: "Santa Juana de Arco",
      title: "Virgen y mártir, patrona de Francia",
      feast: "30 de mayo",
      patronage: "Francia",
      summary: "Una joven de Domrémy que murió en Ruán en 1431 y fue canonizada en 1920.",
      quote: "De Jesucristo y de la Iglesia, sé simplemente que son una sola cosa.",
      prayer: "Santa Juana de Arco, ruega por nosotros.",
      seoTitle: "Santa Juana de Arco, la Doncella de Orleans | 30 de mayo",
      seoDescription: "Santa Juana de Arco murió en Ruán en 1431 y fue canonizada en 1920. Se la recuerda el 30 de mayo.",
      bio: [
        "El papa Benedicto XVI, en una audiencia general del 26 de enero de 2011, dijo que Juana nació en Domrémy y murió a los 19 años, en 1431. Sus padres eran campesinos acomodados, conocidos como buenos cristianos. Desde los 13 años vivió una vida mística, y por la voz de San Miguel se sintió llamada a intensificar su vida cristiana.",
        "En 1429 se encontró con el delfín, después Carlos VII. Siguió la liberación de Orleans el 8 de mayo, y la coronación en Reims el 17 de julio de 1429. Fue hecha prisionera el 23 de mayo de 1430. El proceso de Ruán terminó el 30 de mayo de 1431, cuando fue quemada en la hoguera. Pidió que sostuvieran ante ella una cruz procesional y murió invocando el nombre de Jesús.",
        "Un proceso de nulidad bajo el papa Calixto III declaró nula la condena el 7 de julio de 1456. Benedicto XV la canonizó en 1920. No aparece en el calendario litúrgico de Estados Unidos de 2026. La Iglesia la recuerda el 30 de mayo, día de su muerte."
      ],
    },
  },
  {
    slug: "anne-and-joachim",
    slugEs: "santos-joaquin-y-ana",
    related: ["mary-mother-of-god", "joseph", "our-lady-of-guadalupe"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Anne", href: "https://www.newadvent.org/cathen/01538a.htm" },
      { name: "Catholic Encyclopedia, St. Joachim", href: "https://www.newadvent.org/cathen/08406b.htm" }
    ],
    en: {
      name: "Saints Anne and Joachim",
      title: "Parents of the Blessed Virgin Mary",
      feast: "July 26",
      patronage: "Honored as the parents of the Blessed Virgin Mary",
      summary: "The parents of the Blessed Virgin Mary, honored together on July 26.",
      prayer: "Saints Anne and Joachim, pray for us.",
      seoTitle: "Saints Anne and Joachim, Parents of Mary | Memorial: July 26",
      seoDescription: "Saints Anne and Joachim are the parents of the Blessed Virgin Mary. Their memorial is July 26.",
      bio: [
        "The Catholic Encyclopedia states that Anne is the traditional name of the mother of the Blessed Virgin Mary, and that Joachim was Mary's father. The Gospels do not name them. The Encyclopedia says that almost all the details of their lives come from apocryphal writings, and that those details cannot be accepted as beyond doubt on that authority alone.",
        "Tradition, grounded on very old testimonies, early honored Joachim and Anne as the parents of the Mother of God. The cult of Saint Anne can be traced in the East to the fourth century. In the Latin Church her feast spread widely from the late Middle Ages.",
        "On the U.S. liturgical calendar, Saints Joachim and Anne, parents of the Blessed Virgin Mary, are kept as a memorial on July 26."
      ],
    },
    es: {
      name: "Santos Joaquín y Ana",
      title: "Padres de la Bienaventurada Virgen María",
      feast: "26 de julio",
      patronage: "Honrados como padres de la Bienaventurada Virgen María",
      summary: "Los padres de la Bienaventurada Virgen María, honrados juntos el 26 de julio.",
      prayer: "Santos Joaquín y Ana, rueguen por nosotros.",
      seoTitle: "Santos Joaquín y Ana, padres de María | Memoria 26 de julio",
      seoDescription: "Los santos Joaquín y Ana son los padres de la Bienaventurada Virgen María. Su memoria es el 26 de julio.",
      bio: [
        "La Enciclopedia Católica afirma que Ana es el nombre tradicional de la madre de la Bienaventurada Virgen María, y que Joaquín fue el padre de María. Los Evangelios no los nombran. La Enciclopedia dice que casi todos los detalles de sus vidas vienen de escritos apócrifos, y que esos detalles no pueden aceptarse como seguros solo por esa autoridad.",
        "La tradición, apoyada en testimonios muy antiguos, honró pronto a Joaquín y Ana como padres de la Madre de Dios. El culto de Santa Ana puede seguirse en Oriente desde el siglo IV. En la Iglesia latina su fiesta se difundió ampliamente desde la Baja Edad Media.",
        "En el calendario litúrgico de Estados Unidos, los santos Joaquín y Ana, padres de la Bienaventurada Virgen María, se celebran como memoria el 26 de julio."
      ],
    },
  },
  {
    slug: "ignatius-of-loyola",
    slugEs: "san-ignacio-de-loyola",
    related: ["benedict", "francis-of-assisi", "john-bosco"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Ignatius Loyola", href: "https://www.newadvent.org/cathen/07639c.htm" }
    ],
    en: {
      name: "Saint Ignatius of Loyola",
      title: "Priest, founder of the Society of Jesus",
      feast: "July 31",
      patronage: "Founder of the Society of Jesus",
      summary: "A Spanish soldier who became a priest and founded the Society of Jesus.",
      prayer: "Saint Ignatius of Loyola, pray for us.",
      seoTitle: "Saint Ignatius of Loyola, Founder of the Jesuits | Memorial: July 31",
      seoDescription: "Saint Ignatius of Loyola founded the Society of Jesus. His memorial is July 31.",
      bio: [
        "The Catholic Encyclopedia records that Ignatius was born in 1491 at the castle of Loyola and died at Rome on July 31, 1556. He was baptized Inigo. In 1521, while defending Pamplona, he was wounded by a cannon ball. During convalescence he read lives of Christ and of the saints, and his conversion followed.",
        "He made a general confession at Montserrat, spent time at Manresa, and later studied at Alcala, Salamanca, and Paris. With companions he formed the Society of Jesus, approved by the Holy See. The Encyclopedia records that he was beatified by Paul V in 1609 and canonized by Gregory XV on March 12, 1622.",
        "His memorial is July 31."
      ],
    },
    es: {
      name: "San Ignacio de Loyola",
      title: "Sacerdote, fundador de la Compañía de Jesús",
      feast: "31 de julio",
      patronage: "Fundador de la Compañía de Jesús",
      summary: "Un soldado español que se hizo sacerdote y fundó la Compañía de Jesús.",
      prayer: "San Ignacio de Loyola, ruega por nosotros.",
      seoTitle: "San Ignacio de Loyola, fundador de los jesuitas | Memoria 31 de julio",
      seoDescription: "San Ignacio de Loyola fundó la Compañía de Jesús. Su memoria es el 31 de julio.",
      bio: [
        "La Enciclopedia Católica recoge que Ignacio nació en 1491 en el castillo de Loyola y murió en Roma el 31 de julio de 1556. Fue bautizado con el nombre de Iñigo. En 1521, al defender Pamplona, fue herido por una bala de cañón. Durante la convalecencia leyó vidas de Cristo y de los santos, y siguió su conversión.",
        "Hizo una confesión general en Montserrat, pasó un tiempo en Manresa y más tarde estudió en Alcalá, Salamanca y París. Con sus compañeros formó la Compañía de Jesús, aprobada por la Santa Sede. La Enciclopedia recoge que Pablo V lo beatificó en 1609 y Gregorio XV lo canonizó el 12 de marzo de 1622.",
        "Su memoria es el 31 de julio."
      ],
    },
  },
  {
    slug: "clare-of-assisi",
    slugEs: "santa-clara-de-asis",
    related: ["francis-of-assisi", "anthony-of-padua", "agnes"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Clare of Assisi", href: "https://www.newadvent.org/cathen/04004a.htm" }
    ],
    en: {
      name: "Saint Clare of Assisi",
      title: "Foundress of the Poor Clares",
      feast: "August 11",
      patronage: "The Poor Clares, and television",
      summary: "The first abbess of San Damiano, who followed Saint Francis in Gospel poverty.",
      quote: "Holy Father, I crave for absolution from my sins, but I desire not to be absolved from the obligation of following Jesus Christ.",
      prayer: "Saint Clare of Assisi, pray for us.",
      seoTitle: "Saint Clare of Assisi, Foundress of the Poor Clares | Memorial: August 11",
      seoDescription: "Saint Clare of Assisi founded the Poor Clares and died in 1253. Her memorial is August 11.",
      bio: [
        "The Catholic Encyclopedia records that Clare was born at Assisi on July 16, 1194 and died there on August 11, 1253. She was the eldest daughter of Favorino Scifi. At eighteen she heard Saint Francis preach and asked him to help her live after the manner of the holy Gospel.",
        "On Palm Sunday she left her father's house and went to the Porziuncola, where Francis received her. She and her companions were later established at San Damiano. She resisted every attempt to soften the poverty of the Poor Ladies. Gregory IX granted her the Privilege of Poverty in 1228.",
        "She died on August 11, 1253 and was canonized by Alexander IV on September 26, 1255. Her memorial is August 11."
      ],
    },
    es: {
      name: "Santa Clara de Asís",
      title: "Fundadora de las Clarisas",
      feast: "11 de agosto",
      patronage: "Las Clarisas y la televisión",
      summary: "La primera abadesa de San Damián, que siguió a San Francisco en la pobreza del Evangelio.",
      quote: "Santo Padre, pido la absolución de mis pecados, pero no deseo ser absuelta de la obligación de seguir a Jesucristo.",
      prayer: "Santa Clara de Asís, ruega por nosotros.",
      seoTitle: "Santa Clara de Asís, fundadora de las Clarisas | Memoria 11 de agosto",
      seoDescription: "Santa Clara de Asís fundó a las Clarisas y murió en 1253. Su memoria es el 11 de agosto.",
      bio: [
        "La Enciclopedia Católica recoge que Clara nació en Asís el 16 de julio de 1194 y murió allí el 11 de agosto de 1253. Fue la hija mayor de Favorino Scifi. A los dieciocho años oyó predicar a San Francisco y le pidió ayuda para vivir según el santo Evangelio.",
        "El Domingo de Ramos dejó la casa de su padre y fue a la Porciúncula, donde Francisco la recibió. Ella y sus compañeras se establecieron después en San Damián. Resistió todo intento de suavizar la pobreza de las Damas Pobres. Gregorio IX le concedió el Privilegio de la Pobreza en 1228.",
        "Murió el 11 de agosto de 1253 y fue canonizada por Alejandro IV el 26 de septiembre de 1255. Su memoria es el 11 de agosto."
      ],
    },
  },
  {
    slug: "monica",
    slugEs: "santa-monica",
    related: ["augustine", "rita-of-cascia", "joseph"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Monica", href: "https://www.newadvent.org/cathen/10482a.htm" }
    ],
    en: {
      name: "Saint Monica",
      title: "Mother of Saint Augustine",
      feast: "August 27",
      patronage: "Mothers, in popular devotion",
      summary: "The mother of Saint Augustine, who prayed for years for her son's return to the faith.",
      prayer: "Saint Monica, pray for us.",
      seoTitle: "Saint Monica, Mother of Saint Augustine | Memorial: August 27",
      seoDescription: "Saint Monica prayed for her son Augustine and died at Ostia in 387. Her memorial is August 27.",
      bio: [
        "The Catholic Encyclopedia records that Monica was born of Christian parents at Tagaste in 333 and died at Ostia in 387. She married Patricius, who was still a pagan, and their son Augustine was born in 354. The Encyclopedia says she wrestled with God for the soul of her son.",
        "A holy bishop consoled her with the words that the child of those tears would not perish. She followed Augustine to Milan, where she found Saint Ambrose. Augustine was baptized, and mother and son later set out for Africa. Monica died at Ostia.",
        "Her memorial is August 27, the day before the memorial of Saint Augustine."
      ],
    },
    es: {
      name: "Santa Mónica",
      title: "Madre de San Agustín",
      feast: "27 de agosto",
      patronage: "Las madres, en la devoción popular",
      summary: "La madre de San Agustín, que rezó durante años por el regreso de su hijo a la fe.",
      prayer: "Santa Mónica, ruega por nosotros.",
      seoTitle: "Santa Mónica, madre de San Agustín | Memoria 27 de agosto",
      seoDescription: "Santa Mónica rezó por su hijo Agustín y murió en Ostia en 387. Su memoria es el 27 de agosto.",
      bio: [
        "La Enciclopedia Católica recoge que Mónica nació de padres cristianos en Tagaste en 333 y murió en Ostia en 387. Se casó con Patricio, que aún era pagano, y su hijo Agustín nació en 354. La Enciclopedia dice que ella luchó con Dios por el alma de su hijo.",
        "Un santo obispo la consoló con las palabras de que el hijo de esas lágrimas no perecería. Siguió a Agustín hasta Milán, donde encontró a San Ambrosio. Agustín fue bautizado, y madre e hijo partieron después hacia África. Mónica murió en Ostia.",
        "Su memoria es el 27 de agosto, el día antes de la memoria de San Agustín."
      ],
    },
  },
  {
    slug: "augustine",
    slugEs: "san-agustin",
    related: ["monica", "thomas-aquinas", "rita-of-cascia"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Augustine of Hippo", href: "https://www.newadvent.org/cathen/02084a.htm" }
    ],
    en: {
      name: "Saint Augustine of Hippo",
      title: "Bishop, Doctor of the Church",
      feast: "August 28",
      patronage: "Theologians and converts, and Doctor of the Church",
      summary: "The bishop of Hippo, Doctor of the Church, whose Confessions tell the story of his return to God.",
      prayer: "Saint Augustine, Doctor of the Church, pray for us.",
      seoTitle: "Saint Augustine of Hippo, Doctor of the Church | Memorial: August 28",
      seoDescription: "Saint Augustine was bishop of Hippo and a Doctor of the Church. His memorial is August 28.",
      bio: [
        "The Catholic Encyclopedia records that Augustine was born at Tagaste on November 13, 354. His mother was Monica. He taught rhetoric, fell into Manichaeism, and later came to Milan, where he heard Saint Ambrose.",
        "He was baptized at Milan at Eastertide in 387. Monica died at Ostia that same year. In 391 he was ordained a priest at Hippo, and later he became bishop of that city. He preached, wrote, and defended the faith, including in the Confessions.",
        "He died at Hippo in 430. His memorial is August 28."
      ],
    },
    es: {
      name: "San Agustín de Hipona",
      title: "Obispo, Doctor de la Iglesia",
      feast: "28 de agosto",
      patronage: "Los teólogos y los conversos, y Doctor de la Iglesia",
      summary: "El obispo de Hipona, Doctor de la Iglesia, cuyas Confesiones cuentan su regreso a Dios.",
      prayer: "San Agustín, Doctor de la Iglesia, ruega por nosotros.",
      seoTitle: "San Agustín de Hipona, Doctor de la Iglesia | Memoria 28 de agosto",
      seoDescription: "San Agustín fue obispo de Hipona y Doctor de la Iglesia. Su memoria es el 28 de agosto.",
      bio: [
        "La Enciclopedia Católica recoge que Agustín nació en Tagaste el 13 de noviembre de 354. Su madre fue Mónica. Enseñó retórica, cayó en el maniqueísmo y más tarde llegó a Milán, donde oyó a San Ambrosio.",
        "Fue bautizado en Milán en la Pascua de 387. Mónica murió en Ostia ese mismo año. En 391 fue ordenado sacerdote en Hipona, y más tarde fue obispo de esa ciudad. Predicó, escribió y defendió la fe, también en las Confesiones.",
        "Murió en Hipona en 430. Su memoria es el 28 de agosto."
      ],
    },
  },
  {
    slug: "rose-of-lima",
    slugEs: "santa-rosa-de-lima",
    related: ["martin-de-porres", "catherine-of-siena", "juan-diego"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Rose of Lima", href: "https://www.newadvent.org/cathen/13192c.htm" }
    ],
    en: {
      name: "Saint Rose of Lima",
      title: "Virgin, first canonized saint of the Americas",
      feast: "August 23",
      patronage: "The Americas and the Philippines",
      summary: "A Dominican tertiary of Lima, the first person born in the Americas to be canonized.",
      prayer: "Saint Rose of Lima, pray for us.",
      seoTitle: "Saint Rose of Lima, First Saint of the Americas | Optional Memorial: August 23",
      seoDescription: "Saint Rose of Lima was the first canonized saint of the Americas. Her optional memorial is August 23.",
      bio: [
        "The Catholic Encyclopedia records that Rose was born at Lima on April 20, 1586 and died there in 1617. Franciscan Media gives her death as August 24, 1617. She took Catherine of Siena as a model and later received the habit of Saint Dominic as a tertiary.",
        "When her parents fell into need, she worked to help the household. In her last years she cared for homeless children, the elderly, and the sick. The Encyclopedia records severe penances; those practices belong to her life and are not a rule for everyone.",
        "She was beatified by Clement IX in 1667 and canonized by Clement X in 1671, the first person of the Americas to be canonized. Her optional memorial is August 23."
      ],
    },
    es: {
      name: "Santa Rosa de Lima",
      title: "Virgen, primera santa canonizada de América",
      feast: "23 de agosto",
      patronage: "Las Américas y Filipinas",
      summary: "Terciaria dominica de Lima, la primera persona nacida en América en ser canonizada.",
      prayer: "Santa Rosa de Lima, ruega por nosotros.",
      seoTitle: "Santa Rosa de Lima, primera santa de América | Memoria libre 23 de agosto",
      seoDescription: "Santa Rosa de Lima fue la primera santa canonizada de América. Su memoria libre es el 23 de agosto.",
      bio: [
        "La Enciclopedia Católica recoge que Rosa nació en Lima el 20 de abril de 1586 y murió allí en 1617. Franciscan Media da su muerte el 24 de agosto de 1617. Tomó como modelo a Catalina de Siena y más tarde recibió el hábito de Santo Domingo como terciaria.",
        "Cuando sus padres pasaron necesidad, trabajó para ayudar a la casa. En sus últimos años cuidó a niños sin hogar, a ancianos y a enfermos. La Enciclopedia recoge penitencias severas; esas prácticas pertenecen a su vida y no son regla para todos.",
        "Fue beatificada por Clemente IX en 1667 y canonizada por Clemente X en 1671, la primera persona de América en ser canonizada. Su memoria libre es el 23 de agosto."
      ],
    },
  },
  {
    slug: "teresa-of-calcutta",
    slugEs: "santa-teresa-de-calcuta",
    aliases: ["Mother Teresa", "Madre Teresa", "Mother Teresa of Calcutta", "Madre Teresa de Calcuta"],
    related: ["vincent-de-paul", "damien-of-molokai", "martin-de-porres"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Mother Teresa of Calcutta", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20031019_madre-teresa_en.html" }
    ],
    en: {
      name: "Saint Teresa of Calcutta",
      title: "Foundress of the Missionaries of Charity",
      feast: "September 5",
      patronage: "Her service to the poorest of the poor",
      summary: "The foundress of the Missionaries of Charity, who served the poorest of the poor in Calcutta.",
      quote: "By blood, I am Albanian. By citizenship, an Indian. By faith, I am a Catholic nun.",
      prayer: "Saint Teresa of Calcutta, pray for us.",
      seoTitle: "Saint Teresa of Calcutta | Optional Memorial: September 5",
      seoDescription: "Saint Teresa of Calcutta founded the Missionaries of Charity. Her optional memorial is September 5.",
      bio: [
        "The Holy See's biography records that she was born on August 26, 1910 in Skopje and baptized Gonxha Agnes. In 1928 she joined the Sisters of Loreto and received the name Teresa. She arrived in Calcutta on January 6, 1929 and taught at Saint Mary's School.",
        "On September 10, 1946 she received what she called a call within a call, to serve the poorest of the poor. On October 7, 1950 the Missionaries of Charity were established in the Archdiocese of Calcutta. She died on September 5, 1997.",
        "Pope John Paul II beatified her on October 19, 2003. Pope Francis canonized her on September 4, 2016. Her optional memorial is September 5."
      ],
    },
    es: {
      name: "Santa Teresa de Calcuta",
      title: "Fundadora de las Misioneras de la Caridad",
      feast: "5 de septiembre",
      patronage: "Su servicio a los más pobres de los pobres",
      summary: "La fundadora de las Misioneras de la Caridad, que sirvió a los más pobres en Calcuta.",
      quote: "Por sangre, soy albanesa. Por ciudadanía, india. Por fe, soy una religiosa católica.",
      prayer: "Santa Teresa de Calcuta, ruega por nosotros.",
      seoTitle: "Santa Teresa de Calcuta | Memoria libre 5 de septiembre",
      seoDescription: "Santa Teresa de Calcuta fundó a las Misioneras de la Caridad. Su memoria libre es el 5 de septiembre.",
      bio: [
        "La biografía de la Santa Sede recoge que nació el 26 de agosto de 1910 en Skopje y fue bautizada con el nombre de Gonxha Agnes. En 1928 entró en las Hermanas de Loreto y recibió el nombre de Teresa. Llegó a Calcuta el 6 de enero de 1929 y enseñó en la escuela de Santa María.",
        "El 10 de septiembre de 1946 recibió lo que llamó una llamada dentro de la llamada, para servir a los más pobres de los pobres. El 7 de octubre de 1950 se establecieron las Misioneras de la Caridad en la arquidiócesis de Calcuta. Murió el 5 de septiembre de 1997.",
        "El papa Juan Pablo II la beatificó el 19 de octubre de 2003. El papa Francisco la canonizó el 4 de septiembre de 2016. Su memoria libre es el 5 de septiembre."
      ],
    },
  },
  {
    slug: "martin-de-porres",
    slugEs: "san-martin-de-porres",
    related: ["rose-of-lima", "catherine-of-siena", "juan-diego"],
    videos: [],
    sources: [
      { name: "Franciscan Media, Saint Martin de Porres", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-martin-de-porres/" }
    ],
    en: {
      name: "Saint Martin de Porres",
      title: "Dominican brother, servant of the poor",
      feast: "November 3",
      patronage: "Race relations",
      summary: "A Dominican brother of Lima who served the sick and the poor, and was canonized in 1962.",
      prayer: "Saint Martin de Porres, pray for us.",
      seoTitle: "Saint Martin de Porres, Servant of the Poor | Optional Memorial: November 3",
      seoDescription: "Saint Martin de Porres was a Dominican brother of Lima. His optional memorial is November 3.",
      bio: [
        "Franciscan Media records that Martin de Porres was born in Lima on December 9, 1579 and died on November 3, 1639. He was the son of a Spanish father and a mother of African descent. At twelve he was apprenticed to a barber-surgeon. He later entered the Dominicans and, after years of humble service, made religious profession.",
        "He spent his days nursing the sick and caring for the poor, and he treated people without regard to color or status. Franciscan Media notes that he was a friend of Saint Rose of Lima. Pope John XXIII, in the canonization homily of May 6, 1962, praised his love of God and neighbor and recalled that Pius XII had named him patron of the social institutions of Peru.",
        "His optional memorial is November 3."
      ],
    },
    es: {
      name: "San Martín de Porres",
      title: "Hermano dominico, servidor de los pobres",
      feast: "3 de noviembre",
      patronage: "Las relaciones raciales",
      summary: "Hermano dominico de Lima que sirvió a los enfermos y a los pobres, y fue canonizado en 1962.",
      prayer: "San Martín de Porres, ruega por nosotros.",
      seoTitle: "San Martín de Porres, servidor de los pobres | Memoria libre 3 de noviembre",
      seoDescription: "San Martín de Porres fue un hermano dominico de Lima. Su memoria libre es el 3 de noviembre.",
      bio: [
        "Franciscan Media recoge que Martín de Porres nació en Lima el 9 de diciembre de 1579 y murió el 3 de noviembre de 1639. Fue hijo de un padre español y de una madre de ascendencia africana. A los doce años fue aprendiz de barbero cirujano. Más tarde entró con los dominicos y, después de años de servicio humilde, hizo la profesión religiosa.",
        "Pasaba los días cuidando a los enfermos y a los pobres, y trataba a las personas sin mirar el color ni la condición. Franciscan Media señala que fue amigo de Santa Rosa de Lima. El papa Juan XXIII, en la homilía de canonización del 6 de mayo de 1962, alabó su amor a Dios y al prójimo y recordó que Pío XII lo había nombrado patrono de las instituciones sociales del Perú.",
        "Su memoria libre es el 3 de noviembre."
      ],
    },
  },
  {
    slug: "tarcisius",
    slugEs: "san-tarsicio",
    related: ["agnes", "lucy", "peter-and-paul"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Tarsicius", href: "https://www.newadvent.org/cathen/14461a.htm" }
    ],
    en: {
      name: "Saint Tarcisius",
      title: "Martyr of the Eucharist",
      feast: "August 15",
      patronage: "Altar servers",
      summary: "A Roman martyr who, according to Pope Damasus, died rather than surrender the Blessed Sacrament.",
      prayer: "Saint Tarcisius, martyr of the Eucharist, pray for us.",
      seoTitle: "Saint Tarcisius, Martyr of the Eucharist | August 15",
      seoDescription: "Saint Tarcisius was a Roman martyr of the Eucharist. The Catholic Encyclopedia gives his feast as August 15.",
      bio: [
        "The Catholic Encyclopedia says that the only positive information about this Roman martyr is the poem of Pope Damasus. Damasus compares Tarcisius to Saint Stephen: while carrying the Blessed Sacrament, he was attacked and died rather than surrender the Sacred Body.",
        "The Encyclopedia says this tradition is historical, but that nothing definite is known of his person. He may have been a deacon. A later legend calls him an acolyte. His death fell in a persecution between the middle of the third century and the beginning of the fourth. He was buried in the Catacomb of Saint Callistus.",
        "The Encyclopedia gives his feast as August 15. On the U.S. calendar that day is the Solemnity of the Assumption, and Saint Tarcisius is not listed."
      ],
    },
    es: {
      name: "San Tarsicio",
      title: "Mártir de la Eucaristía",
      feast: "15 de agosto",
      patronage: "Los monaguillos",
      summary: "Mártir romano que, según el papa Dámaso, murió antes que entregar el Santísimo Sacramento.",
      prayer: "San Tarsicio, mártir de la Eucaristía, ruega por nosotros.",
      seoTitle: "San Tarsicio, mártir de la Eucaristía | 15 de agosto",
      seoDescription: "San Tarsicio fue un mártir romano de la Eucaristía. La Enciclopedia Católica da su fiesta el 15 de agosto.",
      bio: [
        "La Enciclopedia Católica dice que la única información positiva sobre este mártir romano es el poema del papa Dámaso. Dámaso compara a Tarsicio con San Esteban: mientras llevaba el Santísimo Sacramento, fue atacado y murió antes que entregar el Cuerpo sagrado.",
        "La Enciclopedia dice que esa tradición es histórica, pero que no se sabe nada seguro de su persona. Pudo haber sido diácono. Una leyenda posterior lo llama acólito. Su muerte ocurrió en una persecución entre mediados del siglo III y comienzos del IV. Fue sepultado en la catacumba de San Calixto.",
        "La Enciclopedia da su fiesta el 15 de agosto. En el calendario de Estados Unidos ese día es la solemnidad de la Asunción, y San Tarsicio no aparece."
      ],
    },
  },
  {
    slug: "juan-diego",
    slugEs: "san-juan-diego",
    aliases: ["Juan Diego", "Guadalupe"],
    related: ["our-lady-of-guadalupe", "rose-of-lima", "martin-de-porres"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Saint Juan Diego", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020731_juan-diego_en.html" }
    ],
    en: {
      name: "Saint Juan Diego",
      title: "Messenger of Our Lady of Guadalupe",
      feast: "December 9",
      patronage: "Indigenous peoples, and messenger of Guadalupe",
      summary: "The indigenous convert to whom Our Lady appeared at Tepeyac in 1531.",
      prayer: "Saint Juan Diego, pray for us.",
      seoTitle: "Saint Juan Diego, Messenger of Guadalupe | Optional Memorial: December 9",
      seoDescription: "Saint Juan Diego received the apparitions of Our Lady of Guadalupe in 1531. His optional memorial is December 9.",
      bio: [
        "The Holy See's biography records that Juan Diego was born in 1474 at Cuauhtitlan, with the name Cuauhtlatoatzin. At fifty he was baptized by a Franciscan priest. On December 9, 1531, on his way to Mass, the Blessed Mother appeared to him on Tepeyac Hill and asked that a shrine be built there.",
        "The bishop did not at first believe him. On December 12 Juan Diego found roses blooming in winter. When he opened his mantle before the bishop, the image of the Virgin remained on the tilma. He then lived near the chapel and cared for the first pilgrims.",
        "He died in 1548. John Paul II beatified him in 1990 and canonized him on July 31, 2002. His optional memorial is December 9."
      ],
    },
    es: {
      name: "San Juan Diego",
      title: "Mensajero de Nuestra Señora de Guadalupe",
      feast: "9 de diciembre",
      patronage: "Los pueblos indígenas, y mensajero de Guadalupe",
      summary: "El indígena convertido a quien Nuestra Señora se apareció en el Tepeyac en 1531.",
      prayer: "San Juan Diego, ruega por nosotros.",
      seoTitle: "San Juan Diego, mensajero de Guadalupe | Memoria libre 9 de diciembre",
      seoDescription: "San Juan Diego recibió las apariciones de Nuestra Señora de Guadalupe en 1531. Su memoria libre es el 9 de diciembre.",
      bio: [
        "La biografía de la Santa Sede recoge que Juan Diego nació en 1474 en Cuautitlán, con el nombre de Cuauhtlatoatzin. A los cincuenta años fue bautizado por un sacerdote franciscano. El 9 de diciembre de 1531, camino de Misa, la Madre de Dios se le apareció en el cerro del Tepeyac y pidió que allí se construyera un santuario.",
        "El obispo al principio no le creyó. El 12 de diciembre Juan Diego halló rosas florecidas en invierno. Cuando abrió su manto ante el obispo, la imagen de la Virgen quedó en la tilma. Después vivió cerca de la capilla y atendió a los primeros peregrinos.",
        "Murió en 1548. Juan Pablo II lo beatificó en 1990 y lo canonizó el 31 de julio de 2002. Su memoria libre es el 9 de diciembre."
      ],
    },
  },
  {
    slug: "nicholas",
    slugEs: "san-nicolas",
    related: ["patrick", "joseph", "martin-de-porres"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Nicholas of Myra", href: "https://www.newadvent.org/cathen/11063b.htm" }
    ],
    en: {
      name: "Saint Nicholas",
      title: "Bishop of Myra",
      feast: "December 6",
      patronage: "Children, sailors, and travelers",
      summary: "The bishop of Myra, honored East and West, about whom little certain history remains.",
      prayer: "Saint Nicholas, pray for us.",
      seoTitle: "Saint Nicholas, Bishop of Myra | Optional Memorial: December 6",
      seoDescription: "Saint Nicholas was bishop of Myra. His optional memorial is December 6.",
      bio: [
        "The Catholic Encyclopedia says that Saint Nicholas was bishop of Myra in Lycia and died on December 6, in 345 or 352. It adds that scarcely anything is historically certain about him except that he was bishop of Myra in the fourth century.",
        "Later legend says he was born at Patara, became bishop, suffered in the persecution of Diocletian, and was present at Nicaea. The Encyclopedia says there is reason to doubt his presence at Nicaea, since his name is not in the old lists. In 1087 Italian merchants took his body from Myra to Bari.",
        "He is patron of children, sailors, and travelers. Stories of secret gifts are tradition. In the United States his day is an optional memorial on December 6."
      ],
    },
    es: {
      name: "San Nicolás",
      title: "Obispo de Mira",
      feast: "6 de diciembre",
      patronage: "Los niños, los marineros y los viajeros",
      summary: "El obispo de Mira, honrado en Oriente y Occidente, de quien queda poca historia segura.",
      prayer: "San Nicolás, ruega por nosotros.",
      seoTitle: "San Nicolás, obispo de Mira | Memoria libre 6 de diciembre",
      seoDescription: "San Nicolás fue obispo de Mira. Su memoria libre es el 6 de diciembre.",
      bio: [
        "La Enciclopedia Católica dice que San Nicolás fue obispo de Mira, en Licia, y murió el 6 de diciembre, en 345 o 352. Añade que apenas hay algo históricamente seguro sobre él, salvo que fue obispo de Mira en el siglo IV.",
        "La leyenda posterior dice que nació en Patara, fue obispo, padeció en la persecución de Diocleciano y estuvo en Nicea. La Enciclopedia dice que hay razón para dudar de su presencia en Nicea, porque su nombre no está en las listas antiguas. En 1087 unos mercaderes italianos llevaron su cuerpo de Mira a Bari.",
        "Es patrono de niños, marineros y viajeros. Los relatos de regalos secretos son tradición. En Estados Unidos su día es memoria libre el 6 de diciembre."
      ],
    },
  },
  {
    slug: "lucy",
    slugEs: "santa-lucia",
    related: ["agnes", "sebastian", "tarcisius"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Lucy", href: "https://www.newadvent.org/cathen/09414a.htm" }
    ],
    en: {
      name: "Saint Lucy",
      title: "Virgin and martyr of Syracuse",
      feast: "December 13",
      patronage: "Those with afflictions of the eyes, in popular devotion",
      summary: "A virgin martyr of Syracuse, named in the Roman Canon, remembered on December 13.",
      prayer: "Saint Lucy, virgin and martyr, pray for us.",
      seoTitle: "Saint Lucy, Virgin and Martyr | Memorial: December 13",
      seoDescription: "Saint Lucy was a virgin martyr of Syracuse. Her memorial is December 13.",
      bio: [
        "The Catholic Encyclopedia records that Lucy was a virgin and martyr of Syracuse, whose feast is kept on December 13. She is one of the few women named in the Canon of Saint Gregory. Her name also appears in the ancient Roman Martyrology.",
        "The traditional story says she was born of noble parents, consecrated her virginity, and was denounced during the persecution of Diocletian. The Encyclopedia says this beautiful story cannot be accepted without criticism, and that the details may repeat other martyr acts. The place and time of her death, it says, can hardly be questioned.",
        "Later devotion links her with light and with the eyes. Those images are tradition. Her memorial is December 13."
      ],
    },
    es: {
      name: "Santa Lucía",
      title: "Virgen y mártir de Siracusa",
      feast: "13 de diciembre",
      patronage: "Quienes padecen de la vista, en la devoción popular",
      summary: "Virgen y mártir de Siracusa, nombrada en el Canon romano, recordada el 13 de diciembre.",
      prayer: "Santa Lucía, virgen y mártir, ruega por nosotros.",
      seoTitle: "Santa Lucía, virgen y mártir | Memoria 13 de diciembre",
      seoDescription: "Santa Lucía fue virgen y mártir de Siracusa. Su memoria es el 13 de diciembre.",
      bio: [
        "La Enciclopedia Católica recoge que Lucía fue virgen y mártir de Siracusa, cuya fiesta se guarda el 13 de diciembre. Es una de las pocas mujeres nombradas en el Canon de San Gregorio. Su nombre aparece también en el antiguo Martirologio romano.",
        "El relato tradicional dice que nació de padres nobles, consagró su virginidad y fue denunciada durante la persecución de Diocleciano. La Enciclopedia dice que este hermoso relato no puede aceptarse sin crítica, y que los detalles pueden repetir otras actas de mártires. El lugar y el tiempo de su muerte, dice, difícilmente pueden ponerse en duda.",
        "La devoción posterior la une a la luz y a los ojos. Esas imágenes son tradición. Su memoria es el 13 de diciembre."
      ],
    },
  },
  {
    slug: "peter-and-paul",
    slugEs: "san-pedro-y-san-pablo",
    related: ["jude-thaddeus", "mary-mother-of-god", "joseph"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Peter", href: "https://www.newadvent.org/cathen/11744a.htm" },
      { name: "Catholic Encyclopedia, St. Paul", href: "https://www.newadvent.org/cathen/11567b.htm" }
    ],
    en: {
      name: "Saints Peter and Paul",
      title: "Apostles and martyrs of Rome",
      feast: "June 29",
      patronage: "Rome",
      summary: "The two Apostles who preached in Rome and died there as martyrs.",
      prayer: "Saints Peter and Paul, pray for us.",
      seoTitle: "Saints Peter and Paul, Apostles | Solemnity: June 29",
      seoDescription: "Saints Peter and Paul were Apostles who died as martyrs in Rome. Their solemnity is June 29.",
      bio: [
        "The Catholic Encyclopedia records that Peter's original name was Simon, that he was a fisherman of Bethsaida, and that Christ made him the leader of the Apostles. It calls his residence and death in Rome historical facts, established by early witnesses, including Clement of Rome.",
        "The Encyclopedia records that Paul was born at Tarsus, persecuted the Church, and was converted on the road to Damascus. He preached to the Gentiles, wrote letters that are part of Scripture, and was brought to Rome. Early tradition places the martyrdom of both Apostles in Rome.",
        "The Church keeps the Solemnity of Saints Peter and Paul on June 29."
      ],
    },
    es: {
      name: "San Pedro y San Pablo",
      title: "Apóstoles y mártires de Roma",
      feast: "29 de junio",
      patronage: "Roma",
      summary: "Los dos Apóstoles que predicaron en Roma y allí murieron mártires.",
      prayer: "San Pedro y San Pablo, rueguen por nosotros.",
      seoTitle: "San Pedro y San Pablo, apóstoles | Solemnidad 29 de junio",
      seoDescription: "San Pedro y San Pablo fueron Apóstoles que murieron mártires en Roma. Su solemnidad es el 29 de junio.",
      bio: [
        "La Enciclopedia Católica recoge que el nombre original de Pedro era Simón, que fue pescador de Betsaida, y que Cristo lo hizo cabeza de los Apóstoles. Llama hechos históricos su estancia y su muerte en Roma, establecidos por testigos antiguos, entre ellos Clemente de Roma.",
        "La Enciclopedia recoge que Pablo nació en Tarso, persiguió a la Iglesia y se convirtió camino de Damasco. Predicó a los gentiles, escribió cartas que forman parte de la Escritura y fue llevado a Roma. La tradición antigua sitúa en Roma el martirio de ambos Apóstoles.",
        "La Iglesia celebra la solemnidad de San Pedro y San Pablo el 29 de junio."
      ],
    },
  },
  {
    slug: "kateri",
    slugEs: "santa-kateri-tekakwitha",
    related: ["juan-diego", "rose-of-lima", "martin-de-porres"],
    videos: [],
    sources: [
      { name: "Francis, audience on Saint Kateri Tekakwitha", href: "https://www.vatican.va/content/francesco/en/audiences/2023/documents/20230830-udienza-generale.html" }
    ],
    en: {
      name: "Saint Kateri Tekakwitha",
      title: "Virgin, first Native American saint",
      feast: "July 14",
      patronage: "Indigenous peoples of North America",
      summary: "A Mohawk woman who was baptized, lived a life of prayer, and died in 1680.",
      quote: "Jesus, I love you.",
      prayer: "Saint Kateri Tekakwitha, pray for us.",
      seoTitle: "Saint Kateri Tekakwitha | Memorial: July 14",
      seoDescription: "Saint Kateri Tekakwitha was the first Native American saint. Her memorial in the United States is July 14.",
      bio: [
        "Pope Francis, in a general audience of August 30, 2023, said that Kateri Tekakwitha was born around 1656 in a village in upstate New York, the daughter of a Mohawk chief and a Christian Algonquin mother. At four she lost her parents and brother in a smallpox epidemic and was left with scars and weak sight. She was baptized on Easter Sunday 1676.",
        "After baptism she took refuge at the Jesuit mission near Montreal. She attended Mass, prayed before the Blessed Sacrament, prayed the Rosary, taught children to pray, and cared for the sick and elderly. On March 25, 1679 she made a vow of perpetual virginity. Franciscan Media gives her death as April 17, 1680.",
        "Benedict XVI canonized her on October 21, 2012. Francis recalled her last words: Jesus, I love you. In the United States her memorial is July 14."
      ],
    },
    es: {
      name: "Santa Kateri Tekakwitha",
      title: "Virgen, primera santa indígena de América del Norte",
      feast: "14 de julio",
      patronage: "Los pueblos indígenas de América del Norte",
      summary: "Una mujer mohawk que fue bautizada, vivió una vida de oración y murió en 1680.",
      quote: "Jesús, te amo.",
      prayer: "Santa Kateri Tekakwitha, ruega por nosotros.",
      seoTitle: "Santa Kateri Tekakwitha | Memoria 14 de julio",
      seoDescription: "Santa Kateri Tekakwitha fue la primera santa indígena de América del Norte. Su memoria en Estados Unidos es el 14 de julio.",
      bio: [
        "El papa Francisco, en una audiencia general del 30 de agosto de 2023, dijo que Kateri Tekakwitha nació hacia 1656 en una aldea del norte del estado de Nueva York, hija de un jefe mohawk y de una madre algonquina cristiana. A los cuatro años perdió a sus padres y a su hermano en una epidemia de viruela, y quedó con cicatrices y vista débil. Fue bautizada el domingo de Pascua de 1676.",
        "Después del bautismo se refugió en la misión jesuita cerca de Montreal. Asistía a Misa, rezaba ante el Santísimo Sacramento, rezaba el Rosario, enseñaba a los niños a rezar y cuidaba a enfermos y ancianos. El 25 de marzo de 1679 hizo voto de virginidad perpetua. Franciscan Media da su muerte el 17 de abril de 1680.",
        "Benedicto XVI la canonizó el 21 de octubre de 2012. Francisco recordó sus últimas palabras: Jesús, te amo. En Estados Unidos su memoria es el 14 de julio."
      ],
    },
  },
  {
    slug: "elizabeth-ann-seton",
    slugEs: "santa-isabel-ana-seton",
    aliases: ["Mother Seton", "Elizabeth Seton", "Isabel Seton", "Santa Isabel Ana Seton", "Seton", "Elizabeth Ann Bayley"],
    related: ["mary-mother-of-god", "joseph", "francis-xavier"],
    videos: [],
    sources: [
      { name: "National Shrine of Saint Elizabeth Ann Seton", href: "https://www.setonshrine.org/elizabeth-ann-seton/" },
      { name: "Franciscan Media, Saint Elizabeth Ann Seton", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-elizabeth-ann-seton/" },
      { name: "Catholic Encyclopedia, St. Elizabeth Ann Seton", href: "https://www.newadvent.org/cathen/13739a.htm" },
      { name: "USCCB, Liturgical Calendar 2026", href: "https://www.usccb.org/resources/2026cal.pdf" },
    ],
    en: {
      name: "Saint Elizabeth Ann Seton",
      title: "Wife, mother, and foundress",
      feast: "January 4",
      patronage: "Catholic schools, widows, and those who have lost a parent",
      summary: "A wife, mother, convert, and foundress of the Sisters of Charity, the first native-born citizen of the United States to be canonized.",
      bio: [
        "Elizabeth Ann Bayley was born in New York City on August 28, 1774. She married William Magee Seton and became the mother of five children. After her husband died in Italy in 1803, she was received into the Catholic Church in 1805.",
        "Drawn especially to the Eucharist, she entered the Church despite the personal cost of conversion. In 1809 she and her companions settled in Emmitsburg, Maryland, and established the Sisters of Charity of St. Joseph's. She opened schools and served poor children.",
        "She died in Emmitsburg on January 4, 1821. She was canonized in 1975, the first native-born citizen of the United States to be declared a saint. In the United States her memorial is January 4."
      ],
      prayer: "Saint Elizabeth Ann Seton, pray for us.",
      seoTitle: "Saint Elizabeth Ann Seton | Memorial: January 4",
      seoDescription: "Saint Elizabeth Ann Seton was a wife, mother, convert, and foundress of the Sisters of Charity. Her memorial in the United States is January 4.",
    },
    es: {
      name: "Santa Isabel Ana Seton",
      title: "Esposa, madre y fundadora",
      feast: "4 de enero",
      patronage: "Las escuelas católicas, las viudas y quienes han perdido a un padre o una madre",
      summary: "Esposa, madre, conversa y fundadora de las Hermanas de la Caridad, la primera ciudadana nacida en Estados Unidos en ser canonizada.",
      bio: [
        "Isabel Ana Bayley nació en Nueva York el 28 de agosto de 1774. Se casó con William Magee Seton y fue madre de cinco hijos. Después de que su esposo muriera en Italia en 1803, fue recibida en la Iglesia católica en 1805.",
        "Atraída especialmente por la Eucaristía, entró en la Iglesia a pesar del costo personal de la conversión. En 1809 ella y sus compañeras se establecieron en Emmitsburg, Maryland, y fundaron las Hermanas de la Caridad de San José. Abrió escuelas y sirvió a niños pobres.",
        "Murió en Emmitsburg el 4 de enero de 1821. Fue canonizada en 1975, la primera ciudadana nacida en Estados Unidos en ser declarada santa. En Estados Unidos su memoria es el 4 de enero."
      ],
      prayer: "Santa Isabel Ana Seton, ruega por nosotros.",
      seoTitle: "Santa Isabel Ana Seton | Memoria: 4 de enero",
      seoDescription: "Santa Isabel Ana Seton fue esposa, madre, conversa y fundadora de las Hermanas de la Caridad. Su memoria en Estados Unidos es el 4 de enero.",
    },
  },
  {
    slug: "our-lady-of-lourdes",
    slugEs: "nuestra-senora-de-lourdes",
    aliases: ["Lourdes", "Our Lady of Lourdes", "Virgen de Lourdes", "Nuestra Senora de Lourdes", "Nuestra Señora de Lourdes", "Bernadette", "Massabielle"],
    related: ["bernadette-soubirous", "mary-mother-of-god", "our-lady-of-fatima"],
    videos: [],
    sources: [
      { name: "Sanctuary of Our Lady of Lourdes, The Decree", href: "https://www.lourdes-france.org/en/the-decree/" },
      { name: "Franciscan Media, Our Lady of Lourdes", href: "https://www.franciscanmedia.org/saint-of-the-day/our-lady-of-lourdes/" },
      { name: "Catholic Encyclopedia, Lourdes", href: "https://www.newadvent.org/cathen/09389b.htm" },
      { name: "Catechism of the Catholic Church, 67", href: "https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_1/iii_christ_jesus_mediator_and_fullness_of_all_revelation.index.html" },
    ],
    en: {
      name: "Our Lady of Lourdes",
      title: "Mother of God, honored at Lourdes",
      feast: "February 11",
      patronage: "The sick, and those who seek healing of body and soul",
      summary: "The Blessed Virgin Mary, who appeared to Bernadette Soubirous at Lourdes in 1858 and named herself the Immaculate Conception.",
      bio: [
        "On February 11, 1858, the Blessed Virgin Mary appeared to Bernadette Soubirous at the grotto of Massabielle near Lourdes. There were eighteen apparitions, from February 11 to July 16. On March 25 the Lady said, \"I am the Immaculate Conception.\"",
        "On January 18, 1862, Bishop Bertrand-Sévère Laurence of Tarbes judged that the Immaculate Mary, Mother of God, had truly appeared to Bernadette, and he permitted public devotion to Our Lady of Lourdes in the diocese. The feast became worldwide in 1907.",
        "The Lourdes apparitions are a private revelation. They do not add to the deposit of faith. Catholics honor Mary as Mother of God and ask her prayers. They do not adore her. Her intercession always points to Christ. Her optional memorial is February 11."
      ],
      quote: "I am the Immaculate Conception.",
      prayer: "Our Lady of Lourdes, pray for us.",
      seoTitle: "Our Lady of Lourdes | Optional Memorial: February 11",
      seoDescription: "Our Lady of Lourdes appeared to Bernadette Soubirous in 1858. Bishop Laurence approved the apparitions in 1862. Optional memorial February 11.",
    },
    es: {
      name: "Nuestra Señora de Lourdes",
      title: "Madre de Dios, venerada en Lourdes",
      feast: "11 de febrero",
      patronage: "Los enfermos y quienes buscan la sanación del cuerpo y del alma",
      summary: "La Bienaventurada Virgen María, que se apareció a Bernardita Soubirous en Lourdes en 1858 y se nombró la Inmaculada Concepción.",
      bio: [
        "El 11 de febrero de 1858, la Bienaventurada Virgen María se apareció a Bernardita Soubirous en la gruta de Massabielle, cerca de Lourdes. Hubo dieciocho apariciones, del 11 de febrero al 16 de julio. El 25 de marzo la Señora dijo: \"Yo soy la Inmaculada Concepción.\"",
        "El 18 de enero de 1862, el obispo Bertrand-Sévère Laurence, de Tarbes, juzgó que María Inmaculada, Madre de Dios, se había aparecido verdaderamente a Bernardita, y autorizó la devoción pública a Nuestra Señora de Lourdes en la diócesis. La fiesta se extendió a toda la Iglesia en 1907.",
        "Las apariciones de Lourdes son una revelación privada. No añaden nada al depósito de la fe. Los católicos honran a María como Madre de Dios y piden su intercesión. No la adoran. Su intercesión señala siempre a Cristo. Su memoria libre es el 11 de febrero."
      ],
      quote: "Yo soy la Inmaculada Concepción.",
      prayer: "Nuestra Señora de Lourdes, ruega por nosotros.",
      seoTitle: "Nuestra Señora de Lourdes | Memoria libre: 11 de febrero",
      seoDescription: "Nuestra Señora de Lourdes se apareció a Bernardita Soubirous en 1858. El obispo Laurence aprobó las apariciones en 1862. Memoria libre el 11 de febrero.",
    },
  },
  {
    slug: "dominic-savio",
    slugEs: "santo-domingo-savio",
    aliases: ["Dominic Savio", "Domingo Savio", "Santo Domingo Savio", "Savio"],
    related: ["john-bosco", "mary-mother-of-god", "tarcisius"],
    videos: [],
    sources: [
      { name: "Salesians of Don Bosco, Saint Dominic Savio", href: "https://www.sdb.org/en/Salesian_Holiness/Saints/Dominic_Savio" },
      { name: "Franciscan Media, Saint Dominic Savio", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-dominic-savio/" },
      { name: "USCCB, Liturgical Calendar 2026", href: "https://www.usccb.org/resources/2026cal.pdf" },
    ],
    en: {
      name: "Saint Dominic Savio",
      title: "Pupil of Saint John Bosco",
      feast: "March 9",
      patronage: "Choirboys, and young people seeking holiness",
      summary: "A pupil of Saint John Bosco who died in 1857 and was canonized in 1954.",
      bio: [
        "Dominic Savio was born on April 2, 1842, into a peasant family at Riva, in Italy. At the age of twelve he joined Saint John Bosco as a student at the Oratory in Turin. He wanted to become a priest and to help with the boys.",
        "He founded a group called the Company of the Immaculate Conception, which helped Don Bosco with the boys and with manual work. His health was frail. He died on March 9, 1857, after receiving the last sacraments. Saint John Bosco wrote the account of his life.",
        "He was canonized in 1954. He is not listed on the 2026 U.S. liturgical calendar. The Church remembers him on March 9, the day of his death."
      ],
      quote: "I can't do big things. But I want all I do, even the smallest thing, to be for the greater glory of God.",
      prayer: "Saint Dominic Savio, pray for us.",
      seoTitle: "Saint Dominic Savio | March 9",
      seoDescription: "Saint Dominic Savio was a pupil of Saint John Bosco. He died on March 9, 1857. He is not listed on the 2026 U.S. liturgical calendar.",
    },
    es: {
      name: "Santo Domingo Savio",
      title: "Alumno de San Juan Bosco",
      feast: "9 de marzo",
      patronage: "Los niños cantores y los jóvenes que buscan la santidad",
      summary: "Un alumno de San Juan Bosco que murió en 1857 y fue canonizado en 1954.",
      bio: [
        "Domingo Savio nació el 2 de abril de 1842, en una familia campesina de Riva, en Italia. A los doce años se unió a San Juan Bosco como alumno del Oratorio de Turín. Quería ser sacerdote y ayudar a los muchachos.",
        "Fundó un grupo llamado la Compañía de la Inmaculada Concepción, que ayudaba a Don Bosco con los muchachos y con el trabajo manual. Su salud era frágil. Murió el 9 de marzo de 1857, después de recibir los últimos sacramentos. San Juan Bosco escribió el relato de su vida.",
        "Fue canonizado en 1954. No aparece en el calendario litúrgico de Estados Unidos de 2026. La Iglesia lo recuerda el 9 de marzo, día de su muerte."
      ],
      quote: "No puedo hacer cosas grandes. Pero quiero que todo lo que haga, incluso lo más pequeño, sea para la mayor gloria de Dios.",
      prayer: "Santo Domingo Savio, ruega por nosotros.",
      seoTitle: "Santo Domingo Savio | 9 de marzo",
      seoDescription: "Santo Domingo Savio fue alumno de San Juan Bosco. Murió el 9 de marzo de 1857. No aparece en el calendario litúrgico de Estados Unidos de 2026.",
    },
  },
  {
    slug: "bernadette-soubirous",
    slugEs: "santa-bernardita-soubirous",
    aliases: ["Bernadette", "Bernardita", "Bernadette Soubirous", "Bernardita Soubirous", "Saint Bernadette"],
    related: ["our-lady-of-lourdes", "mary-mother-of-god", "therese-of-lisieux"],
    videos: [],
    sources: [
      { name: "Franciscan Media, Saint Bernadette Soubirous", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-bernadette-soubirous/" },
      { name: "Sanctuary of Our Lady of Lourdes, The Decree", href: "https://www.lourdes-france.org/en/the-decree/" },
      { name: "Catholic Encyclopedia, Lourdes", href: "https://www.newadvent.org/cathen/09389b.htm" },
    ],
    en: {
      name: "Saint Bernadette Soubirous",
      title: "The girl of the Lourdes apparitions",
      feast: "April 16",
      patronage: "Those who are sick, and the poor",
      summary: "The poor girl of Lourdes who saw the Blessed Virgin Mary in 1858 and later entered the Sisters of Notre Dame of Nevers.",
      bio: [
        "Bernadette Soubirous was born in 1844, the daughter of a poor miller in Lourdes. On February 11, 1858, the Blessed Virgin Mary appeared to her at the grotto of Massabielle. There were eighteen apparitions. On March 25 the Lady said, \"I am the Immaculate Conception.\"",
        "Church authorities confirmed the authenticity of the apparitions in 1862. Bernadette later entered the Sisters of Notre Dame of Nevers. She suffered from poor health and died on April 16, 1879, at the age of 35. She was canonized in 1933.",
        "She is not listed on the 2026 U.S. liturgical calendar. The Church remembers her on April 16, the day of her death. Her witness points to Mary, and Mary always points to Jesus."
      ],
      prayer: "Saint Bernadette Soubirous, pray for us.",
      seoTitle: "Saint Bernadette Soubirous | April 16",
      seoDescription: "Saint Bernadette Soubirous saw Our Lady at Lourdes in 1858 and died in 1879. She is remembered on April 16.",
    },
    es: {
      name: "Santa Bernardita Soubirous",
      title: "La niña de las apariciones de Lourdes",
      feast: "16 de abril",
      patronage: "Los enfermos y los pobres",
      summary: "La niña pobre de Lourdes que vio a la Bienaventurada Virgen María en 1858 y más tarde entró en las Hermanas de Notre Dame de Nevers.",
      bio: [
        "Bernardita Soubirous nació en 1844, hija de un molinero pobre de Lourdes. El 11 de febrero de 1858, la Bienaventurada Virgen María se le apareció en la gruta de Massabielle. Hubo dieciocho apariciones. El 25 de marzo la Señora dijo: \"Yo soy la Inmaculada Concepción.\"",
        "Las autoridades de la Iglesia confirmaron la autenticidad de las apariciones en 1862. Más tarde Bernardita entró en las Hermanas de Notre Dame de Nevers. Padeció mala salud y murió el 16 de abril de 1879, a los 35 años. Fue canonizada en 1933.",
        "No aparece en el calendario litúrgico de Estados Unidos de 2026. La Iglesia la recuerda el 16 de abril, día de su muerte. Su testimonio señala a María, y María señala siempre a Jesús."
      ],
      prayer: "Santa Bernardita Soubirous, ruega por nosotros.",
      seoTitle: "Santa Bernardita Soubirous | 16 de abril",
      seoDescription: "Santa Bernardita Soubirous vio a Nuestra Señora en Lourdes en 1858 y murió en 1879. Se la recuerda el 16 de abril.",
    },
  },
  {
    slug: "toribio-romo",
    slugEs: "santo-toribio-romo",
    aliases: ["Toribio Romo", "Padre Toribio", "Santo Toribio Romo", "Toribio Romo Gonzalez", "Toribio Romo González", "Cristobal Magallanes", "Cristóbal Magallanes"],
    related: ["juan-diego", "our-lady-of-guadalupe", "joseph"],
    videos: [],
    sources: [
      { name: "Archdiocese of Guadalajara, Saint Toribio Romo González", href: "https://www.arquidiocesisgdl.org/beatos.php?id=57" },
      { name: "John Paul II, canonization homily, May 21, 2000", href: "https://www.vatican.va/content/john-paul-ii/en/homilies/2000/documents/hf_jp-ii_hom_20000521_canonizations.html" },
      { name: "Franciscan Media, Saint Cristóbal Magallanes and Companions", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-cristobal-magallanes-and-companions/" },
    ],
    en: {
      name: "Saint Toribio Romo",
      title: "Priest and martyr of Mexico",
      feast: "May 21",
      patronage: "Invoked by migrants, in popular devotion",
      summary: "A Mexican priest martyred in 1928, one of the companions of Saint Cristóbal Magallanes.",
      bio: [
        "Toribio Romo González was born in Santa Ana de Guadalupe, Jalisco, on April 16, 1900. He was ordained a priest on December 23, 1922. During the religious persecution in Mexico he was given the parish of Tequila, where priests were closely watched.",
        "He continued to celebrate Mass in secret. On February 25, 1928, soldiers found him at Agua Caliente and killed him. His sister was with him at the end. His remains rest in Jalostotitlán.",
        "Pope John Paul II canonized Saint Cristóbal Magallanes and his companion martyrs, priests and laymen, on May 21, 2000. In the United States that day is an optional memorial. Toribio is remembered with those companions."
      ],
      prayer: "Saint Toribio Romo, pray for us.",
      seoTitle: "Saint Toribio Romo | Optional Memorial: May 21",
      seoDescription: "Saint Toribio Romo was a Mexican priest martyred in 1928. He is kept with Saint Cristóbal Magallanes and companions on May 21.",
    },
    es: {
      name: "Santo Toribio Romo",
      title: "Sacerdote y mártir de México",
      feast: "21 de mayo",
      patronage: "Invocado por los migrantes, en la devoción popular",
      summary: "Sacerdote mexicano martirizado en 1928, uno de los compañeros de San Cristóbal Magallanes.",
      bio: [
        "Toribio Romo González nació en Santa Ana de Guadalupe, Jalisco, el 16 de abril de 1900. Fue ordenado sacerdote el 23 de diciembre de 1922. Durante la persecución religiosa en México recibió la parroquia de Tequila, donde se perseguía de cerca a los sacerdotes.",
        "Siguió celebrando la Misa en secreto. El 25 de febrero de 1928 unos soldados lo hallaron en Agua Caliente y lo mataron. Su hermana estuvo con él al final. Sus restos descansan en Jalostotitlán.",
        "El papa Juan Pablo II canonizó a San Cristóbal Magallanes y a sus compañeros mártires, sacerdotes y laicos, el 21 de mayo de 2000. En Estados Unidos ese día es memoria libre. A Toribio se le recuerda con esos compañeros."
      ],
      prayer: "Santo Toribio Romo, ruega por nosotros.",
      seoTitle: "Santo Toribio Romo | Memoria libre: 21 de mayo",
      seoDescription: "Santo Toribio Romo fue un sacerdote mexicano martirizado en 1928. Se le celebra con San Cristóbal Magallanes y compañeros el 21 de mayo.",
    },
  },
  {
    slug: "francis-xavier",
    slugEs: "san-francisco-javier",
    aliases: ["Francis Xavier", "Francisco Javier", "San Francisco Javier", "Xavier", "Javier"],
    related: ["ignatius-of-loyola", "therese-of-lisieux", "elizabeth-ann-seton"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Francis Xavier", href: "https://www.newadvent.org/cathen/06233b.htm" },
      { name: "Franciscan Media, Saint Francis Xavier", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-francis-xavier/" },
      { name: "USCCB, Liturgical Calendar 2026", href: "https://www.usccb.org/resources/2026cal.pdf" },
    ],
    en: {
      name: "Saint Francis Xavier",
      title: "Jesuit missionary",
      feast: "December 3",
      patronage: "The missions",
      summary: "A companion of Saint Ignatius of Loyola who preached the Gospel in India, the Malay islands, and Japan, and died in 1552.",
      bio: [
        "Francis Xavier was born on April 7, 1506, at the castle of Xavier in Navarre. In Paris he met Saint Ignatius of Loyola. On August 15, 1534, they and their companions made vows at Montmartre. Francis was ordained in 1537.",
        "He left for the East and landed at Goa on May 6, 1542. He preached in India, Malacca, the Moluccas, and Japan. He hoped to enter China, but he died on the island of Sancian on December 2, 1552. His body is enshrined at Goa.",
        "He was canonized in 1622. With Saint Thérèse of Lisieux he is a patron of the missions. His memorial is December 3."
      ],
      prayer: "Saint Francis Xavier, pray for us.",
      seoTitle: "Saint Francis Xavier | Memorial: December 3",
      seoDescription: "Saint Francis Xavier preached the Gospel in Asia and died in 1552. His memorial is December 3.",
    },
    es: {
      name: "San Francisco Javier",
      title: "Misionero jesuita",
      feast: "3 de diciembre",
      patronage: "Las misiones",
      summary: "Compañero de San Ignacio de Loyola que predicó el Evangelio en India, las islas malayas y Japón, y murió en 1552.",
      bio: [
        "Francisco Javier nació el 7 de abril de 1506 en el castillo de Javier, en Navarra. En París conoció a San Ignacio de Loyola. El 15 de agosto de 1534, ellos y sus compañeros hicieron votos en Montmartre. Francisco fue ordenado en 1537.",
        "Partió hacia Oriente y llegó a Goa el 6 de mayo de 1542. Predicó en India, Malaca, las Molucas y Japón. Esperaba entrar en China, pero murió en la isla de Sancián el 2 de diciembre de 1552. Su cuerpo se venera en Goa.",
        "Fue canonizado en 1622. Con Santa Teresita del Niño Jesús es patrono de las misiones. Su memoria es el 3 de diciembre."
      ],
      prayer: "San Francisco Javier, ruega por nosotros.",
      seoTitle: "San Francisco Javier | Memoria: 3 de diciembre",
      seoDescription: "San Francisco Javier predicó el Evangelio en Asia y murió en 1552. Su memoria es el 3 de diciembre.",
    },
  },
  {
    slug: "dominic",
    slugEs: "santo-domingo-de-guzman",
    aliases: ["Dominic", "Domingo", "Santo Domingo", "Domingo de Guzman", "Domingo de Guzmán", "Saint Dominic"],
    related: ["thomas-aquinas", "catherine-of-siena", "martin-de-porres"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Dominic", href: "https://www.newadvent.org/cathen/05106a.htm" },
      { name: "Franciscan Media, Saint Dominic", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-dominic/" },
      { name: "USCCB, Liturgical Calendar 2026", href: "https://www.usccb.org/resources/2026cal.pdf" },
    ],
    en: {
      name: "Saint Dominic",
      title: "Founder of the Order of Preachers",
      feast: "August 8",
      patronage: "The Dominican Order",
      summary: "The founder of the Order of Preachers, who died in 1221.",
      bio: [
        "Dominic was born at Caleruega in Old Castile about 1170. He became a canon at Osma. On a journey through southern France he saw the harm done by the Albigensian heresy, and he began to preach with simplicity and poverty.",
        "In 1206 he founded a convent at Prouille for women. In 1215 he and his companions were established at Toulouse. The Order of Preachers was confirmed by the Holy See. Dominic joined study, prayer, and preaching.",
        "He died on August 6, 1221. His memorial is August 8."
      ],
      prayer: "Saint Dominic, pray for us.",
      seoTitle: "Saint Dominic | Memorial: August 8",
      seoDescription: "Saint Dominic founded the Order of Preachers and died in 1221. His memorial is August 8.",
    },
    es: {
      name: "Santo Domingo de Guzmán",
      title: "Fundador de la Orden de Predicadores",
      feast: "8 de agosto",
      patronage: "La Orden dominicana",
      summary: "El fundador de la Orden de Predicadores, que murió en 1221.",
      bio: [
        "Domingo nació en Caleruega, en Castilla la Vieja, hacia 1170. Fue canónigo en Osma. En un viaje por el sur de Francia vio el daño de la herejía albigense, y comenzó a predicar con sencillez y pobreza.",
        "En 1206 fundó en Prouille un convento para mujeres. En 1215 él y sus compañeros se establecieron en Toulouse. La Orden de Predicadores fue confirmada por la Santa Sede. Domingo unió el estudio, la oración y la predicación.",
        "Murió el 6 de agosto de 1221. Su memoria es el 8 de agosto."
      ],
      prayer: "Santo Domingo de Guzmán, ruega por nosotros.",
      seoTitle: "Santo Domingo de Guzmán | Memoria: 8 de agosto",
      seoDescription: "Santo Domingo fundó la Orden de Predicadores y murió en 1221. Su memoria es el 8 de agosto.",
    },
  },
  {
    slug: "charbel-makhlouf",
    slugEs: "san-charbel-makhlouf",
    aliases: ["Charbel", "Charbel Makhlouf", "Sharbel", "Sharbel Makhluf", "San Charbel", "San Charbel Makhlouf", "San Charbel"],
    related: ["benedict", "padre-pio", "francis-of-assisi"],
    videos: [],
    sources: [
      { name: "Vatican News, Saint Charbel Makhlouf", href: "https://www.vaticannews.va/en/saints/07/24/st--charbel-makhlouf--priest.html" },
      { name: "Franciscan Media, Saint Sharbel Makhlouf", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-sharbel-makhlouf/" },
      { name: "Lebanese Maronite Order, Saint Charbel", href: "https://olm.org.lb/en/saints/1/%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D8%B3-%D8%B4%D8%B1%D8%A8%D9%84" },
    ],
    en: {
      name: "Saint Charbel Makhlouf",
      title: "Maronite monk and hermit",
      feast: "July 24",
      patronage: "Lebanon, and those who seek healing",
      summary: "A Maronite monk of Lebanon who lived as a hermit and died on Christmas Eve, 1898.",
      bio: [
        "Youssef Makhlouf was born on May 8, 1828, at Bekaa Kafra in Lebanon. In 1851 he entered the Lebanese Maronite Order and took the name Charbel. He made his vows in 1853 and was ordained a priest in 1859.",
        "After years in the monastery of Saint Maron at Annaya, he lived as a hermit from 1875. He was devoted to the Blessed Sacrament, kept a strict fast, and was sought for blessing and prayer. He died on December 24, 1898.",
        "Pope Paul VI beatified him in 1965 and canonized him in 1977. In the United States his optional memorial is July 24. The U.S. calendar uses the form Sharbel."
      ],
      prayer: "Saint Charbel Makhlouf, pray for us.",
      seoTitle: "Saint Charbel Makhlouf | Optional Memorial: July 24",
      seoDescription: "Saint Charbel Makhlouf was a Maronite monk and hermit of Lebanon. His optional memorial is July 24.",
    },
    es: {
      name: "San Chárbel Makhlouf",
      title: "Monje y ermitaño maronita",
      feast: "24 de julio",
      patronage: "El Líbano, y quienes buscan la sanación",
      summary: "Un monje maronita del Líbano que vivió como ermitaño y murió en la víspera de Navidad de 1898.",
      bio: [
        "Youssef Makhlouf nació el 8 de mayo de 1828 en Bekaa Kafra, en el Líbano. En 1851 entró en la Orden Maronita Libanesa y tomó el nombre de Chárbel. Hizo sus votos en 1853 y fue ordenado sacerdote en 1859.",
        "Después de años en el monasterio de San Marón en Annaya, vivió como ermitaño desde 1875. Era muy devoto del Santísimo Sacramento, guardaba un ayuno estricto y la gente acudía a él para pedir su bendición y su oración. Murió el 24 de diciembre de 1898.",
        "El papa Pablo VI lo beatificó en 1965 y lo canonizó en 1977. En Estados Unidos su memoria libre es el 24 de julio."
      ],
      prayer: "San Chárbel Makhlouf, ruega por nosotros.",
      seoTitle: "San Chárbel Makhlouf | Memoria libre: 24 de julio",
      seoDescription: "San Chárbel Makhlouf fue un monje y ermitaño maronita del Líbano. Su memoria libre es el 24 de julio.",
    },
  },
  {
    slug: "gabriel-the-archangel",
    slugEs: "san-gabriel-arcangel",
    aliases: ["Gabriel", "Archangel Gabriel", "Saint Gabriel", "San Gabriel", "San Gabriel Arcangel", "San Gabriel Arcángel"],
    related: ["michael-the-archangel", "raphael-the-archangel", "mary-mother-of-god"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Luke 1 and Daniel 8-9" },
      { name: "Catholic Encyclopedia, Archangel Gabriel", href: "https://www.newadvent.org/cathen/06330a.htm" },
      { name: "Catechism of the Catholic Church, 328-336", href: "https://www.vatican.va/archive/ENG0015/__P1A.HTM" },
      { name: "Vatican News, Saint Gabriel, Archangel", href: "https://www.vaticannews.va/en/saints/09/29/st--gabriel--archangel.html" },
    ],
    en: {
      name: "Saint Gabriel the Archangel",
      title: "Messenger of God",
      feast: "September 29",
      patronage: "Messengers, and those who carry God's word",
      summary: "The archangel named in Scripture, who announced the birth of John the Baptist and of Jesus.",
      bio: [
        "Angels are spiritual creatures, servants and messengers of God. The name Gabriel is given in Scripture to the angel who stands in God's presence. He is not a human saint, and the Church does not invent a human life for him.",
        "Gabriel announced to Zechariah the birth of John the Baptist. At Nazareth he greeted Mary: the Lord was with her, and she would conceive and bear a son named Jesus. Mary answered with faith.",
        "The Church keeps the feast of Saints Michael, Gabriel, and Raphael, Archangels, on September 29."
      ],
      prayer: "Saint Gabriel the Archangel, pray for us.",
      seoTitle: "Saint Gabriel the Archangel | Feast: September 29",
      seoDescription: "Saint Gabriel the Archangel is named in Scripture as God's messenger. He is kept with Saints Michael and Raphael on September 29.",
    },
    es: {
      name: "San Gabriel Arcángel",
      title: "Mensajero de Dios",
      feast: "29 de septiembre",
      patronage: "Los mensajeros, y quienes llevan la palabra de Dios",
      summary: "El arcángel nombrado en la Escritura, que anunció el nacimiento de Juan el Bautista y de Jesús.",
      bio: [
        "Los ángeles son criaturas espirituales, servidores y mensajeros de Dios. El nombre Gabriel se da en la Escritura al ángel que está en la presencia de Dios. No es un santo humano, y la Iglesia no inventa para él una vida humana.",
        "Gabriel anunció a Zacarías el nacimiento de Juan el Bautista. En Nazaret saludó a María: el Señor estaba con ella, y concebiría y daría a luz un hijo llamado Jesús. María respondió con fe.",
        "La Iglesia celebra la fiesta de los santos Miguel, Gabriel y Rafael, arcángeles, el 29 de septiembre."
      ],
      prayer: "San Gabriel Arcángel, ruega por nosotros.",
      seoTitle: "San Gabriel Arcángel | Fiesta: 29 de septiembre",
      seoDescription: "San Gabriel Arcángel es nombrado en la Escritura como mensajero de Dios. Se le celebra con San Miguel y San Rafael el 29 de septiembre.",
    },
  },
  {
    slug: "raphael-the-archangel",
    slugEs: "san-rafael-arcangel",
    aliases: ["Raphael", "Archangel Raphael", "Saint Raphael", "San Rafael", "San Rafael Arcangel", "San Rafael Arcángel"],
    related: ["gabriel-the-archangel", "michael-the-archangel", "joseph"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Tobit 12" },
      { name: "Catholic Encyclopedia, Archangel Raphael", href: "https://www.newadvent.org/cathen/12640a.htm" },
      { name: "Catechism of the Catholic Church, 328-336", href: "https://www.vatican.va/archive/ENG0015/__P1A.HTM" },
    ],
    en: {
      name: "Saint Raphael the Archangel",
      title: "God heals",
      feast: "September 29",
      patronage: "Travelers, and the sick",
      summary: "The archangel named in the Book of Tobit, who guided Tobias and healed Tobit.",
      bio: [
        "Angels are spiritual creatures, servants and messengers of God. Raphael is named in the Book of Tobit. He is not a human saint, and the Church does not invent a human life for him.",
        "In Tobit, Raphael accompanies the young Tobias, protects him on the journey, and helps heal Tobit's blindness. He then tells them that he is Raphael, one of the seven angels who stand before the glory of the Lord.",
        "The Church keeps the feast of Saints Michael, Gabriel, and Raphael, Archangels, on September 29."
      ],
      prayer: "Saint Raphael the Archangel, pray for us.",
      seoTitle: "Saint Raphael the Archangel | Feast: September 29",
      seoDescription: "Saint Raphael the Archangel is named in the Book of Tobit. He is kept with Saints Michael and Gabriel on September 29.",
    },
    es: {
      name: "San Rafael Arcángel",
      title: "Dios sana",
      feast: "29 de septiembre",
      patronage: "Los viajeros y los enfermos",
      summary: "El arcángel nombrado en el libro de Tobías, que guió a Tobías y sanó a Tobit.",
      bio: [
        "Los ángeles son criaturas espirituales, servidores y mensajeros de Dios. Rafael es nombrado en el libro de Tobías. No es un santo humano, y la Iglesia no inventa para él una vida humana.",
        "En Tobías, Rafael acompaña al joven Tobías, lo protege en el camino y ayuda a sanar la ceguera de Tobit. Luego les dice que él es Rafael, uno de los siete ángeles que están ante la gloria del Señor.",
        "La Iglesia celebra la fiesta de los santos Miguel, Gabriel y Rafael, arcángeles, el 29 de septiembre."
      ],
      prayer: "San Rafael Arcángel, ruega por nosotros.",
      seoTitle: "San Rafael Arcángel | Fiesta: 29 de septiembre",
      seoDescription: "San Rafael Arcángel es nombrado en el libro de Tobías. Se le celebra con San Miguel y San Gabriel el 29 de septiembre.",
    },
  },
  {
    slug: "john-the-baptist",
    slugEs: "san-juan-bautista",
    aliases: ["John the Baptist", "Juan Bautista", "San Juan Bautista", "John Baptist", "Precursor"],
    related: ["mary-mother-of-god", "joseph", "gabriel-the-archangel"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Luke 1 and John 1" },
      { name: "Catholic Encyclopedia, St. John the Baptist", href: "https://www.newadvent.org/cathen/08486b.htm" },
      { name: "Franciscan Media, Nativity of Saint John the Baptist", href: "https://www.franciscanmedia.org/saint-of-the-day/nativity-of-saint-john-the-baptist/" },
    ],
    en: {
      name: "Saint John the Baptist",
      title: "The Precursor of the Lord",
      feast: "June 24",
      patronage: "Baptism",
      summary: "The son of Zechariah and Elizabeth, who prepared the way for Jesus and baptized him in the Jordan.",
      bio: [
        "John was the son of Zechariah and Elizabeth. The angel Gabriel announced his birth. He lived in the desert, called people to repentance, and baptized in the Jordan. Jesus came to him to be baptized.",
        "John pointed to Jesus as the Lamb of God. He said, \"He must increase; I must decrease.\" He was imprisoned by Herod and put to death.",
        "The Church keeps the Solemnity of the Nativity of Saint John the Baptist on June 24. His Passion is kept on August 29."
      ],
      quote: "He must increase; I must decrease.",
      prayer: "Saint John the Baptist, pray for us.",
      seoTitle: "Saint John the Baptist | Solemnity: June 24",
      seoDescription: "Saint John the Baptist prepared the way for Jesus. His Nativity is a solemnity on June 24. His Passion is kept on August 29.",
    },
    es: {
      name: "San Juan Bautista",
      title: "El Precursor del Señor",
      feast: "24 de junio",
      patronage: "El Bautismo",
      summary: "El hijo de Zacarías e Isabel, que preparó el camino del Señor y lo bautizó en el Jordán.",
      bio: [
        "Juan fue hijo de Zacarías e Isabel. El ángel Gabriel anunció su nacimiento. Vivió en el desierto, llamó a la conversión y bautizó en el Jordán. Jesús vino a él para ser bautizado.",
        "Juan señaló a Jesús como el Cordero de Dios. Dijo: \"Él debe crecer; yo debo disminuir.\" Herodes lo encarceló y lo hizo morir.",
        "La Iglesia celebra la Solemnidad de la Natividad de San Juan Bautista el 24 de junio. Su Pasión se celebra el 29 de agosto."
      ],
      quote: "Él debe crecer; yo debo disminuir.",
      prayer: "San Juan Bautista, ruega por nosotros.",
      seoTitle: "San Juan Bautista | Solemnidad: 24 de junio",
      seoDescription: "San Juan Bautista preparó el camino de Jesús. Su Natividad es solemnidad el 24 de junio. Su Pasión se celebra el 29 de agosto.",
    },
  },
  {
    slug: "stephen",
    slugEs: "san-esteban",
    aliases: ["Stephen", "Esteban", "San Esteban", "Saint Stephen", "First Martyr", "Protomartyr"],
    related: ["peter-and-paul", "sebastian", "tarcisius"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Acts 6-7" },
      { name: "Catholic Encyclopedia, St. Stephen", href: "https://www.newadvent.org/cathen/14286b.htm" },
      { name: "Franciscan Media, Saint Stephen", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-stephen/" },
      { name: "Vatican News, Saint Stephen, first martyr", href: "https://www.vaticannews.va/en/saints/12/26/st--stephen--first-martyr.html" },
    ],
    en: {
      name: "Saint Stephen",
      title: "The first martyr",
      feast: "December 26",
      patronage: "Deacons",
      summary: "One of the seven deacons, the first martyr of the Church, remembered on December 26.",
      bio: [
        "The Acts of the Apostles name Stephen among the seven men chosen to serve, a man filled with faith and the Holy Spirit. He worked wonders among the people and spoke with wisdom.",
        "He was accused of blasphemy and brought before the Sanhedrin. He saw the heavens opened and Jesus standing at the right hand of God. As he was being stoned, he prayed, \"Lord Jesus, receive my spirit,\" and asked that this sin not be held against his killers.",
        "The Church keeps the feast of Saint Stephen, the first martyr, on December 26."
      ],
      quote: "Lord Jesus, receive my spirit.",
      prayer: "Saint Stephen, first martyr, pray for us.",
      seoTitle: "Saint Stephen, the First Martyr | Feast: December 26",
      seoDescription: "Saint Stephen was the first martyr of the Church. His feast is December 26.",
    },
    es: {
      name: "San Esteban",
      title: "El primer mártir",
      feast: "26 de diciembre",
      patronage: "Los diáconos",
      summary: "Uno de los siete diáconos, el primer mártir de la Iglesia, recordado el 26 de diciembre.",
      bio: [
        "Los Hechos de los Apóstoles nombran a Esteban entre los siete varones elegidos para el servicio, un hombre lleno de fe y del Espíritu Santo. Hacía prodigios entre el pueblo y hablaba con sabiduría.",
        "Fue acusado de blasfemia y llevado ante el Sanedrín. Vio los cielos abiertos y a Jesús de pie a la derecha de Dios. Mientras lo apedreaban, oró: \"Señor Jesús, recibe mi espíritu\", y pidió que no se les tuviera en cuenta aquel pecado.",
        "La Iglesia celebra la fiesta de San Esteban, el primer mártir, el 26 de diciembre."
      ],
      quote: "Señor Jesús, recibe mi espíritu.",
      prayer: "San Esteban, primer mártir, ruega por nosotros.",
      seoTitle: "San Esteban, el primer mártir | Fiesta: 26 de diciembre",
      seoDescription: "San Esteban fue el primer mártir de la Iglesia. Su fiesta es el 26 de diciembre.",
    },
  },
  {
    slug: "teresa-of-avila",
    slugEs: "santa-teresa-de-jesus",
    aliases: ["Teresa of Avila", "Teresa of Ávila", "Teresa of Jesus", "Santa Teresa de Jesus", "Santa Teresa de Jesús", "Santa Teresa de Avila", "Santa Teresa de Ávila"],
    related: ["therese-of-lisieux", "catherine-of-siena", "faustina"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Teresa of Avila", href: "https://www.newadvent.org/cathen/14515b.htm" },
      { name: "Franciscan Media, Saint Teresa of Avila", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-teresa-of-avila/" },
      { name: "Vatican News, Saint Teresa of Jesus", href: "https://www.vaticannews.va/en/saints/10/15/st--theresa-of-jesus--virgin--doctor-of-the-church--discalced-ca.html" },
    ],
    en: {
      name: "Saint Teresa of Ávila",
      title: "Virgin and Doctor of the Church",
      feast: "October 15",
      patronage: "Those who seek a deeper life of prayer",
      summary: "A Carmelite reformer, mystic, and Doctor of the Church, who died in 1582.",
      bio: [
        "Teresa was born at Ávila on March 28, 1515. In 1535 she entered the Carmelite monastery of the Incarnation. After years of illness and struggle, she gave herself more fully to prayer.",
        "She reformed Carmel and founded monasteries of Discalced Carmelites. With Saint John of the Cross she renewed the order. Her books, including The Way of Perfection and The Interior Castle, still teach the Church how to pray.",
        "She died at Alba de Tormes in 1582. In 1970 Pope Paul VI named her a Doctor of the Church. Her memorial is October 15. The U.S. calendar calls her Saint Teresa of Jesus."
      ],
      prayer: "Saint Teresa of Ávila, pray for us.",
      seoTitle: "Saint Teresa of Ávila | Memorial: October 15",
      seoDescription: "Saint Teresa of Ávila was a Carmelite reformer and Doctor of the Church. Her memorial is October 15.",
    },
    es: {
      name: "Santa Teresa de Jesús",
      title: "Virgen y doctora de la Iglesia",
      feast: "15 de octubre",
      patronage: "Quienes buscan una vida más honda de oración",
      summary: "Reformadora del Carmelo, mística y doctora de la Iglesia, que murió en 1582.",
      bio: [
        "Teresa nació en Ávila el 28 de marzo de 1515. En 1535 entró en el monasterio carmelita de la Encarnación. Después de años de enfermedad y lucha, se entregó más plenamente a la oración.",
        "Reformó el Carmelo y fundó monasterios de carmelitas descalzas. Con San Juan de la Cruz renovó la orden. Sus libros, entre ellos Camino de perfección y Las moradas, todavía enseñan a la Iglesia a orar.",
        "Murió en Alba de Tormes en 1582. En 1970 el papa Pablo VI la nombró doctora de la Iglesia. Su memoria es el 15 de octubre."
      ],
      prayer: "Santa Teresa de Jesús, ruega por nosotros.",
      seoTitle: "Santa Teresa de Jesús | Memoria: 15 de octubre",
      seoDescription: "Santa Teresa de Jesús fue reformadora del Carmelo y doctora de la Iglesia. Su memoria es el 15 de octubre.",
    },
  },
  {
    slug: "christopher",
    slugEs: "san-cristobal",
    aliases: ["Christopher", "Cristobal", "Cristóbal", "San Cristobal", "San Cristóbal", "Saint Christopher"],
    related: ["joseph", "nicholas", "raphael-the-archangel"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Christopher", href: "https://www.newadvent.org/cathen/03728a.htm" },
      { name: "USCCB, Liturgical Calendar 2026", href: "https://www.usccb.org/resources/2026cal.pdf" },
      { name: "Franciscan Media, Saint Christopher", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-christopher/" },
    ],
    en: {
      name: "Saint Christopher",
      title: "Martyr, Christ-bearer",
      feast: "July 25",
      patronage: "Travelers, in popular devotion",
      summary: "A martyr of the early Church, about whose life little certain history remains, invoked as a protector of travelers.",
      bio: [
        "Saint Christopher is one of the most popular saints in East and West, yet almost nothing certain is known about his life or death. He was a martyr, probably of the third century. The name means Christ-bearer.",
        "A later legend tells of a giant who carried travelers across a river and one night carried the Christ Child, who grew heavier than the world. That story is tradition, not history. The Catholic Encyclopedia treats the river legend as a later development of his name.",
        "He is invoked as a patron of travelers. He is not listed on the 2026 U.S. liturgical calendar. The Church remembers him on July 25."
      ],
      prayer: "Saint Christopher, pray for us.",
      seoTitle: "Saint Christopher | July 25",
      seoDescription: "Saint Christopher is an early martyr invoked by travelers. He is remembered on July 25 and is not on the 2026 U.S. liturgical calendar.",
    },
    es: {
      name: "San Cristóbal",
      title: "Mártir, el que lleva a Cristo",
      feast: "25 de julio",
      patronage: "Los viajeros, en la devoción popular",
      summary: "Un mártir de la Iglesia primitiva, de cuya vida queda poca historia segura, invocado como protector de los viajeros.",
      bio: [
        "San Cristóbal es uno de los santos más populares en Oriente y Occidente, pero casi nada seguro se sabe de su vida o de su muerte. Fue mártir, probablemente del siglo III. El nombre significa el que lleva a Cristo.",
        "Una leyenda posterior habla de un gigante que llevaba viajeros a través de un río y una noche llevó al Niño Jesús, que se volvió más pesado que el mundo. Ese relato es tradición, no historia. La Enciclopedia Católica trata la leyenda del río como un desarrollo posterior de su nombre.",
        "Se le invoca como patrono de los viajeros. No aparece en el calendario litúrgico de Estados Unidos de 2026. La Iglesia lo recuerda el 25 de julio."
      ],
      prayer: "San Cristóbal, ruega por nosotros.",
      seoTitle: "San Cristóbal | 25 de julio",
      seoDescription: "San Cristóbal es un mártir antiguo invocado por los viajeros. Se le recuerda el 25 de julio y no está en el calendario litúrgico de Estados Unidos de 2026.",
    },
  },
  {
    slug: "john-vianney",
    slugEs: "san-juan-maria-vianney",
    aliases: ["John Vianney", "John Mary Vianney", "Cure of Ars", "Cure d Ars", "Cura de Ars", "Juan Maria Vianney", "Juan María Vianney", "San Juan Maria Vianney"],
    related: ["padre-pio", "joseph", "john-bosco"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. John Vianney", href: "https://www.newadvent.org/cathen/08326c.htm" },
      { name: "Franciscan Media, Saint John Vianney", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-john-vianney/" },
      { name: "Benedict XVI, letter for the Year for Priests, 2009", href: "https://www.vatican.va/content/benedict-xvi/en/letters/2009/documents/hf_ben-xvi_let_20090616_anno-sacerdotale.html" },
      { name: "Sanctuary of Ars, La Providence", href: "https://www.arsnet.org/en/sanctuary-map/" },
    ],
    en: {
      name: "Saint John Vianney",
      title: "The Curé of Ars",
      feast: "August 4",
      patronage: "Parish priests",
      summary: "The parish priest of Ars, patron of parish priests, who died in 1859.",
      bio: [
        "John Mary Vianney was born on May 8, 1786, at Dardilly, near Lyon. He struggled with studies and was ordained after private tutoring. In 1818 he was sent to Ars, a small village.",
        "He gave himself to the conversion of the parish. He spent long hours in the confessional and taught his people to pray before the tabernacle. He founded La Providence, a home for girls, which Catherine Lassagne and Benoîte Lardet directed.",
        "He died on August 4, 1859, and was canonized in 1925. He is the patron of parish priests. His memorial is August 4."
      ],
      quote: "The priesthood is the love of the heart of Jesus.",
      prayer: "Saint John Vianney, pray for us.",
      seoTitle: "Saint John Vianney | Memorial: August 4",
      seoDescription: "Saint John Vianney, the Curé of Ars, is the patron of parish priests. His memorial is August 4.",
    },
    es: {
      name: "San Juan María Vianney",
      title: "El Cura de Ars",
      feast: "4 de agosto",
      patronage: "Los párrocos",
      summary: "El párroco de Ars, patrono de los párrocos, que murió en 1859.",
      bio: [
        "Juan María Vianney nació el 8 de mayo de 1786 en Dardilly, cerca de Lyon. Le costaron los estudios y fue ordenado después de clases particulares. En 1818 fue enviado a Ars, una aldea pequeña.",
        "Se entregó a la conversión de la parroquia. Pasaba largas horas en el confesonario y enseñó a su pueblo a rezar ante el sagrario. Fundó La Providence, una casa para niñas, que dirigieron Catherine Lassagne y Benoîte Lardet.",
        "Murió el 4 de agosto de 1859 y fue canonizado en 1925. Es el patrono de los párrocos. Su memoria es el 4 de agosto."
      ],
      quote: "El sacerdocio es el amor del corazón de Jesús.",
      prayer: "San Juan María Vianney, ruega por nosotros.",
      seoTitle: "San Juan María Vianney | Memoria: 4 de agosto",
      seoDescription: "San Juan María Vianney, el Cura de Ars, es el patrono de los párrocos. Su memoria es el 4 de agosto.",
    },
  },
  {
    slug: "maria-goretti",
    slugEs: "santa-maria-goretti",
    aliases: ["Maria Goretti", "Maria Goretti", "Santa Maria Goretti", "Santa María Goretti", "Goretti"],
    related: ["agnes", "tarcisius", "lucy"],
    videos: [],
    sources: [
      { name: "Vatican News, Saint Maria Goretti", href: "https://www.vaticannews.va/en/saints/07/06/st--maria-goretti--virgin-and-martyr.html" },
      { name: "Franciscan Media, Saint Maria Goretti", href: "https://www.franciscanmedia.org/saint-of-the-day/saint-maria-goretti/" },
      { name: "Dicastery for the Causes of Saints, Maria Goretti", href: "https://www.causesanti.va/it/santi-e-beati/maria-goretti.html" },
    ],
    en: {
      name: "Saint Maria Goretti",
      title: "Virgin and martyr",
      feast: "July 6",
      patronage: "Catholic youth, and teenagers",
      summary: "A young Italian girl who died a martyr in 1902 and was canonized in 1950.",
      bio: [
        "Maria Goretti was born on October 16, 1890, the daughter of a poor Italian tenant farmer. She had little schooling. Not long before her death she made her First Communion.",
        "In July 1902, when she was not quite twelve, a neighbor attacked her. She resisted and was mortally wounded. She died about a day later, after receiving Viaticum and forgiving her attacker.",
        "Pope Pius XII canonized her on June 24, 1950. In the United States her optional memorial is July 6."
      ],
      prayer: "Saint Maria Goretti, pray for us.",
      seoTitle: "Saint Maria Goretti | Optional Memorial: July 6",
      seoDescription: "Saint Maria Goretti died a martyr in 1902. Her optional memorial is July 6.",
    },
    es: {
      name: "Santa María Goretti",
      title: "Virgen y mártir",
      feast: "6 de julio",
      patronage: "La juventud católica y los adolescentes",
      summary: "Una joven italiana que murió mártir en 1902 y fue canonizada en 1950.",
      bio: [
        "María Goretti nació el 16 de octubre de 1890, hija de un pobre aparcero italiano. No pudo ir a la escuela. Poco antes de morir hizo su Primera Comunión.",
        "En julio de 1902, cuando aún no tenía doce años, un vecino la atacó. Ella resistió y fue herida de muerte. Murió aproximadamente un día después, tras recibir el Viático y perdonar a su agresor.",
        "El papa Pío XII la canonizó el 24 de junio de 1950. En Estados Unidos su memoria libre es el 6 de julio."
      ],
      prayer: "Santa María Goretti, ruega por nosotros.",
      seoTitle: "Santa María Goretti | Memoria libre: 6 de julio",
      seoDescription: "Santa María Goretti murió mártir en 1902. Su memoria libre es el 6 de julio.",
    },
  }
];

export function getSaint(slug: string) {
  return SAINTS.find((s) => s.slug === slug || s.slugEs === slug);
}

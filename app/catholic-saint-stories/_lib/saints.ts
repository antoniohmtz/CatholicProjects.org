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
    const match = title.match(/\|\s*(Fiesta|Memoria|Solemnidad)\b/i);
    return match ? match[1] : "Fiesta";
  }
  const match = title.match(/\|\s*(Feast Day|Feast|Memorial|Solemnity)\b/i);
  if (!match) return "Feast Day";
  if (/^memorial$/i.test(match[1])) return "Memorial";
  if (/^solemnity$/i.test(match[1])) return "Solemnity";
  return "Feast Day";
}

/** Visible feast date: "October 12" in English, "12 de octubre" in Spanish. */
export function saintFeastDisplay(saint: Saint, lang: Lang) {
  return lang === "es" ? saint.es.feast : englishFeastDate(saint.en.feast);
}

/** Homepage card line: "Feast Day: October 12", "Memorial: May 10", "Fiesta: 12 de octubre". */
export function saintCardFeastLabel(saint: Saint, lang: Lang) {
  return `${saintFeastRank(saint, lang)}: ${saintFeastDisplay(saint, lang)}`;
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
      { name: "Roman Martyrology, 20 January" },
      { name: "Catholic Encyclopedia, St. Sebastian", href: "https://www.newadvent.org/cathen/13668a.htm" },
    ],
    en: {
      name: "Saint Sebastian",
      title: "Martyr of Rome",
      feast: "20 January",
      patronage: "Invoked as a protector against plague",
      summary: "A Roman martyr, buried on the Via Appia, remembered by the Church on 20 January.",
      prayer: "Saint Sebastian, martyr of Christ, pray for us.",
      seoTitle: "Saint Sebastian, Martyr of Rome | Feast Day 20 January",
      seoDescription: "Who was Saint Sebastian? A Roman martyr buried on the Via Appia, invoked against plague. Feast day January 20. A short life from Catholic sources.",
      bio: [
        "The Roman Martyrology remembers Saint Sebastian as a martyr who, according to Saint Ambrose, was born at Milan, went to Rome while the persecutions were raging, and suffered martyrdom there. He was buried at Rome on the same day.",
        "The Catholic Encyclopedia states that little more than the fact of his martyrdom can be proved. The Depositio martyrum of 354 records that he was buried on the Via Appia. Saint Ambrose also says that Sebastian came from Milan and was already venerated there in his time.",
        "Later Acts, written about the beginning of the fifth century, tell a fuller account: that he was an officer in the imperial bodyguard, helped Christians in secret, was shot with arrows, and was later beaten to death. The Catholic Encyclopedia judged those later details unhistorical. The earliest known image of him, a mosaic from about 682, shows a grown, bearded man in court dress and does not show arrows.",
        "In 367 a basilica was built over his grave. He is invoked as a protector against plague. His feast is 20 January.",
      ],
    },
    es: {
      name: "San Sebastián",
      title: "Mártir de Roma",
      feast: "20 de enero",
      patronage: "Invocado como protector contra la peste",
      summary: "Mártir romano, sepultado en la Vía Apia, recordado por la Iglesia el 20 de enero.",
      prayer: "San Sebastián, mártir de Cristo, ruega por nosotros.",
      seoTitle: "San Sebastián, mártir de Roma | Fiesta 20 de enero",
      seoDescription: "¿Quién fue San Sebastián? Mártir romano sepultado en la Vía Apia, invocado contra la peste. Fiesta el 20 de enero. Una vida breve desde fuentes católicas.",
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
      { name: "Roman Martyrology, 27 September" },
      { name: "Catholic Encyclopedia, St. Vincent de Paul", href: "https://www.newadvent.org/cathen/15434c.htm" },
    ],
    en: {
      name: "Saint Vincent de Paul",
      title: "Priest, servant of the poor",
      feast: "27 September",
      patronage: "The poor, and works of charity",
      summary: "A priest who served the poor in Paris, formed the clergy, and founded works of charity that still bear his name.",
      prayer: "Saint Vincent de Paul, servant of the poor, pray for us.",
      seoTitle: "Saint Vincent de Paul, Patron of Charity | Feast 27 September",
      seoDescription: "Saint Vincent de Paul served the poor in Paris and founded the Congregation of the Mission and the Daughters of Charity. Feast day September 27.",
      bio: [
        "The Roman Martyrology remembers Saint Vincent de Paul as a priest who, full of priestly spirit, devoted himself to the poor in Paris. In anyone who suffered, he recognized the countenance of his Lord. To restore the pattern of the early Church, to form the clergy in holiness, and to assist the poor, he founded the Congregation of the Mission and, with Saint Louise de Marillac, the Daughters of Charity.",
        "The Catholic Encyclopedia records that he was born at Pouy in Gascony in 1580, though some authorities have said 1576, and that he died in Paris on 27 September 1660. He came from a peasant family, studied at Dax and Toulouse, and was ordained in 1600. In 1605 he was captured by pirates and sold as a slave in Tunis. He escaped in 1607.",
        "In France he served as a parish priest, including at Clichy and Châtillon-les-Dombes, where he founded the first conference of charity for the poor. He preached missions in the countryside, cared for galley convicts, and later founded the Congregation of the Mission. He also helped form priests through retreats and seminaries, and with Saint Louise de Marillac gathered the Daughters of Charity for the service of the sick poor.",
        "He was declared Blessed by Benedict XIII in 1729 and canonized by Clement XII on 16 June 1737. His feast is 27 September.",
      ],
    },
    es: {
      name: "San Vicente de Paúl",
      title: "Sacerdote, siervo de los pobres",
      feast: "27 de septiembre",
      patronage: "Los pobres y las obras de caridad",
      summary: "Sacerdote que sirvió a los pobres en París, formó al clero y fundó obras de caridad que aún llevan su nombre.",
      prayer: "San Vicente de Paúl, siervo de los pobres, ruega por nosotros.",
      seoTitle: "San Vicente de Paúl, patrono de la caridad | Fiesta 27 de septiembre",
      seoDescription: "San Vicente de Paúl sirvió a los pobres en París y fundó la Congregación de la Misión y las Hijas de la Caridad. Fiesta el 27 de septiembre.",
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
      { name: "Roman Martyrology, 16 October" },
      { name: "Catholic Encyclopedia, St. Margaret Mary Alacoque", href: "https://www.newadvent.org/cathen/09653a.htm" },
    ],
    en: {
      name: "Saint Margaret Mary Alacoque",
      title: "Visitation nun, apostle of the Sacred Heart",
      feast: "16 October",
      patronage: "Devotion to the Sacred Heart of Jesus",
      summary: "A Visitation nun of Paray-le-Monial whose life was given to the love of the Sacred Heart of Jesus.",
      quote: "What have I in heaven and what do I desire on earth, but Thee alone, O my God",
      prayer: "Saint Margaret Mary, apostle of the Sacred Heart, pray for us.",
      seoTitle: "Saint Margaret Mary Alacoque and the Sacred Heart | Feast 16 October",
      seoDescription: "Saint Margaret Mary Alacoque was a Visitation nun of Paray-le-Monial, entrusted with making known devotion to the Sacred Heart of Jesus. Feast October 16.",
      bio: [
        "The Roman Martyrology remembers Saint Margaret Mary Alacoque as a virgin who entered the Order of the Visitation of the Blessed Virgin Mary, advanced in holiness, and, endowed with mystical gifts, was especially devoted to the Most Sacred Heart of Jesus. She died at Paray-le-Monial on 17 October. Her memorial is kept on 16 October.",
        "The Catholic Encyclopedia records that she was born at Lhautecour, France, on 22 July 1647, and died at Paray-le-Monial on 17 October 1690. From childhood she loved the Blessed Sacrament. After her first Communion she practiced severe penance until paralysis confined her to bed for four years. She vowed to the Blessed Virgin that she would enter religious life, and she recovered.",
        "On 25 May 1671 she entered the Visitation convent at Paray, and in November 1672 she made her final vows. The Encyclopedia recounts that Christ entrusted her with the mission of making known the devotion to His Sacred Heart. She was told to establish the Holy Hour and to receive Holy Communion on the first Friday of each month. The Friday after the octave of Corpus Christi was appointed as the feast of the Sacred Heart.",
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
      seoTitle: "Santa Margarita María Alacoque y el Sagrado Corazón | Fiesta 16 de octubre",
      seoDescription: "Santa Margarita María Alacoque fue religiosa de la Visitación en Paray-le-Monial, llamada a dar a conocer la devoción al Sagrado Corazón. Fiesta el 16 de octubre.",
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
      { name: "Benedict XVI, canonization homily, 11 October 2009", href: "https://www.vatican.va/content/benedict-xvi/en/homilies/2009/documents/hf_ben-xvi_hom_20091011_canonizzazioni.html" },
      { name: "Dicastery for the Causes of Saints", href: "https://www.causesanti.va/it/santi-e-beati/josef-daamian-de-veuster.html" },
    ],
    en: {
      name: "Saint Damien of Molokai",
      title: "Priest of the Sacred Hearts, missionary to the lepers",
      feast: "10 May",
      patronage: "People with leprosy, and missionaries",
      summary: "A Belgian priest who went to Molokai and remained with the people quarantined there with leprosy.",
      prayer: "Saint Damien of Molokai, servant of the abandoned, pray for us.",
      seoTitle: "Saint Damien of Molokai, Missionary to the Lepers | Memorial 10 May",
      seoDescription: "Saint Damien de Veuster went to Molokai in 1873 and remained with people quarantined with leprosy. Memorial May 10 in the United States. A short life from Holy See sources.",
      bio: [
        "The Holy See's biography records that Jozef Damien De Veuster was born at Tremelo, Belgium, on 3 January 1840. He entered the Congregation of the Sacred Hearts of Jesus and Mary in 1859 and took the name Damien. In 1863 his brother, who was to leave for the Hawaiian Islands, fell ill, and Damien received permission to take his place. He landed in Honolulu on 19 March 1864 and was ordained a priest on 21 May.",
        "The Hawaiian government had ordered that people with leprosy be sent to Molokai. Bishop Louis Maigret did not want to send anyone under obedience, because the assignment could mean death. Four brothers volunteered. Damien was the first to leave, on 10 May 1873, for Kalaupapa. At his own request and that of the people there, he remained on Molokai.",
        "He contracted leprosy himself and died on 15 April 1889, at the age of 49, after sixteen years among the lepers. He was buried under the same pandanus tree where he had first slept on arriving. In 1936 his remains were taken to Louvain. The Holy See describes him above all as a Catholic missionary who identified closely with those abandoned on the island.",
        "Pope John Paul II beatified him in Brussels on 4 June 1995. Pope Benedict XVI canonized him on 11 October 2009. In the canonization homily, Benedict XVI said that Damien chose to go to Molokai, not without fear, and became a leper with the lepers in the last four years of his life.",
      ],
    },
    es: {
      name: "San Damián de Molokai",
      title: "Sacerdote de los Sagrados Corazones, misionero de los leprosos",
      feast: "10 de mayo",
      patronage: "Las personas con lepra y los misioneros",
      summary: "Sacerdote belga que fue a Molokai y permaneció con las personas allí recluidas por la lepra.",
      prayer: "San Damián de Molokai, servidor de los abandonados, ruega por nosotros.",
      seoTitle: "San Damián de Molokai, misionero de los leprosos | Memoria 10 de mayo",
      seoDescription: "San Damián de Veuster fue a Molokai en 1873 y permaneció con las personas recluidas por la lepra. Memoria el 10 de mayo en Estados Unidos. Una vida breve desde fuentes de la Santa Sede.",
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
      feast: "9 December",
      patronage: "Preaching the Gospel through modern media",
      summary: "An American bishop who preached the Gospel by radio and television, and who kept a daily Holy Hour before the Blessed Sacrament.",
      prayer: "Blessed Fulton Sheen, preacher of the Gospel, pray for us.",
      seoTitle: "Blessed Fulton Sheen, Preacher of the Gospel | Memorial 9 December",
      seoDescription: "Blessed Fulton Sheen was an American bishop who preached by radio and television and kept a daily Holy Hour. Memorial December 9. Beatified September 24, 2026.",
      bio: [
        "The Dicastery for the Causes of Saints records that Fulton John Sheen was born on 8 May 1895 in El Paso, Illinois, and died in New York on 9 December 1979. He was ordained a priest for the Diocese of Peoria on 20 September 1919. He later earned a doctorate in philosophy at the University of Louvain and taught at the Catholic University of America.",
        "From 1930 he hosted the radio program The Catholic Hour. In 1950 he became National Director of the Society for the Propagation of the Faith. In 1951 he was named auxiliary bishop of New York and began the television program Life Is Worth Living. The Dicastery notes that the program reached about thirty million viewers a week. In 1966 he was appointed Bishop of Rochester. In 1969 he retired and was named titular Archbishop of Newport.",
        "Vatican News records that a daily Holy Hour before the Eucharist marked his priesthood from the day of his ordination. Pope Benedict XVI declared him Venerable on 28 June 2012. The Dicastery records his beatification on 24 September 2026 in St. Louis, under Pope Leo XIV. His liturgical memorial is 9 December.",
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
    related: ["our-lady-of-guadalupe", "joseph", "therese-of-lisieux"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Luke 1-2 and John 19" },
      { name: "Catholic Encyclopedia, The Blessed Virgin Mary", href: "https://www.newadvent.org/cathen/15464b.htm" },
    ],
    en: {
      name: "Holy Mary, Mother of God",
      title: "Mother of Jesus Christ",
      feast: "1 January",
      patronage: "Mother of God, and mother of the faithful",
      summary: "The Virgin Mary, Mother of Jesus Christ, whom the Church confesses as Mother of God.",
      bio: [
        "The Catholic Encyclopedia states that the Blessed Virgin Mary is the mother of Jesus Christ, the mother of God. The chief sources for her life are the Gospels.",
        "Luke records that the angel Gabriel was sent to Mary at Nazareth, and that she answered, \"Behold the handmaid of the Lord.\" She conceived by the Holy Spirit, gave birth to Jesus, and pondered these things in her heart. At the wedding at Cana she told the servants, \"Do whatever he tells you.\" At the Cross, Jesus entrusted her to the beloved disciple.",
        "The Council of Ephesus in 431 confessed her as Theotokos, Mother of God. The Church keeps the Solemnity of Mary, Mother of God, on 1 January.",
      ],
      quote: "Behold the handmaid of the Lord; be it done to me according to thy word.",
      prayer: "Holy Mary, Mother of God, pray for us sinners.",
      seoTitle: "Holy Mary, Mother of God | Solemnity 1 January",
      seoDescription: "Holy Mary, Mother of God: the Virgin Mary, Mother of Jesus Christ. Solemnity on January 1. A short life from Scripture and Catholic sources.",
    },
    es: {
      name: "Santa María, Madre de Dios",
      title: "Madre de Jesucristo",
      feast: "1 de enero",
      patronage: "Madre de Dios y madre de los fieles",
      summary: "La Virgen María, Madre de Jesucristo, a quien la Iglesia confiesa como Madre de Dios.",
      bio: [
        "La Enciclopedia Católica afirma que la Bienaventurada Virgen María es la madre de Jesucristo, la madre de Dios. Las fuentes principales de su vida son los Evangelios.",
        "Lucas cuenta que el ángel Gabriel fue enviado a María en Nazaret, y que ella respondió: \"He aquí la esclava del Señor.\" Concibió por obra del Espíritu Santo, dio a luz a Jesús y guardaba estas cosas en su corazón. En las bodas de Caná dijo a los sirvientes: \"Haced lo que él os diga.\" Junto a la Cruz, Jesús la confió al discípulo amado.",
        "El Concilio de Éfeso, en el año 431, la confesó Theotokos, Madre de Dios. La Iglesia celebra la solemnidad de Santa María, Madre de Dios, el 1 de enero.",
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
      feast: "19 March",
      patronage: "Patron of the Catholic Church",
      summary: "The spouse of the Blessed Virgin Mary and foster-father of Jesus, a just man and a workman.",
      bio: [
        "The Catholic Encyclopedia calls Saint Joseph the spouse of the Blessed Virgin Mary and the foster-father of Our Lord Jesus Christ. The chief sources for his life are the first chapters of Matthew and Luke. Apocryphal stories about him are not reliable.",
        "Matthew calls Joseph a just man. When he learned that Mary was with child, he resolved to put her away privately, until an angel told him not to fear to take Mary as his wife. He took Mary into his home, went to Bethlehem, and later fled with the Child and his mother into Egypt. After Herod's death the family settled at Nazareth.",
        "The Gospels call him a tekton, a craftsman. The Encyclopedia notes that tradition, following Saint Justin, understands this as carpenter. Joseph is not mentioned during the public life of Jesus, and the Encyclopedia judges it likely that he died before that ministry began.",
        "In December 1870 Pope Pius IX declared Saint Joseph patron of the Catholic Church. His feast is 19 March.",
      ],
      prayer: "Saint Joseph, guardian of the Redeemer, pray for us.",
      seoTitle: "Saint Joseph, Patron of the Catholic Church | Feast 19 March",
      seoDescription: "Saint Joseph, spouse of Mary and foster-father of Jesus. Patron of the Catholic Church. Feast day March 19. A short life from Scripture and Catholic sources.",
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
      seoTitle: "San José, patrono de la Iglesia católica | Fiesta 19 de marzo",
      seoDescription: "San José, esposo de María y padre nutricio de Jesús. Patrono de la Iglesia católica. Fiesta el 19 de marzo. Una vida breve desde la Escritura y fuentes católicas.",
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
      feast: "25 August",
      patronage: "Theatrical performers and musicians",
      summary: "A Roman martyr whose feast is 25 August, honored as patron of actors and musicians.",
      bio: [
        "The Catholic Encyclopedia records that Genesius of Rome was a comedian, martyred under Diocletian in 286 or 303. His feast is 25 August. He is invoked against epilepsy and honored as patron of theatrical performers and of musicians.",
        "A later legend says that while performing before Diocletian he pretended to receive Baptism in order to mock Christian rites, then declared himself a Christian, and was tortured and beheaded. The Encyclopedia says the historic value of those Acts, dating from the seventh century, is very doubtful, and that even his existence has been questioned. He was nevertheless venerated at Rome in the fourth century, and a church in his honor was repaired by Gregory III in 741.",
      ],
      prayer: "Saint Genesius, martyr, pray for us.",
      seoTitle: "Saint Genesius of Rome, Patron of Actors | Feast 25 August",
      seoDescription: "Saint Genesius of Rome, martyr, feast day August 25, honored as patron of theatrical performers and musicians. What Catholic sources can and cannot prove.",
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
      seoTitle: "San Ginés de Roma, patrono de los actores | Fiesta 25 de agosto",
      seoDescription: "San Ginés de Roma, mártir, fiesta el 25 de agosto, honrado como patrono de actores y músicos. Lo que las fuentes católicas pueden y no pueden probar.",
    },
  },
  {
    slug: "pier-giorgio-frassati",
    related: ["carlo-acutis", "vincent-de-paul"],
    videos: [],
    sources: [
      { name: "Dicastery for the Causes of Saints, Pier Giorgio Frassati", href: "https://www.causesanti.va/it/santi-e-beati/pier-giorgio-frassati.html" },
      { name: "Leo XIV, canonization homily, 7 September 2025", href: "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20250907-omelia-frassati-acutis.html" },
    ],
    en: {
      name: "Saint Pier Giorgio Frassati",
      title: "Lay Dominican, servant of the poor",
      feast: "4 July",
      patronage: "Young lay Catholics",
      summary: "A young man of Turin who served the poor, loved the mountains, and died in 1925.",
      bio: [
        "The Dicastery for the Causes of Saints records that Pier Giorgio Frassati was born in Turin on 6 April 1901 and died there on 4 July 1925. He was a layman, active in Catholic associations, who gave himself to social work and to charity toward the poor and the sick, until a sudden paralysis took his life.",
        "The Holy See's canonization booklet records that he received First Communion as a child, studied mining engineering at the Polytechnic of Turin, and joined the Saint Vincent de Paul conferences. He spent much of his free time visiting poor families. In 1922 he entered the Dominican Third Order. He loved the mountains and belonged to the Italian Alpine Club.",
        "Pope John Paul II beatified him on 20 May 1990. Pope Leo XIV canonized him on 7 September 2025, together with Saint Carlo Acutis. In that homily, Leo XIV said Pier Giorgio met the Lord through school and church groups and witnessed to God by prayer, friendship, and charity. His liturgical memorial is 4 July.",
      ],
      prayer: "Saint Pier Giorgio Frassati, friend of the poor, pray for us.",
      seoTitle: "Saint Pier Giorgio Frassati | Feast Day 4 July",
      seoDescription: "Saint Pier Giorgio Frassati of Turin served the poor and died in 1925. Canonized September 7, 2025. Feast day July 4. A short life from Holy See sources.",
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
      seoTitle: "San Pier Giorgio Frassati | Fiesta 4 de julio",
      seoDescription: "San Pier Giorgio Frassati, de Turín, sirvió a los pobres y murió en 1925. Canonizado el 7 de septiembre de 2025. Fiesta el 4 de julio. Una vida breve desde fuentes de la Santa Sede.",
    },
  },
  {
    slug: "carlo-acutis",
    related: ["pier-giorgio-frassati", "margaret-mary-alacoque"],
    videos: [],
    sources: [
      { name: "Dicastery for the Causes of Saints, Carlo Acutis", href: "https://www.causesanti.va/it/santi-e-beati/carlo-acutis.html" },
      { name: "Leo XIV, canonization homily, 7 September 2025", href: "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20250907-omelia-frassati-acutis.html" },
    ],
    en: {
      name: "Saint Carlo Acutis",
      title: "Young apostle of the Eucharist",
      feast: "12 October",
      patronage: "Young people drawn to the Eucharist",
      summary: "A teenager of Milan who loved the Eucharist and died of leukemia in 2006.",
      bio: [
        "The Dicastery for the Causes of Saints records that Carlo Acutis was born in London on 3 May 1991 and died on 12 October 2006, at the age of fifteen. He was devoted to the Virgin Mary and the Eucharist, used computers for works of faith, and served the homeless and the poor.",
        "The family returned to Milan in 1991. He received First Communion on 16 June 1998 and Confirmation in 2003. The Dicastery records that the center of his life was daily encounter with the Lord in the Eucharist, and that he often repeated that the Eucharist was his highway to heaven. He created a traveling exhibition on Eucharistic miracles recognized by the Church, taught catechism, and helped with parish websites.",
        "In October 2006 he fell ill with leukemia and offered his life for the Pope and the Church. Pope Francis declared him Venerable in 2018 and beatified him in Assisi on 10 October 2020. Pope Leo XIV canonized him on 7 September 2025. His liturgical memorial is 12 October.",
      ],
      quote: "The Eucharist is my highway to heaven.",
      prayer: "Saint Carlo Acutis, friend of the Eucharist, pray for us.",
      seoTitle: "Saint Carlo Acutis, Apostle of the Eucharist | Feast 12 October",
      seoDescription: "Saint Carlo Acutis loved the Eucharist and died in 2006 at age 15. Canonized September 7, 2025. Feast day October 12. A short life from Holy See sources.",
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
      seoTitle: "San Carlo Acutis, apóstol de la Eucaristía | Fiesta 12 de octubre",
      seoDescription: "San Carlo Acutis amó la Eucaristía y murió en 2006 a los 15 años. Canonizado el 7 de septiembre de 2025. Fiesta el 12 de octubre. Una vida breve desde fuentes de la Santa Sede.",
    },
  },
  {
    slug: "padre-pio",
    slugEs: "san-pio-de-pietrelcina",
    related: ["francis-of-assisi", "maximilian-kolbe", "anthony-of-padua"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Padre Pio", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020616_padre-pio_en.html" },
      { name: "Roman Martyrology, 23 September" },
    ],
    en: {
      name: "Saint Padre Pio of Pietrelcina",
      title: "Capuchin priest of Pietrelcina",
      feast: "23 September",
      patronage: "The sick, and those who seek confession",
      summary: "A Capuchin priest who spent his life at San Giovanni Rotondo, hearing confessions and celebrating Mass.",
      bio: [
        "The Holy See's biography records that Padre Pio was born Francesco Forgione on 25 May 1887 at Pietrelcina, in the Archdiocese of Benevento, the son of Grazio Forgione and Maria Giuseppa De Nunzio. He was baptized the next day. At twelve he received Confirmation and made his First Holy Communion.",
        "On 6 January 1903 he entered the Capuchin novitiate at Morcone, took the name Brother Pio, and made solemn profession on 27 January 1907. He was ordained a priest on 10 August 1910 at Benevento. From September 1916 he lived at the friary of San Giovanni Rotondo until his death.",
        "His ministry was the spiritual direction of the faithful, the hearing of confessions, and the celebration of the Eucharist. The Holy See says the pinnacle of his apostolic activity was Holy Mass. In 1956 he opened the Casa Sollievo della Sofferenza, a house for the relief of suffering. For many years he bore the wounds of the stigmata. He died on 23 September 1968.",
        "Amid the admiration around him, the Holy See records that he would say: \"I only want to be a poor friar who prays.\" Pope John Paul II beatified him on 2 May 1999 and canonized him on 16 June 2002. His feast is 23 September.",
      ],
      quote: "I only want to be a poor friar who prays.",
      prayer: "Saint Pio of Pietrelcina, pray for us.",
      seoTitle: "Saint Padre Pio of Pietrelcina | Feast Day 23 September",
      seoDescription: "Saint Padre Pio of Pietrelcina was a Capuchin priest of San Giovanni Rotondo, known for confession, the Mass, and care for the sick. Feast day September 23.",
    },
    es: {
      name: "San Pío de Pietrelcina",
      title: "Sacerdote capuchino de Pietrelcina",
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
      seoTitle: "San Pío de Pietrelcina | Fiesta 23 de septiembre",
      seoDescription: "San Pío de Pietrelcina fue un sacerdote capuchino de San Giovanni Rotondo, conocido por la confesión, la Misa y el cuidado de los enfermos. Fiesta el 23 de septiembre.",
    },
  },
  {
    slug: "anthony-of-padua",
    slugEs: "san-antonio-de-padua",
    related: ["francis-of-assisi", "padre-pio", "jude-thaddeus"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Anthony of Padua", href: "https://www.newadvent.org/cathen/01556a.htm" },
      { name: "Pius XII, Exulta, Lusitania felix, 16 January 1946", href: "https://www.vatican.va/content/pius-xii/la/apost_letters/documents/hf_p-xii_apl_19460116_antonio-di-padova.html" },
      { name: "Roman Martyrology, 13 June" },
    ],
    en: {
      name: "Saint Anthony of Padua",
      title: "Franciscan preacher, Doctor of the Church",
      feast: "13 June",
      patronage: "Invoked for the recovery of things lost",
      summary: "A Franciscan preacher born in Lisbon, Doctor of the Church, who taught, preached, and died near Padua in 1231.",
      bio: [
        "The Catholic Encyclopedia records that Anthony was born at Lisbon in 1195 and baptized Ferdinand. He joined the Canons Regular of Saint Augustine, then in 1220 became a Friar Minor and took the name Anthony, desiring to preach to the Saracens.",
        "While living retired at Montepaolo, he was asked to preach when no one else was prepared. His learning astonished the friars, and his public preaching began. Saint Francis directed him to teach theology to the brethren. He taught at Bologna, Montpellier, and Toulouse, and became known as a preacher against the vices of his time.",
        "He died on 13 June 1231, at the age of thirty-six. The Encyclopedia notes the editor's correction that he died at Arcella, near Padua. Gregory IX inscribed him among the saints on 30 May 1232. Pope Pius XII declared him a Doctor of the Church on 16 January 1946.",
        "The Encyclopedia says he is especially invoked for the recovery of things lost, as the responsory of Friar Julian of Speyer already expressed: lost things are restored through his prayer. His feast is 13 June.",
      ],
      prayer: "Saint Anthony of Padua, pray for us.",
      seoTitle: "Saint Anthony of Padua, Finder of the Lost | Feast 13 June",
      seoDescription: "Saint Anthony of Padua was a Franciscan preacher and Doctor of the Church, invoked for things lost. Feast day June 13. A short life from Catholic sources.",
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
      seoTitle: "San Antonio de Padua, hallador de lo perdido | Fiesta 13 de junio",
      seoDescription: "San Antonio de Padua fue un predicador franciscano y Doctor de la Iglesia, invocado para hallar lo perdido. Fiesta el 13 de junio. Una vida breve desde fuentes católicas.",
    },
  },
  {
    slug: "maximilian-kolbe",
    related: ["padre-pio", "damien-of-molokai"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Maximilian Kolbe", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_19821010_massimiliano_kolbe_it.html" },
      { name: "John Paul II, canonization homily, 10 October 1982", href: "https://www.causesanti.va/it/santi-e-beati/massimiliano-maria-kolbe.html" },
    ],
    en: {
      name: "Saint Maximilian Kolbe",
      title: "Franciscan priest and martyr of charity",
      feast: "14 August",
      patronage: "Prisoners, and those devoted to the Immaculata",
      summary: "A Polish Franciscan priest who gave his life at Auschwitz in place of another prisoner.",
      bio: [
        "The Holy See's biography records that Maximilian Maria Kolbe was born at Zdunska Wola, Poland, on 8 January 1894, and baptized Raymond. He entered the Conventual Franciscans, was ordained a priest on 28 April 1918, and founded the Militia of the Immaculata on 16 October 1917.",
        "He founded the friary of Niepokalanow near Warsaw and, in 1930, a mission at Nagasaki. After the invasion of Poland he sheltered refugees at Niepokalanow. He was arrested on 17 February 1941 and later sent to Auschwitz.",
        "When prisoners were chosen to die of hunger, he offered himself in place of another man. After more than two weeks in the starvation bunker he was killed by injection on 14 August 1941. Pope Paul VI beatified him on 17 October 1971. Pope John Paul II canonized him as a martyr on 10 October 1982. His feast is 14 August.",
      ],
      prayer: "Saint Maximilian Kolbe, martyr of charity, pray for us.",
      seoTitle: "Saint Maximilian Kolbe, Martyr of Auschwitz | Feast 14 August",
      seoDescription: "Saint Maximilian Kolbe was a Polish Franciscan priest who died at Auschwitz in 1941 after offering his life for another prisoner. Feast day August 14.",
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
      seoTitle: "San Maximiliano Kolbe, mártir de Auschwitz | Fiesta 14 de agosto",
      seoDescription: "San Maximiliano Kolbe fue un sacerdote franciscano polaco que murió en Auschwitz en 1941 después de ofrecer su vida por otro prisionero. Fiesta el 14 de agosto.",
    },
  },
  {
    slug: "therese-of-lisieux",
    slugEs: "santa-teresita-del-nino-jesus",
    related: ["mary-mother-of-god", "margaret-mary-alacoque", "rita-of-cascia"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Therese of Lisieux", href: "https://www.newadvent.org/cathen/17721a.htm" },
      { name: "John Paul II, apostolic letter Divini Amoris Scientia, 19 October 1997", href: "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html" },
      { name: "John Paul II, homily proclaiming St. Therese a Doctor of the Church, 19 October 1997", href: "https://www.vatican.va/content/john-paul-ii/en/homilies/1997/documents/hf_jp-ii_hom_19101997.html" },
    ],
    en: {
      name: "Saint Thérèse of Lisieux",
      title: "Carmelite, Doctor of the Church",
      feast: "1 October",
      patronage: "The missions",
      summary: "A Carmelite of Lisieux, known as the Little Flower, who died in 1897 and was later named a Doctor of the Church.",
      bio: [
        "The Catholic Encyclopedia records that Therese Martin was born at Alencon, France, on 2 January 1873, and died at Lisieux on 30 September 1897. She was the ninth child of Louis and Zelie Martin. Five of their children entered religious life.",
        "At fifteen she entered the Carmel of Lisieux, where two of her sisters had gone before her. The account of her religious life is given in her autobiography, written in obedience to her superior and published after her death. The Encyclopedia says the book spread devotion to this saint of simplicity and of the perfect accomplishment of small duties.",
        "Pope Pius XI beatified her on 29 April 1923 and canonized her on 17 May 1925. On 14 December 1927 he proclaimed her patron of the missions, with Saint Francis Xavier. Pope John Paul II proclaimed her a Doctor of the Church on 19 October 1997.",
        "In that proclamation, John Paul II quoted her manuscript: \"at last I have found my vocation; my vocation is Love.\" He also recalled her desire to \"spend her heaven doing good on earth.\" Her feast is 1 October.",
      ],
      quote: "My vocation is Love.",
      prayer: "Saint Therese of the Child Jesus, pray for us.",
      seoTitle: "Saint Therese of Lisieux, the Little Flower | Feast 1 October",
      seoDescription: "Saint Therese of Lisieux was a Carmelite nun, the Little Flower, and a Doctor of the Church. Feast day October 1. A short life from Catholic sources.",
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
      seoTitle: "Santa Teresita del Niño Jesús, la Florecita | Fiesta 1 de octubre",
      seoDescription: "Santa Teresita del Niño Jesús, de Lisieux, fue carmelita, la Florecita y Doctora de la Iglesia. Fiesta el 1 de octubre. Una vida breve desde fuentes católicas.",
    },
  },
  {
    slug: "our-lady-of-guadalupe",
    slugEs: "nuestra-senora-de-guadalupe",
    related: ["mary-mother-of-god", "joseph", "jude-thaddeus"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, Shrine of Guadalupe", href: "https://www.newadvent.org/cathen/07043a.htm" },
      { name: "Vatican News, Blessed Virgin Mary of Guadalupe, 12 December", href: "https://www.vaticannews.va/en/saints/12/12/b--mary-virgin-of--guadalupe.html" },
      { name: "Holy See, biography of Saint Juan Diego", href: "https://www.vatican.va/content/dam/wss/news_services/liturgy/saints/ns_lit_doc_20020731_juan-diego_en.html" },
      { name: "Congregation for Divine Worship, decree on the feast of Our Lady of Guadalupe in the Americas, 25 March 1999", href: "https://press.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20000628_guadalupe_sp.html" },
    ],
    en: {
      name: "Our Lady of Guadalupe",
      title: "Mother of the true God",
      feast: "12 December",
      patronage: "Mexico, and the Americas",
      summary: "The Blessed Virgin Mary, who appeared at Tepeyac in 1531 and left her image on the tilma of Saint Juan Diego.",
      bio: [
        "Vatican News records that in 1531 the Blessed Virgin Mary appeared to Juan Diego, an indigenous convert, on Tepeyac Hill near what is now Mexico City. She presented herself as the Mother of the true God and asked that a sanctuary be built where he had seen her. The bishop did not at first believe him.",
        "The Catholic Encyclopedia recounts the same tradition, which it calls long-standing and constant. On 12 December 1531, Juan Diego found roses blooming on the hill in winter. When he opened his tilma before Bishop Zumarraga, the roses fell, and the image of the Virgin Mother appeared on the cloak. The Encyclopedia notes that Benedict XIV decreed Our Lady of Guadalupe the national patron and made 12 December a feast.",
        "The Holy See's biography of Saint Juan Diego records that the Blessed Mother told him to take the flowers to the bishop as proof, and that the image remained impressed on his mantle. Juan Diego was canonized by Pope John Paul II on 31 July 2002.",
        "In 1999 the Holy See established 12 December as a feast of Our Lady of Guadalupe throughout the Americas. In 2002 the celebration was inscribed in the General Roman Calendar. Her feast is 12 December.",
      ],
      quote: "What road is this thou takest, son?",
      prayer: "Our Lady of Guadalupe, Mother of the true God, pray for us.",
      seoTitle: "Our Lady of Guadalupe | Feast Day 12 December",
      seoDescription: "Our Lady of Guadalupe appeared at Tepeyac in 1531 and left her image on the tilma of Saint Juan Diego. Feast day December 12. A short account from Catholic sources.",
    },
    es: {
      name: "Nuestra Señora de Guadalupe",
      title: "Madre del Dios verdadero",
      feast: "12 de diciembre",
      patronage: "México y las Américas",
      summary: "La Bienaventurada Virgen María, que se apareció en el Tepeyac en 1531 y dejó su imagen en la tilma de San Juan Diego.",
      bio: [
        "Vatican News recoge que en 1531 la Bienaventurada Virgen María se apareció a Juan Diego, un indígena convertido, en el cerro del Tepeyac, cerca de la actual Ciudad de México. Se presentó como la Madre del Dios verdadero y pidió que se construyera un santuario en el lugar donde la había visto. El obispo al principio no le creyó.",
        "La Enciclopedia Católica cuenta la misma tradición, que llama antigua y constante. El 12 de diciembre de 1531, Juan Diego halló rosas florecidas en el cerro en pleno invierno. Cuando abrió su tilma ante el obispo Zumárraga, cayeron las rosas y apareció en el manto la imagen de la Virgen Madre. La Enciclopedia señala que Benedicto XIV declaró a Nuestra Señora de Guadalupe patrona nacional e hizo fiesta el 12 de diciembre.",
        "La biografía de San Juan Diego publicada por la Santa Sede recoge que la Madre de Dios le dijo que llevara las flores al obispo como prueba, y que la imagen quedó impresa en su manto. Juan Diego fue canonizado por el Papa Juan Pablo II el 31 de julio de 2002.",
        "En 1999 la Santa Sede estableció el 12 de diciembre como fiesta de Nuestra Señora de Guadalupe en todo el continente americano. En 2002 la celebración fue inscrita en el Calendario Romano General. Su fiesta es el 12 de diciembre.",
      ],
      quote: "¿Qué camino es este que tomas, hijo?",
      prayer: "Nuestra Señora de Guadalupe, Madre del Dios verdadero, ruega por nosotros.",
      seoTitle: "Nuestra Señora de Guadalupe | Fiesta 12 de diciembre",
      seoDescription: "Nuestra Señora de Guadalupe se apareció en el Tepeyac en 1531 y dejó su imagen en la tilma de San Juan Diego. Fiesta el 12 de diciembre. Un relato breve desde fuentes católicas.",
    },
  },
  {
    slug: "jude-thaddeus",
    slugEs: "san-judas-tadeo",
    related: ["michael-the-archangel", "our-lady-of-guadalupe", "anthony-of-padua"],
    videos: [],
    sources: [
      { name: "Sacred Scripture, Luke 6:16, Acts 1:13, John 14:22, and the Epistle of Jude" },
      { name: "Roman Martyrology, 28 October" },
      { name: "Catholic Encyclopedia, Epistle of St. Jude", href: "https://www.newadvent.org/cathen/08542b.htm" },
      { name: "Catholic Encyclopedia, The Brethren of the Lord", href: "https://www.newadvent.org/cathen/02767a.htm" },
    ],
    en: {
      name: "Saint Jude Thaddeus",
      title: "Apostle",
      feast: "28 October",
      patronage: "Widely invoked in desperate and difficult causes",
      summary: "One of the Twelve Apostles, called Thaddeus in Matthew and Mark, and Jude in Luke and Acts.",
      bio: [
        "The Gospels name this apostle among the Twelve. Matthew and Mark call him Thaddeus. Luke and Acts call him Jude of James. John calls him Judas, not the Iscariot. The Catholic Encyclopedia judges it most highly probable that this Jude is the author of the Epistle of Jude, who styles himself the servant of Jesus Christ and the brother of James.",
        "The Encyclopedia notes that most Catholic commentators identify him with the Jude named among the brethren of the Lord. Beyond the apostolic lists and the Epistle, the New Testament gives little further detail about his life.",
        "The Roman Martyrology keeps his feast with Saint Simon on 28 October. It records that Thaddeus, who is called Jude, preached the Gospel in Mesopotamia, and that the two apostles later entered Persia, converted a great multitude, and underwent martyrdom. The Encyclopedia treats later traditional details of his preaching with caution, while affirming his place among the Apostles and the canonicity of his Epistle.",
        "The faithful widely invoke Saint Jude in desperate and difficult causes. His feast is 28 October.",
      ],
      quote: "Jude, the servant of Jesus Christ and brother of James.",
      prayer: "Saint Jude Thaddeus, apostle of hope, pray for us.",
      seoTitle: "Saint Jude Thaddeus, Apostle | Feast Day 28 October",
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
      { name: "Roman Martyrology, 29 September" },
    ],
    en: {
      name: "Saint Michael the Archangel",
      title: "Prince of the heavenly host",
      feast: "29 September",
      patronage: "The Church, and protection against evil",
      summary: "The archangel named in Scripture, who fought the dragon and stands for the people of God.",
      bio: [
        "The Catholic Encyclopedia explains that the name Michael means \"Who is like God?\" Scripture names him four times. In Daniel he is one of the chief princes, the helper of God's people. In the Epistle of Jude he is the archangel who contended with the devil. In Revelation, Michael and his angels fight the dragon.",
        "Following these passages, Christian tradition gives him four offices: to fight against Satan, to rescue the souls of the faithful especially at the hour of death, to be the champion of God's people, and to call souls to judgment. The Roman Liturgy calls him Prince of the heavenly host.",
        "The Encyclopedia records early veneration at Rome, including the dedication of a basilica of Saint Michael on 29 September. In the Middle Ages that day was kept as a holy day. He is represented as an angelic warrior, often with the words Quis ut Deus on his shield.",
        "The Church keeps the feast of Saints Michael, Gabriel, and Raphael on 29 September.",
      ],
      prayer: "Saint Michael the Archangel, defend us in battle.",
      seoTitle: "Saint Michael the Archangel | Feast Day 29 September",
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
    related: ["anthony-of-padua", "padre-pio", "mary-mother-of-god"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Francis of Assisi", href: "https://www.newadvent.org/cathen/06221a.htm" },
      { name: "Roman Martyrology, 4 October" },
    ],
    en: {
      name: "Saint Francis of Assisi",
      title: "Founder of the Friars Minor",
      feast: "4 October",
      patronage: "The Franciscan Order, and the poor",
      summary: "The poor man of Assisi who rebuilt the Church by the Gospel, founded the Friars Minor, and died in 1226.",
      bio: [
        "The Catholic Encyclopedia records that Francis was born at Assisi in 1181 or 1182, the son of the merchant Pietro Bernardone, and died there on 3 October 1226. In youth he loved pleasure and display. After captivity in Perugia and a failed military venture, he began to seek God in prayer.",
        "While praying before the crucifix in the ruined chapel of Saint Damian, he heard Christ speaking from the San Damiano crucifix: \"Go, Francis, and repair my Church in ruins.\" He later understood that call as a mission to the Church. In 1208, hearing the Gospel of the sending of the disciples, he took poverty as his rule of life and began to preach penance.",
        "Pope Innocent III gave verbal approval to his way of life. Francis founded the Friars Minor, received Saint Clare at the Porziuncola, and later formed the Brothers and Sisters of Penance. The Encyclopedia notes that the legend of his birth in a stable dates only from the fifteenth century.",
        "He died at the Porziuncola on 3 October 1226. His feast is 4 October.",
      ],
      quote: "Go, Francis, and repair my Church in ruins.",
      prayer: "Saint Francis of Assisi, pray for us.",
      seoTitle: "Saint Francis of Assisi | Feast Day 4 October",
      seoDescription: "Saint Francis of Assisi founded the Friars Minor and died in 1226. Feast day October 4. A short life from the Catholic Encyclopedia.",
    },
    es: {
      name: "San Francisco de Asís",
      title: "Fundador de los Frailes Menores",
      feast: "4 de octubre",
      patronage: "La Orden franciscana y los pobres",
      summary: "El pobre de Asís que reparó la Iglesia por el Evangelio, fundó a los Frailes Menores y murió en 1226.",
      bio: [
        "La Enciclopedia Católica recoge que Francisco nació en Asís en 1181 o 1182, hijo del mercader Pietro Bernardone, y murió allí el 3 de octubre de 1226. En su juventud amó el placer y el lucimiento. Después del cautiverio en Perugia y de un intento militar fallido, comenzó a buscar a Dios en la oración.",
        "Mientras rezaba ante el crucifijo de la capilla en ruinas de San Damián, oyó a Cristo hablar desde el crucifijo de San Damián: «Ve, Francisco, y repara mi Iglesia en ruinas». Más tarde entendió esa llamada como una misión hacia la Iglesia. En 1208, al oír el Evangelio del envío de los discípulos, tomó la pobreza como regla de vida y comenzó a predicar la penitencia.",
        "El Papa Inocencio III aprobó de viva voz su forma de vida. Francisco fundó a los Frailes Menores, recibió a Santa Clara en la Porciúncula y más tarde formó a los Hermanos y Hermanas de la Penitencia. La Enciclopedia señala que la leyenda de su nacimiento en un establo data solo del siglo XV.",
        "Murió en la Porciúncula el 3 de octubre de 1226. Su fiesta es el 4 de octubre.",
      ],
      quote: "Ve, Francisco, y repara mi Iglesia en ruinas.",
      prayer: "San Francisco de Asís, ruega por nosotros.",
      seoTitle: "San Francisco de Asís | Fiesta 4 de octubre",
      seoDescription: "San Francisco de Asís fundó a los Frailes Menores y murió en 1226. Fiesta el 4 de octubre. Una vida breve desde la Enciclopedia Católica.",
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
      feast: "22 May",
      patronage: "Impossible and desperate causes",
      summary: "An Augustinian nun of Cascia, known in Spain as the saint of impossible causes.",
      bio: [
        "The Catholic Encyclopedia records that Rita was born at Rocca Porena, in the Diocese of Spoleto, in 1386, and died at the Augustinian convent of Cascia in 1456. The Dicastery for the Causes of Saints gives the years 1381 to 1457. The sources differ on the dates; both keep her feast on 22 May.",
        "The Encyclopedia says she wished to become a nun, but in obedience to her parents she married. After her husband's death she tried to dissuade her sons from revenge. She later entered the Augustinian convent at Cascia, excelled in mortification, and became widely known for the efficacy of her prayers.",
        "Urban VIII permitted her Mass and Office in 1637. Because of the miracles reported at her intercession, she received in Spain the title La Santa de los imposibles, the saint of impossible causes. Pope Leo XIII canonized her on 24 May 1900.",
        "She is represented holding roses, and sometimes with a wound in her forehead. Her feast is 22 May.",
      ],
      prayer: "Saint Rita of Cascia, pray for us.",
      seoTitle: "Saint Rita of Cascia, Saint of Impossible Causes | Feast 22 May",
      seoDescription: "Saint Rita of Cascia was an Augustinian nun, invoked in impossible causes. Canonized in 1900. Feast day May 22. A short life from Catholic sources.",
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
      seoTitle: "Santa Rita de Casia, santa de los imposibles | Fiesta 22 de mayo",
      seoDescription: "Santa Rita de Casia fue una religiosa agustina, invocada en las causas imposibles. Canonizada en 1900. Fiesta el 22 de mayo. Una vida breve desde fuentes católicas.",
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
      feast: "22 October",
      patronage: "World Youth Day, and the new evangelization",
      summary: "The Polish pope who served the Church from 1978 to 2005, and who was canonized in 2014.",
      bio: [
        "The Holy See's biographical profile records that Karol Jozef Wojtyla was born in Wadowice, Poland, on 18 May 1920. During the Nazi occupation he worked in a quarry and a chemical factory, and began clandestine seminary studies in 1942. He was ordained a priest in Krakow on 1 November 1946.",
        "Pius XII named him auxiliary bishop of Krakow in 1958. Paul VI named him archbishop of Krakow in 1964 and a cardinal in 1967. He took part in the Second Vatican Council. On 16 October 1978 he was elected Pope, and on 22 October he began his ministry as universal Pastor.",
        "The Holy See records 104 international apostolic journeys, the promulgation of the Catechism of the Catholic Church, and the beginning of World Youth Day. On 13 May 1981 an attempt was made on his life in Saint Peter's Square. He died on 2 April 2005.",
        "Pope Benedict XVI beatified him on 1 May 2011. Pope Francis canonized him on 27 April 2014. His memorial is 22 October.",
      ],
      prayer: "Saint John Paul II, pray for us.",
      seoTitle: "Saint John Paul II, Pope | Memorial 22 October",
      seoDescription: "Saint John Paul II was pope from 1978 to 2005 and was canonized on April 27, 2014. Memorial October 22. A short life from Holy See sources.",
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
      seoTitle: "San Juan Pablo II, papa | Memoria 22 de octubre",
      seoDescription: "San Juan Pablo II fue papa de 1978 a 2005 y fue canonizado el 27 de abril de 2014. Memoria el 22 de octubre. Una vida breve desde fuentes de la Santa Sede.",
    },
  },
];

export function getSaint(slug: string) {
  return SAINTS.find((s) => s.slug === slug || s.slugEs === slug);
}

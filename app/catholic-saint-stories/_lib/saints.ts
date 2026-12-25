import type { Lang } from "./seo";

/* Catholic Saint Stories saint pages.
   Add a saint by appending one record: slug, titles, video links, a sourced bio, and the sources used.
   Bios stay within what the listed Catholic sources actually say. */

export type SaintVideo = { kind: "instagram" | "facebook"; href: string };
export type SaintSource = { name: string; href?: string };

export type SaintCopy = {
  name: string;
  title: string;
  feast: string;
  summary: string;
  bio: string[];
};

export type Saint = {
  slug: string;
  videos: SaintVideo[];
  sources: SaintSource[];
  en: SaintCopy;
  es: SaintCopy;
};

export const SAINT_PATHS = {
  en: "/catholic-saint-stories/saints",
  es: "/catholic-saint-stories/santos",
} as const;

export function saintPath(lang: Lang, slug: string) {
  return `${SAINT_PATHS[lang]}/${slug}`;
}

export const SAINTS: Saint[] = [
  {
    slug: "sebastian",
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
      summary: "A Roman martyr, buried on the Via Appia, remembered by the Church on 20 January.",
      bio: [
        "The Roman Martyrology remembers Saint Sebastian as a martyr who, according to Saint Ambrose, was born at Milan, went to Rome while the persecutions were raging, and suffered martyrdom there. He was buried at Rome on the same day.",
        "The Catholic Encyclopedia states that little more than the fact of his martyrdom can be proved. The Depositio martyrum of 354 records that he was buried on the Via Appia. Saint Ambrose also says that Sebastian came from Milan and was already venerated there in his time.",
        "Later Acts, written about the beginning of the fifth century, tell a fuller story: that he was an officer in the imperial bodyguard, helped Christians in secret, was shot with arrows, and was later beaten to death. The Catholic Encyclopedia judged those later details unhistorical. The earliest known image of him, a mosaic from about 682, shows a grown, bearded man in court dress and does not show arrows.",
        "In 367 a basilica was built over his grave. He is invoked as a protector against plague. His feast is 20 January.",
      ],
    },
    es: {
      name: "San Sebastián",
      title: "Mártir de Roma",
      feast: "20 de enero",
      summary: "Mártir romano, sepultado en la Vía Apia, recordado por la Iglesia el 20 de enero.",
      bio: [
        "El Martirologio Romano recuerda a San Sebastián como mártir que, según San Ambrosio, nació en Milán, fue a Roma cuando arreciaban las persecuciones y allí padeció el martirio. Fue sepultado en Roma ese mismo día.",
        "La Enciclopedia Católica afirma que poco más puede probarse, fuera del hecho de su martirio. El Depositio martyrum del año 354 registra que fue sepultado en la Vía Apia. San Ambrosio dice también que Sebastián venía de Milán y que ya era venerado allí en su tiempo.",
        "Unas Actas posteriores, escritas hacia comienzos del siglo V, cuentan una historia más amplia: que era oficial de la guardia imperial, que ayudaba en secreto a los cristianos, que fue asaeteado y más tarde muerto a golpes. La Enciclopedia Católica juzgó esos detalles posteriores como no históricos. La imagen más antigua que se conoce de él, un mosaico de hacia el año 682, muestra a un hombre adulto, barbado y en traje de corte, sin flechas.",
        "En el año 367 se construyó una basílica sobre su tumba. Se le invoca como protector contra la peste. Su fiesta es el 20 de enero.",
      ],
    },
  },
  {
    slug: "vincent-de-paul",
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
      summary: "A priest who served the poor in Paris, formed the clergy, and founded works of charity that still bear his name.",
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
      summary: "Sacerdote que sirvió a los pobres en París, formó al clero y fundó obras de caridad que aún llevan su nombre.",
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
      summary: "A Visitation nun of Paray-le-Monial whose life was given to the love of the Sacred Heart of Jesus.",
      bio: [
        "The Roman Martyrology remembers Saint Margaret Mary Alacoque as a virgin who entered the Order of the Visitation of the Blessed Virgin Mary, advanced in holiness, and, endowed with mystical gifts, was especially devoted to the Most Sacred Heart of Jesus. She died at Paray-le-Monial on 17 October. Her memorial is kept on 16 October.",
        "The Catholic Encyclopedia records that she was born at Lhautecour, France, on 22 July 1647, and died at Paray-le-Monial on 17 October 1690. From childhood she loved the Blessed Sacrament. After her first Communion she practiced severe penance until paralysis confined her to bed for four years. She vowed to the Blessed Virgin that she would enter religious life, and she recovered.",
        "On 25 May 1671 she entered the Visitation convent at Paray, and in November 1672 she made her final vows. The Encyclopedia recounts that Christ entrusted her with the mission of making known the devotion to His Sacred Heart. She was told to establish the Holy Hour and to receive Holy Communion on the first Friday of each month. The Friday after the octave of Corpus Christi was appointed as the feast of the Sacred Heart.",
        "Her community at first treated her as a visionary. Her obedience, humility, and charity toward those who opposed her eventually prevailed. Leo XII declared her Venerable in 1824, Pius IX declared her Blessed in 1864, and Benedict XV canonized her in 1920.",
      ],
    },
    es: {
      name: "Santa Margarita María de Alacoque",
      title: "Religiosa de la Visitación, apóstol del Sagrado Corazón",
      feast: "16 de octubre",
      summary: "Religiosa de la Visitación en Paray-le-Monial, cuya vida se entregó al amor del Sagrado Corazón de Jesús.",
      bio: [
        "El Martirologio Romano recuerda a Santa Margarita María de Alacoque como virgen que entró en la Orden de la Visitación de la Bienaventurada Virgen María, avanzó en la santidad y, adornada con dones místicos, se dedicó de modo especial al Sacratísimo Corazón de Jesús. Murió en Paray-le-Monial el 17 de octubre. Su memoria se celebra el 16 de octubre.",
        "La Enciclopedia Católica recoge que nació en Lhautecour, Francia, el 22 de julio de 1647, y murió en Paray-le-Monial el 17 de octubre de 1690. Desde niña amó el Santísimo Sacramento. Después de su primera Comunión practicó una penitencia severa, hasta que una parálisis la tuvo en cama cuatro años. Hizo voto a la Santísima Virgen de entrar en la vida religiosa, y sanó.",
        "El 25 de mayo de 1671 entró en el convento de la Visitación de Paray, y en noviembre de 1672 hizo sus votos finales. La Enciclopedia cuenta que Cristo le confió la misión de dar a conocer la devoción a su Sagrado Corazón. Se le pidió establecer la Hora Santa y recibir la Sagrada Comunión el primer viernes de cada mes. El viernes después de la octava de Corpus Christi fue señalado como fiesta del Sagrado Corazón.",
        "Al principio su comunidad la trató como visionaria. Su obediencia, su humildad y su caridad hacia quienes se le oponían acabaron prevaleciendo. León XII la declaró Venerable en 1824, Pío IX la declaró Beata en 1864, y Benedicto XV la canonizó en 1920.",
      ],
    },
  },
  {
    slug: "damien-of-molokai",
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
      feast: "15 April",
      summary: "A Belgian priest who went to Molokai and remained with the people quarantined there with leprosy.",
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
      feast: "15 de abril",
      summary: "Sacerdote belga que fue a Molokai y permaneció con las personas allí recluidas por la lepra.",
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
      summary: "An American bishop who preached the Gospel by radio and television, and who kept a daily Holy Hour before the Blessed Sacrament.",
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
      summary: "Obispo estadounidense que predicó el Evangelio por radio y televisión, y que guardaba cada día una Hora Santa ante el Santísimo Sacramento.",
      bio: [
        "El Dicasterio de las Causas de los Santos recoge que Fulton John Sheen nació el 8 de mayo de 1895 en El Paso, Illinois, y murió en Nueva York el 9 de diciembre de 1979. Fue ordenado sacerdote para la Diócesis de Peoria el 20 de septiembre de 1919. Más tarde obtuvo el doctorado en filosofía en la Universidad de Lovaina y enseñó en la Catholic University of America.",
        "Desde 1930 dirigió el programa de radio The Catholic Hour. En 1950 fue nombrado director nacional de la Sociedad para la Propagación de la Fe. En 1951 fue nombrado obispo auxiliar de Nueva York y comenzó el programa de televisión Life Is Worth Living. El Dicasterio señala que el programa llegó a unos treinta millones de espectadores por semana. En 1966 fue nombrado obispo de Rochester. En 1969 se retiró y fue nombrado arzobispo titular de Newport.",
        "Vatican News recoge que una Hora Santa diaria ante la Eucaristía marcó su sacerdocio desde el día de su ordenación. El Papa Benedicto XVI lo declaró Venerable el 28 de junio de 2012. El Dicasterio registra su beatificación el 24 de septiembre de 2026 en San Luis, bajo el Papa León XIV. Su memoria litúrgica es el 9 de diciembre.",
      ],
    },
  },
];

export function getSaint(slug: string) {
  return SAINTS.find((s) => s.slug === slug);
}

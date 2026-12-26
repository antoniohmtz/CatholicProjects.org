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
  related: string[];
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
      seoDescription: "Who was Saint Sebastian? A Roman martyr buried on the Via Appia, invoked against plague. Feast day 20 January. A short life from Catholic sources.",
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
      patronage: "Invocado como protector contra la peste",
      summary: "Mártir romano, sepultado en la Vía Apia, recordado por la Iglesia el 20 de enero.",
      prayer: "San Sebastián, mártir de Cristo, ruega por nosotros.",
      seoTitle: "San Sebastián, mártir de Roma | Fiesta 20 de enero",
      seoDescription: "¿Quién fue San Sebastián? Mártir romano sepultado en la Vía Apia, invocado contra la peste. Fiesta el 20 de enero. Una vida breve desde fuentes católicas.",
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
      seoDescription: "Saint Vincent de Paul served the poor in Paris and founded the Congregation of the Mission and the Daughters of Charity. Feast day 27 September.",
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
      seoDescription: "Saint Margaret Mary Alacoque was a Visitation nun of Paray-le-Monial, entrusted with making known devotion to the Sacred Heart of Jesus. Feast 16 October.",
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
      patronage: "La devoción al Sagrado Corazón de Jesús",
      summary: "Religiosa de la Visitación en Paray-le-Monial, cuya vida se entregó al amor del Sagrado Corazón de Jesús.",
      quote: "¿Qué tengo yo en el cielo y qué deseo en la tierra, sino a Ti solo, Dios mío?",
      prayer: "Santa Margarita María, apóstol del Sagrado Corazón, ruega por nosotros.",
      seoTitle: "Santa Margarita María de Alacoque y el Sagrado Corazón | Fiesta 16 de octubre",
      seoDescription: "Santa Margarita María de Alacoque fue religiosa de la Visitación en Paray-le-Monial, llamada a dar a conocer la devoción al Sagrado Corazón. Fiesta el 16 de octubre.",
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
      feast: "15 April",
      patronage: "People with leprosy, and missionaries",
      summary: "A Belgian priest who went to Molokai and remained with the people quarantined there with leprosy.",
      prayer: "Saint Damien of Molokai, servant of the abandoned, pray for us.",
      seoTitle: "Saint Damien of Molokai, Missionary to the Lepers | Feast 15 April",
      seoDescription: "Saint Damien de Veuster went to Molokai in 1873 and remained with people quarantined with leprosy. Feast day 15 April. A short life from Holy See sources.",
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
      patronage: "Las personas con lepra y los misioneros",
      summary: "Sacerdote belga que fue a Molokai y permaneció con las personas allí recluidas por la lepra.",
      prayer: "San Damián de Molokai, servidor de los abandonados, ruega por nosotros.",
      seoTitle: "San Damián de Molokai, misionero de los leprosos | Fiesta 15 de abril",
      seoDescription: "San Damián de Veuster fue a Molokai en 1873 y permaneció con las personas recluidas por la lepra. Fiesta el 15 de abril. Una vida breve desde fuentes de la Santa Sede.",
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
      seoDescription: "Blessed Fulton Sheen was an American bishop who preached by radio and television and kept a daily Holy Hour. Memorial 9 December. Beatified 24 September 2026.",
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
    related: ["joseph", "therese-of-lisieux"],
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
      seoDescription: "Holy Mary, Mother of God: the Virgin Mary, Mother of Jesus Christ. Solemnity on 1 January. A short life from Scripture and Catholic sources.",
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
      seoDescription: "Saint Joseph, spouse of Mary and foster-father of Jesus. Patron of the Catholic Church. Feast day 19 March. A short life from Scripture and Catholic sources.",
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
      seoDescription: "Saint Genesius of Rome, martyr, feast day 25 August, honored as patron of theatrical performers and musicians. What Catholic sources can and cannot prove.",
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
      seoDescription: "Saint Pier Giorgio Frassati of Turin served the poor and died in 1925. Canonized 7 September 2025. Feast day 4 July. A short life from Holy See sources.",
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
      seoDescription: "Saint Carlo Acutis loved the Eucharist and died in 2006 at age 15. Canonized 7 September 2025. Feast day 12 October. A short life from Holy See sources.",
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
    related: ["maximilian-kolbe", "anthony-of-padua"],
    videos: [],
    sources: [
      { name: "Holy See, biography of Padre Pio", href: "https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20020616_padre-pio_en.html" },
    ],
    en: {
      name: "Saint Padre Pio",
      title: "Capuchin priest of Pietrelcina",
      feast: "23 September",
      patronage: "The sick, and those who seek confession",
      summary: "A Capuchin priest who spent his life at San Giovanni Rotondo, hearing confessions and celebrating Mass.",
      bio: [
        "The Holy See's biography records that Padre Pio was born Francesco Forgione on 25 May 1887 at Pietrelcina. He entered the Capuchin novitiate at Morcone in 1903 and was ordained a priest on 10 August 1910. From September 1916 he lived at San Giovanni Rotondo until his death.",
        "His ministry was the spiritual direction of the faithful, the hearing of confessions, and the celebration of the Eucharist. The Holy See says the pinnacle of his apostolic activity was Holy Mass. In 1956 he opened the Casa Sollievo della Sofferenza, a house for the relief of suffering. He bore the wounds of the stigmata for many years. He died on 23 September 1968.",
        "Pope John Paul II beatified him on 2 May 1999 and canonized him on 16 June 2002. His feast is 23 September.",
      ],
      quote: "I only want to be a poor friar who prays.",
      prayer: "Saint Pio of Pietrelcina, pray for us.",
      seoTitle: "Saint Padre Pio of Pietrelcina | Feast Day 23 September",
      seoDescription: "Saint Padre Pio was a Capuchin priest of San Giovanni Rotondo, known for confession, the Mass, and care for the sick. Feast day 23 September.",
    },
    es: {
      name: "San Pío de Pietrelcina",
      title: "Sacerdote capuchino de Pietrelcina",
      feast: "23 de septiembre",
      patronage: "Los enfermos y quienes buscan la confesión",
      summary: "Sacerdote capuchino que pasó su vida en San Giovanni Rotondo, confesando y celebrando la Misa.",
      bio: [
        "La biografía de la Santa Sede recoge que el Padre Pío nació como Francesco Forgione el 25 de mayo de 1887 en Pietrelcina. Entró en el noviciado capuchino de Morcone en 1903 y fue ordenado sacerdote el 10 de agosto de 1910. Desde septiembre de 1916 vivió en San Giovanni Rotondo hasta su muerte.",
        "Su ministerio fue la dirección espiritual de los fieles, la confesión y la celebración de la Eucaristía. La Santa Sede dice que la cumbre de su actividad apostólica fue la Santa Misa. En 1956 abrió la Casa Sollievo della Sofferenza, una casa para el alivio del sufrimiento. Llevó las llagas de los estigmas durante muchos años. Murió el 23 de septiembre de 1968.",
        "El Papa Juan Pablo II lo beatificó el 2 de mayo de 1999 y lo canonizó el 16 de junio de 2002. Su fiesta es el 23 de septiembre.",
      ],
      quote: "Solo quiero ser un pobre fraile que reza.",
      prayer: "San Pío de Pietrelcina, ruega por nosotros.",
      seoTitle: "San Pío de Pietrelcina | Fiesta 23 de septiembre",
      seoDescription: "San Pío de Pietrelcina fue un sacerdote capuchino de San Giovanni Rotondo, conocido por la confesión, la Misa y el cuidado de los enfermos. Fiesta el 23 de septiembre.",
    },
  },
  {
    slug: "anthony-of-padua",
    related: ["fulton-sheen", "padre-pio"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Anthony of Padua", href: "https://www.newadvent.org/cathen/01556a.htm" },
    ],
    en: {
      name: "Saint Anthony of Padua",
      title: "Franciscan preacher, Doctor of the Church",
      feast: "13 June",
      patronage: "Franciscan preachers",
      summary: "A Franciscan preacher born in Lisbon, who taught and preached and died near Padua in 1231.",
      bio: [
        "The Catholic Encyclopedia records that Anthony was born at Lisbon in 1195 and baptized Ferdinand. He joined the Canons Regular of Saint Augustine, then in 1220 became a Friar Minor and took the name Anthony, desiring to preach to the Saracens.",
        "While living retired at Montepaolo, he was asked to preach when no one else was prepared. His learning astonished the friars, and his public preaching began. Saint Francis directed him to teach theology to the brethren. He taught at Bologna, Montpellier, and Toulouse, and became known as a preacher against the vices of his time.",
        "He died on 13 June 1231, at the age of thirty-six. The Encyclopedia notes the editor's correction that he died at Arcella, near Padua. His feast is 13 June.",
      ],
      prayer: "Saint Anthony of Padua, pray for us.",
      seoTitle: "Saint Anthony of Padua, Franciscan Preacher | Feast 13 June",
      seoDescription: "Saint Anthony of Padua was a Franciscan preacher and Doctor of the Church, born in Lisbon. Feast day 13 June. A short life from the Catholic Encyclopedia.",
    },
    es: {
      name: "San Antonio de Padua",
      title: "Predicador franciscano, Doctor de la Iglesia",
      feast: "13 de junio",
      patronage: "Los predicadores franciscanos",
      summary: "Predicador franciscano nacido en Lisboa, que enseñó y predicó y murió cerca de Padua en 1231.",
      bio: [
        "La Enciclopedia Católica recoge que Antonio nació en Lisboa en 1195 y fue bautizado como Fernando. Entró entre los Canónigos Regulares de San Agustín y en 1220 se hizo fraile menor y tomó el nombre de Antonio, deseando predicar a los sarracenos.",
        "Mientras vivía retirado en Montepaolo, le pidieron que predicara cuando nadie más estaba preparado. Su saber asombró a los frailes, y comenzó su predicación pública. San Francisco le encargó enseñar teología a los hermanos. Enseñó en Bolonia, Montpellier y Toulouse, y fue conocido como predicador contra los vicios de su tiempo.",
        "Murió el 13 de junio de 1231, a los treinta y seis años. La Enciclopedia recoge la corrección del editor: murió en Arcella, cerca de Padua. Su fiesta es el 13 de junio.",
      ],
      prayer: "San Antonio de Padua, ruega por nosotros.",
      seoTitle: "San Antonio de Padua, predicador franciscano | Fiesta 13 de junio",
      seoDescription: "San Antonio de Padua fue un predicador franciscano y Doctor de la Iglesia, nacido en Lisboa. Fiesta el 13 de junio. Una vida breve desde la Enciclopedia Católica.",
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
      seoDescription: "Saint Maximilian Kolbe was a Polish Franciscan priest who died at Auschwitz in 1941 after offering his life for another prisoner. Feast day 14 August.",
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
    related: ["mary-mother-of-god", "margaret-mary-alacoque"],
    videos: [],
    sources: [
      { name: "Catholic Encyclopedia, St. Therese of Lisieux", href: "https://www.newadvent.org/cathen/17721a.htm" },
    ],
    en: {
      name: "Saint Therese of Lisieux",
      title: "Carmelite, Doctor of the Church",
      feast: "1 October",
      patronage: "The missions",
      summary: "A Carmelite of Lisieux, known as the Little Flower, who died in 1897 and was later named a Doctor of the Church.",
      bio: [
        "The Catholic Encyclopedia records that Therese Martin was born at Alencon, France, on 2 January 1873, and died at Lisieux on 30 September 1897. She was the ninth child of Louis and Zelie Martin. Five of their children entered religious life.",
        "At fifteen she entered the Carmel of Lisieux, where two of her sisters had gone before her. The account of her religious life is given in her autobiography, written in obedience to her superior and published after her death. The Encyclopedia says the book spread devotion to this saint of simplicity and of the perfect accomplishment of small duties.",
        "Her cause was introduced in 1914. After the Encyclopedia article was published, she was canonized and later declared a Doctor of the Church. Her feast is 1 October.",
      ],
      prayer: "Saint Therese of the Child Jesus, pray for us.",
      seoTitle: "Saint Therese of Lisieux, the Little Flower | Feast 1 October",
      seoDescription: "Saint Therese of Lisieux was a Carmelite nun, the Little Flower, and a Doctor of the Church. Feast day 1 October. A short life from the Catholic Encyclopedia.",
    },
    es: {
      name: "Santa Teresita de Lisieux",
      title: "Carmelita, Doctora de la Iglesia",
      feast: "1 de octubre",
      patronage: "Las misiones",
      summary: "Carmelita de Lisieux, conocida como la Florecita, que murió en 1897 y más tarde fue nombrada Doctora de la Iglesia.",
      bio: [
        "La Enciclopedia Católica recoge que Teresa Martin nació en Alencon, Francia, el 2 de enero de 1873, y murió en Lisieux el 30 de septiembre de 1897. Fue la novena hija de Luis y Celia Martin. Cinco de sus hijos entraron en la vida religiosa.",
        "A los quince años entró en el Carmelo de Lisieux, donde ya estaban dos de sus hermanas. El relato de su vida religiosa está en su autobiografía, escrita por obediencia a su superiora y publicada después de su muerte. La Enciclopedia dice que el libro difundió la devoción a esta santa de la sencillez y del cumplimiento perfecto de los deberes pequeños.",
        "Su causa se introdujo en 1914. Después de publicado el artículo de la Enciclopedia, fue canonizada y más tarde declarada Doctora de la Iglesia. Su fiesta es el 1 de octubre.",
      ],
      prayer: "Santa Teresita del Niño Jesús, ruega por nosotros.",
      seoTitle: "Santa Teresita de Lisieux, la Florecita | Fiesta 1 de octubre",
      seoDescription: "Santa Teresita de Lisieux fue una carmelita, la Florecita, y Doctora de la Iglesia. Fiesta el 1 de octubre. Una vida breve desde la Enciclopedia Católica.",
    },
  },
];

export function getSaint(slug: string) {
  return SAINTS.find((s) => s.slug === slug);
}

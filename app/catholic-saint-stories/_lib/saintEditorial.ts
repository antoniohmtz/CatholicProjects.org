import type { Lang } from "./seo";
import { SAINTS, getSaint, type Saint } from "./saints";

export type SaintCategory = "martyrs" | "young" | "marian" | "doctors" | "miracle";

export type StoryBeat = { heading: string; body: string };

export type SaintEditorialCopy = {
  lived: string;
  hook: string;
  beats: StoryBeat[];
  whyToday: string;
};

export type SaintEditorial = {
  categories: SaintCategory[];
  monogram: string;
  feastMonth: number;
  feastDay: number;
  search: string[];
  en: SaintEditorialCopy;
  es: SaintEditorialCopy;
};

export const CATEGORY_ORDER: SaintCategory[] = ["martyrs", "young", "marian", "doctors", "miracle"];

export const CATEGORY_LABELS: Record<Lang, Record<SaintCategory | "all", string>> = {
  en: {
    all: "All",
    martyrs: "Martyrs",
    young: "Young Saints",
    marian: "Marian & Angels",
    doctors: "Doctors & Mystics",
    miracle: "Miracle Workers",
  },
  es: {
    all: "Todos",
    martyrs: "Mártires",
    young: "Santos jóvenes",
    marian: "María y los ángeles",
    doctors: "Doctores y místicos",
    miracle: "Santos de milagros",
  },
};

/* Editorial overlay for the saint library. Facts stay inside the sourced bios
   already recorded in saints.ts. This file only shapes how those lives are read. */
export const SAINT_EDITORIAL: Record<string, SaintEditorial> = {
  sebastian: {
    categories: ["martyrs"],
    monogram: "S",
    feastMonth: 1,
    feastDay: 20,
    search: ["sebastian", "sebastián", "plague", "peste", "rome", "roma", "martyr", "mártir", "soldier", "soldado"],
    en: {
      lived: "Rome, early Church",
      hook: "A Roman martyr, buried on the Via Appia, invoked against plague.",
      beats: [
        { heading: "A martyr remembered in Rome", body: "The Roman Martyrology remembers Saint Sebastian as a martyr who, according to Saint Ambrose, was born at Milan, went to Rome during the persecutions, and suffered martyrdom there. He was buried at Rome on the same day." },
        { heading: "What the earliest sources can prove", body: "The Catholic Encyclopedia states that little more than the fact of his martyrdom can be proved. The Depositio martyrum of 354 records his burial on the Via Appia. Later Acts tell a fuller account of arrows and the imperial guard; the Encyclopedia judged those details unhistorical." },
        { heading: "A grave that became a basilica", body: "In 367 a basilica was built over his grave. The earliest known image, a mosaic from about 682, shows a grown, bearded man in court dress. He is invoked as a protector against plague. His feast is 20 January." },
      ],
      whyToday: "Sebastian stands for fidelity when public pressure demands a quieter faith. The Church keeps his name not because every later legend can be proved, but because a martyr’s witness is enough.",
    },
    es: {
      lived: "Roma, Iglesia primera",
      hook: "Mártir romano, sepultado en la Vía Apia, invocado contra la peste.",
      beats: [
        { heading: "Un mártir recordado en Roma", body: "El Martirologio Romano recuerda a San Sebastián como mártir que, según San Ambrosio, nació en Milán, fue a Roma durante las persecuciones y allí padeció el martirio. Fue sepultado en Roma ese mismo día." },
        { heading: "Lo que pueden probar las fuentes más antiguas", body: "La Enciclopedia Católica afirma que poco más puede probarse, fuera del hecho de su martirio. El Depositio martyrum del año 354 registra su sepultura en la Vía Apia. Unas Actas posteriores cuentan flechas y la guardia imperial; la Enciclopedia juzgó esos detalles como no históricos." },
        { heading: "Una tumba que se volvió basílica", body: "En el año 367 se construyó una basílica sobre su tumba. La imagen más antigua, un mosaico de hacia el 682, muestra a un hombre adulto, barbado y en traje de corte. Se le invoca como protector contra la peste. Su fiesta es el 20 de enero." },
      ],
      whyToday: "Sebastián representa la fidelidad cuando la presión pública pide una fe más callada. La Iglesia guarda su nombre no porque cada leyenda posterior pueda probarse, sino porque el testimonio de un mártir basta.",
    },
  },
  "vincent-de-paul": {
    categories: [],
    monogram: "V",
    feastMonth: 9,
    feastDay: 27,
    search: ["vincent", "vicente", "paul", "paúl", "poor", "pobres", "charity", "caridad", "paris", "parís"],
    en: {
      lived: "1580–1660",
      hook: "The priest who recognized Christ in anyone who suffered.",
      beats: [
        { heading: "A priest given to the poor", body: "The Roman Martyrology remembers Saint Vincent de Paul as a priest who devoted himself to the poor in Paris. In anyone who suffered, he recognized the countenance of his Lord. He founded the Congregation of the Mission and, with Saint Louise de Marillac, the Daughters of Charity." },
        { heading: "From Gascony to the galleys", body: "The Catholic Encyclopedia records that he was born at Pouy in Gascony in 1580, though some authorities have said 1576, and that he died in Paris on 27 September 1660. He was ordained in 1600. In 1605 he was captured by pirates and sold as a slave in Tunis, and escaped in 1607." },
        { heading: "Works that still bear his name", body: "He served as a parish priest, founded the first conference of charity, preached country missions, and cared for galley convicts. He formed priests through retreats and seminaries. Benedict XIII declared him Blessed in 1729; Clement XII canonized him in 1737. His feast is 27 September." },
      ],
      whyToday: "Vincent’s holiness was practical: find the person in front of you, and treat that person as Christ. Parishes still live from that rule.",
    },
    es: {
      lived: "1580–1660",
      hook: "El sacerdote que reconocía a Cristo en cualquiera que sufría.",
      beats: [
        { heading: "Un sacerdote entregado a los pobres", body: "El Martirologio Romano recuerda a San Vicente de Paúl como sacerdote que se entregó a los pobres en París. En cualquiera que sufría reconocía el rostro de su Señor. Fundó la Congregación de la Misión y, con Santa Luisa de Marillac, las Hijas de la Caridad." },
        { heading: "De Gascuña a las galeras", body: "La Enciclopedia Católica recoge que nació en Pouy, en Gascuña, en 1580, aunque algunos autores han dicho 1576, y que murió en París el 27 de septiembre de 1660. Fue ordenado en 1600. En 1605 lo capturaron unos piratas y fue vendido como esclavo en Túnez; escapó en 1607." },
        { heading: "Obras que aún llevan su nombre", body: "Sirvió como párroco, fundó la primera conferencia de caridad, predicó misiones en el campo y atendió a los galeotes. Formó sacerdotes con retiros y seminarios. Benedicto XIII lo declaró Beato en 1729; Clemente XII lo canonizó en 1737. Su fiesta es el 27 de septiembre." },
      ],
      whyToday: "La santidad de Vicente era concreta: encontrar a la persona que tienes delante y tratarla como a Cristo. Las parroquias todavía viven de esa regla.",
    },
  },
  "margaret-mary-alacoque": {
    categories: ["doctors"],
    monogram: "M",
    feastMonth: 10,
    feastDay: 16,
    search: ["margaret", "margarita", "alacoque", "sacred heart", "sagrado corazón", "visitation", "visitación", "holy hour", "hora santa"],
    en: {
      lived: "1647–1690",
      hook: "The Visitation nun entrusted with the love of the Sacred Heart.",
      beats: [
        { heading: "A life given to the Sacred Heart", body: "The Roman Martyrology remembers Saint Margaret Mary Alacoque as a virgin of the Visitation who, endowed with mystical gifts, was especially devoted to the Most Sacred Heart of Jesus. She died at Paray-le-Monial. Her memorial is 16 October." },
        { heading: "Paray-le-Monial", body: "The Catholic Encyclopedia records that she was born on 22 July 1647 and died on 17 October 1690. She entered the Visitation at Paray in 1671. Christ entrusted her with making known devotion to His Sacred Heart, the Holy Hour, and Holy Communion on the first Friday of each month." },
        { heading: "Obedience that outlasted suspicion", body: "Her community at first treated her as a visionary. Her humility and charity toward those who opposed her prevailed. Leo XII declared her Venerable, Pius IX declared her Blessed, and Benedict XV canonized her in 1920." },
      ],
      whyToday: "The Sacred Heart devotion she carried is still a school of reparation and trust. First Fridays and the Holy Hour remain ordinary Catholic practices because a hidden nun said yes.",
    },
    es: {
      lived: "1647–1690",
      hook: "La religiosa de la Visitación a quien se confió el amor del Sagrado Corazón.",
      beats: [
        { heading: "Una vida entregada al Sagrado Corazón", body: "El Martirologio Romano recuerda a Santa Margarita María Alacoque como virgen de la Visitación que, adornada con dones místicos, se dedicó de modo especial al Sacratísimo Corazón de Jesús. Murió en Paray-le-Monial. Su memoria es el 16 de octubre." },
        { heading: "Paray-le-Monial", body: "La Enciclopedia Católica recoge que nació el 22 de julio de 1647 y murió el 17 de octubre de 1690. Entró en la Visitación de Paray en 1671. Cristo le confió dar a conocer la devoción a su Sagrado Corazón, la Hora Santa y la Comunión el primer viernes de cada mes." },
        { heading: "Una obediencia más fuerte que la sospecha", body: "Al principio su comunidad la trató como visionaria. Su humildad y su caridad hacia quienes se le oponían prevalecieron. León XII la declaró Venerable, Pío IX la declaró Beata y Benedicto XV la canonizó en 1920." },
      ],
      whyToday: "La devoción al Sagrado Corazón que ella llevó sigue siendo escuela de reparación y confianza. Los primeros viernes y la Hora Santa siguen siendo prácticas católicas ordinarias porque una religiosa escondida dijo sí.",
    },
  },
  "damien-of-molokai": {
    categories: [],
    monogram: "D",
    feastMonth: 5,
    feastDay: 10,
    search: ["damien", "damián", "damian", "molokai", "leprosy", "lepra", "hawaii", "hawai", "missionary", "misionero", "healing", "sanación", "sanacion"],
    en: {
      lived: "1840–1889",
      hook: "The priest who remained with the people quarantined on Molokai.",
      beats: [
        { heading: "From Tremelo to Honolulu", body: "The Holy See records that Jozef Damien De Veuster was born in Belgium on 3 January 1840. He entered the Congregation of the Sacred Hearts, took the name Damien, and in 1863 received permission to take his sick brother’s place in the Hawaiian mission. He was ordained in 1864." },
        { heading: "Kalaupapa", body: "People with leprosy had been sent to Molokai. Four brothers volunteered. Damien was the first to leave, on 10 May 1873. At his own request and that of the people there, he remained." },
        { heading: "A leper with the lepers", body: "He contracted leprosy and died on 15 April 1889, after sixteen years on the island. John Paul II beatified him in 1995. Benedict XVI canonized him in 2009, saying Damien became a leper with the lepers in the last four years of his life. In the United States his memorial is 10 May. April 15 is the date in the Roman Martyrology and the universal calendar." },
      ],
      whyToday: "Damien refused to serve the abandoned from a safe distance. His life still asks whether Christian charity stays when the work becomes costly.",
    },
    es: {
      lived: "1840–1889",
      hook: "El sacerdote que permaneció con las personas recluidas en Molokai.",
      beats: [
        { heading: "De Tremelo a Honolulu", body: "La Santa Sede recoge que Jozef Damien De Veuster nació en Bélgica el 3 de enero de 1840. Entró en la Congregación de los Sagrados Corazones, tomó el nombre de Damián y en 1863 obtuvo permiso para ocupar el lugar de su hermano enfermo en la misión de Hawái. Fue ordenado en 1864." },
        { heading: "Kalaupapa", body: "Las personas con lepra habían sido enviadas a Molokai. Cuatro hermanos se ofrecieron. Damián fue el primero en partir, el 10 de mayo de 1873. A petición suya y de las personas de allí, permaneció." },
        { heading: "Leproso con los leprosos", body: "Contrajo la lepra y murió el 15 de abril de 1889, después de dieciséis años en la isla. Juan Pablo II lo beatificó en 1995. Benedicto XVI lo canonizó en 2009 y dijo que Damián se hizo leproso con los leprosos en los últimos cuatro años de su vida. En Estados Unidos su memoria es el 10 de mayo. El 15 de abril es la fecha del Martirologio Romano y del calendario universal." },
      ],
      whyToday: "Damián se negó a servir a los abandonados desde una distancia segura. Su vida todavía pregunta si la caridad cristiana permanece cuando el trabajo se vuelve costoso.",
    },
  },
  "fulton-sheen": {
    categories: ["doctors"],
    monogram: "F",
    feastMonth: 12,
    feastDay: 9,
    search: ["fulton", "sheen", "bishop", "obispo", "television", "televisión", "radio", "holy hour", "hora santa", "preaching", "predicación"],
    en: {
      lived: "1895–1979",
      hook: "The bishop who preached to millions and kept a daily Holy Hour.",
      beats: [
        { heading: "A priest of Peoria", body: "The Dicastery for the Causes of Saints records that Fulton John Sheen was born on 8 May 1895 in El Paso, Illinois, and died in New York on 9 December 1979. He was ordained in 1919, earned a doctorate at Louvain, and taught at the Catholic University of America." },
        { heading: "Radio, then television", body: "From 1930 he hosted The Catholic Hour. In 1951 he began Life Is Worth Living, which the Dicastery says reached about thirty million viewers a week. He later served as Bishop of Rochester and retired as titular Archbishop of Newport." },
        { heading: "The Holy Hour first", body: "Vatican News records that a daily Holy Hour before the Eucharist marked his priesthood from ordination. Benedict XVI declared him Venerable in 2012. He was beatified on 24 September 2026. His memorial is 9 December." },
      ],
      whyToday: "Sheen used the newest media of his century without letting the camera replace the chapel. That order — prayer first, then the microphone — is still the Catholic way to speak in public.",
    },
    es: {
      lived: "1895–1979",
      hook: "El obispo que predicó a millones y guardó cada día una Hora Santa.",
      beats: [
        { heading: "Un sacerdote de Peoria", body: "El Dicasterio de las Causas de los Santos recoge que Fulton John Sheen nació el 8 de mayo de 1895 en El Paso, Illinois, y murió en Nueva York el 9 de diciembre de 1979. Fue ordenado en 1919, obtuvo el doctorado en Lovaina y enseñó en la Catholic University of America." },
        { heading: "Radio, luego televisión", body: "Desde 1930 dirigió The Catholic Hour. En 1951 comenzó Life Is Worth Living, que según el Dicasterio llegó a unos treinta millones de espectadores por semana. Más tarde fue obispo de Rochester y se retiró como arzobispo titular de Newport." },
        { heading: "Primero, la Hora Santa", body: "Vatican News recoge que una Hora Santa diaria ante la Eucaristía marcó su sacerdocio desde la ordenación. Benedicto XVI lo declaró Venerable en 2012. Fue beatificado el 24 de septiembre de 2026. Su memoria es el 9 de diciembre." },
      ],
      whyToday: "Sheen usó los medios más nuevos de su siglo sin dejar que la cámara sustituyera la capilla. Ese orden — primero la oración, después el micrófono — sigue siendo el modo católico de hablar en público.",
    },
  },
  "mary-mother-of-god": {
    categories: ["marian"],
    monogram: "M",
    feastMonth: 1,
    feastDay: 1,
    search: ["mary", "maría", "maria", "mother of god", "madre de dios", "theotokos", "virgin", "virgen", "christmas", "navidad"],
    en: {
      lived: "The Gospels",
      hook: "The Virgin Mary, whom the Church confesses as Mother of God.",
      beats: [
        { heading: "Mother of Jesus Christ", body: "The Catholic Encyclopedia states that the Blessed Virgin Mary is the mother of Jesus Christ, the mother of God. The chief sources for her life are the Gospels." },
        { heading: "Handmaid of the Lord", body: "Luke records that Gabriel was sent to Mary at Nazareth, and that she answered, “Behold the handmaid of the Lord.” She conceived by the Holy Spirit, gave birth to Jesus, and pondered these things in her heart. At Cana she told the servants, “Do whatever he tells you.” At the Cross, Jesus entrusted her to the beloved disciple." },
        { heading: "Theotokos", body: "The Council of Ephesus in 431 confessed her as Theotokos, Mother of God. The Church keeps the Solemnity of Mary, Mother of God, on 1 January." },
      ],
      whyToday: "Every Marian feast returns the Church to the Incarnation. To honor Mary is to confess that the Son of God truly took flesh.",
    },
    es: {
      lived: "Los Evangelios",
      hook: "La Virgen María, a quien la Iglesia confiesa como Madre de Dios.",
      beats: [
        { heading: "Madre de Jesucristo", body: "La Enciclopedia Católica afirma que la Bienaventurada Virgen María es la madre de Jesucristo, la madre de Dios. Las fuentes principales de su vida son los Evangelios." },
        { heading: "La esclava del Señor", body: "Lucas cuenta que Gabriel fue enviado a María en Nazaret, y que ella respondió: “He aquí la esclava del Señor.” Concibió por obra del Espíritu Santo, dio a luz a Jesús y guardaba estas cosas en su corazón. En Caná dijo a los sirvientes: “Haced lo que él os diga.” Junto a la Cruz, Jesús la confió al discípulo amado." },
        { heading: "Theotokos", body: "El Concilio de Éfeso, en el año 431, la confesó Theotokos, Madre de Dios. La Iglesia celebra la solemnidad de Santa María, Madre de Dios, el 1 de enero." },
      ],
      whyToday: "Cada fiesta mariana devuelve a la Iglesia a la Encarnación. Honrar a María es confesar que el Hijo de Dios tomó carne de verdad.",
    },
  },
  joseph: {
    categories: [],
    monogram: "J",
    feastMonth: 3,
    feastDay: 19,
    search: ["joseph", "josé", "jose", "carpenter", "carpintero", "guardian", "custodio", "church", "iglesia", "holy family", "sagrada familia"],
    en: {
      lived: "The Gospels",
      hook: "The just man who guarded Mary and the Child.",
      beats: [
        { heading: "Spouse and foster-father", body: "The Catholic Encyclopedia calls Saint Joseph the spouse of the Blessed Virgin Mary and the foster-father of Our Lord Jesus Christ. The chief sources for his life are the first chapters of Matthew and Luke. Apocryphal stories about him are not reliable." },
        { heading: "A just man", body: "Matthew calls Joseph a just man. When he learned that Mary was with child, he resolved to put her away privately, until an angel told him not to fear. He took Mary into his home, went to Bethlehem, fled into Egypt, and later settled at Nazareth." },
        { heading: "Patron of the Church", body: "The Gospels call him a tekton, a craftsman; tradition understands this as carpenter. In December 1870 Pius IX declared Saint Joseph patron of the Catholic Church. His feast is 19 March." },
      ],
      whyToday: "Joseph teaches a holiness that is quiet, obedient, and protective. Families and the Church still need that kind of strength.",
    },
    es: {
      lived: "Los Evangelios",
      hook: "El hombre justo que custodió a María y al Niño.",
      beats: [
        { heading: "Esposo y padre nutricio", body: "La Enciclopedia Católica llama a San José esposo de la Bienaventurada Virgen María y padre nutricio de Nuestro Señor Jesucristo. Las fuentes principales de su vida son los primeros capítulos de Mateo y Lucas. Los relatos apócrifos sobre él no son fiables." },
        { heading: "Un hombre justo", body: "Mateo llama a José hombre justo. Cuando supo que María esperaba un hijo, resolvió dejarla en secreto, hasta que un ángel le dijo que no temiera. La tomó consigo, fue a Belén, huyó a Egipto y más tarde se estableció en Nazaret." },
        { heading: "Patrono de la Iglesia", body: "Los Evangelios lo llaman tekton, artesano; la tradición lo entiende como carpintero. En diciembre de 1870 Pío IX declaró a San José patrono de la Iglesia católica. Su fiesta es el 19 de marzo." },
      ],
      whyToday: "José enseña una santidad callada, obediente y protectora. Las familias y la Iglesia todavía necesitan esa clase de fortaleza.",
    },
  },
  genesius: {
    categories: ["martyrs"],
    monogram: "G",
    feastMonth: 8,
    feastDay: 25,
    search: ["genesius", "ginés", "gines", "actors", "actores", "musicians", "músicos", "rome", "roma", "martyr", "mártir"],
    en: {
      lived: "Rome, 3rd–4th century",
      hook: "The Roman martyr honored as patron of actors and musicians.",
      beats: [
        { heading: "A feast on 25 August", body: "The Catholic Encyclopedia records that Genesius of Rome was a comedian, martyred under Diocletian in 286 or 303. His feast is 25 August. He is invoked against epilepsy and honored as patron of theatrical performers and of musicians." },
        { heading: "Legend and caution", body: "A later legend says that while performing before Diocletian he pretended to receive Baptism in order to mock Christian rites, then declared himself a Christian. The Encyclopedia says the historic value of those seventh-century Acts is very doubtful, and that even his existence has been questioned." },
        { heading: "Venerated at Rome", body: "He was nevertheless venerated at Rome in the fourth century, and a church in his honor was repaired by Gregory III in 741. The Church keeps his name even where later stories cannot be proved." },
      ],
      whyToday: "Genesius is a patron for people who live by performance. His feast asks whether the roles we play in public match the faith we claim.",
    },
    es: {
      lived: "Roma, siglos III–IV",
      hook: "El mártir romano honrado como patrono de actores y músicos.",
      beats: [
        { heading: "Una fiesta el 25 de agosto", body: "La Enciclopedia Católica recoge que Ginés de Roma fue un comediante, martirizado bajo Diocleciano en 286 o 303. Su fiesta es el 25 de agosto. Se le invoca contra la epilepsia y se le honra como patrono de los actores y de los músicos." },
        { heading: "Leyenda y cautela", body: "Una leyenda posterior dice que, actuando ante Diocleciano, fingió recibir el Bautismo para burlarse de los ritos cristianos y luego se declaró cristiano. La Enciclopedia dice que el valor histórico de esas Actas del siglo VII es muy dudoso, y que incluso se ha puesto en duda su existencia." },
        { heading: "Venerado en Roma", body: "Aun así, fue venerado en Roma en el siglo IV, y Gregorio III restauró en 741 una iglesia en su honor. La Iglesia guarda su nombre incluso donde los relatos posteriores no pueden probarse." },
      ],
      whyToday: "Ginés es patrono de quienes viven de la representación. Su fiesta pregunta si los papeles que hacemos en público coinciden con la fe que decimos tener.",
    },
  },
  "pier-giorgio-frassati": {
    categories: ["young"],
    monogram: "P",
    feastMonth: 7,
    feastDay: 4,
    search: ["pier", "giorgio", "frassati", "turin", "turín", "youth", "young", "jóvenes", "jovenes", "mountains", "montaña", "poor", "pobres"],
    en: {
      lived: "1901–1925",
      hook: "A young man of Turin who served the poor and loved the mountains.",
      beats: [
        { heading: "Turin, 1901–1925", body: "The Dicastery for the Causes of Saints records that Pier Giorgio Frassati was born in Turin on 6 April 1901 and died there on 4 July 1925. He was a layman who gave himself to charity toward the poor and the sick, until a sudden paralysis took his life." },
        { heading: "Study, friendship, and the poor", body: "He studied mining engineering, joined the Saint Vincent de Paul conferences, and spent much of his free time visiting poor families. In 1922 he entered the Dominican Third Order. He loved the mountains and belonged to the Italian Alpine Club." },
        { heading: "Canonized with Carlo Acutis", body: "John Paul II beatified him in 1990. Leo XIV canonized him on 7 September 2025, together with Saint Carlo Acutis, saying Pier Giorgio witnessed to God by prayer, friendship, and charity. His memorial is 4 July." },
      ],
      whyToday: "Frassati shows that ordinary young Catholic life — study, friends, sport, and the poor — can be a complete path to holiness.",
    },
    es: {
      lived: "1901–1925",
      hook: "Un joven de Turín que sirvió a los pobres y amó la montaña.",
      beats: [
        { heading: "Turín, 1901–1925", body: "El Dicasterio de las Causas de los Santos recoge que Pier Giorgio Frassati nació en Turín el 6 de abril de 1901 y murió allí el 4 de julio de 1925. Fue un laico que se entregó a la caridad con los pobres y los enfermos, hasta que una parálisis fulminante le quitó la vida." },
        { heading: "Estudio, amistad y los pobres", body: "Estudió ingeniería de minas, entró en las conferencias de San Vicente de Paúl y usaba gran parte de su tiempo libre para visitar a familias pobres. En 1922 recibió el hábito de la Tercera Orden dominicana. Amaba la montaña y perteneció al Club Alpino Italiano." },
        { heading: "Canonizado con Carlo Acutis", body: "Juan Pablo II lo beatificó en 1990. León XIV lo canonizó el 7 de septiembre de 2025, junto con San Carlo Acutis, y dijo que Pier Giorgio dio testimonio de Dios con la oración, la amistad y la caridad. Su memoria es el 4 de julio." },
      ],
      whyToday: "Frassati muestra que la vida católica joven y ordinaria — estudio, amigos, deporte y los pobres — puede ser un camino completo hacia la santidad.",
    },
  },
  "carlo-acutis": {
    categories: ["young"],
    monogram: "C",
    feastMonth: 10,
    feastDay: 12,
    search: ["carlo", "acutis", "eucharist", "eucaristía", "eucaristia", "youth", "young", "jóvenes", "jovenes", "milan", "milán", "internet"],
    en: {
      lived: "1991–2006",
      hook: "The teenager who called the Eucharist his highway to heaven.",
      beats: [
        { heading: "A short life centered on the Eucharist", body: "The Dicastery for the Causes of Saints records that Carlo Acutis was born in London on 3 May 1991 and died on 12 October 2006, at fifteen. He was devoted to the Virgin Mary and the Eucharist, used computers for works of faith, and served the homeless and the poor." },
        { heading: "Milan", body: "The family returned to Milan in 1991. He received First Communion in 1998. The center of his life was daily encounter with the Lord in the Eucharist. He created a traveling exhibition on Eucharistic miracles, taught catechism, and helped with parish websites." },
        { heading: "Offered for the Church", body: "In October 2006 he fell ill with leukemia and offered his life for the Pope and the Church. Francis beatified him in Assisi in 2020. Leo XIV canonized him on 7 September 2025. His memorial is 12 October." },
      ],
      whyToday: "Carlo is a saint for a generation that lives online. He used those tools for the Eucharist and for the poor, and he kept daily Mass at the center.",
    },
    es: {
      lived: "1991–2006",
      hook: "El adolescente que llamó a la Eucaristía su autopista al cielo.",
      beats: [
        { heading: "Una vida breve centrada en la Eucaristía", body: "El Dicasterio de las Causas de los Santos recoge que Carlo Acutis nació en Londres el 3 de mayo de 1991 y murió el 12 de octubre de 2006, a los quince años. Fue muy devoto de la Virgen y de la Eucaristía, usó la informática para obras de fe y sirvió a las personas sin hogar y a los pobres." },
        { heading: "Milán", body: "La familia volvió a Milán en 1991. Recibió la Primera Comunión en 1998. El centro de su vida era el encuentro diario con el Señor en la Eucaristía. Preparó una muestra sobre milagros eucarísticos, enseñó catecismo y ayudó con sitios web parroquiales." },
        { heading: "Ofrecido por la Iglesia", body: "En octubre de 2006 enfermó de leucemia y ofreció su vida por el Papa y por la Iglesia. Francisco lo beatificó en Asís en 2020. León XIV lo canonizó el 7 de septiembre de 2025. Su memoria es el 12 de octubre." },
      ],
      whyToday: "Carlo es un santo para una generación que vive en línea. Usó esas herramientas para la Eucaristía y para los pobres, y mantuvo la Misa diaria en el centro.",
    },
  },
  "padre-pio": {
    categories: ["doctors", "miracle"],
    monogram: "P",
    feastMonth: 9,
    feastDay: 23,
    search: ["padre pio", "pío", "pio", "pietrelcina", "confession", "confesión", "confesion", "stigmata", "estigmas", "sick", "enfermos", "healing", "sanación", "mass", "misa"],
    en: {
      lived: "1887–1968",
      hook: "The Capuchin who wanted only to be a poor friar who prays.",
      beats: [
        { heading: "From Pietrelcina to the Capuchins", body: "The Holy See records that Padre Pio was born Francesco Forgione on 25 May 1887 at Pietrelcina. He entered the Capuchin novitiate in 1903, was ordained in 1910, and from 1916 lived at San Giovanni Rotondo until his death." },
        { heading: "Confession and the Mass", body: "His ministry was spiritual direction, the hearing of confessions, and the celebration of the Eucharist. The Holy See says the pinnacle of his apostolic activity was Holy Mass. In 1956 he opened the Casa Sollievo della Sofferenza. For many years he bore the stigmata. He died on 23 September 1968." },
        { heading: "A poor friar who prays", body: "Amid the admiration around him, he would say: “I only want to be a poor friar who prays.” John Paul II beatified him in 1999 and canonized him in 2002. His feast is 23 September." },
      ],
      whyToday: "Padre Pio’s lasting work was the confessional and the altar. In a noisy age, that hidden fidelity is still the Church’s ordinary medicine.",
    },
    es: {
      lived: "1887–1968",
      hook: "El capuchino que solo quería ser un pobre fraile que reza.",
      beats: [
        { heading: "De Pietrelcina a los capuchinos", body: "La Santa Sede recoge que el Padre Pío nació como Francesco Forgione el 25 de mayo de 1887 en Pietrelcina. Entró en el noviciado capuchino en 1903, fue ordenado en 1910 y desde 1916 vivió en San Giovanni Rotondo hasta su muerte." },
        { heading: "La confesión y la Misa", body: "Su ministerio fue la dirección espiritual, la confesión y la celebración de la Eucaristía. La Santa Sede dice que la cumbre de su actividad apostólica fue la Santa Misa. En 1956 abrió la Casa Sollievo della Sofferenza. Durante muchos años llevó los estigmas. Murió el 23 de septiembre de 1968." },
        { heading: "Un pobre fraile que reza", body: "En medio de la admiración que lo rodeaba, decía: “Solo quiero ser un pobre fraile que reza.” Juan Pablo II lo beatificó en 1999 y lo canonizó en 2002. Su fiesta es el 23 de septiembre." },
      ],
      whyToday: "La obra duradera del Padre Pío fue el confesionario y el altar. En una época ruidosa, esa fidelidad escondida sigue siendo la medicina ordinaria de la Iglesia.",
    },
  },
  "anthony-of-padua": {
    categories: ["doctors", "miracle"],
    monogram: "A",
    feastMonth: 6,
    feastDay: 13,
    search: ["anthony", "antonio", "padua", "padova", "lost", "perdido", "doctor", "franciscan", "franciscano", "lisbon", "lisboa"],
    en: {
      lived: "1195–1231",
      hook: "The Franciscan Doctor invoked when something precious is lost.",
      beats: [
        { heading: "From Lisbon to the Friars Minor", body: "The Catholic Encyclopedia records that Anthony was born at Lisbon in 1195 and baptized Ferdinand. He joined the Canons Regular, then in 1220 became a Friar Minor and took the name Anthony, desiring to preach to the Saracens." },
        { heading: "A hidden learning revealed", body: "While living retired at Montepaolo, he was asked to preach when no one else was prepared. Saint Francis directed him to teach theology. He taught at Bologna, Montpellier, and Toulouse, and preached against the vices of his time." },
        { heading: "Doctor, and finder of the lost", body: "He died on 13 June 1231 near Padua. Gregory IX canonized him in 1232. Pius XII declared him a Doctor of the Church in 1946. He is especially invoked for the recovery of things lost. His feast is 13 June." },
      ],
      whyToday: "People still pray to Anthony for lost things. The deeper loss he helps recover is a mind and a heart returned to the Gospel he preached.",
    },
    es: {
      lived: "1195–1231",
      hook: "El Doctor franciscano invocado cuando se pierde algo precioso.",
      beats: [
        { heading: "De Lisboa a los Frailes Menores", body: "La Enciclopedia Católica recoge que Antonio nació en Lisboa en 1195 y fue bautizado como Fernando. Entró entre los Canónigos Regulares y en 1220 se hizo fraile menor y tomó el nombre de Antonio, deseando predicar a los sarracenos." },
        { heading: "Un saber escondido que salió a la luz", body: "Mientras vivía retirado en Montepaolo, le pidieron que predicara cuando nadie más estaba preparado. San Francisco le encargó enseñar teología. Enseñó en Bolonia, Montpellier y Toulouse, y predicó contra los vicios de su tiempo." },
        { heading: "Doctor, y hallador de lo perdido", body: "Murió el 13 de junio de 1231 cerca de Padua. Gregorio IX lo canonizó en 1232. Pío XII lo declaró Doctor de la Iglesia en 1946. Se le invoca de modo especial para recuperar lo perdido. Su fiesta es el 13 de junio." },
      ],
      whyToday: "Todavía se reza a Antonio por las cosas perdidas. La pérdida más honda que ayuda a recobrar es una mente y un corazón devueltos al Evangelio que predicó.",
    },
  },
  "maximilian-kolbe": {
    categories: ["martyrs", "marian"],
    monogram: "M",
    feastMonth: 8,
    feastDay: 14,
    search: ["maximilian", "maximiliano", "kolbe", "auschwitz", "prisoners", "prisioneros", "immaculata", "inmaculada", "mary", "maría"],
    en: {
      lived: "1894–1941",
      hook: "The Franciscan who offered his life at Auschwitz for another prisoner.",
      beats: [
        { heading: "Militia of the Immaculata", body: "The Holy See records that Maximilian Maria Kolbe was born in Poland on 8 January 1894. He entered the Conventual Franciscans, was ordained in 1918, and founded the Militia of the Immaculata in 1917. He later founded Niepokalanow and a mission at Nagasaki." },
        { heading: "Arrest and Auschwitz", body: "After the invasion of Poland he sheltered refugees. He was arrested on 17 February 1941 and later sent to Auschwitz." },
        { heading: "A life given in place of another", body: "When prisoners were chosen to die of hunger, he offered himself in place of another man. He was killed on 14 August 1941. Paul VI beatified him in 1971. John Paul II canonized him as a martyr in 1982. His feast is 14 August." },
      ],
      whyToday: "Kolbe’s last act was priestly and Marian: to stand in another man’s place. That is still the measure of Christian love.",
    },
    es: {
      lived: "1894–1941",
      hook: "El franciscano que ofreció su vida en Auschwitz por otro prisionero.",
      beats: [
        { heading: "Milicia de la Inmaculada", body: "La Santa Sede recoge que Maximiliano María Kolbe nació en Polonia el 8 de enero de 1894. Entró entre los franciscanos conventuales, fue ordenado en 1918 y fundó la Milicia de la Inmaculada en 1917. Más tarde fundó Niepokalanow y una misión en Nagasaki." },
        { heading: "Arresto y Auschwitz", body: "Después de la invasión de Polonia acogió a refugiados. Fue arrestado el 17 de febrero de 1941 y más tarde enviado a Auschwitz." },
        { heading: "Una vida dada en lugar de otro", body: "Cuando eligieron a unos prisioneros para morir de hambre, se ofreció en lugar de otro hombre. Fue muerto el 14 de agosto de 1941. Pablo VI lo beatificó en 1971. Juan Pablo II lo canonizó como mártir en 1982. Su fiesta es el 14 de agosto." },
      ],
      whyToday: "El último acto de Kolbe fue sacerdotal y mariano: ponerse en el lugar de otro hombre. Esa sigue siendo la medida del amor cristiano.",
    },
  },
  "therese-of-lisieux": {
    categories: ["young", "doctors"],
    monogram: "T",
    feastMonth: 10,
    feastDay: 1,
    search: ["therese", "thérèse", "teresita", "lisieux", "little flower", "florecita", "missions", "misiones", "doctor", "carmelite", "carmelita", "youth", "young", "jóvenes", "jovenes"],
    en: {
      lived: "1873–1897",
      hook: "The Carmelite whose vocation was Love, and who became a Doctor of the Church.",
      beats: [
        { heading: "Alençon and Lisieux", body: "The Catholic Encyclopedia records that Therese Martin was born at Alençon on 2 January 1873 and died at Lisieux on 30 September 1897. At fifteen she entered the Carmel of Lisieux. Her autobiography, written in obedience, spread devotion to this saint of simplicity." },
        { heading: "The Little Way", body: "Pius XI beatified her in 1923 and canonized her in 1925. In 1927 he proclaimed her patron of the missions, with Saint Francis Xavier. John Paul II proclaimed her a Doctor of the Church on 19 October 1997." },
        { heading: "My vocation is Love", body: "In that proclamation, John Paul II quoted her manuscript: “at last I have found my vocation; my vocation is Love.” He also recalled her desire to spend her heaven doing good on earth. Her feast is 1 October." },
      ],
      whyToday: "Thérèse makes holiness possible for people who will never preach to crowds. Small duties, done with love, are already a mission.",
    },
    es: {
      lived: "1873–1897",
      hook: "La carmelita cuya vocación fue el Amor, y que llegó a ser Doctora de la Iglesia.",
      beats: [
        { heading: "Alençon y Lisieux", body: "La Enciclopedia Católica recoge que Teresa Martin nació en Alençon el 2 de enero de 1873 y murió en Lisieux el 30 de septiembre de 1897. A los quince años entró en el Carmelo de Lisieux. Su autobiografía, escrita por obediencia, difundió la devoción a esta santa de la sencillez." },
        { heading: "El caminito", body: "Pío XI la beatificó en 1923 y la canonizó en 1925. En 1927 la proclamó patrona de las misiones, junto con San Francisco Javier. Juan Pablo II la proclamó Doctora de la Iglesia el 19 de octubre de 1997." },
        { heading: "Mi vocación es el Amor", body: "En esa proclamación, Juan Pablo II citó su manuscrito: “por fin he encontrado mi vocación; ¡mi vocación es el Amor!” También recordó su deseo de pasar su cielo haciendo el bien en la tierra. Su fiesta es el 1 de octubre." },
      ],
      whyToday: "Teresita hace posible la santidad para quienes nunca predicarán a multitudes. Los deberes pequeños, hechos con amor, ya son una misión.",
    },
  },
  "our-lady-of-guadalupe": {
    categories: ["marian", "miracle"],
    monogram: "G",
    feastMonth: 12,
    feastDay: 12,
    search: ["guadalupe", "juan diego", "tepeyac", "mexico", "méxico", "americas", "américas", "tilma", "mary", "maría"],
    en: {
      lived: "Tepeyac, 1531",
      hook: "The Mother of the true God, who left her image on a tilma.",
      beats: [
        { heading: "Tepeyac, 1531", body: "Vatican News records that in 1531 the Blessed Virgin Mary appeared to Juan Diego on Tepeyac Hill near what is now Mexico City. She presented herself as the Mother of the true God and asked that a sanctuary be built. The bishop did not at first believe him." },
        { heading: "Roses in winter", body: "The Catholic Encyclopedia recounts the same long-standing tradition. On 12 December 1531 Juan Diego found roses blooming on the hill. When he opened his tilma before Bishop Zumárraga, the roses fell, and the image of the Virgin Mother appeared on the cloak." },
        { heading: "Patroness of the Americas", body: "The Holy See’s biography of Saint Juan Diego records that the image remained on his mantle. Juan Diego was canonized in 2002. In 1999 the Holy See established 12 December as a feast throughout the Americas. Her feast is 12 December." },
      ],
      whyToday: "Guadalupe is a Gospel spoken in image, language, and motherhood. The Church in the Americas still gathers under that maternal patronage.",
    },
    es: {
      lived: "Tepeyac, 1531",
      hook: "La Madre del Dios verdadero, que dejó su imagen en una tilma.",
      beats: [
        { heading: "Tepeyac, 1531", body: "Vatican News recoge que en 1531 la Bienaventurada Virgen María se apareció a Juan Diego en el cerro del Tepeyac, cerca de la actual Ciudad de México. Se presentó como la Madre del Dios verdadero y pidió que se construyera un santuario. El obispo al principio no le creyó." },
        { heading: "Rosas en invierno", body: "La Enciclopedia Católica cuenta la misma tradición antigua. El 12 de diciembre de 1531 Juan Diego halló rosas florecidas en el cerro. Cuando abrió su tilma ante el obispo Zumárraga, cayeron las rosas y apareció en el manto la imagen de la Virgen Madre." },
        { heading: "Patrona de las Américas", body: "La biografía de San Juan Diego publicada por la Santa Sede recoge que la imagen quedó impresa en su manto. Juan Diego fue canonizado en 2002. En 1999 la Santa Sede estableció el 12 de diciembre como fiesta en todo el continente americano. Su fiesta es el 12 de diciembre." },
      ],
      whyToday: "Guadalupe es un Evangelio dicho en imagen, lengua y maternidad. La Iglesia en las Américas todavía se reúne bajo ese patrocinio maternal.",
    },
  },
  "jude-thaddeus": {
    categories: ["martyrs", "miracle"],
    monogram: "J",
    feastMonth: 10,
    feastDay: 28,
    search: ["jude", "judas", "thaddeus", "tadeo", "hopeless", "hopeless causes", "causas desesperadas", "impossible", "imposibles", "apostle", "apóstol", "difficult", "difíciles"],
    en: {
      lived: "Apostolic age",
      hook: "The apostle widely invoked in desperate and difficult causes.",
      beats: [
        { heading: "One of the Twelve", body: "The Gospels name this apostle among the Twelve. Matthew and Mark call him Thaddeus. Luke and Acts call him Jude of James. The Catholic Encyclopedia judges it most highly probable that this Jude wrote the Epistle of Jude." },
        { heading: "What Scripture does and does not say", body: "Beyond the apostolic lists and the Epistle, the New Testament gives little further detail. The Roman Martyrology keeps his feast with Saint Simon on 28 October and records that the two apostles preached, converted a multitude, and underwent martyrdom." },
        { heading: "Hope in hard causes", body: "The Encyclopedia treats later traditional details of his preaching with caution, while affirming his place among the Apostles. The faithful widely invoke Saint Jude in desperate and difficult causes. His feast is 28 October." },
      ],
      whyToday: "Jude is the saint people seek when a situation feels closed. His patronage is a school of hope that still asks, and still trusts.",
    },
    es: {
      lived: "Era apostólica",
      hook: "El apóstol invocado ampliamente en causas difíciles y desesperadas.",
      beats: [
        { heading: "Uno de los Doce", body: "Los Evangelios nombran a este apóstol entre los Doce. Mateo y Marcos lo llaman Tadeo. Lucas y Hechos lo llaman Judas de Santiago. La Enciclopedia Católica juzga altamente probable que este Judas escribiera la Carta de San Judas." },
        { heading: "Lo que la Escritura dice y no dice", body: "Fuera de las listas apostólicas y de la Carta, el Nuevo Testamento da pocos detalles más. El Martirologio Romano celebra su fiesta con San Simón el 28 de octubre y recoge que los dos apóstoles predicaron, convirtieron a una multitud y padecieron el martirio." },
        { heading: "Esperanza en las causas difíciles", body: "La Enciclopedia trata con cautela los detalles tradicionales posteriores, y afirma su lugar entre los Apóstoles. Los fieles invocan ampliamente a San Judas en causas difíciles y desesperadas. Su fiesta es el 28 de octubre." },
      ],
      whyToday: "Judas es el santo al que se acude cuando una situación parece cerrada. Su patrocinio es una escuela de esperanza que todavía pide y todavía confía.",
    },
  },
  "michael-the-archangel": {
    categories: ["marian"],
    monogram: "M",
    feastMonth: 9,
    feastDay: 29,
    search: ["michael", "miguel", "archangel", "arcángel", "arcangel", "protection", "protección", "evil", "mal", "quis ut deus"],
    en: {
      lived: "Named in Scripture",
      hook: "The prince of the heavenly host, who stands for the people of God.",
      beats: [
        { heading: "Who is like God?", body: "The Catholic Encyclopedia explains that the name Michael means “Who is like God?” Scripture names him in Daniel, in the Epistle of Jude, and in Revelation, where Michael and his angels fight the dragon." },
        { heading: "Four offices", body: "Christian tradition gives him four offices: to fight against Satan, to rescue the souls of the faithful especially at the hour of death, to be the champion of God’s people, and to call souls to judgment. The Roman Liturgy calls him Prince of the heavenly host." },
        { heading: "29 September", body: "The Encyclopedia records early veneration at Rome, including a basilica dedicated on 29 September. He is represented as an angelic warrior, often with Quis ut Deus on his shield. The Church keeps the feast of Saints Michael, Gabriel, and Raphael on that day." },
      ],
      whyToday: "The Church still prays the Saint Michael prayer because spiritual combat is not a metaphor. His name is a confession: no creature is like God.",
    },
    es: {
      lived: "Nombrado en la Escritura",
      hook: "El príncipe de la milicia celestial, que defiende al pueblo de Dios.",
      beats: [
        { heading: "¿Quién como Dios?", body: "La Enciclopedia Católica explica que el nombre Miguel significa “¿Quién como Dios?”. La Escritura lo nombra en Daniel, en la Carta de San Judas y en el Apocalipsis, donde Miguel y sus ángeles combaten al dragón." },
        { heading: "Cuatro oficios", body: "La tradición cristiana le atribuye cuatro oficios: combatir a Satanás, rescatar las almas de los fieles especialmente en la hora de la muerte, ser el campeón del pueblo de Dios y llamar a las almas al juicio. La liturgia romana lo llama Príncipe de la milicia celestial." },
        { heading: "29 de septiembre", body: "La Enciclopedia recoge la veneración antigua en Roma, incluida una basílica dedicada el 29 de septiembre. Se le representa como guerrero angélico, a menudo con Quis ut Deus en el escudo. La Iglesia celebra ese día la fiesta de los santos Miguel, Gabriel y Rafael." },
      ],
      whyToday: "La Iglesia todavía reza la oración a San Miguel porque el combate espiritual no es una metáfora. Su nombre es una confesión: ninguna criatura es como Dios.",
    },
  },
  "francis-of-assisi": {
    categories: [],
    monogram: "F",
    feastMonth: 10,
    feastDay: 4,
    search: ["francis", "francisco", "assisi", "asís", "asis", "poor", "pobre", "friars", "frailes", "peace", "paz", "creation"],
    en: {
      lived: "1181–1226",
      hook: "The poor man of Assisi who took the Gospel as his rule of life.",
      beats: [
        { heading: "Assisi", body: "The Catholic Encyclopedia records that Francis was born at Assisi in 1181 or 1182 and died there on 3 October 1226. After captivity and a failed military venture, he began to seek God in prayer." },
        { heading: "Repair my Church", body: "While praying before the crucifix in the ruined chapel of San Damiano, he heard Christ speaking from the San Damiano crucifix: “Go, Francis, and repair my Church in ruins.” He later understood that call as a mission to the Church. In 1208 he took poverty as his rule and began to preach penance." },
        { heading: "Friars Minor", body: "Innocent III gave verbal approval to his way of life. Francis founded the Friars Minor, received Saint Clare, and formed the Brothers and Sisters of Penance. He died at the Porziuncola. His feast is 4 October." },
      ],
      whyToday: "Francis still unsettles a comfortable Church. The Gospel, lived without padding, remains his reform.",
    },
    es: {
      lived: "1181–1226",
      hook: "El pobre de Asís que tomó el Evangelio como regla de vida.",
      beats: [
        { heading: "Asís", body: "La Enciclopedia Católica recoge que Francisco nació en Asís en 1181 o 1182 y murió allí el 3 de octubre de 1226. Después del cautiverio y de un intento militar fallido, comenzó a buscar a Dios en la oración." },
        { heading: "Repara mi Iglesia", body: "Mientras rezaba ante el crucifijo de la capilla en ruinas de San Damiano, oyó a Cristo hablar desde el crucifijo de San Damiano: «Ve, Francisco, y repara mi Iglesia en ruinas». Más tarde entendió esa llamada como una misión hacia la Iglesia. En 1208 tomó la pobreza como regla y comenzó a predicar la penitencia." },
        { heading: "Frailes Menores", body: "Inocencio III aprobó de viva voz su forma de vida. Francisco fundó a los Frailes Menores, recibió a Santa Clara y formó a los Hermanos y Hermanas de la Penitencia. Murió en la Porciúncula. Su fiesta es el 4 de octubre." },
      ],
      whyToday: "Francisco todavía inquieta a una Iglesia cómoda. El Evangelio, vivido sin relleno, sigue siendo su reforma.",
    },
  },
  "rita-of-cascia": {
    categories: ["miracle"],
    monogram: "R",
    feastMonth: 5,
    feastDay: 22,
    search: ["rita", "cascia", "casia", "impossible", "imposibles", "hopeless", "hopeless causes", "causas desesperadas", "roses", "rosas", "augustinian", "agustina"],
    en: {
      lived: "Cascia, 15th century",
      hook: "The saint of impossible causes, invoked when a situation seems closed.",
      beats: [
        { heading: "A life the sources date differently", body: "The Catholic Encyclopedia records that Rita was born at Rocca Porena in 1386 and died at Cascia in 1456. The Dicastery for the Causes of Saints gives 1381 to 1457. The sources differ on the dates; both keep her feast on 22 May." },
        { heading: "Wife, widow, nun", body: "She wished to become a nun, but in obedience to her parents she married. After her husband’s death she tried to dissuade her sons from revenge. She later entered the Augustinian convent at Cascia and became widely known for the efficacy of her prayers." },
        { heading: "La Santa de los imposibles", body: "Urban VIII permitted her Mass and Office in 1637. In Spain she received the title La Santa de los imposibles. Leo XIII canonized her in 1900. She is represented holding roses. Her feast is 22 May." },
      ],
      whyToday: "Rita is sought when a marriage, a family, or a future looks impossible. Her life says that perseverance and prayer still belong together.",
    },
    es: {
      lived: "Casia, siglo XV",
      hook: "La santa de los imposibles, invocada cuando una situación parece cerrada.",
      beats: [
        { heading: "Una vida que las fuentes fechan de distinto modo", body: "La Enciclopedia Católica recoge que Rita nació en Rocca Porena en 1386 y murió en Casia en 1456. El Dicasterio de las Causas de los Santos da 1381 a 1457. Las fuentes difieren en las fechas; ambas guardan su fiesta el 22 de mayo." },
        { heading: "Esposa, viuda, religiosa", body: "Deseaba ser religiosa, pero por obediencia a sus padres se casó. Después de la muerte de su marido intentó disuadir a sus hijos de la venganza. Más tarde entró en el convento agustino de Casia y fue ampliamente conocida por la eficacia de sus oraciones." },
        { heading: "La Santa de los imposibles", body: "Urbano VIII permitió su Misa y Oficio en 1637. En España recibió el título de La Santa de los imposibles. León XIII la canonizó en 1900. Se la representa con rosas. Su fiesta es el 22 de mayo." },
      ],
      whyToday: "Se acude a Rita cuando un matrimonio, una familia o un futuro parecen imposibles. Su vida dice que la perseverancia y la oración todavía van juntas.",
    },
  },
  "john-paul-ii": {
    categories: ["young"],
    monogram: "J",
    feastMonth: 10,
    feastDay: 22,
    search: ["john paul", "juan pablo", "pope", "papa", "youth", "jóvenes", "jovenes", "wyd", "jmj", "krakow", "cracovia", "poland", "polonia"],
    en: {
      lived: "1920–2005",
      hook: "The Polish pope who called a generation to be not afraid.",
      beats: [
        { heading: "Wadowice to Kraków", body: "The Holy See records that Karol Józef Wojtyła was born in Wadowice on 18 May 1920. During the occupation he worked in a quarry and a factory and began clandestine seminary studies. He was ordained in 1946, named bishop, and created a cardinal in 1967." },
        { heading: "Pastor of the universal Church", body: "On 16 October 1978 he was elected Pope. The Holy See records 104 international apostolic journeys, the Catechism of the Catholic Church, and the beginning of World Youth Day. He died on 2 April 2005." },
        { heading: "Canonized in 2014", body: "Benedict XVI beatified him in 2011. Francis canonized him on 27 April 2014. His memorial is 22 October." },
      ],
      whyToday: "John Paul II formed a generation of young Catholics to take the faith into public life. World Youth Day is still one fruit of that confidence.",
    },
    es: {
      lived: "1920–2005",
      hook: "El papa polaco que llamó a una generación a no tener miedo.",
      beats: [
        { heading: "De Wadowice a Cracovia", body: "La Santa Sede recoge que Karol Józef Wojtyła nació en Wadowice el 18 de mayo de 1920. Durante la ocupación trabajó en una cantera y en una fábrica y comenzó los estudios clandestinos de seminario. Fue ordenado en 1946, nombrado obispo y creado cardenal en 1967." },
        { heading: "Pastor de la Iglesia universal", body: "El 16 de octubre de 1978 fue elegido Papa. La Santa Sede recoge 104 viajes apostólicos internacionales, el Catecismo de la Iglesia católica y el comienzo de la Jornada Mundial de la Juventud. Murió el 2 de abril de 2005." },
        { heading: "Canonizado en 2014", body: "Benedicto XVI lo beatificó en 2011. Francisco lo canonizó el 27 de abril de 2014. Su memoria es el 22 de octubre." },
      ],
      whyToday: "Juan Pablo II formó a una generación de jóvenes católicos para llevar la fe a la vida pública. La Jornada Mundial de la Juventud sigue siendo un fruto de esa confianza.",
    },
  },
  "agnes": {
    categories: ["martyrs", "young"],
    monogram: "A",
    feastMonth: 1,
    feastDay: 21,
    search: ["agnes", "ines", "inés", "rome", "roma", "lamb", "cordero", "martyr"],
    en: {
      lived: "Rome, early Church",
      hook: "A young martyr of Rome, honored since the fourth century.",
      beats: [
        { heading: "Honored in Rome", body: "The Catholic Encyclopedia records that Saint Agnes was held in high honor from the fourth century. The calendar of 354 places her feast on 21 January, near her grave on the Via Nomentana." },
        { heading: "A young witness", body: "Saint Ambrose gives her age as twelve, and Saint Augustine as thirteen. The earliest accounts differ on the details of her death. The sources agree on her youth and her martyrdom." },
        { heading: "The lamb", body: "A basilica rose over her grave in the time of Constantine. She is shown with a lamb. On her feast the lambs are blessed whose wool is used for the palliums of archbishops." }
      ],
      whyToday: "Agnes shows that fidelity to Christ does not wait for age. The Church keeps her name because her witness is enough.",
    },
    es: {
      lived: "Roma, Iglesia primera",
      hook: "Una joven mártir de Roma, venerada desde el siglo IV.",
      beats: [
        { heading: "Honrada en Roma", body: "La Enciclopedia Católica recoge que Santa Inés fue muy honrada desde el siglo IV. El calendario del año 354 pone su fiesta el 21 de enero, cerca de su tumba en la Vía Nomentana." },
        { heading: "Un testimonio joven", body: "San Ambrosio le da doce años, y San Agustín trece. Los relatos más antiguos difieren en los detalles de su muerte. Las fuentes coinciden en su juventud y su martirio." },
        { heading: "El cordero", body: "En tiempos de Constantino se alzó una basílica sobre su tumba. Se la representa con un cordero. En su fiesta se bendicen los corderos cuya lana sirve para los palios de los arzobispos." }
      ],
      whyToday: "Inés muestra que la fidelidad a Cristo no espera a la edad. La Iglesia guarda su nombre porque su testimonio basta.",
    },
  },
  "thomas-aquinas": {
    categories: ["doctors"],
    monogram: "T",
    feastMonth: 1,
    feastDay: 28,
    search: ["thomas", "tomas", "tomás", "aquinas", "aquino", "doctor", "dominican", "dominico"],
    en: {
      lived: "1225–1274",
      hook: "The Dominican doctor who joined faith and reason in the service of the Church.",
      beats: [
        { heading: "Roccasecca and Naples", body: "The Catholic Encyclopedia records that Thomas was born at Roccasecca in 1225 or 1227. He was sent to Monte Cassino as a boy and later studied at Naples." },
        { heading: "A Dominican teacher", body: "He received the Dominican habit and, after his family opposed him, studied under Saint Albert and taught at Paris. The Summa theologiae grew from that teaching." },
        { heading: "Doctor of the Church", body: "The Encyclopedia names him a Doctor of the Church and patron of Catholic schools. He died at Fossanova on 7 March 1274. His memorial is 28 January." }
      ],
      whyToday: "Thomas still teaches the Church to seek truth without setting faith aside. Study, for him, was a way of loving God.",
    },
    es: {
      lived: "1225–1274",
      hook: "El doctor dominico que unió la fe y la razón al servicio de la Iglesia.",
      beats: [
        { heading: "Roccasecca y Nápoles", body: "La Enciclopedia Católica recoge que Tomás nació en Roccasecca en 1225 o 1227. De niño fue enviado a Montecasino y más tarde estudió en Nápoles." },
        { heading: "Maestro dominico", body: "Recibió el hábito dominico y, después de la oposición de su familia, estudió con San Alberto y enseñó en París. De esa enseñanza nació la Suma teológica." },
        { heading: "Doctor de la Iglesia", body: "La Enciclopedia lo nombra Doctor de la Iglesia y patrono de las escuelas católicas. Murió en Fossanova el 7 de marzo de 1274. Su memoria es el 28 de enero." }
      ],
      whyToday: "Tomás sigue enseñando a la Iglesia a buscar la verdad sin dejar la fe. Para él, estudiar era una forma de amar a Dios.",
    },
  },
  "john-bosco": {
    categories: ["young"],
    monogram: "J",
    feastMonth: 1,
    feastDay: 31,
    search: ["john bosco", "juan bosco", "don bosco", "salesian", "salesiano", "youth", "jóvenes", "turin", "turín"],
    en: {
      lived: "1815–1888",
      hook: "The priest who met poor boys with kindness and taught them to love God.",
      beats: [
        { heading: "Becchi and Turin", body: "The Catholic Encyclopedia records that John Bosco was born at Becchi on 16 August 1815 and ordained after studies at Chieri. In Turin he saw the need of boys left without care." },
        { heading: "The Oratory", body: "On 8 December 1841 he began with Bartolomeo Garelli. The Oratory grew, with night schools, workshops, and the help of his mother, Mama Margaret." },
        { heading: "The Salesians", body: "Pius IX approved the Salesian Society in 1874. Don Bosco taught by kindness. Pius XI canonized him in 1934. His memorial is 31 January." }
      ],
      whyToday: "Don Bosco still shows catechists that a young person is won more by kindness than by fear.",
    },
    es: {
      lived: "1815–1888",
      hook: "El sacerdote que recibió a muchachos pobres con bondad y les enseñó a amar a Dios.",
      beats: [
        { heading: "Becchi y Turín", body: "La Enciclopedia Católica recoge que Juan Bosco nació en Becchi el 16 de agosto de 1815 y fue ordenado después de estudiar en Chieri. En Turín vio la necesidad de muchachos sin cuidado." },
        { heading: "El Oratorio", body: "El 8 de diciembre de 1841 comenzó con Bartolomé Garelli. El Oratorio creció, con escuelas nocturnas, talleres y la ayuda de su madre, Mamá Margarita." },
        { heading: "Los salesianos", body: "Pío IX aprobó la Sociedad Salesiana en 1874. Don Bosco enseñaba con bondad. Pío XI lo canonizó en 1934. Su memoria es el 31 de enero." }
      ],
      whyToday: "Don Bosco sigue mostrando a los catequistas que a un joven se le gana más con la bondad que con el miedo.",
    },
  },
  "valentine": {
    categories: ["martyrs"],
    monogram: "V",
    feastMonth: 2,
    feastDay: 14,
    search: ["valentine", "valentin", "valentín", "terni", "rome", "roma", "martyr"],
    en: {
      lived: "Rome or Terni, third century",
      hook: "A martyr of 14 February, whose later legends must be told as tradition.",
      beats: [
        { heading: "Named on 14 February", body: "The Catholic Encyclopedia records that early martyrologies name martyr Valentines on 14 February, including a priest of Rome and a bishop of Terni." },
        { heading: "What cannot be proved", body: "The later Acta are judged of no historical value. Little more than the fact of martyrdom can be held with confidence." },
        { heading: "A later custom", body: "Medieval custom linked 14 February with lovers. That custom is tradition. The U.S. calendar for 2026 does not list Saint Valentine on that day." }
      ],
      whyToday: "Valentine reminds us to honor a martyr without turning pious stories into facts the sources cannot prove.",
    },
    es: {
      lived: "Roma o Terni, siglo III",
      hook: "Un mártir del 14 de febrero, cuyas leyendas posteriores hay que contar como tradición.",
      beats: [
        { heading: "Nombrado el 14 de febrero", body: "La Enciclopedia Católica recoge que los martirologios antiguos nombran a mártires Valentines el 14 de febrero, entre ellos un sacerdote de Roma y un obispo de Terni." },
        { heading: "Lo que no puede probarse", body: "Las Actas posteriores se juzgan sin valor histórico. Poco más que el hecho del martirio puede sostenerse con seguridad." },
        { heading: "Una costumbre posterior", body: "La costumbre medieval unió el 14 de febrero con los enamorados. Esa costumbre es tradición. El calendario de Estados Unidos de 2026 no pone a San Valentín ese día." }
      ],
      whyToday: "Valentín nos recuerda honrar a un mártir sin convertir relatos piadosos en hechos que las fuentes no pueden probar.",
    },
  },
  "patrick": {
    categories: ["miracle"],
    monogram: "P",
    feastMonth: 3,
    feastDay: 17,
    search: ["patrick", "patricio", "ireland", "irlanda", "shamrock", "bishop", "obispo"],
    en: {
      lived: "Fifth century",
      hook: "The apostle of Ireland, whose own Confessio tells of captivity and mission.",
      beats: [
        { heading: "Captivity", body: "The Catholic Encyclopedia records that Patrick was carried to Ireland in his sixteenth year and spent six years as a shepherd. In the Confessio he says prayer grew in him during that time." },
        { heading: "Return as bishop", body: "He later returned to Ireland to preach the Gospel. The Encyclopedia treats many colorful details as tradition, while holding his mission as the heart of his life." },
        { heading: "17 March", body: "He is honored as apostle of Ireland. In the United States his day is an optional memorial on 17 March." }
      ],
      whyToday: "Patrick shows that a hard captivity can become a preparation for mission, if a person keeps praying.",
    },
    es: {
      lived: "Siglo V",
      hook: "El apóstol de Irlanda, cuya propia Confesión habla de cautiverio y misión.",
      beats: [
        { heading: "Cautiverio", body: "La Enciclopedia Católica recoge que Patricio fue llevado a Irlanda a los dieciséis años y pasó seis años como pastor. En la Confesión dice que la oración creció en él durante ese tiempo." },
        { heading: "Regreso como obispo", body: "Más tarde volvió a Irlanda a predicar el Evangelio. La Enciclopedia trata muchos detalles vistosos como tradición, y sostiene su misión como el centro de su vida." },
        { heading: "17 de marzo", body: "Se le honra como apóstol de Irlanda. En Estados Unidos su día es memoria libre el 17 de marzo." }
      ],
      whyToday: "Patricio muestra que un cautiverio duro puede preparar una misión, si la persona sigue rezando.",
    },
  },
  "benedict": {
    categories: ["doctors"],
    monogram: "B",
    feastMonth: 7,
    feastDay: 11,
    search: ["benedict", "benito", "nursia", "monte cassino", "rule", "regla", "monk", "monje"],
    en: {
      lived: "c. 480–543",
      hook: "The abbot whose Rule joined prayer and work in a common life.",
      beats: [
        { heading: "Nursia and Subiaco", body: "The Catholic Encyclopedia records that Benedict was born at Nursia about 480. After leaving Rome he lived as a hermit at Subiaco." },
        { heading: "The Rule", body: "He gathered monks and wrote a Rule that joins prayer, work, and common life. Saint Gregory's Dialogues are the chief ancient source." },
        { heading: "Monte Cassino", body: "He died at Monte Cassino in 543. His memorial is 11 July." }
      ],
      whyToday: "Benedict still teaches that ordinary work, done with others and offered to God, can be a school of holiness.",
    },
    es: {
      lived: "c. 480–543",
      hook: "El abad cuya Regla unió la oración y el trabajo en una vida común.",
      beats: [
        { heading: "Nursia y Subiaco", body: "La Enciclopedia Católica recoge que Benito nació en Nursia hacia el año 480. Después de dejar Roma vivió como ermitaño en Subiaco." },
        { heading: "La Regla", body: "Reunió monjes y escribió una Regla que une oración, trabajo y vida común. Los Diálogos de San Gregorio son la principal fuente antigua." },
        { heading: "Montecasino", body: "Murió en Montecasino en 543. Su memoria es el 11 de julio." }
      ],
      whyToday: "Benito sigue enseñando que el trabajo ordinario, hecho con otros y ofrecido a Dios, puede ser escuela de santidad.",
    },
  },
  "faustina": {
    categories: ["doctors"],
    monogram: "F",
    feastMonth: 10,
    feastDay: 5,
    search: ["faustina", "kowalska", "divine mercy", "divina misericordia", "poland", "polonia"],
    en: {
      lived: "1905–1938",
      hook: "The sister through whom the Church received a renewed call to trust in God's mercy.",
      beats: [
        { heading: "A poor family in Poland", body: "The Holy See records that Helena Kowalska was born on 25 August 1905. In 1925 she entered the Sisters of Our Lady of Mercy and received the name Faustina." },
        { heading: "A hidden life", body: "She worked as cook, gardener, and porter. The Holy See says her outward life was ordinary, while her Diary records a deep union with God and a mission to speak of mercy." },
        { heading: "Krakow, 1938", body: "She died on 5 October 1938. John Paul II beatified her in 1993. Her optional memorial is 5 October." }
      ],
      whyToday: "Faustina's life was quiet work and prayer. Her message is trust in God and mercy toward other people.",
    },
    es: {
      lived: "1905–1938",
      hook: "La religiosa por quien la Iglesia recibió una llamada renovada a confiar en la misericordia de Dios.",
      beats: [
        { heading: "Una familia pobre en Polonia", body: "La Santa Sede recoge que Elena Kowalska nació el 25 de agosto de 1905. En 1925 entró en las Hermanas de Nuestra Señora de la Misericordia y recibió el nombre de Faustina." },
        { heading: "Una vida escondida", body: "Trabajó como cocinera, hortelana y portera. La Santa Sede dice que su vida exterior era ordinaria, mientras su Diario recoge una unión profunda con Dios y la misión de hablar de la misericordia." },
        { heading: "Cracovia, 1938", body: "Murió el 5 de octubre de 1938. Juan Pablo II la beatificó en 1993. Su memoria libre es el 5 de octubre." }
      ],
      whyToday: "La vida de Faustina fue trabajo callado y oración. Su mensaje es confianza en Dios y misericordia hacia los demás.",
    },
  },
  "catherine-of-siena": {
    categories: ["doctors"],
    monogram: "C",
    feastMonth: 4,
    feastDay: 29,
    search: ["catherine", "catalina", "siena", "doctor", "dominican", "dominica"],
    en: {
      lived: "1347–1380",
      hook: "The lay Dominican who nursed the sick and called the Church back to Rome.",
      beats: [
        { heading: "Siena", body: "The Catholic Encyclopedia records that Catherine was born at Siena on 25 March 1347. She became a Dominican tertiary and served the sick and the poor." },
        { heading: "Letters and Rome", body: "She wrote to Gregory XI urging his return from Avignon. The pope returned to Rome in 1377. She died in Rome on 29 April 1380." },
        { heading: "Doctor of the Church", body: "Pius II canonized her in 1461. Her memorial is 29 April." }
      ],
      whyToday: "Catherine shows that a lay vocation can serve the Church in public life without leaving prayer.",
    },
    es: {
      lived: "1347–1380",
      hook: "La dominica laica que cuidó a los enfermos y llamó a la Iglesia a volver a Roma.",
      beats: [
        { heading: "Siena", body: "La Enciclopedia Católica recoge que Catalina nació en Siena el 25 de marzo de 1347. Fue terciaria dominica y sirvió a los enfermos y a los pobres." },
        { heading: "Cartas y Roma", body: "Escribió a Gregorio XI pidiendo su regreso de Aviñón. El papa volvió a Roma en 1377. Ella murió en Roma el 29 de abril de 1380." },
        { heading: "Doctora de la Iglesia", body: "Pío II la canonizó en 1461. Su memoria es el 29 de abril." }
      ],
      whyToday: "Catalina muestra que una vocación laical puede servir a la Iglesia en la vida pública sin dejar la oración.",
    },
  },
  "our-lady-of-fatima": {
    categories: ["marian"],
    monogram: "F",
    feastMonth: 5,
    feastDay: 13,
    search: ["fatima", "fátima", "fatima", "our lady", "virgen", "lucia", "portugal"],
    en: {
      lived: "Apparitions in 1917",
      hook: "Mary's visit to three children at Fatima, calling the Church to prayer and penance.",
      beats: [
        { heading: "1917", body: "The Holy See records that the three children of Fatima saw and heard in 1917, and that Lucia later wrote the account." },
        { heading: "Prayer and penance", body: "The message published by the Congregation for the Doctrine of the Faith is a call to conversion and penance, leading back to the Gospel." },
        { heading: "13 May", body: "Francisco and Jacinta were canonized at Fatima on 13 May 2017. The optional memorial of Our Lady of Fatima is 13 May." }
      ],
      whyToday: "Fatima still asks for the Rosary, conversion, and prayer for sinners. The message leads back to the Gospel.",
    },
    es: {
      lived: "Apariciones en 1917",
      hook: "La visita de María a tres niños en Fátima, llamando a la Iglesia a la oración y a la penitencia.",
      beats: [
        { heading: "1917", body: "La Santa Sede recoge que los tres niños de Fátima vieron y oyeron en 1917, y que Lucía escribió después el relato." },
        { heading: "Oración y penitencia", body: "El mensaje publicado por la Congregación para la Doctrina de la Fe es una llamada a la conversión y a la penitencia, que lleva de nuevo al Evangelio." },
        { heading: "13 de mayo", body: "Francisco y Jacinta fueron canonizados en Fátima el 13 de mayo de 2017. La memoria libre de Nuestra Señora de Fátima es el 13 de mayo." }
      ],
      whyToday: "Fátima sigue pidiendo el Rosario, la conversión y la oración por los pecadores. El mensaje lleva de nuevo al Evangelio.",
    },
  },
  "joan-of-arc": {
    categories: ["young", "martyrs"],
    monogram: "J",
    feastMonth: 5,
    feastDay: 30,
    search: ["joan", "juana", "arc", "arco", "orleans", "rouen", "france", "francia"],
    en: {
      lived: "1412–1431",
      hook: "The Maid of Orleans, who died with the name of Jesus on her lips.",
      beats: [
        { heading: "Domremy", body: "Benedict XVI records that Joan was born at Domremy and that her religious life deepened from the age of 13." },
        { heading: "Orleans and Rouen", body: "In 1429 she took part in the liberation of Orleans and the coronation at Rheims. She was condemned at Rouen and died on 30 May 1431." },
        { heading: "Canonized in 1920", body: "The condemnation was declared null in 1456. Benedict XV canonized her in 1920. She is remembered on 30 May." }
      ],
      whyToday: "Joan shows that holiness can be lived in public trials, with prayer and fidelity to the Church.",
    },
    es: {
      lived: "1412–1431",
      hook: "La Doncella de Orleans, que murió con el nombre de Jesús en los labios.",
      beats: [
        { heading: "Domrémy", body: "Benedicto XVI recoge que Juana nació en Domrémy y que su vida religiosa se ahondó desde los 13 años." },
        { heading: "Orleans y Ruán", body: "En 1429 participó en la liberación de Orleans y en la coronación de Reims. Fue condenada en Ruán y murió el 30 de mayo de 1431." },
        { heading: "Canonizada en 1920", body: "La condena fue declarada nula en 1456. Benedicto XV la canonizó en 1920. Se la recuerda el 30 de mayo." }
      ],
      whyToday: "Juana muestra que la santidad puede vivirse en pruebas públicas, con oración y fidelidad a la Iglesia.",
    },
  },
  "anne-and-joachim": {
    categories: ["marian"],
    monogram: "A",
    feastMonth: 7,
    feastDay: 26,
    search: ["anne", "ana", "joachim", "joaquin", "joaquín", "parents of mary", "padres de maria"],
    en: {
      lived: "Tradition of the early Church",
      hook: "The parents of Mary, known to the Church by ancient tradition.",
      beats: [
        { heading: "Parents of Mary", body: "The Catholic Encyclopedia records that Anne and Joachim are the traditional names of the parents of the Blessed Virgin. Scripture does not give their names." },
        { heading: "Tradition, told as tradition", body: "Many stories about their lives come from apocryphal writings. The Church honors them, while those details remain tradition." },
        { heading: "26 July", body: "Their memorial is 26 July, as parents of the Blessed Virgin Mary." }
      ],
      whyToday: "Anne and Joachim remind families that the home can be the first school of faith.",
    },
    es: {
      lived: "Tradición de la Iglesia primera",
      hook: "Los padres de María, conocidos por la Iglesia por una tradición antigua.",
      beats: [
        { heading: "Padres de María", body: "La Enciclopedia Católica recoge que Ana y Joaquín son los nombres tradicionales de los padres de la Bienaventurada Virgen. La Escritura no da sus nombres." },
        { heading: "Tradición, contada como tradición", body: "Muchos relatos de sus vidas vienen de escritos apócrifos. La Iglesia los honra, y esos detalles siguen siendo tradición." },
        { heading: "26 de julio", body: "Su memoria es el 26 de julio, como padres de la Bienaventurada Virgen María." }
      ],
      whyToday: "Ana y Joaquín recuerdan a las familias que el hogar puede ser la primera escuela de la fe.",
    },
  },
  "ignatius-of-loyola": {
    categories: ["doctors"],
    monogram: "I",
    feastMonth: 7,
    feastDay: 31,
    search: ["ignatius", "ignacio", "loyola", "jesuit", "jesuita", "spiritual exercises", "ejercicios"],
    en: {
      lived: "1491–1556",
      hook: "The founder of the Jesuits, converted while recovering from a battle wound.",
      beats: [
        { heading: "Loyola and Pamplona", body: "The Catholic Encyclopedia records that Ignatius was born in 1491 and wounded at Pamplona in 1521. His conversion began during recovery." },
        { heading: "Study and companions", body: "He studied and gathered companions. Together they formed the Society of Jesus." },
        { heading: "Rome, 1556", body: "He died in Rome on 31 July 1556 and was canonized in 1622. His memorial is 31 July." }
      ],
      whyToday: "Ignatius teaches that a life can turn toward God even after years of ambition, if a person begins to listen.",
    },
    es: {
      lived: "1491–1556",
      hook: "El fundador de los jesuitas, convertido mientras sanaba de una herida de guerra.",
      beats: [
        { heading: "Loyola y Pamplona", body: "La Enciclopedia Católica recoge que Ignacio nació en 1491 y fue herido en Pamplona en 1521. Su conversión comenzó durante la recuperación." },
        { heading: "Estudio y compañeros", body: "Estudió y reunió compañeros. Juntos formaron la Compañía de Jesús." },
        { heading: "Roma, 1556", body: "Murió en Roma el 31 de julio de 1556 y fue canonizado en 1622. Su memoria es el 31 de julio." }
      ],
      whyToday: "Ignacio enseña que una vida puede volverse a Dios aun después de años de ambición, si la persona empieza a escuchar.",
    },
  },
  "clare-of-assisi": {
    categories: ["doctors"],
    monogram: "C",
    feastMonth: 8,
    feastDay: 11,
    search: ["clare", "clara", "assisi", "asis", "poor clares", "clarisas"],
    en: {
      lived: "1194–1253",
      hook: "The sister of the Poor Ladies, who held to poverty at San Damiano.",
      beats: [
        { heading: "Assisi", body: "The Catholic Encyclopedia records that Clare was born at Assisi in 1194. At eighteen she asked Saint Francis to help her follow the Gospel." },
        { heading: "San Damiano", body: "Francis received her at the Porziuncola. At San Damiano she kept the poverty of the Poor Ladies." },
        { heading: "1253", body: "She died on 11 August 1253 and was canonized in 1255. Her memorial is 11 August." }
      ],
      whyToday: "Clare shows that a hidden life of prayer can strengthen the whole Church.",
    },
    es: {
      lived: "1194–1253",
      hook: "La hermana de las Damas Pobres, que guardó la pobreza en San Damián.",
      beats: [
        { heading: "Asís", body: "La Enciclopedia Católica recoge que Clara nació en Asís en 1194. A los dieciocho años pidió a San Francisco ayuda para seguir el Evangelio." },
        { heading: "San Damián", body: "Francisco la recibió en la Porciúncula. En San Damián guardó la pobreza de las Damas Pobres." },
        { heading: "1253", body: "Murió el 11 de agosto de 1253 y fue canonizada en 1255. Su memoria es el 11 de agosto." }
      ],
      whyToday: "Clara muestra que una vida escondida de oración puede sostener a toda la Iglesia.",
    },
  },
  "monica": {
    categories: ["doctors"],
    monogram: "M",
    feastMonth: 8,
    feastDay: 27,
    search: ["monica", "monica", "mother", "madre", "augustine", "agustin"],
    en: {
      lived: "333–387",
      hook: "The mother whose tears and prayer accompanied Augustine until his baptism.",
      beats: [
        { heading: "Tagaste", body: "The Catholic Encyclopedia records that Monica was born at Tagaste in 333 and became the mother of Augustine." },
        { heading: "Prayer for her son", body: "She prayed for years while Augustine wandered from the faith. A bishop told her that the child of those tears would not perish." },
        { heading: "Ostia", body: "Augustine was baptized at Milan. Monica died at Ostia in 387. Her memorial is 27 August." }
      ],
      whyToday: "Monica shows that patient prayer for a child is a real work of the Church.",
    },
    es: {
      lived: "333–387",
      hook: "La madre cuyas lágrimas y oración acompañaron a Agustín hasta su bautismo.",
      beats: [
        { heading: "Tagaste", body: "La Enciclopedia Católica recoge que Mónica nació en Tagaste en 333 y fue la madre de Agustín." },
        { heading: "Oración por su hijo", body: "Rezó durante años mientras Agustín se alejaba de la fe. Un obispo le dijo que el hijo de esas lágrimas no perecería." },
        { heading: "Ostia", body: "Agustín fue bautizado en Milán. Mónica murió en Ostia en 387. Su memoria es el 27 de agosto." }
      ],
      whyToday: "Mónica muestra que la oración paciente por un hijo es un verdadero trabajo de la Iglesia.",
    },
  },
  "augustine": {
    categories: ["doctors"],
    monogram: "A",
    feastMonth: 8,
    feastDay: 28,
    search: ["augustine", "agustin", "agustín", "hippo", "doctor", "confessions", "confesiones"],
    en: {
      lived: "354–430",
      hook: "The bishop of Hippo who sought God and then served the Church as a pastor.",
      beats: [
        { heading: "Tagaste and Milan", body: "The Catholic Encyclopedia records that Augustine was born at Tagaste in 354. In Milan he heard Saint Ambrose and was baptized in 387." },
        { heading: "Hippo", body: "He was ordained at Hippo in 391 and later became its bishop. He preached and wrote for the Church." },
        { heading: "430", body: "He died at Hippo in 430. His memorial is 28 August." }
      ],
      whyToday: "Augustine still teaches that a restless heart finds rest only in God.",
    },
    es: {
      lived: "354–430",
      hook: "El obispo de Hipona que buscó a Dios y luego sirvió a la Iglesia como pastor.",
      beats: [
        { heading: "Tagaste y Milán", body: "La Enciclopedia Católica recoge que Agustín nació en Tagaste en 354. En Milán oyó a San Ambrosio y fue bautizado en 387." },
        { heading: "Hipona", body: "Fue ordenado en Hipona en 391 y más tarde fue su obispo. Predicó y escribió para la Iglesia." },
        { heading: "430", body: "Murió en Hipona en 430. Su memoria es el 28 de agosto." }
      ],
      whyToday: "Agustín sigue enseñando que un corazón inquieto solo descansa en Dios.",
    },
  },
  "rose-of-lima": {
    categories: ["doctors"],
    monogram: "R",
    feastMonth: 8,
    feastDay: 23,
    search: ["rose", "rosa", "lima", "peru", "peru", "americas"],
    en: {
      lived: "1586–1617",
      hook: "The first canonized saint of the Americas, a Dominican tertiary of Lima.",
      beats: [
        { heading: "Lima", body: "The Catholic Encyclopedia records that Rose was born at Lima in 1586. She took Saint Catherine of Siena as her model." },
        { heading: "Work and care", body: "She helped her family by work and later cared for the poor and the sick in her home." },
        { heading: "First of the Americas", body: "Clement X canonized her in 1671. Her optional memorial is 23 August." }
      ],
      whyToday: "Rose shows that holiness took root in the Americas in the first century of the Gospel there.",
    },
    es: {
      lived: "1586–1617",
      hook: "La primera santa canonizada de América, terciaria dominica de Lima.",
      beats: [
        { heading: "Lima", body: "La Enciclopedia Católica recoge que Rosa nació en Lima en 1586. Tomó como modelo a Santa Catalina de Siena." },
        { heading: "Trabajo y cuidado", body: "Ayudó a su familia con el trabajo y más tarde cuidó en su casa a pobres y enfermos." },
        { heading: "Primera de América", body: "Clemente X la canonizó en 1671. Su memoria libre es el 23 de agosto." }
      ],
      whyToday: "Rosa muestra que la santidad echó raíz en América en el primer siglo del Evangelio allí.",
    },
  },
  "teresa-of-calcutta": {
    categories: ["miracle"],
    monogram: "T",
    feastMonth: 9,
    feastDay: 5,
    search: ["teresa", "mother teresa", "madre teresa", "calcutta", "calcuta", "kolkata", "missionaries of charity"],
    en: {
      lived: "1910–1997",
      hook: "Mother Teresa, who sought Jesus in the poorest of the poor.",
      beats: [
        { heading: "Skopje and Calcutta", body: "The Holy See records that she was born in Skopje in 1910 and arrived in Calcutta in 1929 as a Sister of Loreto." },
        { heading: "The poorest of the poor", body: "In 1946 she received a call to serve the poorest. The Missionaries of Charity were established in 1950." },
        { heading: "Canonized in 2016", body: "She died on 5 September 1997 and was canonized by Pope Francis in 2016. Her optional memorial is 5 September." }
      ],
      whyToday: "Teresa still asks the Church to see Christ in the person no one else wants to see.",
    },
    es: {
      lived: "1910–1997",
      hook: "La Madre Teresa, que buscó a Jesús en los más pobres de los pobres.",
      beats: [
        { heading: "Skopje y Calcuta", body: "La Santa Sede recoge que nació en Skopje en 1910 y llegó a Calcuta en 1929 como hermana de Loreto." },
        { heading: "Los más pobres", body: "En 1946 recibió la llamada a servir a los más pobres. Las Misioneras de la Caridad se establecieron en 1950." },
        { heading: "Canonizada en 2016", body: "Murió el 5 de septiembre de 1997 y fue canonizada por el papa Francisco en 2016. Su memoria libre es el 5 de septiembre." }
      ],
      whyToday: "Teresa sigue pidiendo a la Iglesia que vea a Cristo en la persona a quien nadie más quiere mirar.",
    },
  },
  "martin-de-porres": {
    categories: ["miracle"],
    monogram: "M",
    feastMonth: 11,
    feastDay: 3,
    search: ["martin", "martin de porres", "martin de porres", "lima", "dominican", "dominico"],
    en: {
      lived: "1579–1639",
      hook: "The Dominican brother of Lima who treated every person as a brother.",
      beats: [
        { heading: "Lima", body: "Franciscan Media records that Martin was born in Lima in 1579. He learned care of the sick as a young apprentice." },
        { heading: "A Dominican brother", body: "He entered the Dominicans and served the sick and the poor. John XXIII praised his charity at the canonization." },
        { heading: "1962", body: "He was canonized on 6 May 1962. His optional memorial is 3 November." }
      ],
      whyToday: "Martin shows that holiness can grow in hidden work, when charity is stronger than contempt.",
    },
    es: {
      lived: "1579–1639",
      hook: "El hermano dominico de Lima que trató a cada persona como hermano.",
      beats: [
        { heading: "Lima", body: "Franciscan Media recoge que Martín nació en Lima en 1579. De joven aprendió el cuidado de los enfermos." },
        { heading: "Hermano dominico", body: "Entró con los dominicos y sirvió a enfermos y pobres. Juan XXIII alabó su caridad en la canonización." },
        { heading: "1962", body: "Fue canonizado el 6 de mayo de 1962. Su memoria libre es el 3 de noviembre." }
      ],
      whyToday: "Martín muestra que la santidad puede crecer en un trabajo escondido, cuando la caridad es más fuerte que el desprecio.",
    },
  },
  "tarcisius": {
    categories: ["martyrs", "young"],
    monogram: "T",
    feastMonth: 8,
    feastDay: 15,
    search: ["tarcisius", "tarsicius", "tarsicio", "eucharist", "eucaristia", "martyr"],
    en: {
      lived: "Rome, third or early fourth century",
      hook: "The young martyr who would not give up the Body of Christ.",
      beats: [
        { heading: "The poem of Damasus", body: "The Catholic Encyclopedia says the sure source is Pope Damasus, who says Tarcisius died rather than surrender the Blessed Sacrament." },
        { heading: "What is not known", body: "Little else is certain. Later stories that call him an acolyte are tradition." },
        { heading: "15 August", body: "The Encyclopedia gives his feast as 15 August. That day is the Assumption, and he is not on the U.S. calendar." }
      ],
      whyToday: "Tarcisius still teaches reverence for the Eucharist, especially for those who carry Communion to the sick.",
    },
    es: {
      lived: "Roma, siglo III o comienzos del IV",
      hook: "El joven mártir que no quiso entregar el Cuerpo de Cristo.",
      beats: [
        { heading: "El poema de Dámaso", body: "La Enciclopedia Católica dice que la fuente segura es el papa Dámaso, quien dice que Tarsicio murió antes que entregar el Santísimo Sacramento." },
        { heading: "Lo que no se sabe", body: "Poco más es seguro. Los relatos posteriores que lo llaman acólito son tradición." },
        { heading: "15 de agosto", body: "La Enciclopedia da su fiesta el 15 de agosto. Ese día es la Asunción, y él no está en el calendario de Estados Unidos." }
      ],
      whyToday: "Tarsicio sigue enseñando reverencia por la Eucaristía, especialmente a quienes llevan la Comunión a los enfermos.",
    },
  },
  "juan-diego": {
    categories: ["marian"],
    monogram: "J",
    feastMonth: 12,
    feastDay: 9,
    search: ["juan diego", "guadalupe", "tepeyac", "mexico", "tilma"],
    en: {
      lived: "1474–1548",
      hook: "The messenger of Guadalupe, who carried roses to the bishop in winter.",
      beats: [
        { heading: "Cuauhtitlan", body: "The Holy See records that Juan Diego was born in 1474 and baptized as an adult." },
        { heading: "Tepeyac", body: "In December 1531 Our Lady appeared to him and left her image on his tilma." },
        { heading: "9 December", body: "He died in 1548 and was canonized in 2002. His optional memorial is 9 December." }
      ],
      whyToday: "Juan Diego shows that God chooses the humble, and that Mary is mother of the peoples of America.",
    },
    es: {
      lived: "1474–1548",
      hook: "El mensajero de Guadalupe, que llevó rosas al obispo en invierno.",
      beats: [
        { heading: "Cuautitlán", body: "La Santa Sede recoge que Juan Diego nació en 1474 y fue bautizado de adulto." },
        { heading: "Tepeyac", body: "En diciembre de 1531 Nuestra Señora se le apareció y dejó su imagen en su tilma." },
        { heading: "9 de diciembre", body: "Murió en 1548 y fue canonizado en 2002. Su memoria libre es el 9 de diciembre." }
      ],
      whyToday: "Juan Diego muestra que Dios elige a los humildes, y que María es madre de los pueblos de América.",
    },
  },
  "nicholas": {
    categories: ["miracle"],
    monogram: "N",
    feastMonth: 12,
    feastDay: 6,
    search: ["nicholas", "nicolas", "myra", "bari", "bishop", "obispo", "children", "ninos"],
    en: {
      lived: "Fourth century",
      hook: "The bishop of Myra, loved by the Church, whose legends are told as tradition.",
      beats: [
        { heading: "Bishop of Myra", body: "The Catholic Encyclopedia says the certain fact is that Nicholas was bishop of Myra in the fourth century." },
        { heading: "Legend and Bari", body: "Later stories grew around him. In 1087 his body was taken to Bari." },
        { heading: "6 December", body: "He is patron of children and travelers. His optional memorial is 6 December." }
      ],
      whyToday: "Nicholas reminds us that charity can be quiet, and that popular stories need the honesty of tradition.",
    },
    es: {
      lived: "Siglo IV",
      hook: "El obispo de Mira, amado por la Iglesia, cuyas leyendas se cuentan como tradición.",
      beats: [
        { heading: "Obispo de Mira", body: "La Enciclopedia Católica dice que el hecho cierto es que Nicolás fue obispo de Mira en el siglo IV." },
        { heading: "Leyenda y Bari", body: "Crecieron relatos posteriores en torno a él. En 1087 su cuerpo fue llevado a Bari." },
        { heading: "6 de diciembre", body: "Es patrono de niños y viajeros. Su memoria libre es el 6 de diciembre." }
      ],
      whyToday: "Nicolás nos recuerda que la caridad puede ser callada, y que los relatos populares necesitan la honestidad de la tradición.",
    },
  },
  "lucy": {
    categories: ["martyrs"],
    monogram: "L",
    feastMonth: 12,
    feastDay: 13,
    search: ["lucy", "lucia", "lucía", "syracuse", "siracusa", "light", "luz"],
    en: {
      lived: "Syracuse, early fourth century",
      hook: "The martyr of Syracuse whose name is kept in the Roman Canon.",
      beats: [
        { heading: "Syracuse", body: "The Catholic Encyclopedia records that Lucy was a virgin martyr of Syracuse, named in the Roman Canon." },
        { heading: "Tradition, told carefully", body: "The later Acta are not sure history. Her martyrdom at Syracuse is the firm point." },
        { heading: "13 December", body: "Her memorial is 13 December. Stories about her eyes are tradition." }
      ],
      whyToday: "Lucy is honored for fidelity unto death. Later stories about her eyes are tradition.",
    },
    es: {
      lived: "Siracusa, comienzos del siglo IV",
      hook: "La mártir de Siracusa cuyo nombre se guarda en el Canon romano.",
      beats: [
        { heading: "Siracusa", body: "La Enciclopedia Católica recoge que Lucía fue virgen y mártir de Siracusa, nombrada en el Canon romano." },
        { heading: "Tradición, contada con cuidado", body: "Las Actas posteriores no son historia segura. Su martirio en Siracusa es el punto firme." },
        { heading: "13 de diciembre", body: "Su memoria es el 13 de diciembre. Los relatos sobre sus ojos son tradición." }
      ],
      whyToday: "Lucía es honrada por su fidelidad hasta la muerte. Los relatos posteriores sobre sus ojos son tradición.",
    },
  },
  "peter-and-paul": {
    categories: ["martyrs"],
    monogram: "P",
    feastMonth: 6,
    feastDay: 29,
    search: ["peter", "paul", "pedro", "pablo", "apostles", "apostoles", "rome", "roma"],
    en: {
      lived: "First century",
      hook: "Peter and Paul, the Apostles whose martyrdom is remembered together.",
      beats: [
        { heading: "Peter", body: "The Catholic Encyclopedia records that Simon Peter was a fisherman whom Christ called, and that he died as a martyr in Rome." },
        { heading: "Paul", body: "Paul of Tarsus was converted and became the Apostle of the Gentiles. He too died in Rome." },
        { heading: "29 June", body: "The Church keeps their solemnity together on 29 June." }
      ],
      whyToday: "Their feast keeps the Church close to the Apostles who preached Christ in Rome.",
    },
    es: {
      lived: "Siglo I",
      hook: "Pedro y Pablo, los Apóstoles cuyo martirio se recuerda juntos.",
      beats: [
        { heading: "Pedro", body: "La Enciclopedia Católica recoge que Simón Pedro fue un pescador a quien Cristo llamó, y que murió mártir en Roma." },
        { heading: "Pablo", body: "Pablo de Tarso se convirtió y fue el Apóstol de los gentiles. También murió en Roma." },
        { heading: "29 de junio", body: "La Iglesia celebra juntos su solemnidad el 29 de junio." }
      ],
      whyToday: "Su fiesta mantiene a la Iglesia cerca de los Apóstoles que predicaron a Cristo en Roma.",
    },
  },
  "kateri": {
    categories: ["young"],
    monogram: "K",
    feastMonth: 7,
    feastDay: 14,
    search: ["kateri", "tekakwitha", "mohawk", "lily of the mohawks", "indigenous"],
    en: {
      lived: "1656–1680",
      hook: "The first Native American saint, who loved the Eucharist and the Rosary.",
      beats: [
        { heading: "A Mohawk village", body: "Pope Francis records that Kateri was born about 1656 and was baptized on Easter 1676." },
        { heading: "The mission", body: "Near Montreal she lived a life of Mass, the Rosary, and care for others. In 1679 she vowed virginity." },
        { heading: "14 July", body: "She died in 1680 and was canonized in 2012. Her U.S. memorial is 14 July." }
      ],
      whyToday: "Kateri shows that the Gospel can take root in every people, and that ordinary fidelity is holiness.",
    },
    es: {
      lived: "1656–1680",
      hook: "La primera santa indígena de América del Norte, que amó la Eucaristía y el Rosario.",
      beats: [
        { heading: "Una aldea mohawk", body: "El papa Francisco recoge que Kateri nació hacia 1656 y fue bautizada en la Pascua de 1676." },
        { heading: "La misión", body: "Cerca de Montreal vivió de la Misa, el Rosario y el cuidado de los demás. En 1679 hizo voto de virginidad." },
        { heading: "14 de julio", body: "Murió en 1680 y fue canonizada en 2012. Su memoria en Estados Unidos es el 14 de julio." }
      ],
      whyToday: "Kateri muestra que el Evangelio puede echar raíz en todo pueblo, y que la fidelidad ordinaria es santidad.",
    },
  }
};

export function getEditorial(slug: string) {
  const saint = getSaint(slug);
  if (!saint) return undefined;
  return SAINT_EDITORIAL[saint.slug];
}

function dayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date.getTime() - start.getTime()) / 86400000);
}

function feastDate(year: number, month: number, day: number) {
  return new Date(year, month - 1, day);
}

/** Prefer a saint whose feast is today or next within sixteen days; otherwise a seasonal patron. */
export function featuredSaint(now: Date = new Date()): Saint {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const year = today.getFullYear();
  const ranked = SAINTS.map((saint) => {
    const ed = SAINT_EDITORIAL[saint.slug];
    let feast = feastDate(year, ed.feastMonth, ed.feastDay);
    if (feast < today) feast = feastDate(year + 1, ed.feastMonth, ed.feastDay);
    const delta = Math.round((feast.getTime() - today.getTime()) / 86400000);
    return { saint, delta };
  }).sort((a, b) => a.delta - b.delta);

  if (ranked[0] && ranked[0].delta <= 16) return ranked[0].saint;

  const month = today.getMonth() + 1;
  if (month === 12 || month === 1) return getSaint("mary-mother-of-god")!;
  if (month === 3) return getSaint("joseph")!;
  if (month === 5) return getSaint("mary-mother-of-god")!;
  if (month === 10) return getSaint("therese-of-lisieux")!;
  if (month === 11) return getSaint("michael-the-archangel")!;

  const ordinary = SAINTS[dayOfYear(today) % SAINTS.length];
  return ordinary;
}

export function saintMatchesQuery(saint: Saint, lang: Lang, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const c = saint[lang];
  const ed = SAINT_EDITORIAL[saint.slug];
  const hay = [c.name, c.title, c.feast, c.patronage, c.summary, ed?.en.hook, ed?.es.hook, ed?.en.lived, ed?.es.lived, ...(ed?.search ?? [])]
    .join(" ")
    .toLowerCase();
  return q.split(/\s+/).every((part) => hay.includes(part));
}

export function exploreSaints(saint: Saint, count = 3): Saint[] {
  const related = saint.related.map(getSaint).filter(Boolean) as Saint[];
  if (related.length >= count) return related.slice(0, count);
  const extra = SAINTS.filter((s) => s.slug !== saint.slug && !related.some((r) => r.slug === s.slug));
  return [...related, ...extra].slice(0, count);
}

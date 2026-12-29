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

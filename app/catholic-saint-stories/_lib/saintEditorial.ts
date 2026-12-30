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
        { heading: "A grave that became a basilica", body: "In 367 a basilica was built over his grave. The earliest known image, a mosaic from about 682, shows a grown, bearded man in court dress. He is invoked as a protector against plague. His feast is January 20." },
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
        { heading: "From Gascony to the galleys", body: "The Catholic Encyclopedia records that he was born at Pouy in Gascony in 1580, though some authorities have said 1576, and that he died in Paris on September 27, 1660. He was ordained in 1600. In 1605 he was captured by pirates and sold as a slave in Tunis, and escaped in 1607." },
        { heading: "Works that still bear his name", body: "He served as a parish priest, founded the first conference of charity, preached country missions, and cared for galley convicts. He formed priests through retreats and seminaries. Benedict XIII declared him Blessed in 1729; Clement XII canonized him in 1737. His feast is September 27." },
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
        { heading: "A life given to the Sacred Heart", body: "The Roman Martyrology remembers Saint Margaret Mary Alacoque as a virgin of the Visitation who, endowed with mystical gifts, was especially devoted to the Most Sacred Heart of Jesus. She died at Paray-le-Monial. Her memorial is October 16." },
        { heading: "Paray-le-Monial", body: "The Catholic Encyclopedia records that she was born on July 22, 1647 and died on October 17, 1690. She entered the Visitation at Paray in 1671. Christ entrusted her with making known devotion to His Sacred Heart, the Holy Hour, and Holy Communion on the first Friday of each month." },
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
        { heading: "From Tremelo to Honolulu", body: "The Holy See records that Jozef Damien De Veuster was born in Belgium on January 3, 1840. He entered the Congregation of the Sacred Hearts, took the name Damien, and in 1863 received permission to take his sick brother’s place in the Hawaiian mission. He was ordained in 1864." },
        { heading: "Kalaupapa", body: "People with leprosy had been sent to Molokai. Four brothers volunteered. Damien was the first to leave, on May 10, 1873. At his own request and that of the people there, he remained." },
        { heading: "A leper with the lepers", body: "He contracted leprosy and died on April 15, 1889, after sixteen years on the island. John Paul II beatified him in 1995. Benedict XVI canonized him in 2009, saying Damien became a leper with the lepers in the last four years of his life. In the United States his memorial is May 10. April 15 is the date in the Roman Martyrology and the universal calendar." },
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
        { heading: "A priest of Peoria", body: "The Dicastery for the Causes of Saints records that Fulton John Sheen was born on May 8, 1895 in El Paso, Illinois, and died in New York on December 9, 1979. He was ordained in 1919, earned a doctorate at Louvain, and taught at the Catholic University of America." },
        { heading: "Radio, then television", body: "From 1930 he hosted The Catholic Hour. In 1951 he began Life Is Worth Living, which the Dicastery says reached about thirty million viewers a week. He later served as Bishop of Rochester and retired as titular Archbishop of Newport." },
        { heading: "The Holy Hour first", body: "Vatican News records that a daily Holy Hour before the Eucharist marked his priesthood from ordination. Benedict XVI declared him Venerable in 2012. He was beatified on September 24, 2026. His memorial is December 9." },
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
        { heading: "Theotokos", body: "The Council of Ephesus in 431 confessed her as Theotokos, Mother of God. The Church keeps the Solemnity of Mary, Mother of God, on January 1." },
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
        { heading: "Patron of the Church", body: "The Gospels call him a tekton, a craftsman; tradition understands this as carpenter. In December 1870 Pius IX declared Saint Joseph patron of the Catholic Church. His feast is March 19." },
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
        { heading: "A feast on August 25", body: "The Catholic Encyclopedia records that Genesius of Rome was a comedian, martyred under Diocletian in 286 or 303. His feast is August 25. He is invoked against epilepsy and honored as patron of theatrical performers and of musicians." },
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
        { heading: "Turin, 1901–1925", body: "The Dicastery for the Causes of Saints records that Pier Giorgio Frassati was born in Turin on April 6, 1901 and died there on July 4, 1925. He was a layman who gave himself to charity toward the poor and the sick, until a sudden paralysis took his life." },
        { heading: "Study, friendship, and the poor", body: "He studied mining engineering, joined the Saint Vincent de Paul conferences, and spent much of his free time visiting poor families. In 1922 he entered the Dominican Third Order. He loved the mountains and belonged to the Italian Alpine Club." },
        { heading: "Canonized with Carlo Acutis", body: "John Paul II beatified him in 1990. Leo XIV canonized him on September 7, 2025, together with Saint Carlo Acutis, saying Pier Giorgio witnessed to God by prayer, friendship, and charity. His memorial is July 4." },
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
        { heading: "A short life centered on the Eucharist", body: "The Dicastery for the Causes of Saints records that Carlo Acutis was born in London on May 3, 1991 and died on October 12, 2006, at fifteen. He was devoted to the Virgin Mary and the Eucharist, used computers for works of faith, and served the homeless and the poor." },
        { heading: "Milan", body: "The family returned to Milan in 1991. He received First Communion in 1998. The center of his life was daily encounter with the Lord in the Eucharist. He created a traveling exhibition on Eucharistic miracles, taught catechism, and helped with parish websites." },
        { heading: "Offered for the Church", body: "In October 2006 he fell ill with leukemia and offered his life for the Pope and the Church. Francis beatified him in Assisi in 2020. Leo XIV canonized him on September 7, 2025. His memorial is October 12." },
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
        { heading: "From Pietrelcina to the Capuchins", body: "The Holy See records that Padre Pio was born Francesco Forgione on May 25, 1887 at Pietrelcina. He entered the Capuchin novitiate in 1903, was ordained in 1910, and from 1916 lived at San Giovanni Rotondo until his death." },
        { heading: "Confession and the Mass", body: "His ministry was spiritual direction, the hearing of confessions, and the celebration of the Eucharist. The Holy See says the pinnacle of his apostolic activity was Holy Mass. In 1956 he opened the Casa Sollievo della Sofferenza. For many years he bore the stigmata. He died on September 23, 1968." },
        { heading: "A poor friar who prays", body: "Amid the admiration around him, he would say: “I only want to be a poor friar who prays.” John Paul II beatified him in 1999 and canonized him in 2002. His feast is September 23." },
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
        { heading: "Doctor, and finder of the lost", body: "He died on June 13, 1231 near Padua. Gregory IX canonized him in 1232. Pius XII declared him a Doctor of the Church in 1946. He is especially invoked for the recovery of things lost. His feast is June 13." },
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
        { heading: "Militia of the Immaculata", body: "The Holy See records that Maximilian Maria Kolbe was born in Poland on January 8, 1894. He entered the Conventual Franciscans, was ordained in 1918, and founded the Militia of the Immaculata in 1917. He later founded Niepokalanow and a mission at Nagasaki." },
        { heading: "Arrest and Auschwitz", body: "After the invasion of Poland he sheltered refugees. He was arrested on February 17, 1941 and later sent to Auschwitz." },
        { heading: "A life given in place of another", body: "When prisoners were chosen to die of hunger, he offered himself in place of another man. He was killed on August 14, 1941. Paul VI beatified him in 1971. John Paul II canonized him as a martyr in 1982. His feast is August 14." },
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
        { heading: "Alençon and Lisieux", body: "The Catholic Encyclopedia records that Therese Martin was born at Alençon on January 2, 1873 and died at Lisieux on September 30, 1897. At fifteen she entered the Carmel of Lisieux. Her autobiography, written in obedience, spread devotion to this saint of simplicity." },
        { heading: "The Little Way", body: "Pius XI beatified her in 1923 and canonized her in 1925. In 1927 he proclaimed her patron of the missions, with Saint Francis Xavier. John Paul II proclaimed her a Doctor of the Church on October 19, 1997." },
        { heading: "My vocation is Love", body: "In that proclamation, John Paul II quoted her manuscript: “at last I have found my vocation; my vocation is Love.” He also recalled her desire to spend her heaven doing good on earth. Her feast is October 1." },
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
        { heading: "Roses in winter", body: "The Catholic Encyclopedia recounts the same long-standing tradition. On December 12, 1531 Juan Diego found roses blooming on the hill. When he opened his tilma before Bishop Zumárraga, the roses fell, and the image of the Virgin Mother appeared on the cloak." },
        { heading: "Patroness of the Americas", body: "The Holy See’s biography of Saint Juan Diego records that the image remained on his mantle. Juan Diego was canonized in 2002. In 1999 the Holy See established December 12 as a feast throughout the Americas. Her feast is December 12." },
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
        { heading: "What Scripture does and does not say", body: "Beyond the apostolic lists and the Epistle, the New Testament gives little further detail. The Roman Martyrology keeps his feast with Saint Simon on October 28 and records that the two apostles preached, converted a multitude, and underwent martyrdom." },
        { heading: "Hope in hard causes", body: "The Encyclopedia treats later traditional details of his preaching with caution, while affirming his place among the Apostles. The faithful widely invoke Saint Jude in desperate and difficult causes. His feast is October 28." },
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
        { heading: "September 29", body: "The Encyclopedia records early veneration at Rome, including a basilica dedicated on September 29. He is represented as an angelic warrior, often with Quis ut Deus on his shield. The Church keeps the feast of Saints Michael, Gabriel, and Raphael on that day." },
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
        { heading: "Assisi", body: "The Catholic Encyclopedia records that Francis was born at Assisi in 1181 or 1182 and died there on October 3, 1226. After captivity and a failed military venture, he began to seek God in prayer." },
        { heading: "Repair my Church", body: "While praying before the crucifix in the ruined chapel of San Damiano, he heard Christ speaking from the San Damiano crucifix: “Go, Francis, and repair my Church in ruins.” He later understood that call as a mission to the Church. In 1208 he took poverty as his rule and began to preach penance." },
        { heading: "Friars Minor", body: "Innocent III gave verbal approval to his way of life. Francis founded the Friars Minor, received Saint Clare, and formed the Brothers and Sisters of Penance. He died at the Porziuncola. His feast is October 4." },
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
        { heading: "A life the sources date differently", body: "The Catholic Encyclopedia records that Rita was born at Rocca Porena in 1386 and died at Cascia in 1456. The Dicastery for the Causes of Saints gives 1381 to 1457. The sources differ on the dates; both keep her feast on May 22." },
        { heading: "Wife, widow, nun", body: "She wished to become a nun, but in obedience to her parents she married. After her husband’s death she tried to dissuade her sons from revenge. She later entered the Augustinian convent at Cascia and became widely known for the efficacy of her prayers." },
        { heading: "La Santa de los imposibles", body: "Urban VIII permitted her Mass and Office in 1637. In Spain she received the title La Santa de los imposibles. Leo XIII canonized her in 1900. She is represented holding roses. Her feast is May 22." },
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
        { heading: "Wadowice to Kraków", body: "The Holy See records that Karol Józef Wojtyła was born in Wadowice on May 18, 1920. During the occupation he worked in a quarry and a factory and began clandestine seminary studies. He was ordained in 1946, named bishop, and created a cardinal in 1967." },
        { heading: "Pastor of the universal Church", body: "On October 16, 1978 he was elected Pope. The Holy See records 104 international apostolic journeys, the Catechism of the Catholic Church, and the beginning of World Youth Day. He died on April 2, 2005." },
        { heading: "Canonized in 2014", body: "Benedict XVI beatified him in 2011. Francis canonized him on April 27, 2014. His memorial is October 22." },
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
        { heading: "A martyr honored in Rome", body: "The Catholic Encyclopedia records that Saint Agnes was held in high honor from the fourth century. The calendar of 354 places her feast on January 21, near her grave on the Via Nomentana. A basilica rose over that grave in the time of Constantine." },
        { heading: "Young, and faithful", body: "Saint Ambrose gives her age as twelve, and Saint Augustine as thirteen. The earliest accounts differ on the details of her death, and later legends add scenes the first sources do not prove. What the sources agree on is her youth and her martyrdom for Christ." },
        { heading: "The lamb and the pallium", body: "She is shown with a lamb, a sign of innocence and of the Lamb of God. On her feast the lambs are blessed whose wool is used for the palliums of archbishops. Franciscan Media names her a patron of girls." },
        { heading: "Why we remember her", body: "Agnes shows that fidelity to Christ does not wait for age. Catechists can tell children that courage is not the same as being grown up. The Church keeps her name because her witness is enough." },
      ],
      whyToday: "Agnes shows that fidelity to Christ does not wait for age. The Church keeps her name because her witness is enough.",
    },
    es: {
      lived: "Roma, Iglesia primera",
      hook: "Una joven mártir de Roma, venerada desde el siglo IV.",
      beats: [
        { heading: "Una mártir honrada en Roma", body: "La Enciclopedia Católica recoge que Santa Inés fue muy honrada desde el siglo IV. El calendario del año 354 pone su fiesta el 21 de enero, cerca de su tumba en la Vía Nomentana. En tiempos de Constantino se alzó una basílica sobre esa tumba." },
        { heading: "Joven y fiel", body: "San Ambrosio le da doce años, y San Agustín trece. Los relatos más antiguos difieren en los detalles de su muerte, y las leyendas posteriores añaden escenas que las primeras fuentes no prueban. Las fuentes coinciden en su juventud y en su martirio por Cristo." },
        { heading: "El cordero y el palio", body: "Se la representa con un cordero, signo de inocencia y del Cordero de Dios. En su fiesta se bendicen los corderos cuya lana sirve para los palios de los arzobispos. Franciscan Media la nombra patrona de las niñas." },
        { heading: "Por qué la recordamos", body: "Inés muestra que la fidelidad a Cristo no espera a la edad. Los catequistas pueden decir a los niños que el valor no es lo mismo que ser grande. La Iglesia guarda su nombre porque su testimonio basta." },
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
        { heading: "From Roccasecca to the Dominicans", body: "Benedict XVI records that Thomas was born between 1224 and 1225 at Roccasecca, near the abbey of Monte Cassino. His family sent him there for his first schooling, and later he studied in Naples. He was drawn to the Order of Saint Dominic, and his family opposed that choice for a time." },
        { heading: "A student of Albert the Great", body: "In 1245 he was able to continue his path and was sent to Paris to study under Saint Albert the Great. A deep friendship grew between them, and Thomas followed Albert to Cologne. There he studied Aristotle carefully and showed that faith and reason belong together." },
        { heading: "Teacher, preacher, and the Summa", body: "Thomas taught and wrote for the Church. His Summa Theologiae was left unfinished, yet Benedict XVI notes that it holds 512 questions and 2,669 articles. He died at Fossanova on March 7, 1274, on his way to the Council of Lyons." },
        { heading: "Doctor of the Church", body: "The Church calls him the Common Doctor and the Angelic Doctor. Leo XIII declared him patron of Catholic schools. His memorial is January 28." },
        { heading: "Why we remember him", body: "Thomas teaches that a Catholic mind can ask hard questions without leaving the faith. Catechists can tell students that study is a way of loving God. Clarity, humility, and prayer belonged together in his life." },
      ],
      whyToday: "Thomas shows that faith and reason can walk together. A student who asks honest questions is already on his road.",
    },
    es: {
      lived: "1225–1274",
      hook: "El doctor dominico que unió la fe y la razón al servicio de la Iglesia.",
      beats: [
        { heading: "De Roccasecca a los dominicos", body: "Benedicto XVI recoge que Tomás nació entre 1224 y 1225 en Roccasecca, cerca de la abadía de Montecasino. Su familia lo envió allí a estudiar, y más tarde estudió en Nápoles. Se sintió atraído por la Orden de Santo Domingo, y su familia se opuso un tiempo a esa decisión." },
        { heading: "Discípulo de San Alberto Magno", body: "En 1245 pudo seguir su camino y fue enviado a París a estudiar con San Alberto Magno. Entre ellos creció una amistad profunda, y Tomás siguió a Alberto hasta Colonia. Allí estudió con cuidado a Aristóteles y mostró que la fe y la razón van juntas." },
        { heading: "Maestro, predicador y la Suma", body: "Tomás enseñó y escribió para la Iglesia. Su Suma teológica quedó incompleta, y Benedicto XVI señala que contiene 512 cuestiones y 2.669 artículos. Murió en Fossanova el 7 de marzo de 1274, camino del Concilio de Lyon." },
        { heading: "Doctor de la Iglesia", body: "La Iglesia lo llama Doctor Común y Doctor Angélico. León XIII lo declaró patrono de las escuelas católicas. Su memoria es el 28 de enero." },
        { heading: "Por qué lo recordamos", body: "Tomás enseña que una mente católica puede hacer preguntas difíciles sin dejar la fe. Los catequistas pueden decir a los alumnos que estudiar es una manera de amar a Dios. En su vida, la claridad, la humildad y la oración iban juntas." },
      ],
      whyToday: "Tomás muestra que la fe y la razón pueden caminar juntas. El alumno que hace preguntas honestas ya va por su camino.",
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
        { heading: "A poor boy of the hills", body: "The Salesians and the Catholic Encyclopedia record that John Bosco was born on August 16, 1815, at Becchi, near Castelnuovo. His father died when John was young, and his mother, Margaret, raised him in faith and hard work. As a boy he gathered other children and taught them what he had learned." },
        { heading: "Priest for the young", body: "He was ordained in Turin and began to gather poor and abandoned boys. He opened an oratory where they could pray, learn a trade, and play. His way of education joined reason, religion, and loving kindness." },
        { heading: "The Salesians", body: "He founded the Society of Saint Francis de Sales, and with Saint Mary Mazzarello the Daughters of Mary Help of Christians. The work spread beyond Turin to serve young people in many lands. He died in Turin on January 31, 1888." },
        { heading: "Canonized in 1934", body: "Pius XI canonized him on April 1, 1934. His memorial is January 31. Franciscan Media names him a patron of youth." },
        { heading: "Why we remember him", body: "Don Bosco shows that a young person needs more than correction. He needs a place, a trade, and someone who stays. Catechists can learn from his patience with boys who had nowhere else to go." },
      ],
      whyToday: "John Bosco still teaches that holiness can look like a playground, a workshop, and a chapel side by side.",
    },
    es: {
      lived: "1815–1888",
      hook: "El sacerdote que recibió a muchachos pobres con bondad y les enseñó a amar a Dios.",
      beats: [
        { heading: "Un niño pobre de los cerros", body: "Los salesianos y la Enciclopedia Católica recogen que Juan Bosco nació el 16 de agosto de 1815 en Becchi, cerca de Castelnuovo. Su padre murió cuando Juan era niño, y su madre, Margarita, lo crió en la fe y el trabajo. De muchacho reunía a otros niños y les enseñaba lo que había aprendido." },
        { heading: "Sacerdote para los jóvenes", body: "Fue ordenado en Turín y comenzó a reunir a muchachos pobres y abandonados. Abrió un oratorio donde podían rezar, aprender un oficio y jugar. Su modo de educar unía la razón, la religión y la amabilidad." },
        { heading: "Los salesianos", body: "Fundó la Sociedad de San Francisco de Sales, y con Santa María Mazzarello a las Hijas de María Auxiliadora. La obra salió de Turín para servir a los jóvenes en muchas tierras. Murió en Turín el 31 de enero de 1888." },
        { heading: "Canonizado en 1934", body: "Pío XI lo canonizó el 1 de abril de 1934. Su memoria es el 31 de enero. Franciscan Media lo nombra patrono de los jóvenes." },
        { heading: "Por qué lo recordamos", body: "Don Bosco muestra que un joven necesita más que una corrección. Necesita un lugar, un oficio y alguien que se quede. Los catequistas pueden aprender de su paciencia con muchachos que no tenían adónde ir." },
      ],
      whyToday: "Juan Bosco sigue enseñando que la santidad puede verse en un patio, un taller y una capilla, uno junto al otro.",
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
      hook: "A martyr of February 14, whose later legends must be told as tradition.",
      beats: [
        { heading: "A name in the martyrologies", body: "The Catholic Encyclopedia says that at least three Saint Valentines are mentioned in the early martyrologies, all martyrs. One is described as a priest of Rome, another as bishop of Terni. The historical details of their lives are uncertain, and the Encyclopedia warns against treating later legends as history." },
        { heading: "February 14", body: "The Roman Martyrology keeps February 14 for Saint Valentine. On the present liturgical calendar of the United States that day is the memorial of Saints Cyril and Methodius. Valentine is remembered in popular devotion, especially around that date." },
        { heading: "What can be said with care", body: "The Encyclopedia traces the customs of lovers on February 14 to medieval belief, not to a proved fact about the martyr. A catechist can honor the martyr without repeating every later story. The Church's memory of him is older than those customs." },
        { heading: "Why we remember him", body: "Valentine reminds us that a martyr's name can outlive the loss of many details. Children can learn that the saints are real people, even when some stories about them grew later. Fidelity to Christ is the heart of his memory." },
      ],
      whyToday: "Valentine is remembered as a martyr. The surest thing we can teach is fidelity, not a legend.",
    },
    es: {
      lived: "Roma o Terni, siglo III",
      hook: "Un mártir del 14 de febrero, cuyas leyendas posteriores hay que contar como tradición.",
      beats: [
        { heading: "Un nombre en los martirologios", body: "La Enciclopedia Católica dice que los martirologios antiguos mencionan al menos a tres santos Valentín, todos mártires. A uno lo describe como sacerdote de Roma, y a otro como obispo de Terni. Los detalles históricos de sus vidas son inciertos, y la Enciclopedia advierte que no se tomen como historia las leyendas posteriores." },
        { heading: "El 14 de febrero", body: "El Martirologio Romano guarda el 14 de febrero para San Valentín. En el calendario litúrgico actual de Estados Unidos ese día es la memoria de los santos Cirilo y Metodio. A Valentín se le recuerda en la devoción popular, sobre todo en esa fecha." },
        { heading: "Lo que se puede decir con cuidado", body: "La Enciclopedia atribuye las costumbres de los enamorados del 14 de febrero a una creencia medieval, no a un hecho comprobado sobre el mártir. Un catequista puede honrar al mártir sin repetir cada relato posterior. La memoria de la Iglesia sobre él es más antigua que esas costumbres." },
        { heading: "Por qué lo recordamos", body: "Valentín nos recuerda que el nombre de un mártir puede sobrevivir aunque se pierdan muchos detalles. Los niños pueden aprender que los santos son personas reales, aunque algunos relatos hayan crecido después. La fidelidad a Cristo es el centro de su memoria." },
      ],
      whyToday: "A Valentín se le recuerda como mártir. Lo más seguro que podemos enseñar es la fidelidad, no una leyenda.",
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
        { heading: "Taken to Ireland", body: "The Catholic Encyclopedia and his own Confession record that Patrick was born in Roman Britain. As a youth he was carried off to Ireland and spent years as a slave, tending flocks. In that captivity he turned to prayer." },
        { heading: "Called back as a bishop", body: "After escaping, he believed God was calling him to return to the people among whom he had suffered. He became a bishop and preached the Gospel in Ireland. The Encyclopedia calls him the apostle of Ireland." },
        { heading: "Death and feast", body: "The sources give his death at Saul, and the year is variously given as 493, or 460 or 461. His feast is March 17. Franciscan Media names him patron of Ireland." },
        { heading: "Why we remember him", body: "Patrick shows that God can use a wound as a road back to the people who caused it. Catechists can tell children that forgiveness and mission can belong to the same life. His Confession is a prayer of a man who knew he owed everything to God." },
      ],
      whyToday: "Patrick returned to the land of his captivity to preach Christ. That return is still his lesson.",
    },
    es: {
      lived: "Siglo V",
      hook: "El apóstol de Irlanda, cuya propia Confesión habla de cautiverio y misión.",
      beats: [
        { heading: "Llevado a Irlanda", body: "La Enciclopedia Católica y su propia Confesión recogen que Patricio nació en la Britania romana. De joven fue llevado a Irlanda y pasó años como esclavo, cuidando rebaños. En ese cautiverio se volvió a la oración." },
        { heading: "Llamado a volver como obispo", body: "Después de escapar, creyó que Dios lo llamaba a volver con el pueblo entre el que había sufrido. Llegó a ser obispo y predicó el Evangelio en Irlanda. La Enciclopedia lo llama apóstol de Irlanda." },
        { heading: "Muerte y fiesta", body: "Las fuentes sitúan su muerte en Saul, y el año se da como 493, o 460 o 461. Su fiesta es el 17 de marzo. Franciscan Media lo nombra patrono de Irlanda." },
        { heading: "Por qué lo recordamos", body: "Patricio muestra que Dios puede usar una herida como camino de regreso hacia quienes la causaron. Los catequistas pueden decir a los niños que el perdón y la misión pueden ir en la misma vida. Su Confesión es la oración de un hombre que sabía que todo lo debía a Dios." },
      ],
      whyToday: "Patricio volvió a la tierra de su cautiverio para predicar a Cristo. Ese regreso sigue siendo su lección.",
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
        { heading: "From Norcia to Subiaco", body: "Benedict XVI records that Benedict was born around 480 in the province of Norcia. His parents sent him to study in Rome, but he left the city because he did not want the dissolute life of many students. He withdrew toward the mountains and lived as a hermit at Subiaco for three years." },
        { heading: "Monte Cassino and the Rule", body: "In 529 he settled at Monte Cassino. There he wrote the Rule that joined prayer and work, and that ordered the common life of monks. Benedict XVI calls him the founder of Western monasticism and the patron of his own pontificate." },
        { heading: "Death and the Church's memory", body: "Gregory the Great wrote the chief account of Benedict's life in the Dialogues. Benedict died at Monte Cassino. Paul VI named him patron of Europe, and his feast is July 11." },
        { heading: "Why we remember him", body: "The Rule still teaches a simple order: listen, pray, work, and live with others. Catechists can tell children that holiness is built in daily habits, not only in great moments. Ora et labora remains a school of peace." },
      ],
      whyToday: "Benedict built a way of life that still forms monks, families, and anyone who wants prayer and work to belong together.",
    },
    es: {
      lived: "c. 480–543",
      hook: "El abad cuya Regla unió la oración y el trabajo en una vida común.",
      beats: [
        { heading: "De Norcia a Subiaco", body: "Benedicto XVI recoge que Benito nació hacia el año 480 en la provincia de Norcia. Sus padres lo enviaron a estudiar a Roma, pero dejó la ciudad porque no quería la vida disoluta de muchos estudiantes. Se retiró hacia las montañas y vivió como ermitaño en Subiaco durante tres años." },
        { heading: "Montecasino y la Regla", body: "En 529 se estableció en Montecasino. Allí escribió la Regla que unía la oración y el trabajo, y que ordenaba la vida común de los monjes. Benedicto XVI lo llama fundador del monacato occidental y patrono de su propio pontificado." },
        { heading: "Muerte y memoria de la Iglesia", body: "Gregorio Magno escribió el relato principal de la vida de Benito en los Diálogos. Benito murió en Montecasino. Pablo VI lo nombró patrono de Europa, y su fiesta es el 11 de julio." },
        { heading: "Por qué lo recordamos", body: "La Regla sigue enseñando un orden sencillo: escuchar, rezar, trabajar y vivir con otros. Los catequistas pueden decir a los niños que la santidad se construye en los hábitos de cada día, no solo en los grandes momentos. Ora et labora sigue siendo una escuela de paz." },
      ],
      whyToday: "Benito construyó una forma de vida que todavía forma a monjes, familias y a cualquiera que quiera que la oración y el trabajo vayan juntos.",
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
        { heading: "A poor girl of Poland", body: "The Holy See biography records that Helena Kowalska was born on August 25, 1905, at Glogowiec. She entered the Congregation of the Sisters of Our Lady of Mercy and received the name Mary Faustina. Her life was hidden, spent in ordinary work in the convent." },
        { heading: "The message of mercy", body: "She wrote in her Diary that Jesus asked her to make known his mercy. The image of the Merciful Jesus, with the words Jesus, I trust in You, comes from that mission. The Church examined the devotion carefully before spreading it." },
        { heading: "Death and canonization", body: "She died in Krakow on October 5, 1938. John Paul II beatified her in 1993 and canonized her on April 30, 2000. In that homily he presented her as a witness of Divine Mercy for the new millennium. Her feast is October 5." },
        { heading: "Why we remember her", body: "Faustina teaches that mercy is not a feeling only. It is trust in Jesus, and a call to show mercy to others. Catechists can pray with children the short prayer she was asked to spread: Jesus, I trust in You." },
      ],
      whyToday: "Faustina's hidden life carried a public message: trust Jesus, and be merciful.",
    },
    es: {
      lived: "1905–1938",
      hook: "La religiosa por quien la Iglesia recibió una llamada renovada a confiar en la misericordia de Dios.",
      beats: [
        { heading: "Una muchacha pobre de Polonia", body: "La biografía de la Santa Sede recoge que Elena Kowalska nació el 25 de agosto de 1905 en Glogowiec. Entró en la Congregación de las Hermanas de Nuestra Señora de la Misericordia y recibió el nombre de María Faustina. Su vida fue escondida, en el trabajo ordinario del convento." },
        { heading: "El mensaje de la misericordia", body: "Escribió en su Diario que Jesús le pidió dar a conocer su misericordia. La imagen de Jesús Misericordioso, con las palabras Jesús, en Ti confío, viene de esa misión. La Iglesia examinó con cuidado la devoción antes de difundirla." },
        { heading: "Muerte y canonización", body: "Murió en Cracovia el 5 de octubre de 1938. Juan Pablo II la beatificó en 1993 y la canonizó el 30 de abril de 2000. En esa homilía la presentó como testigo de la Divina Misericordia para el nuevo milenio. Su fiesta es el 5 de octubre." },
        { heading: "Por qué la recordamos", body: "Faustina enseña que la misericordia no es solo un sentimiento. Es confianza en Jesús, y una llamada a mostrar misericordia a los demás. Los catequistas pueden rezar con los niños la breve oración que ella debía difundir: Jesús, en Ti confío." },
      ],
      whyToday: "La vida escondida de Faustina llevó un mensaje público: confiar en Jesús, y ser misericordiosos.",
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
        { heading: "A daughter of Siena", body: "The Catholic Encyclopedia records that Catherine was born at Siena on March 25, 1347, and that her father was a dyer. Franciscan Media notes that she was one of many children in the Benincasa household. From girlhood she wanted to belong wholly to Christ, and she later took the habit of the Dominican tertiaries." },
        { heading: "Service and letters", body: "She tended the sick and served the poor. She wrote letters to people in every condition of life, including princes and popes. Benedict XVI recalls that she worked for the return of the pope from Avignon to Rome." },
        { heading: "Avignon, Rome, and the schism", body: "She implored Gregory XI to leave Avignon, and the pope returned to Rome in 1377. In the Great Schism she adhered to Urban VI and spent her last years in Rome. She died there on April 29, 1380." },
        { heading: "Doctor and patroness", body: "Pius II canonized her in 1461. Paul VI named her a Doctor of the Church in 1970. Pius XII declared her co-patroness of Italy in 1939, and John Paul II declared her co-patroness of Europe in 1999. Her memorial is April 29." },
        { heading: "Why we remember her", body: "Catherine shows that a laywoman can speak to the Church with courage and love. Catechists can tell children that prayer and action belonged together in her life. She still calls the Church back to unity and to Christ." },
      ],
      whyToday: "Catherine loved the Church enough to tell the truth to popes. That courage is still needed.",
    },
    es: {
      lived: "1347–1380",
      hook: "La dominica laica que cuidó a los enfermos y llamó a la Iglesia a volver a Roma.",
      beats: [
        { heading: "Una hija de Siena", body: "La Enciclopedia Católica recoge que Catalina nació en Siena el 25 de marzo de 1347, y que su padre era tintorero. Franciscan Media señala que fue una de muchos hijos en la casa de los Benincasa. Desde niña quiso pertenecer del todo a Cristo, y más tarde tomó el hábito de las terciarias dominicas." },
        { heading: "Servicio y cartas", body: "Atendió a los enfermos y sirvió a los pobres. Escribió cartas a personas de toda condición, incluidos príncipes y papas. Benedicto XVI recuerda que trabajó para que el papa volviera de Aviñón a Roma." },
        { heading: "Aviñón, Roma y el cisma", body: "Rogó a Gregorio XI que dejara Aviñón, y el papa volvió a Roma en 1377. En el Gran Cisma se mantuvo fiel a Urbano VI y pasó sus últimos años en Roma. Murió allí el 29 de abril de 1380." },
        { heading: "Doctora y patrona", body: "Pío II la canonizó en 1461. Pablo VI la nombró Doctora de la Iglesia en 1970. Pío XII la declaró copatrona de Italia en 1939, y Juan Pablo II la declaró copatrona de Europa en 1999. Su memoria es el 29 de abril." },
        { heading: "Por qué la recordamos", body: "Catalina muestra que una laica puede hablar a la Iglesia con valor y amor. Los catequistas pueden decir a los niños que en su vida la oración y la acción iban juntas. Ella sigue llamando a la Iglesia a la unidad y a Cristo." },
      ],
      whyToday: "Catalina amó a la Iglesia lo bastante como para decir la verdad a los papas. Ese valor todavía hace falta.",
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
        { heading: "The children of Fatima", body: "The Congregation for the Doctrine of the Faith records that in 1917 the shepherd children of Fatima saw, heard, and remembered. Lucia, the surviving witness, wrote the account when the Bishop of Leiria ordered her to do so. The apparitions began on May 13, 1917." },
        { heading: "A call to conversion", body: "The Holy See presents the message of Fatima as a call to conversion and penance, with its focus on the Gospel. The Congregation's account of the message includes Our Lady's request that the children pray the Rosary every day. The message is not a new Gospel. It calls people back to the Gospel." },
        { heading: "Recognition by the Church", body: "The bishop recognized the apparitions. John Paul II beatified Francisco and Jacinta at Fatima on May 13, 2000, and Francis canonized them on May 13, 2017. Sister Lucia died in 2005. The optional memorial is May 13." },
        { heading: "Why we remember her", body: "Fatima asks families to pray, especially the Rosary, and to turn back to God. Catechists can teach children that Mary points always to Jesus. The three children show that even the young can answer a call to prayer." },
      ],
      whyToday: "Our Lady of Fatima still asks for prayer, conversion, and trust in God's mercy.",
    },
    es: {
      lived: "Apariciones en 1917",
      hook: "La visita de María a tres niños en Fátima, llamando a la Iglesia a la oración y a la penitencia.",
      beats: [
        { heading: "Los niños de Fátima", body: "La Congregación para la Doctrina de la Fe recoge que en 1917 los pastorcitos de Fátima vieron, oyeron y recordaron. Lucía, la testigo que sobrevivió, escribió el relato cuando el obispo de Leiría se lo mandó. Las apariciones comenzaron el 13 de mayo de 1917." },
        { heading: "Una llamada a la conversión", body: "La Santa Sede presenta el mensaje de Fátima como una llamada a la conversión y a la penitencia, con el centro en el Evangelio. El relato de la Congregación incluye la petición de Nuestra Señora de que los niños rezaran el Rosario todos los días. El mensaje no es un Evangelio nuevo. Llama a volver al Evangelio." },
        { heading: "Reconocimiento de la Iglesia", body: "El obispo reconoció las apariciones. Juan Pablo II beatificó a Francisco y Jacinta en Fátima el 13 de mayo de 2000, y Francisco los canonizó el 13 de mayo de 2017. La hermana Lucía murió en 2005. La memoria libre es el 13 de mayo." },
        { heading: "Por qué la recordamos", body: "Fátima pide a las familias que recen, sobre todo el Rosario, y que vuelvan a Dios. Los catequistas pueden enseñar a los niños que María señala siempre a Jesús. Los tres niños muestran que también los pequeños pueden responder a una llamada a la oración." },
      ],
      whyToday: "Nuestra Señora de Fátima sigue pidiendo oración, conversión y confianza en la misericordia de Dios.",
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
        { heading: "A girl of Domremy", body: "The Catholic Encyclopedia records that Joan was born at Domremy. She believed she was called to help the king of France and to see him crowned. Benedict XVI, speaking of her, presents her as a young woman whose mission was received in prayer." },
        { heading: "Orleans and Reims", body: "She went to the court, and the siege of Orleans was lifted. Charles VII was crowned at Reims, and Joan stood near him. Her public mission was short, and it was bound to prayer and to the sacraments." },
        { heading: "Trial and death", body: "She was captured, tried at Rouen, and burned on May 30, 1431. A later rehabilitation cleared her name. Benedict XV canonized her on May 16, 1920." },
        { heading: "Why we remember her", body: "Joan shows that a young person can obey God even when the powerful do not understand. Catechists can tell children that her strength came from prayer, confession, and the Eucharist. Her feast in many places is May 30, the day of her death." },
      ],
      whyToday: "Joan obeyed a call that cost her everything. Her courage was rooted in prayer.",
    },
    es: {
      lived: "1412–1431",
      hook: "La Doncella de Orleans, que murió con el nombre de Jesús en los labios.",
      beats: [
        { heading: "Una muchacha de Domrémy", body: "La Enciclopedia Católica recoge que Juana nació en Domrémy. Creyó que era llamada a ayudar al rey de Francia y a verlo coronado. Benedicto XVI, al hablar de ella, la presenta como una joven cuya misión fue recibida en la oración." },
        { heading: "Orleans y Reims", body: "Fue a la corte, y se levantó el sitio de Orleans. Carlos VII fue coronado en Reims, y Juana estuvo cerca de él. Su misión pública fue breve, y estuvo unida a la oración y a los sacramentos." },
        { heading: "Proceso y muerte", body: "Fue capturada, juzgada en Ruán y quemada el 30 de mayo de 1431. Una rehabilitación posterior limpió su nombre. Benedicto XV la canonizó el 16 de mayo de 1920." },
        { heading: "Por qué la recordamos", body: "Juana muestra que una joven puede obedecer a Dios aunque los poderosos no la entiendan. Los catequistas pueden decir a los niños que su fuerza venía de la oración, la confesión y la Eucaristía. Su fiesta en muchos lugares es el 30 de mayo, el día de su muerte." },
      ],
      whyToday: "Juana obedeció una llamada que le costó todo. Su valor estaba arraigado en la oración.",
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
        { heading: "Parents of the Virgin Mary", body: "The Catholic Encyclopedia records that the names of Mary's parents are not given in the canonical Gospels. The tradition that names them Anne and Joachim comes from early Christian writings, especially the Protoevangelium of James. The Church honors that tradition in the liturgy." },
        { heading: "A feast kept together", body: "The Roman calendar keeps July 26 as the memorial of Saints Joachim and Anne, parents of the Blessed Virgin Mary. In the United States the memorial is kept on that day. The feast looks toward Mary, and through Mary toward Christ." },
        { heading: "How the Church honors them", body: "Anne is honored as the mother of the Mother of God, and Joachim as her father. Grandparents and parents often ask their intercession for families. That devotion is popular, and it rests on their place in the story of salvation." },
        { heading: "Why we remember them", body: "Anne and Joachim remind catechists that faith is handed on in a home. Children can learn that Mary had parents who belonged to God's plan. The feast is a quiet school of family prayer." },
      ],
      whyToday: "Anne and Joachim stand behind Mary. Their feast honors the family that God prepared for his Son.",
    },
    es: {
      lived: "Tradición de la Iglesia primera",
      hook: "Los padres de María, conocidos por la Iglesia por una tradición antigua.",
      beats: [
        { heading: "Padres de la Virgen María", body: "La Enciclopedia Católica recoge que los Evangelios canónicos no dan los nombres de los padres de María. La tradición que los llama Ana y Joaquín viene de escritos cristianos antiguos, sobre todo del Protoevangelio de Santiago. La Iglesia honra esa tradición en la liturgia." },
        { heading: "Una fiesta guardada juntos", body: "El calendario romano guarda el 26 de julio como memoria de los santos Joaquín y Ana, padres de la Bienaventurada Virgen María. En Estados Unidos la memoria se guarda ese día. La fiesta mira hacia María, y por María hacia Cristo." },
        { heading: "Cómo los honra la Iglesia", body: "A Ana se la honra como madre de la Madre de Dios, y a Joaquín como su padre. Abuelos y padres piden a menudo su intercesión por las familias. Esa devoción es popular, y se apoya en su lugar en la historia de la salvación." },
        { heading: "Por qué los recordamos", body: "Ana y Joaquín recuerdan a los catequistas que la fe se transmite en un hogar. Los niños pueden aprender que María tuvo padres que pertenecían al plan de Dios. La fiesta es una escuela sencilla de oración en familia." },
      ],
      whyToday: "Ana y Joaquín están detrás de María. Su fiesta honra a la familia que Dios preparó para su Hijo.",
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
        { heading: "A soldier of Loyola", body: "The Catholic Encyclopedia records that Ignatius was born at Loyola. He was wounded at the siege of Pamplona in 1521. During his recovery he read the lives of the saints and began to desire a different glory." },
        { heading: "Manresa and the Exercises", body: "At Manresa he gave himself to prayer and penance. There he began the Spiritual Exercises, a school of discernment that the Church still uses. He later studied and gathered companions." },
        { heading: "The Society of Jesus", body: "In 1540 Paul III approved the Society of Jesus. Ignatius served as its first superior and sent companions on mission. He died in Rome on July 31, 1556. Gregory XV canonized him in 1622. His memorial is July 31." },
        { heading: "Why we remember him", body: "Ignatius teaches that a person can find God's will in ordinary choices. Catechists can borrow one simple practice from him: look back on the day and thank God. His life shows conversion after a wound, not before it." },
      ],
      whyToday: "Ignatius learned to seek God in all things. That search still forms priests, teachers, and families.",
    },
    es: {
      lived: "1491–1556",
      hook: "El fundador de los jesuitas, convertido mientras sanaba de una herida de guerra.",
      beats: [
        { heading: "Un soldado de Loyola", body: "La Enciclopedia Católica recoge que Ignacio nació en Loyola. Fue herido en el sitio de Pamplona en 1521. Durante su convalecencia leyó vidas de santos y comenzó a desear otra gloria." },
        { heading: "Manresa y los Ejercicios", body: "En Manresa se entregó a la oración y a la penitencia. Allí comenzó los Ejercicios espirituales, una escuela de discernimiento que la Iglesia todavía usa. Más tarde estudió y reunió compañeros." },
        { heading: "La Compañía de Jesús", body: "En 1540 Pablo III aprobó la Compañía de Jesús. Ignacio fue su primer superior y envió compañeros a la misión. Murió en Roma el 31 de julio de 1556. Gregorio XV lo canonizó en 1622. Su memoria es el 31 de julio." },
        { heading: "Por qué lo recordamos", body: "Ignacio enseña que una persona puede encontrar la voluntad de Dios en las decisiones ordinarias. Los catequistas pueden tomar de él una práctica sencilla: mirar el día y dar gracias a Dios. Su vida muestra una conversión después de una herida, no antes." },
      ],
      whyToday: "Ignacio aprendió a buscar a Dios en todas las cosas. Esa búsqueda sigue formando a sacerdotes, maestros y familias.",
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
        { heading: "Leaving home", body: "The Catholic Encyclopedia records that Clare was born at Assisi on July 16, 1194. Benedict XVI says she left her family home on Palm Sunday in 1211 and went to the Friars at the Porziuncola. Francis cut her hair, and she put on a poor habit." },
        { heading: "San Damiano", body: "She and her companions settled at San Damiano. Benedict XVI notes that she lived there for more than forty years. She resisted attempts to soften the poverty of the Poor Ladies, and Gregory IX granted her the Privilege of Poverty." },
        { heading: "Prayer and the Eucharist", body: "Franciscan Media recounts that when soldiers threatened the convent, Clare had the Blessed Sacrament placed where the attackers could see it, and the danger passed. That story is part of the tradition of her life. She died at Assisi on August 11, 1253." },
        { heading: "Canonization and patronage", body: "Alexander IV canonized her in 1255. Her memorial is August 11. Vatican News records that Pius XII proclaimed her patroness of television on February 14, 1958, recalling the night she saw the Christmas Mass while she was ill." },
        { heading: "Why we remember her", body: "Clare shows that a woman can hold to the Gospel when others ask her to make it easier. Catechists can tell children that her courage was quiet, lived inside the walls of San Damiano. Poverty, for her, was a way of belonging to Christ." },
      ],
      whyToday: "Clare kept the Gospel poor and clear. Her life still asks the Church not to bargain with that call.",
    },
    es: {
      lived: "1194–1253",
      hook: "La hermana de las Damas Pobres, que guardó la pobreza en San Damián.",
      beats: [
        { heading: "Dejar la casa", body: "La Enciclopedia Católica recoge que Clara nació en Asís el 16 de julio de 1194. Benedicto XVI dice que dejó la casa de su familia el Domingo de Ramos de 1211 y fue con los frailes a la Porciúncula. Francisco le cortó el cabello, y ella se puso un hábito pobre." },
        { heading: "San Damián", body: "Ella y sus compañeras se establecieron en San Damián. Benedicto XVI señala que vivió allí más de cuarenta años. Resistió los intentos de suavizar la pobreza de las Damas Pobres, y Gregorio IX le concedió el Privilegio de la Pobreza." },
        { heading: "Oración y Eucaristía", body: "Franciscan Media cuenta que, cuando unos soldados amenazaron el convento, Clara hizo poner el Santísimo Sacramento donde los atacantes pudieran verlo, y el peligro pasó. Ese relato forma parte de la tradición de su vida. Murió en Asís el 11 de agosto de 1253." },
        { heading: "Canonización y patrocinio", body: "Alejandro IV la canonizó en 1255. Su memoria es el 11 de agosto. Vatican News recoge que Pío XII la proclamó patrona de la televisión el 14 de febrero de 1958, recordando la noche en que vio la Misa de Navidad estando enferma." },
        { heading: "Por qué la recordamos", body: "Clara muestra que una mujer puede aferrarse al Evangelio cuando otros le piden que lo haga más fácil. Los catequistas pueden decir a los niños que su valor fue callado, vivido dentro de los muros de San Damián. Para ella, la pobreza era una manera de pertenecer a Cristo." },
      ],
      whyToday: "Clara guardó el Evangelio pobre y claro. Su vida todavía pide a la Iglesia que no negocie esa llamada.",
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
        { heading: "Wife and mother at Tagaste", body: "The Catholic Encyclopedia records that Monica was born of Christian parents at Tagaste in 333. She married Patricius, who was still a pagan, and their son Augustine was born in 354. Franciscan Media describes a difficult household, and says her patience and prayer won her husband and her mother-in-law to the faith." },
        { heading: "Tears for Augustine", body: "When Augustine left the faith, Monica prayed and wept for him. A bishop told her that the child of those tears would not perish. She followed her son to Milan, where she found Saint Ambrose." },
        { heading: "Ostia", body: "Augustine was baptized, and mother and son set out for Africa. Monica died at Ostia in 387. The Encyclopedia says she had wrestled with God for the soul of her son. Her memorial is August 27." },
        { heading: "Why we remember her", body: "The USCCB invites the faithful to seek Monica's intercession for mothers facing difficulties. Catechists can tell parents that prayer for a child can last many years. Monica's hope was not a mood. It was fidelity." },
      ],
      whyToday: "Monica teaches parents to pray without giving up, and to trust God with a child who has wandered.",
    },
    es: {
      lived: "333–387",
      hook: "La madre cuyas lágrimas y oración acompañaron a Agustín hasta su bautismo.",
      beats: [
        { heading: "Esposa y madre en Tagaste", body: "La Enciclopedia Católica recoge que Mónica nació de padres cristianos en Tagaste en 333. Se casó con Patricio, que todavía era pagano, y su hijo Agustín nació en 354. Franciscan Media describe un hogar difícil, y dice que su paciencia y su oración ganaron para la fe a su marido y a su suegra." },
        { heading: "Lágrimas por Agustín", body: "Cuando Agustín dejó la fe, Mónica rezó y lloró por él. Un obispo le dijo que el hijo de esas lágrimas no se perdería. Siguió a su hijo hasta Milán, donde encontró a San Ambrosio." },
        { heading: "Ostia", body: "Agustín fue bautizado, y madre e hijo partieron hacia África. Mónica murió en Ostia en 387. La Enciclopedia dice que había luchado con Dios por el alma de su hijo. Su memoria es el 27 de agosto." },
        { heading: "Por qué la recordamos", body: "La USCCB invita a los fieles a pedir la intercesión de Mónica por las madres que enfrentan dificultades. Los catequistas pueden decir a los padres que la oración por un hijo puede durar muchos años. La esperanza de Mónica no era un estado de ánimo. Era fidelidad." },
      ],
      whyToday: "Mónica enseña a los padres a rezar sin rendirse, y a confiar a Dios un hijo que se ha alejado.",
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
        { heading: "Tagaste and a restless youth", body: "The Catholic Encyclopedia records that Augustine was born at Tagaste on November 13, 354. His mother was Monica. Benedict XVI recalls that as a young man he left the Catholic faith he had learned as a child, because he wanted a truth that reason could also seek." },
        { heading: "Milan and baptism", body: "He taught rhetoric, lived with a Manichaean circle, and later came to Milan, where he heard Saint Ambrose. Benedict XVI describes his conversion as a journey, not a single moment. Ambrose baptized him at the Easter Vigil in 387." },
        { heading: "Bishop of Hippo", body: "He returned to Africa, was ordained, and became bishop of Hippo in 395. Benedict XVI says he preached, cared for the poor, and defended the faith against the errors of his time. He wrote the Confessions and The City of God. He died in 430, while Hippo was under siege." },
        { heading: "Doctor of the Church", body: "The Church honors him as a Doctor. His memorial is August 28. Franciscan Media names him a patron of theologians and of converts." },
        { heading: "Why we remember him", body: "Augustine shows that a brilliant mind can still be lost, and that God can bring it home. Catechists can tell students that asking questions is not the enemy of faith. His prayer remains honest: our heart is restless until it rests in God." },
      ],
      whyToday: "Augustine searched for truth until he found it in God. His restlessness is still a map for many people.",
    },
    es: {
      lived: "354–430",
      hook: "El obispo de Hipona que buscó a Dios y luego sirvió a la Iglesia como pastor.",
      beats: [
        { heading: "Tagaste y una juventud inquieta", body: "La Enciclopedia Católica recoge que Agustín nació en Tagaste el 13 de noviembre de 354. Su madre fue Mónica. Benedicto XVI recuerda que de joven dejó la fe católica que había aprendido de niño, porque quería una verdad que la razón también pudiera buscar." },
        { heading: "Milán y el bautismo", body: "Enseñó retórica, vivió en un círculo maniqueo y más tarde llegó a Milán, donde escuchó a San Ambrosio. Benedicto XVI describe su conversión como un camino, no como un solo momento. Ambrosio lo bautizó en la Vigilia Pascual de 387." },
        { heading: "Obispo de Hipona", body: "Volvió a África, fue ordenado y llegó a ser obispo de Hipona en 395. Benedicto XVI dice que predicó, cuidó a los pobres y defendió la fe frente a los errores de su tiempo. Escribió las Confesiones y La ciudad de Dios. Murió en 430, mientras Hipona estaba sitiada." },
        { heading: "Doctor de la Iglesia", body: "La Iglesia lo honra como Doctor. Su memoria es el 28 de agosto. Franciscan Media lo nombra patrono de los teólogos y de los conversos." },
        { heading: "Por qué lo recordamos", body: "Agustín muestra que una mente brillante todavía puede perderse, y que Dios puede traerla a casa. Los catequistas pueden decir a los alumnos que hacer preguntas no es enemigo de la fe. Su oración sigue siendo honesta: nuestro corazón está inquieto hasta que descanse en Dios." },
      ],
      whyToday: "Agustín buscó la verdad hasta encontrarla en Dios. Su inquietud sigue siendo un mapa para muchas personas.",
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
        { heading: "A girl of Lima", body: "The Catholic Encyclopedia records that Rose was born at Lima on April 20, 1586. Franciscan Media gives her death as August 24, 1617. She took Saint Catherine of Siena as a model and later received the habit of Saint Dominic as a tertiary." },
        { heading: "Work, penance, and care", body: "When her parents fell into need, she worked to help the household. In her last years she cared for homeless children, the elderly, and the sick. The Encyclopedia records severe penances. Those practices belong to her life and are not a rule for everyone." },
        { heading: "First saint of the Americas", body: "She died at thirty-one, and the city honored her. Clement X canonized her in 1671. The Catholic Encyclopedia calls her patroness of America, and Franciscan Media names her patroness of the Americas and of the Philippines. Her memorial is August 23." },
        { heading: "Why we remember her", body: "Rose shows that holiness can grow in a family home, not only in a convent. Catechists can tell children that love of God made her serve the sick. Her life belongs to the first flowering of the Church in the Americas." },
      ],
      whyToday: "Rose of Lima brought the Dominican life into a household, and the Church recognized her as a saint of the Americas.",
    },
    es: {
      lived: "1586–1617",
      hook: "La primera santa canonizada de América, terciaria dominica de Lima.",
      beats: [
        { heading: "Una muchacha de Lima", body: "La Enciclopedia Católica recoge que Rosa nació en Lima el 20 de abril de 1586. Franciscan Media da su muerte el 24 de agosto de 1617. Tomó como modelo a Santa Catalina de Siena y más tarde recibió el hábito de Santo Domingo como terciaria." },
        { heading: "Trabajo, penitencia y cuidado", body: "Cuando sus padres cayeron en necesidad, ella trabajó para ayudar a la casa. En sus últimos años cuidó a niños sin hogar, a ancianos y a enfermos. La Enciclopedia recoge penitencias severas. Esas prácticas pertenecen a su vida y no son una regla para todos." },
        { heading: "Primera santa de América", body: "Murió a los treinta y un años, y la ciudad la honró. Clemente X la canonizó en 1671. La Enciclopedia Católica la llama patrona de América, y Franciscan Media la nombra patrona de las Américas y de Filipinas. Su memoria es el 23 de agosto." },
        { heading: "Por qué la recordamos", body: "Rosa muestra que la santidad puede crecer en un hogar, no solo en un convento. Los catequistas pueden decir a los niños que el amor a Dios la llevó a servir a los enfermos. Su vida pertenece al primer florecer de la Iglesia en América." },
      ],
      whyToday: "Rosa de Lima llevó la vida dominica a un hogar, y la Iglesia la reconoció como santa de América.",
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
        { heading: "From Skopje to India", body: "The Holy See biography records that Agnes Gonxha Bojaxhiu was born in Skopje on August 26, 1910. She entered the Sisters of Loreto and went to India, where she taught. In 1946 she received what she understood as a call to serve the poorest of the poor." },
        { heading: "The Missionaries of Charity", body: "She left the Loreto convent and began to serve the dying and the abandoned in Calcutta. Other women joined her, and the Missionaries of Charity were founded. The work spread to many countries, always with the same care for the unwanted." },
        { heading: "Death and canonization", body: "She died in Calcutta on September 5, 1997. John Paul II beatified her in 2003. Francis canonized her on September 4, 2016, and called her a tireless worker of mercy. Her optional memorial is September 5." },
        { heading: "Why we remember her", body: "Mother Teresa teaches that love is shown in small, concrete acts. Catechists can tell children that a smile and a clean bed can be prayer. She looked for Jesus in the person no one else wanted to touch." },
      ],
      whyToday: "Mother Teresa made mercy visible. Her work still asks the Church to see Christ in the poorest.",
    },
    es: {
      lived: "1910–1997",
      hook: "La Madre Teresa, que buscó a Jesús en los más pobres de los pobres.",
      beats: [
        { heading: "De Skopie a la India", body: "La biografía de la Santa Sede recoge que Agnes Gonxha Bojaxhiu nació en Skopie el 26 de agosto de 1910. Entró en las Hermanas de Loreto y fue a la India, donde enseñó. En 1946 recibió lo que entendió como una llamada a servir a los más pobres de los pobres." },
        { heading: "Las Misioneras de la Caridad", body: "Dejó el convento de Loreto y comenzó a servir a los moribundos y abandonados en Calcuta. Otras mujeres se unieron a ella, y se fundaron las Misioneras de la Caridad. La obra se extendió a muchos países, siempre con el mismo cuidado de los que nadie quería." },
        { heading: "Muerte y canonización", body: "Murió en Calcuta el 5 de septiembre de 1997. Juan Pablo II la beatificó en 2003. Francisco la canonizó el 4 de septiembre de 2016 y la llamó trabajadora incansable de la misericordia. Su memoria libre es el 5 de septiembre." },
        { heading: "Por qué la recordamos", body: "La Madre Teresa enseña que el amor se muestra en actos pequeños y concretos. Los catequistas pueden decir a los niños que una sonrisa y una cama limpia pueden ser oración. Ella buscaba a Jesús en la persona que nadie más quería tocar." },
      ],
      whyToday: "La Madre Teresa hizo visible la misericordia. Su obra todavía pide a la Iglesia que vea a Cristo en los más pobres.",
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
        { heading: "A boy of Lima", body: "The Catholic Encyclopedia and Franciscan Media record that Martin was born in Lima on December 9, 1579. He was the son of a Spanish father and a mother of African descent. As a boy he learned the work of a barber and a healer." },
        { heading: "Brother at Santo Domingo", body: "He entered the Dominican convent of Santo Domingo in Lima as a lay brother. He cared for the sick, the poor, and even the animals of the house. Franciscan Media names him a patron of those who suffer discrimination." },
        { heading: "Death and canonization", body: "He died in Lima on November 3, 1639. Gregory XVI beatified him, and John XXIII canonized him on May 6, 1962. His memorial is November 3." },
        { heading: "Why we remember him", body: "Martin shows that holiness can be hidden in daily service. Catechists can tell children that he treated every person as someone loved by God. His broom and his care for the sick are still his signs." },
      ],
      whyToday: "Martin de Porres served without seeking honor. His charity crossed the lines his city drew.",
    },
    es: {
      lived: "1579–1639",
      hook: "El hermano dominico de Lima que trató a cada persona como hermano.",
      beats: [
        { heading: "Un muchacho de Lima", body: "La Enciclopedia Católica y Franciscan Media recogen que Martín nació en Lima el 9 de diciembre de 1579. Fue hijo de padre español y de madre de ascendencia africana. De muchacho aprendió el oficio de barbero y de curandero." },
        { heading: "Hermano en Santo Domingo", body: "Entró como hermano lego en el convento dominico de Santo Domingo en Lima. Cuidó a los enfermos, a los pobres y hasta a los animales de la casa. Franciscan Media lo nombra patrono de quienes sufren discriminación." },
        { heading: "Muerte y canonización", body: "Murió en Lima el 3 de noviembre de 1639. Gregorio XVI lo beatificó, y Juan XXIII lo canonizó el 6 de mayo de 1962. Su memoria es el 3 de noviembre." },
        { heading: "Por qué lo recordamos", body: "Martín muestra que la santidad puede estar escondida en el servicio de cada día. Los catequistas pueden decir a los niños que él trataba a cada persona como alguien amado por Dios. Su escoba y su cuidado de los enfermos siguen siendo sus signos." },
      ],
      whyToday: "Martín de Porres sirvió sin buscar honor. Su caridad cruzó las líneas que su ciudad había trazado.",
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
        { heading: "What Pope Damasus recorded", body: "The Catholic Encyclopedia says that the sure source for Tarcisius is a poem of Pope Damasus. Damasus compares him to Saint Stephen. While carrying the Blessed Sacrament, he was attacked and died rather than surrender the Sacred Body." },
        { heading: "A young martyr of the Eucharist", body: "The Encyclopedia says the tradition is historical, but that little is known of his person. Benedict XVI, speaking to altar servers on August 4, 2010, called him a boy of the early Church who loved the Eucharist. Benedict said hints lead us to conclude that he was presumably an acolyte, and he addressed the altar servers as people who look to Tarcisius as their patron." },
        { heading: "Burial and feast", body: "He was buried in the Catacomb of Saint Callistus. The Encyclopedia gives his feast as August 15. On the United States calendar that day is the Solemnity of the Assumption, and Tarcisius is not listed." },
        { heading: "Why we remember him", body: "Tarcisius teaches reverence for the Eucharist, especially to those who serve at the altar or carry Communion to the sick. Catechists can tell children that holy things are a treasure, not a toy. His courage was love for Christ present in the Sacrament." },
      ],
      whyToday: "Tarcisius still teaches altar servers and children that the Eucharist is worth guarding with one's whole life.",
    },
    es: {
      lived: "Roma, siglo III o comienzos del IV",
      hook: "El joven mártir que no quiso entregar el Cuerpo de Cristo.",
      beats: [
        { heading: "Lo que dejó escrito el papa Dámaso", body: "La Enciclopedia Católica dice que la fuente segura sobre Tarsicio es un poema del papa Dámaso. Dámaso lo compara con San Esteban. Mientras llevaba el Santísimo Sacramento, fue atacado y murió antes que entregar el Sagrado Cuerpo." },
        { heading: "Un joven mártir de la Eucaristía", body: "La Enciclopedia dice que la tradición es histórica, pero que se sabe poco de su persona. Benedicto XVI, al hablar a los monaguillos el 4 de agosto de 2010, lo llamó un muchacho de la Iglesia primera que amaba la Eucaristía. Benedicto dijo que algunos indicios llevan a pensar que probablemente era acólito, y se dirigió a los monaguillos como quienes miran a Tarsicio como su patrono." },
        { heading: "Sepultura y fiesta", body: "Fue sepultado en la catacumba de San Calixto. La Enciclopedia da su fiesta el 15 de agosto. En el calendario de Estados Unidos ese día es la solemnidad de la Asunción, y Tarsicio no aparece." },
        { heading: "Por qué lo recordamos", body: "Tarsicio enseña reverencia por la Eucaristía, especialmente a quienes sirven en el altar o llevan la Comunión a los enfermos. Los catequistas pueden decir a los niños que las cosas santas son un tesoro, no un juguete. Su valor fue amor a Cristo presente en el Sacramento." },
      ],
      whyToday: "Tarsicio sigue enseñando a monaguillos y niños que la Eucaristía merece ser guardada con toda la vida.",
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
        { heading: "Cuauhtitlan", body: "The Holy See biography records that Juan Diego was born in 1474 at Cuauhtitlan, with the name Cuauhtlatoatzin. He was baptized as an adult. Franciscan Media says he was first called by that indigenous name, and that he accepted Christianity without giving up his identity." },
        { heading: "The apparitions at Tepeyac", body: "On December 9, 1531, on his way to Mass, the Blessed Mother appeared to him on Tepeyac Hill. She asked that a shrine be built there. The bishop did not at first believe the message, and Juan Diego returned more than once." },
        { heading: "The roses and the tilma", body: "On December 12 he found roses blooming in winter. When he opened his tilma before the bishop, the roses fell and the image of the Virgin remained on the cloak. He then lived near the chapel and cared for the first pilgrims." },
        { heading: "Canonization", body: "He died in 1548. John Paul II beatified him in 1990 and canonized him at the Basilica of Guadalupe on July 31, 2002. In that homily the pope called him a simple, humble Indian. The USCCB describes him as patron of indigenous peoples. His optional memorial is December 9." },
        { heading: "Why we remember him", body: "Juan Diego shows that God chooses the humble, and that Mary is mother of the peoples of America. Catechists can tell children that he carried a message he did not invent. His obedience opened a road of faith for many." },
      ],
      whyToday: "Juan Diego carried Mary's message with humility. Guadalupe still speaks through the tilma he opened.",
    },
    es: {
      lived: "1474–1548",
      hook: "El mensajero de Guadalupe, que llevó rosas al obispo en invierno.",
      beats: [
        { heading: "Cuautitlán", body: "La biografía de la Santa Sede recoge que Juan Diego nació en 1474 en Cuautitlán, con el nombre de Cuauhtlatoatzin. Fue bautizado de adulto. Franciscan Media dice que primero se le llamó con ese nombre indígena, y que aceptó el cristianismo sin dejar su identidad." },
        { heading: "Las apariciones en el Tepeyac", body: "El 9 de diciembre de 1531, camino de Misa, la Madre de Dios se le apareció en el cerro del Tepeyac. Pidió que se construyera allí un templo. El obispo no creyó al principio el mensaje, y Juan Diego volvió más de una vez." },
        { heading: "Las rosas y la tilma", body: "El 12 de diciembre encontró rosas florecidas en invierno. Cuando abrió su tilma ante el obispo, cayeron las rosas y quedó la imagen de la Virgen en el ayate. Después vivió cerca de la capilla y atendió a los primeros peregrinos." },
        { heading: "Canonización", body: "Murió en 1548. Juan Pablo II lo beatificó en 1990 y lo canonizó en la Basílica de Guadalupe el 31 de julio de 2002. En esa homilía el papa lo llamó un indio sencillo y humilde. La USCCB lo describe como patrono de los pueblos indígenas. Su memoria libre es el 9 de diciembre." },
        { heading: "Por qué lo recordamos", body: "Juan Diego muestra que Dios elige a los humildes, y que María es madre de los pueblos de América. Los catequistas pueden decir a los niños que él llevó un mensaje que no inventó. Su obediencia abrió un camino de fe para muchos." },
      ],
      whyToday: "Juan Diego llevó con humildad el mensaje de María. Guadalupe sigue hablando por la tilma que él abrió.",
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
        { heading: "Bishop of Myra", body: "The Catholic Encyclopedia records that Nicholas was bishop of Myra in Lycia. Little of his life can be proved from early documents, and many later stories grew around his name. The Church has honored him for centuries as a bishop and wonderworker." },
        { heading: "A feast of giving", body: "His feast is December 6. The Encyclopedia names him a patron of children, sailors, and travelers. The custom of secret gifts is tied to the tradition of his charity, especially the story of help given to a poor family." },
        { heading: "East and West", body: "Nicholas is loved in both the Eastern and Western Churches. Sailors and children have long asked his prayers. That devotion is popular, and it has kept his name close to families." },
        { heading: "Why we remember him", body: "Nicholas teaches that charity can be quiet. Catechists can tell children that a gift is Christian when it is given without seeking praise. His feast comes in Advent, when the Church prepares to receive the greatest gift." },
      ],
      whyToday: "Nicholas is remembered for a bishop's charity. The sure lesson is to give without needing to be seen.",
    },
    es: {
      lived: "Siglo IV",
      hook: "El obispo de Mira, amado por la Iglesia, cuyas leyendas se cuentan como tradición.",
      beats: [
        { heading: "Obispo de Mira", body: "La Enciclopedia Católica recoge que Nicolás fue obispo de Mira en Licia. Poco de su vida puede probarse con documentos antiguos, y muchos relatos posteriores crecieron alrededor de su nombre. La Iglesia lo ha honrado durante siglos como obispo y taumaturgo." },
        { heading: "Una fiesta de dar", body: "Su fiesta es el 6 de diciembre. La Enciclopedia lo nombra patrono de los niños, los marineros y los viajeros. La costumbre de los regalos secretos está unida a la tradición de su caridad, sobre todo al relato de la ayuda dada a una familia pobre." },
        { heading: "Oriente y Occidente", body: "A Nicolás se le ama en las Iglesias de Oriente y de Occidente. Marineros y niños piden desde hace mucho sus oraciones. Esa devoción es popular, y ha mantenido su nombre cerca de las familias." },
        { heading: "Por qué lo recordamos", body: "Nicolás enseña que la caridad puede ser callada. Los catequistas pueden decir a los niños que un regalo es cristiano cuando se da sin buscar elogio. Su fiesta llega en Adviento, cuando la Iglesia se prepara para recibir el don más grande." },
      ],
      whyToday: "A Nicolás se le recuerda por la caridad de un obispo. La lección segura es dar sin necesidad de ser visto.",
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
        { heading: "A martyr of Syracuse", body: "The Catholic Encyclopedia records that Lucy was a virgin and martyr of Syracuse in Sicily. Her name appears in the early martyrologies, and her cult spread widely. The details of her passion come from later Acts, and the Encyclopedia treats those Acts with caution." },
        { heading: "Light and sight", body: "Her name is linked with light. Popular devotion invokes her for people with afflictions of the eyes. The Encyclopedia does not treat the later legend of her eyes as proved history. Her feast is December 13." },
        { heading: "Honored in the Roman Canon", body: "Lucy is named in the Roman Canon of the Mass, among the virgin martyrs. That place in the liturgy shows how early and how widely the Church kept her memory. She is often shown with a lamp." },
        { heading: "Why we remember her", body: "Lucy teaches that a Christian can keep faith when the world wants silence. Catechists can tell children that her name means light, and that Christ is the light she served. Her feast falls near the darkest days of the year, and the Church still lights a lamp for her." },
      ],
      whyToday: "Lucy is a martyr whose name means light. The Church keeps her feast as a lamp in Advent.",
    },
    es: {
      lived: "Siracusa, comienzos del siglo IV",
      hook: "La mártir de Siracusa cuyo nombre se guarda en el Canon romano.",
      beats: [
        { heading: "Una mártir de Siracusa", body: "La Enciclopedia Católica recoge que Lucía fue virgen y mártir de Siracusa, en Sicilia. Su nombre aparece en los martirologios antiguos, y su culto se extendió ampliamente. Los detalles de su pasión vienen de Actas posteriores, y la Enciclopedia trata esas Actas con cautela." },
        { heading: "Luz y vista", body: "Su nombre está unido a la luz. La devoción popular la invoca por las personas con males de la vista. La Enciclopedia no trata como historia probada la leyenda posterior de sus ojos. Su fiesta es el 13 de diciembre." },
        { heading: "Honrada en el Canon romano", body: "A Lucía se la nombra en el Canon romano de la Misa, entre las vírgenes mártires. Ese lugar en la liturgia muestra cuán temprana y ampliamente guardó la Iglesia su memoria. A menudo se la representa con una lámpara." },
        { heading: "Por qué la recordamos", body: "Lucía enseña que un cristiano puede guardar la fe cuando el mundo quiere silencio. Los catequistas pueden decir a los niños que su nombre significa luz, y que Cristo es la luz a la que ella sirvió. Su fiesta cae cerca de los días más oscuros del año, y la Iglesia sigue encendiendo una lámpara por ella." },
      ],
      whyToday: "Lucía es una mártir cuyo nombre significa luz. La Iglesia guarda su fiesta como una lámpara en Adviento.",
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
        { heading: "Peter, the fisherman", body: "The Catholic Encyclopedia records that Peter's name was Simon, and that he was a fisherman of Bethsaida. Christ called him and made him the leader of the Apostles. Benedict XVI, in his catecheses on Peter, recalls the call by the sea and Peter's confession that Jesus is the Christ." },
        { heading: "Paul, apostle to the Gentiles", body: "The Encyclopedia records that Paul was born at Tarsus, persecuted the Church, and was converted on the road to Damascus. Benedict XVI describes that conversion as an encounter with the risen Christ, not merely a change of ideas. Paul preached to the Gentiles and wrote letters that are part of Scripture." },
        { heading: "Martyrs of Rome", body: "The Encyclopedia treats Peter's residence and death in Rome as historical facts. Early tradition places the martyrdom of both Apostles in Rome. The Catholic Encyclopedia, speaking of the old Roman liturgy, calls Peter and Paul the patrons of Rome. Their solemnity is June 29." },
        { heading: "Why we remember them", body: "Peter shows that a weak man can be made a rock by grace. Paul shows that an enemy of the Church can become her apostle. Catechists can tell children that both men failed, and both were forgiven and sent. Rome still keeps their tombs." },
      ],
      whyToday: "Peter and Paul died for Christ in Rome. The Church still stands on the faith they preached.",
    },
    es: {
      lived: "Siglo I",
      hook: "Pedro y Pablo, los Apóstoles cuyo martirio se recuerda juntos.",
      beats: [
        { heading: "Pedro, el pescador", body: "La Enciclopedia Católica recoge que el nombre de Pedro era Simón, y que era pescador de Betsaida. Cristo lo llamó y lo hizo cabeza de los Apóstoles. Benedicto XVI, en sus catequesis sobre Pedro, recuerda la llamada junto al mar y la confesión de Pedro de que Jesús es el Cristo." },
        { heading: "Pablo, apóstol de los gentiles", body: "La Enciclopedia recoge que Pablo nació en Tarso, persiguió a la Iglesia y se convirtió en el camino de Damasco. Benedicto XVI describe esa conversión como un encuentro con Cristo resucitado, no solo como un cambio de ideas. Pablo predicó a los gentiles y escribió cartas que forman parte de la Escritura." },
        { heading: "Mártires de Roma", body: "La Enciclopedia trata como hechos históricos la estancia y la muerte de Pedro en Roma. La tradición antigua sitúa en Roma el martirio de ambos Apóstoles. La Enciclopedia Católica, al hablar de la antigua liturgia romana, llama a Pedro y Pablo patronos de Roma. Su solemnidad es el 29 de junio." },
        { heading: "Por qué los recordamos", body: "Pedro muestra que un hombre débil puede ser hecho roca por la gracia. Pablo muestra que un enemigo de la Iglesia puede llegar a ser su apóstol. Los catequistas pueden decir a los niños que ambos fallaron, y que ambos fueron perdonados y enviados. Roma todavía guarda sus tumbas." },
      ],
      whyToday: "Pedro y Pablo murieron por Cristo en Roma. La Iglesia sigue en pie sobre la fe que ellos predicaron.",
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
        { heading: "A Mohawk child", body: "Benedict XVI records that Kateri Tekakwitha was born in 1656, in what is now New York State, to a Mohawk father and a Christian Algonquin mother. She lost her parents in an epidemic and was marked by illness. She was baptized in 1676." },
        { heading: "The mission near Montreal", body: "To live her faith more freely, she went to the Jesuit mission of Saint Francis Xavier near Montreal. Benedict XVI says she remained faithful to the traditions of her people while leaving their religious convictions. She lived a simple life of prayer and daily Mass." },
        { heading: "Death and canonization", body: "She died on April 17, 1680, at the age of twenty-four. Benedict XVI canonized her on October 21, 2012, and called her protectress of Canada and the first native American saint. In the United States her memorial is July 14." },
        { heading: "Why we remember her", body: "Kateri shows that faith and culture can enrich each other. Catechists can tell children that she loved Jesus without denying who she was. Her short life is a witness of purity, prayer, and courage." },
      ],
      whyToday: "Kateri loved Jesus without denying her people. Her witness still belongs to the first nations and to the whole Church.",
    },
    es: {
      lived: "1656–1680",
      hook: "La primera santa indígena de América del Norte, que amó la Eucaristía y el Rosario.",
      beats: [
        { heading: "Una niña mohawk", body: "Benedicto XVI recoge que Kateri Tekakwitha nació en 1656, en lo que hoy es el estado de Nueva York, de padre mohawk y madre algonquina cristiana. Perdió a sus padres en una epidemia y quedó marcada por la enfermedad. Fue bautizada en 1676." },
        { heading: "La misión cerca de Montreal", body: "Para vivir su fe con más libertad, fue a la misión jesuita de San Francisco Javier, cerca de Montreal. Benedicto XVI dice que permaneció fiel a las tradiciones de su pueblo, dejando sus convicciones religiosas. Vivió una vida sencilla de oración y Misa diaria." },
        { heading: "Muerte y canonización", body: "Murió el 17 de abril de 1680, a los veinticuatro años. Benedicto XVI la canonizó el 21 de octubre de 2012 y la llamó protectora de Canadá y primera santa indígena de América del Norte. En Estados Unidos su memoria es el 14 de julio." },
        { heading: "Por qué la recordamos", body: "Kateri muestra que la fe y la cultura pueden enriquecerse mutuamente. Los catequistas pueden decir a los niños que ella amó a Jesús sin negar quién era. Su vida breve es un testimonio de pureza, oración y valor." },
      ],
      whyToday: "Kateri amó a Jesús sin negar a su pueblo. Su testimonio sigue perteneciendo a las primeras naciones y a toda la Iglesia.",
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

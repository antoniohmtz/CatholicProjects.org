import { RESOURCE_CATEGORIES, type ResourceCategory, type ResourceLang } from "./resources";
import { printableCategoryPath, printableHubPath } from "./publicPrintables";

export type CategoryEditorial = {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lede: string;
  whyTitle: string;
  why: [string, string];
  howTitle: string;
  how: [string, string, string];
  buildingTitle: string;
  building: string[];
  accountTitle: string;
  accountCta: string;
  prayersCta: string;
  exploreTitle: string;
  hubLink: string;
  homeLink: string;
  openPrintable: string;
  colorLabel: string;
  bwLabel: string;
  toggleLabel: string;
  worksheetsHeading: string;
};

const CREATE_ACCOUNT_HREF = "/portal/login?tab=create&next=/portal";

const CATEGORY_SEO_TITLES: Record<ResourceCategory, { en: string; es: string }> = {
  prayers: {
    en: "Free Catholic Prayer Worksheets & Activities (PDF)",
    es: "Hojas de Catequesis de Oraciones Católicas Gratis (PDF)",
  },
  mass: {
    en: "Free Catholic Mass Worksheets & Activities for Kids (PDF)",
    es: "Actividades de la Misa Católica para Niños Gratis (PDF)",
  },
  sacraments: {
    en: "Free Catholic Sacraments Worksheets for Catechism Class (CCD)",
    es: "Hojas de Trabajo de los Sacramentos para Catequesis Gratis",
  },
  saints: {
    en: "Free Catholic Saints Worksheets",
    es: "Hojas de Trabajo de Santos Católicos Gratis para Imprimir",
  },
  "bible-stories": {
    en: "Free Catholic Bible Story Printables for CCD",
    es: "Hojas de Historias Bíblicas para Catequesis Gratis",
  },
  "advent-christmas": {
    en: "Free Catholic Advent & Christmas Worksheets for CCD",
    es: "Actividades de Adviento y Navidad Católicas para Catequesis",
  },
  "lent-easter": {
    en: "Free Catholic Lent & Easter Worksheets & Activities",
    es: "Hojas de Cuaresma y Pascua para Catequesis Gratis (PDF)",
  },
  "liturgical-year": {
    en: "Free Catholic Liturgical Year Worksheets",
    es: "Actividades del Año Litúrgico Católico para Niños Gratis",
  },
};

const CATEGORY_SEO_DESCRIPTIONS: Record<ResourceCategory, { en: string; es: string }> = {
  prayers: {
    en: "Free Catholic prayer worksheets for catechism class. Color Version and Coloring Page PDFs in English and Spanish. Ready for parish class and home.",
    es: "Hojas de oraciones católicas gratis para catecismo. A color y para colorear, en inglés y español.",
  },
  mass: {
    en: "Free Catholic Mass worksheets for catechism class. Parts of the Mass, responses, vessels, and vestments for kids. English and Spanish.",
    es: "Actividades de la Misa católica gratis para catequesis. Partes de la Misa, respuestas, vasos sagrados y ornamentos. Inglés y español.",
  },
  sacraments: {
    en: "Free Sacraments worksheets for CCD, First Reconciliation, First Communion, and Confirmation prep. English and Spanish printables for parish and home.",
    es: "Hojas de los Sacramentos gratis para catequesis, Primera Reconciliación, Primera Comunión y Confirmación. Inglés y español.",
  },
  saints: {
    en: "Free Catholic saints worksheets for catechism class. Short lives of the saints pages children can color, read, and take home.",
    es: "Hojas de santos católicos gratis para catequesis. Vidas breves de los santos para colorear, leer y llevar a casa.",
  },
  "bible-stories": {
    en: "Free Bible story printables for catechism class, Catholic school and home: crafts, puppets and story pages in English and Spanish.",
    es: "Hojas gratis de historias bíblicas para catecismo, escuela católica y el hogar: manualidades, títeres y páginas de historia en inglés y español.",
  },
  "advent-christmas": {
    en: "Free Advent and Christmas worksheets for CCD. Wreath, Nativity, and feast-day pages for parish class and Catholic families.",
    es: "Actividades de Adviento y Navidad para catequesis. Corona, Nacimiento y fiestas para el aula parroquial y las familias católicas.",
  },
  "lent-easter": {
    en: "Free Lent and Easter worksheets for catechism class. Holy Week, Triduum, and Easter pages for parish and home.",
    es: "Hojas de Cuaresma y Pascua gratis para catequesis. Semana Santa, Triduo y Pascua para la parroquia y el hogar.",
  },
  "liturgical-year": {
    en: "Free liturgical year worksheets and calendar printables for CCD. Help children follow the seasons and colors of the Church year.",
    es: "Actividades del año litúrgico y calendarios para catequesis. Ayuda a los niños a seguir los tiempos y colores de la Iglesia.",
  },
};

const BUILDING: Record<ResourceCategory, { en: string[]; es: string[] }> = {
  prayers: {
    en: [
      "Sign of the Cross practice sheet",
      "Morning Offering for kids",
      "Simple examination of conscience for younger grades",
      "Rosary mysteries overview page",
    ],
    es: [
      "Hoja para practicar la Señal de la Cruz",
      "Ofrecimiento de la mañana para niños",
      "Examen de conciencia sencillo para grados menores",
      "Página de los misterios del Rosario",
    ],
  },
  mass: {
    en: [
      "Parts of the Mass overview",
      "Mass responses practice sheet",
      "Sacred vessels and vestments",
      "Order of the Mass coloring activity",
      "Entering church and genuflection reminder",
      "After Communion quiet prayer page",
    ],
    es: [
      "Partes de la Misa (panorama)",
      "Hoja de respuestas de la Misa",
      "Vasos sagrados y ornamentos",
      "Actividad para colorear el Orden de la Misa",
      "Recordatorio al entrar a la iglesia y genuflexión",
      "Página de oración después de la Comunión",
    ],
  },
  sacraments: {
    en: [
      "The Seven Sacraments overview",
      "First Reconciliation examination of conscience",
      "First Communion preparation sheet",
      "Confirmation Gifts of the Holy Spirit",
      "Baptism symbols coloring page",
      "Anointing of the Sick for older grades",
    ],
    es: [
      "Los siete sacramentos (panorama)",
      "Examen de conciencia para Primera Reconciliación",
      "Hoja de preparación a la Primera Comunión",
      "Dones del Espíritu Santo para Confirmación",
      "Símbolos del Bautismo para colorear",
      "Unción de los Enfermos para grados mayores",
    ],
  },
  saints: {
    en: [
      "How the Church names a saint",
      "Patron saints of children and families",
      "Feast-day classroom sheet template",
      "Mary, Mother of God overview page",
      "Saint Joseph for March 19",
      "All Saints Day class activity",
    ],
    es: [
      "Cómo la Iglesia nombra a un santo",
      "Santos patronos de niños y familias",
      "Plantilla de hoja para días de fiesta",
      "Página de Santa María, Madre de Dios",
      "San José para el 19 de marzo",
      "Actividad de Todos los Santos",
    ],
  },
  "bible-stories": {
    en: [
      "Creation coloring and story page",
      "Noah and the Ark retelling sheet",
      "Moses and the Passover for older grades",
      "Parables of Jesus classroom page",
      "Bible story puppets for CCD",
      "Holy Week story sequence cards",
    ],
    es: [
      "Página de la Creación para colorear y contar",
      "Hoja para volver a contar Noé y el arca",
      "Moisés y la Pascua para grados mayores",
      "Página de las parábolas de Jesús para el aula",
      "Títeres de historias bíblicas para catecismo",
      "Tarjetas para ordenar la historia de Semana Santa",
    ],
  },
  "advent-christmas": {
    en: [
      "Advent wreath week-by-week sheet",
      "O Antiphons for older grades",
      "Nativity figures coloring activity",
      "Jesse Tree symbols overview",
      "Christmas Mass for children responses",
      "Feast of the Holy Family page",
    ],
    es: [
      "Corona de Adviento semana a semana",
      "Antífonas de la O para grados mayores",
      "Actividad para colorear las figuras del Nacimiento",
      "Símbolos del Árbol de Jessé",
      "Respuestas de la Misa de Navidad para niños",
      "Página de la Sagrada Familia",
    ],
  },
  "lent-easter": {
    en: [
      "Ash Wednesday and the meaning of ashes",
      "Lenten sacrifice tracker for kids",
      "Stations of the Cross simplified page",
      "Holy Thursday and the Eucharist",
      "Good Friday reverence sheet",
      "Easter Sunday Alleluia activity",
    ],
    es: [
      "Miércoles de Ceniza y el sentido de la ceniza",
      "Registro de sacrificio cuaresmal para niños",
      "Vía Crucis simplificado",
      "Jueves Santo y la Eucaristía",
      "Hoja de recogimiento del Viernes Santo",
      "Actividad del Aleluya del Domingo de Pascua",
    ],
  },
  "liturgical-year": {
    en: [
      "Church year calendar coloring page",
      "Liturgical colors matching sheet",
      "Ordinary Time overview for CCD",
      "Solemnities and feast days map",
      "Sunday Gospel listening page",
      "Season change classroom poster",
    ],
    es: [
      "Calendario del año litúrgico para colorear",
      "Hoja de emparejar colores litúrgicos",
      "Panorama del Tiempo Ordinario para catequesis",
      "Mapa de solemnidades y fiestas",
      "Página para escuchar el Evangelio del domingo",
      "Cartel de cambio de tiempo litúrgico",
    ],
  },
};

const WHY: Record<ResourceCategory, { en: [string, string]; es: [string, string] }> = {
  prayers: {
    en: [
      "Children learn to pray the same way they learn anything else: by hearing the words often, saying them slowly, and seeing them written down. A simple prayer sheet gives the class one clear text to practice together, then take home.",
      "When families can see the prayer on paper, Wednesday CCD does not stay in the classroom. Parents can pray the Hail Mary or the Act of Contrition with their child before bed, and the parish's work continues in the home.",
    ],
    es: [
      "Los niños aprenden a rezar como aprenden cualquier otra cosa: oyendo las palabras muchas veces, diciéndolas despacio y viéndolas escritas. Una hoja sencilla da a la clase un texto claro para practicar juntos y luego llevar a casa.",
      "Cuando la familia ve la oración en papel, la catequesis del miércoles no se queda en el aula. Los padres pueden rezar el Ave María o el Acto de Contrición con su hijo antes de dormir, y el trabajo de la parroquia sigue en el hogar.",
    ],
  },
  mass: {
    en: [
      "Many children come to Mass every Sunday without knowing what is happening from the Sign of the Cross to the dismissal. A clear sheet on the parts of the Mass helps them follow along and feel at home in church.",
      "When catechists teach Mass responses and sacred vessels before First Communion, children arrive ready to participate with reverence. The parish benefits, and so do the families who sit with them in the pew.",
    ],
    es: [
      "Muchos niños van a Misa cada domingo sin saber qué ocurre desde la Señal de la Cruz hasta la despedida. Una hoja clara sobre las partes de la Misa les ayuda a seguir y a sentirse en casa en la iglesia.",
      "Cuando los catequistas enseñan las respuestas y los vasos sagrados antes de la Primera Comunión, los niños llegan listos para participar con reverencia. La parroquia se beneficia, y también las familias que se sientan con ellos en el banco.",
    ],
  },
  sacraments: {
    en: [
      "The Sacraments are how Christ meets us in the parish: Baptism, Reconciliation, the Eucharist, Confirmation, and the rest. Children need plain language and a clear picture before First Reconciliation or First Communion day arrives.",
      "A good worksheet does not replace the catechist. It gives the volunteer a ready page for class, and it gives parents something honest to review at the kitchen table after Wednesday night Faith Formation.",
    ],
    es: [
      "Los Sacramentos son el modo en que Cristo nos encuentra en la parroquia: Bautismo, Reconciliación, Eucaristía, Confirmación y los demás. Los niños necesitan lenguaje sencillo y una imagen clara antes de la Primera Reconciliación o la Primera Comunión.",
      "Una buena hoja no reemplaza al catequista. Le da al voluntario una página lista para la clase, y les da a los padres algo serio para repasar en la mesa de la cocina después de la catequesis del miércoles.",
    ],
  },
  saints: {
    en: [
      "The saints show children that holiness is possible in ordinary life. A short printable life of a saint gives the class a name, a feast day, and one clear virtue to talk about before prayer.",
      "Parishes often need a feast-day page on short notice. When a saint sheet is ready to print, the catechist can open class with a story, a coloring page, and a simple prayer the children can take home.",
    ],
    es: [
      "Los santos muestran a los niños que la santidad es posible en la vida ordinaria. Una vida breve impresa da a la clase un nombre, una fiesta y una virtud clara de la cual hablar antes de rezar.",
      "Las parroquias a menudo necesitan una página de fiesta con poco aviso. Cuando hay una hoja de santo lista para imprimir, el catequista puede abrir la clase con una historia, una página para colorear y una oración sencilla para llevar a casa.",
    ],
  },
  "bible-stories": {
    en: [
      "Children come to know Jesus through the stories of Sacred Scripture: Creation, the Exodus, the parables, and the life of Christ. A simple Bible story page gives the class one account to hear, color, and retell.",
      "When a craft, puppet, or story sheet goes home, Wednesday CCD does not stay in the classroom. Parents can read the same Bible story with their child, and the parish's teaching continues at the kitchen table.",
    ],
    es: [
      "Los niños conocen a Jesús por las historias de la Sagrada Escritura: la Creación, el Éxodo, las parábolas y la vida de Cristo. Una hoja sencilla de historia bíblica da a la clase un relato para escuchar, colorear y volver a contar.",
      "Cuando una manualidad, un títere o una hoja de historia llega a casa, el catecismo del miércoles no se queda en el aula. Los padres pueden leer la misma historia bíblica con su hijo, y la enseñanza de la parroquia sigue en la mesa de la cocina.",
    ],
  },
  "advent-christmas": {
    en: [
      "Advent moves quickly in a busy parish. Children need a calm way to mark the weeks of waiting, light the wreath, and keep Christmas focused on the Birth of Christ rather than only gifts and parties.",
      "A printable Advent or Nativity sheet gives CCD classes and Catholic families one shared page for the season. It helps the home keep pace with the Church, Sunday by Sunday, until Christmas Mass.",
    ],
    es: [
      "El Adviento pasa rápido en una parroquia ocupada. Los niños necesitan un modo sereno de marcar las semanas de espera, encender la corona y mantener la Navidad centrada en el Nacimiento de Cristo, no solo en regalos y fiestas.",
      "Una hoja de Adviento o del Nacimiento da a la catequesis y a las familias católicas una página compartida para el tiempo. Ayuda al hogar a seguir el ritmo de la Iglesia, domingo a domingo, hasta la Misa de Navidad.",
    ],
  },
  "lent-easter": {
    en: [
      "Lent asks the parish to slow down: prayer, fasting, and almsgiving. Children understand this better when they have a simple page for ashes, a Lenten sacrifice, or the Stations of the Cross.",
      "Holy Week and Easter are the heart of the Church year. Clear worksheets help catechists walk children through Thursday, Friday, and the joy of the Resurrection without rushing past what the Triduum means.",
    ],
    es: [
      "La Cuaresma pide a la parroquia ir más despacio: oración, ayuno y limosna. Los niños lo entienden mejor cuando tienen una página sencilla para la ceniza, un sacrificio cuaresmal o el Vía Crucis.",
      "La Semana Santa y la Pascua son el corazón del año litúrgico. Hojas claras ayudan a los catequistas a acompañar a los niños el jueves, el viernes y la alegría de la Resurrección, sin pasar de largo el sentido del Triduo.",
    ],
  },
  "liturgical-year": {
    en: [
      "The liturgical year is how the Church teaches time itself: Advent, Christmas, Lent, Easter, and Ordinary Time, each with its own color and focus. Children remember seasons better when they can see them on a calendar page.",
      "When CCD follows the Church year, class feels connected to Sunday Mass. A printable calendar or colors sheet helps volunteer catechists keep the year clear for every grade in Religious Education.",
    ],
    es: [
      "El año litúrgico es el modo en que la Iglesia enseña el tiempo mismo: Adviento, Navidad, Cuaresma, Pascua y Tiempo Ordinario, cada uno con su color y su acento. Los niños recuerdan mejor los tiempos cuando los ven en un calendario.",
      "Cuando la catequesis sigue el año litúrgico, la clase se siente unida a la Misa del domingo. Un calendario o una hoja de colores ayuda a los catequistas voluntarios a dejar claro el año para cada grado de Educación Religiosa.",
    ],
  },
};

const HOW: Record<ResourceCategory, { en: [string, string, string]; es: [string, string, string] }> = {
  prayers: {
    en: [
      "Open or close CCD with the prayer on the B&W page while children color. Keep a small stack ready for First Communion and First Reconciliation prep.",
      "Send the sheet home in the folder so parents can pray the same words with their child during the week.",
      "Use the Color Version on the board or classroom prayer table, then hand out the ink-friendly Coloring Page for each child.",
    ],
    es: [
      "Abre o cierra la catequesis con la oración de la página en blanco y negro mientras los niños colorean. Guarda un pequeño paquete para la preparación a la Primera Comunión y la Primera Reconciliación.",
      "Envía la hoja a casa en la carpeta para que los padres recen las mismas palabras con su hijo durante la semana.",
      "Usa la versión a color en el pizarrón o en la mesa de oración del aula, y reparte la página para colorear a cada niño.",
    ],
  },
  mass: {
    en: [
      "Walk through one part of the Mass each week with a simple sheet, then review responses before Sunday.",
      "Use sacred vessels and vestments pages before a church tour or First Communion rehearsal.",
      "Send a Mass responses sheet home so families can practice quietly in the pew before Mass begins.",
    ],
    es: [
      "Repasa una parte de la Misa cada semana con una hoja sencilla, y luego revisa las respuestas antes del domingo.",
      "Usa las páginas de vasos sagrados y ornamentos antes de una visita a la iglesia o del ensayo de Primera Comunión.",
      "Envía a casa una hoja de respuestas de la Misa para que la familia practique en silencio en el banco antes de que empiece la Misa.",
    ],
  },
  sacraments: {
    en: [
      "Use the Seven Sacraments overview early in the year, then return to one sacrament as prep intensifies.",
      "Pair First Reconciliation and First Communion sheets with parent meetings so homes review the same language as class.",
      "For Confirmation, keep Gifts of the Holy Spirit pages ready for small-group discussion and sponsor conversations.",
    ],
    es: [
      "Usa el panorama de los siete sacramentos al inicio del año, y luego vuelve a un sacramento cuando se intensifique la preparación.",
      "Combina las hojas de Primera Reconciliación y Primera Comunión con las reuniones de padres, para que en casa se use el mismo lenguaje que en clase.",
      "Para Confirmación, ten listas las páginas de los Dones del Espíritu Santo para grupos pequeños y conversaciones con el padrino o madrina.",
    ],
  },
  saints: {
    en: [
      "Open class with a short saint story on the feast day, then let children color while you retell one virtue.",
      "Keep feast-day sheets in a binder so volunteer catechists can pull one quickly when a solemnity falls on class night.",
      "Send the finished page home with a one-line prayer so the family can ask that saint's intercession during the week.",
    ],
    es: [
      "Abre la clase con una breve historia del santo en su fiesta, y deja que los niños colorean mientras retomas una virtud.",
      "Guarda las hojas de fiesta en una carpeta para que el catequista voluntario pueda sacar una rápido cuando una solemnidad caiga en noche de clase.",
      "Envía la página terminada a casa con una oración de una línea, para que la familia pida la intercesión de ese santo durante la semana.",
    ],
  },
  "bible-stories": {
    en: [
      "Read the Bible story aloud, then let children color or assemble the page while you retell one clear moment from Scripture.",
      "Use puppets or a simple craft when the class needs to act out a parable, then send the finished page home in the folder.",
      "Keep Old Testament and Gospel story sheets in a binder so a volunteer catechist can match the Sunday reading or the week's lesson.",
    ],
    es: [
      "Lee en voz alta la historia bíblica, y deja que los niños coloreen o armen la página mientras vuelves a contar un momento claro de la Escritura.",
      "Usa títeres o una manualidad sencilla cuando la clase necesite representar una parábola, y luego envía la página terminada a casa en la carpeta.",
      "Guarda las hojas del Antiguo Testamento y del Evangelio en una carpeta, para que el catequista voluntario pueda unirlas a la lectura del domingo o a la lección de la semana.",
    ],
  },
  "advent-christmas": {
    en: [
      "Use one Advent wreath page each week of Advent so the class lights the season together.",
      "Give Nativity coloring sheets during the final classes before Christmas break for a calm, prayerful craft.",
      "Invite families to hang the Jesse Tree or Holy Family page on the fridge as a simple home Advent practice.",
    ],
    es: [
      "Usa una página de la corona de Adviento cada semana, para que la clase viva el tiempo juntos.",
      "Entrega hojas del Nacimiento en las últimas clases antes de las vacaciones de Navidad, como una manualidad serena y orante.",
      "Invita a las familias a poner la página del Árbol de Jessé o de la Sagrada Familia en el refrigerador como práctica sencilla de Adviento en casa.",
    ],
  },
  "lent-easter": {
    en: [
      "Begin Lent with ashes and a sacrifice tracker so children choose one concrete act of prayer, fasting, or charity.",
      "Pray a simplified Station each week, or walk a set of Stations sheets during Holy Week prep.",
      "On the class after Easter, use an Alleluia page to mark the joy of the Resurrection and the return of the Gloria.",
    ],
    es: [
      "Comienza la Cuaresma con la ceniza y un registro de sacrificio, para que los niños elijan un acto concreto de oración, ayuno o caridad.",
      "Reza una estación simplificada cada semana, o camina un juego de hojas del Vía Crucis en la preparación de Semana Santa.",
      "En la clase después de Pascua, usa una página del Aleluya para marcar la alegría de la Resurrección y el regreso del Gloria.",
    ],
  },
  "liturgical-year": {
    en: [
      "Hang a Church year calendar in the classroom and mark the current season at the start of every CCD night.",
      "Use a liturgical colors matching sheet when the vestments change, so children connect Sunday Mass with class.",
      "Send a season overview home at Advent, Lent, and Easter so parents can follow the same rhythm as Religious Education.",
    ],
    es: [
      "Cuelga un calendario del año litúrgico en el aula y marca el tiempo actual al comenzar cada noche de catequesis.",
      "Usa una hoja de colores litúrgicos cuando cambien los ornamentos, para que los niños unan la Misa del domingo con la clase.",
      "Envía a casa un panorama del tiempo en Adviento, Cuaresma y Pascua, para que los padres sigan el mismo ritmo de la Educación Religiosa.",
    ],
  },
};

const H1: Record<ResourceCategory, { en: string; es: string }> = {
  prayers: {
    en: "Catholic Prayer Worksheets & Activities",
    es: "Hojas de Catequesis de Oraciones Católicas",
  },
  mass: {
    en: "Catholic Mass Worksheets & Activities for Kids",
    es: "Actividades de la Misa Católica para Niños",
  },
  sacraments: {
    en: "Catholic Sacraments Worksheets for Catechism Class (CCD)",
    es: "Hojas de Trabajo de los Sacramentos para Catequesis",
  },
  saints: {
    en: "Catholic Saints Worksheets",
    es: "Hojas de Trabajo de Santos Católicos",
  },
  "bible-stories": {
    en: "Catholic Bible Story Printables",
    es: "Hojas de Historias Bíblicas para Catequesis",
  },
  "advent-christmas": {
    en: "Catholic Advent & Christmas Worksheets for CCD",
    es: "Actividades de Adviento y Navidad Católicas",
  },
  "lent-easter": {
    en: "Catholic Lent & Easter Worksheets & Activities",
    es: "Hojas de Cuaresma y Pascua para Catequesis",
  },
  "liturgical-year": {
    en: "Catholic Liturgical Year Worksheets",
    es: "Actividades del Año Litúrgico Católico para Niños",
  },
};

const LEDE: Record<ResourceCategory, { en: string; es: string }> = {
  prayers: {
    en: "Free prayer worksheets for CCD, Faith Formation, Catholic school, and home. Each pack includes a Color Version and a printer-friendly Coloring Page in English and Spanish.",
    es: "Hojas de oraciones gratis para catecismo, escuela católica y el hogar. Cada paquete incluye versión a color y página para colorear, en inglés y español.",
  },
  mass: {
    en: "Printable pages to help children follow Holy Mass with reverence: parts of the Mass, responses, vessels, and vestments, for CCD and First Communion prep.",
    es: "Páginas para ayudar a los niños a seguir la Santa Misa con reverencia: partes de la Misa, respuestas, vasos sagrados y ornamentos, para catequesis y preparación a la Primera Comunión.",
  },
  sacraments: {
    en: "Clear worksheets for teaching the Sacraments in Religious Education, including First Reconciliation, First Communion, and Confirmation preparation.",
    es: "Hojas claras para enseñar los Sacramentos en la Educación Religiosa, incluyendo Primera Reconciliación, Primera Comunión y preparación a la Confirmación.",
  },
  saints: {
    en: "Short lives of the saints pages for feast days, CCD nights, and home. Stories children can color, read, and remember.",
    es: "Vidas breves de los santos para días de fiesta, noches de catequesis y el hogar. Historias que los niños pueden colorear, leer y recordar.",
  },
  "bible-stories": {
    en: "Free Bible story printables for catechism class, Catholic school and home: crafts, puppets and story pages in English and Spanish.",
    es: "Hojas gratis de historias bíblicas para catecismo, escuela católica y el hogar: manualidades, títeres y páginas de historia en inglés y español.",
  },
  "advent-christmas": {
    en: "Seasonal worksheets for Advent waiting and Christmas joy: wreath, Nativity, and feast-day pages for parish class and family faith at home.",
    es: "Hojas de temporada para la espera del Adviento y la alegría de la Navidad: corona, Nacimiento y fiestas para la clase parroquial y la fe en familia.",
  },
  "lent-easter": {
    en: "Lent, Holy Week, and Easter printables for Religious Education: simple pages for ashes, sacrifice, the Stations, and the Resurrection.",
    es: "Hojas de Cuaresma, Semana Santa y Pascua para la Educación Religiosa: páginas sencillas para la ceniza, el sacrificio, el Vía Crucis y la Resurrección.",
  },
  "liturgical-year": {
    en: "Calendar and season pages that help children follow the Church year: colors, solemnities, and Ordinary Time, for CCD and Catholic school.",
    es: "Páginas de calendario y tiempos que ayudan a los niños a seguir el año litúrgico: colores, solemnidades y Tiempo Ordinario, para catequesis y escuela católica.",
  },
};

const WHY_TITLE_EN: Record<ResourceCategory, string> = {
  prayers: "Why Catholic prayers matter in Religious Education",
  mass: "Why the Mass matters in Religious Education",
  sacraments: "Why the Sacraments matter in Religious Education",
  saints: "Why Lives of the Saints matter in Religious Education",
  "bible-stories": "Why Bible stories matter in Religious Education",
  "advent-christmas": "Why Advent and Christmas matter in Religious Education",
  "lent-easter": "Why Lent and Easter matter in Religious Education",
  "liturgical-year": "Why the Liturgical Year matters in Religious Education",
};

const WHY_TITLE_ES = "Por qué importa en la catequesis";

export function getCategoryEditorial(category: ResourceCategory, lang: ResourceLang): CategoryEditorial {
  return {
    seoTitle: `${CATEGORY_SEO_TITLES[category][lang]} | CatholicProjects.org`,
    seoDescription: CATEGORY_SEO_DESCRIPTIONS[category][lang],
    h1: H1[category][lang],
    lede: LEDE[category][lang],
    whyTitle: lang === "es" ? WHY_TITLE_ES : WHY_TITLE_EN[category],
    why: WHY[category][lang],
    howTitle: lang === "es" ? "Cómo usarlas en catequesis" : "How catechists use these sheets",
    how: HOW[category][lang],
    buildingTitle:
      lang === "es" ? "Lo que estamos preparando para esta sección" : "What we're building for this section",
    building: BUILDING[category][lang],
    accountTitle:
      lang === "es"
        ? "Crea una cuenta gratuita para recibir las nuevas hojas cuando se publiquen"
        : "Create a free account to get new worksheets as they're added",
    accountCta: lang === "es" ? "Crear cuenta gratuita" : "Create free account",
    prayersCta:
      lang === "es"
        ? "Ver las 8 hojas gratis de oraciones católicas disponibles ahora"
        : "Browse our 8 free Catholic Prayer worksheets available now",
    exploreTitle: lang === "es" ? "Explorar otras categorías para imprimir" : "Explore other printable categories",
    hubLink: lang === "es" ? "Todas las hojas gratis para catecismo" : "All Free Catholic Worksheets",
    homeLink: lang === "es" ? "Inicio" : "Home",
    openPrintable: lang === "es" ? "Abrir hoja" : "Open printable",
    colorLabel: lang === "es" ? "A color" : "Color Version",
    bwLabel: lang === "es" ? "Para colorear" : "Coloring Page",
    toggleLabel: lang === "es" ? "Vista previa de la hoja" : "Worksheet preview",
    worksheetsHeading:
      lang === "es" ? "Hojas listas para imprimir" : "Worksheets ready to print",
  };
}

export function categoryAccountHref() {
  return CREATE_ACCOUNT_HREF;
}

export function categoryPrayersHref(lang: ResourceLang) {
  return printableCategoryPath(lang, "prayers");
}

export function categoryExploreLinks(lang: ResourceLang, current: ResourceCategory) {
  return RESOURCE_CATEGORIES.filter((category) => category !== current).map((category) => ({
    category,
    href: printableCategoryPath(lang, category),
  }));
}

export function categoryHubHref(lang: ResourceLang) {
  return printableHubPath(lang);
}

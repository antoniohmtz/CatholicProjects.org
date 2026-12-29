import { BUNDLED_PRINTABLES, mergePublishedWithBundled } from "./bundledPrintables";
import {
  RESOURCE_CATEGORIES,
  RESOURCE_CATEGORY_LABELS,
  asResourceRecord,
  gradeRangeTag,
  isReferenceSheet,
  previewPublicUrl,
  resourceDescription,
  type ResourceCategory,
  type ResourceLang,
  type ResourceRecord,
  type ResourceType,
  canonicalResourceType,
} from "./resources";
import { printableIncludedItems, printablePackageNote, type PackageContentsOptions } from "./packageContents";
import {
  classroomCopyForSheet,
  compareLibraryOrder,
  displayResourceTitle,
  librarySheetKind,
  seoSaintOrTopicName,
} from "./printableKind";
import { catalogSheetDescription } from "./sheetCopy";
import { loadPublishedResourceRows } from "./publishedResourceRows";
import { SITE } from "./siteSeo";
import { relatedPrintableSlugs, resolveRelatedPrintables, storybookSeoTitle } from "./storybooks";

export const PRINTABLES_HUB_EN = "/printables";
export const PRINTABLES_HUB_ES = "/es/imprimibles";

/** Spanish URL segment for each library category. */
export const CATEGORY_ES_SLUG: Record<ResourceCategory, string> = {
  prayers: "oraciones",
  mass: "la-misa",
  sacraments: "sacramentos",
  saints: "santos",
  "advent-christmas": "adviento-navidad",
  "lent-easter": "cuaresma-pascua",
  "liturgical-year": "ano-liturgico",
};

const ES_SLUG_TO_CATEGORY = Object.fromEntries(
  (Object.entries(CATEGORY_ES_SLUG) as Array<[ResourceCategory, string]>).map(([category, slug]) => [
    slug,
    category,
  ]),
) as Record<string, ResourceCategory>;

export type PrintableSeoContent = {
  h1: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  prayerText: string | null;
  classroom: string;
  tags: string[];
  included: string[];
  relatedHeading: string;
  classroomHeading: string;
  prayerHeading: string;
  includedHeading: string;
  packageNote: string;
};

type BundledPrayerCopy = {
  prayerTextEn: string;
  prayerTextEs: string;
  classroomEn: string;
  classroomEs: string;
  tagsEn: string[];
  tagsEs: string[];
  seoTitleEn: string;
  seoTitleEs: string;
  seoDescriptionEn: string;
  seoDescriptionEs: string;
  h1En: string;
  h1Es: string;
  summaryEn: string;
  summaryEs: string;
};

const DEFAULT_TAGS_EN = ["Grades K–8", "Catechism Class (CCD)", "Color Version + Coloring Page", "English & Español"];
const DEFAULT_TAGS_ES = ["Grados K–8", "Catecismo", "A color + Para colorear", "Inglés y Español"];

const BUNDLED_PRAYER_COPY: Record<string, BundledPrayerCopy> = {
  "the-hail-mary": {
    h1En: "The Hail Mary Printable Worksheet",
    h1Es: "Hoja de Trabajo: El Ave María",
    summaryEn:
      "Color Cover PDF plus a printer-friendly B&W Activity page, in English and Spanish. Free for parish CCD, Faith Formation, and home use.",
    summaryEs:
      "Portada a color en PDF y una página de actividad en blanco y negro, en inglés y español. Gratis para catequesis parroquial, Formación en la Fe y el hogar.",
    seoTitleEn: "Free Hail Mary Printable Worksheet (Color & B&W PDF)",
    seoTitleEs: "Hoja de Trabajo del Ave María Gratis para Imprimir (PDF)",
    seoDescriptionEn:
      "Free Hail Mary worksheet for CCD and Faith Formation. Color Cover and B&W Activity PDFs in English and Spanish. Free for catechists, parishes, and families.",
    seoDescriptionEs:
      "Hoja del Ave María gratis para catequesis y Formación en la Fe. Portada a color y actividad en blanco y negro, en inglés y español. Gratis para catequistas, parroquias y familias.",
    prayerTextEn:
      "Hail Mary, full of grace, the Lord is with thee;\nblessed art thou among women,\nand blessed is the fruit of thy womb, Jesus.\nHoly Mary, Mother of God,\npray for us sinners,\nnow and at the hour of our death. Amen.",
    prayerTextEs:
      "Dios te salve, María, llena eres de gracia;\nel Señor es contigo.\nBendita tú eres entre todas las mujeres,\ny bendito es el fruto de tu vientre, Jesús.\nSanta María, Madre de Dios,\nruega por nosotros, pecadores,\nahora y en la hora de nuestra muerte. Amén.",
    classroomEn:
      "Use the B&W page while children color and say each line aloud. Many catechists keep a stack ready for First Communion prep and for families who want to pray the Hail Mary at home.",
    classroomEs:
      "Usa la página en blanco y negro mientras los niños colorean y dicen cada línea en voz alta. Muchos catequistas la tienen lista para la preparación a la Primera Comunión y para familias que quieren rezar el Ave María en casa.",
    tagsEn: ["Grades K–6", "Catechism Class (CCD)", "First Communion", "Color Version + Coloring Page"],
    tagsEs: ["Grados K–6", "Catecismo", "Primera Comunión", "A color + Para colorear"],
  },
  "the-lords-prayer": {
    h1En: "The Lord's Prayer / Our Father Printable Worksheet",
    h1Es: "Hoja de Trabajo: El Padre Nuestro",
    summaryEn:
      "A clear Our Father sheet with a Color Cover and calm B&W Activity page. English and Spanish PDFs, free for CCD and Faith Formation.",
    summaryEs:
      "Una hoja clara del Padre Nuestro con portada a color y actividad en blanco y negro. PDFs en inglés y español, gratis para catequesis y Formación en la Fe.",
    seoTitleEn: "Free Our Father / Lord's Prayer Worksheet for Catechism Class (CCD)",
    seoTitleEs: "El Padre Nuestro para Niños — Actividad de Catequesis Gratis",
    seoDescriptionEn:
      "Free Our Father (Lord's Prayer) printable for CCD and Faith Formation. Color Cover and B&W Activity in English and Spanish. Free for parish and home.",
    seoDescriptionEs:
      "El Padre Nuestro gratis para catequesis. Portada a color y actividad en blanco y negro, en inglés y español. Gratis para la parroquia y el hogar.",
    prayerTextEn:
      "Our Father, who art in heaven,\nhallowed be thy name;\nthy kingdom come;\nthy will be done on earth as it is in heaven.\nGive us this day our daily bread;\nand forgive us our trespasses\nas we forgive those who trespass against us;\nand lead us not into temptation,\nbut deliver us from evil. Amen.",
    prayerTextEs:
      "Padre nuestro, que estás en el cielo,\nsantificado sea tu Nombre;\nvenga a nosotros tu reino;\nhágase tu voluntad en la tierra como en el cielo.\nDanos hoy nuestro pan de cada día;\nperdona nuestras ofensas,\ncomo también nosotros perdonamos a los que nos ofenden;\nno nos dejes caer en la tentación,\ny líbranos del mal. Amén.",
    classroomEn:
      "Have the class recite one petition at a time while coloring. It works well early in the year when children are still learning the Our Father for Mass and for class prayer.",
    classroomEs:
      "Haz que la clase recite una petición a la vez mientras colorean. Sirve muy bien al inicio del año, cuando los niños todavía están aprendiendo el Padre Nuestro para la Misa y la oración en clase.",
    tagsEn: ["Grades K–6", "Catechism Class (CCD)", "Mass Prep", "Color Version + Coloring Page"],
    tagsEs: ["Grados K–6", "Catecismo", "Preparación para la Misa", "A color + Para colorear"],
  },
  "the-glory-be": {
    h1En: "The Glory Be Printable Worksheet",
    h1Es: "Hoja de Trabajo: El Gloria al Padre",
    summaryEn:
      "A short doxology sheet for teaching the Glory Be. Color Cover and B&W Activity PDFs in English and Spanish, free for catechists and families.",
    summaryEs:
      "Una hoja breve de la doxología para enseñar el Gloria al Padre. Portada a color y actividad en blanco y negro, en inglés y español, gratis para catequistas y familias.",
    seoTitleEn: "Free Glory Be Printable Worksheet for CCD (Color & B&W PDF)",
    seoTitleEs: "Gloria al Padre para Niños — Hoja de Catequesis Gratis (PDF)",
    seoDescriptionEn:
      "Free Glory Be printable for CCD and Faith Formation. Color Cover and ink-friendly B&W Activity in English and Spanish.",
    seoDescriptionEs:
      "Gloria al Padre gratis para catequesis. Portada a color y actividad en blanco y negro, en inglés y español.",
    prayerTextEn:
      "Glory be to the Father, and to the Son, and to the Holy Spirit.\nAs it was in the beginning, is now, and ever shall be,\nworld without end. Amen.",
    prayerTextEs:
      "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos. Amén.",
    classroomEn:
      "Pair this sheet with a simple talk on the Holy Trinity. Children can color while repeating the prayer until it becomes familiar for the Rosary and class closing prayer.",
    classroomEs:
      "Combina esta hoja con una explicación sencilla de la Santísima Trinidad. Los niños pueden colorear mientras repiten la oración hasta que les quede natural para el Rosario y el cierre de la clase.",
    tagsEn: ["Grades K–5", "Catechism Class (CCD)", "Rosary Prep", "Color Version + Coloring Page"],
    tagsEs: ["Grados K–5", "Catecismo", "Preparación al Rosario", "A color + Para colorear"],
  },
  "guardian-angel-prayer": {
    h1En: "Guardian Angel Prayer Printable Worksheet",
    h1Es: "Hoja de Trabajo: Oración al Ángel de la Guarda",
    summaryEn:
      "A gentle Guardian Angel prayer pack with Color Cover and B&W Activity pages. English and Spanish, free for parish and home.",
    summaryEs:
      "Un paquete sencillo de la oración al Ángel de la Guarda con portada a color y actividad en blanco y negro. Inglés y español, gratis para la parroquia y el hogar.",
    seoTitleEn: "Free Guardian Angel Prayer Worksheet for Kids (CCD Printable)",
    seoTitleEs: "Oración al Ángel de la Guarda para Niños — Hoja Gratis (PDF)",
    seoDescriptionEn:
      "Free Guardian Angel prayer printable for CCD and families. Color Cover and B&W Activity PDFs in English and Spanish.",
    seoDescriptionEs:
      "Oración al Ángel de la Guarda gratis para catequesis y familias. Portada a color y actividad en blanco y negro, en inglés y español.",
    prayerTextEn:
      "Angel of God, my guardian dear,\nto whom God's love commits me here,\never this day be at my side,\nto light and guard, to rule and guide. Amen.",
    prayerTextEs:
      "Ángel de mi guarda,\nmi dulce compañía,\nno me desampares ni de noche ni de día.\nNo me dejes solo, que me perdería. Amén.",
    classroomEn:
      "A calm morning or dismissal prayer. Send the B&W page home so families can tape it near a child's bed or backpack hook.",
    classroomEs:
      "Una oración sencilla para la mañana o la despedida. Envía la página en blanco y negro a casa para que la familia la pegue cerca de la cama o de la mochila.",
    tagsEn: ["Grades K–4", "Catechism Class (CCD)", "Home Prayer", "Color Version + Coloring Page"],
    tagsEs: ["Grados K–4", "Catecismo", "Oración en casa", "A color + Para colorear"],
  },
  "act-of-contrition": {
    h1En: "Act of Contrition Printable Worksheet",
    h1Es: "Hoja de Trabajo: Acto de Contrición",
    summaryEn:
      "A bilingual Act of Contrition sheet for First Reconciliation and examination of conscience. Color Cover and B&W Activity PDFs, free to print.",
    summaryEs:
      "Una hoja bilingüe del Acto de Contrición para la Primera Reconciliación y el examen de conciencia. Portada a color y actividad en blanco y negro, gratis para imprimir.",
    seoTitleEn: "Free Act of Contrition Worksheet for First Reconciliation (PDF)",
    seoTitleEs: "Acto de Contrición para Niños — Hoja de Primera Reconciliación Gratis",
    seoDescriptionEn:
      "Free Act of Contrition printable for First Reconciliation and CCD. Color Cover and B&W Activity in English and Spanish.",
    seoDescriptionEs:
      "Acto de Contrición gratis para la Primera Reconciliación y la catequesis. Portada a color y actividad en blanco y negro, en inglés y español.",
    prayerTextEn:
      "O my God, I am heartily sorry for having offended Thee,\nand I detest all my sins because of Thy just punishments,\nbut most of all because they offend Thee, my God,\nwho art all good and deserving of all my love.\nI firmly resolve, with the help of Thy grace,\nto sin no more and to avoid the near occasions of sin. Amen.",
    prayerTextEs:
      "Dios mío, me arrepiento de todo corazón de haberte ofendido,\ny detesto todos mis pecados porque merecen tu justo castigo,\npero sobre todo porque te ofenden a Ti, Dios mío,\nque eres todo bondad y digno de ser amado sobre todas las cosas.\nPropongo firmemente, con la ayuda de tu gracia,\nno pecar más y evitar las ocasiones próximas de pecado. Amén.",
    classroomEn:
      "Use this sheet during First Reconciliation prep. Children can color while practicing the prayer slowly, then take the page home to review with their parents.",
    classroomEs:
      "Usa esta hoja en la preparación a la Primera Reconciliación. Los niños pueden colorear mientras practican la oración despacio, y luego llevarla a casa para repasarla con sus padres.",
    tagsEn: ["Grades 2–6", "First Reconciliation", "Catechism Class (CCD)", "Color Version + Coloring Page"],
    tagsEs: ["Grados 2–6", "Primera Reconciliación", "Catecismo", "A color + Para colorear"],
  },
  "grace-before-meals": {
    h1En: "Grace Before Meals Printable Worksheet",
    h1Es: "Hoja de Trabajo: Bendición de los Alimentos",
    summaryEn:
      "A thankful table blessing ready to print in Color or B&W. English and Spanish PDFs for parish, Catholic school, and home.",
    summaryEs:
      "Una bendición de la mesa lista para imprimir a color o en blanco y negro. PDFs en inglés y español para la parroquia, la escuela católica y el hogar.",
    seoTitleEn: "Free Grace Before Meals Prayer Worksheet (Catholic Printable PDF)",
    seoTitleEs: "Bendición de los Alimentos para Niños — Hoja Católica Gratis (PDF)",
    seoDescriptionEn:
      "Free Grace Before Meals printable for CCD, Catholic school, and families. Color Cover and B&W Activity in English and Spanish.",
    seoDescriptionEs:
      "Bendición de los alimentos gratis para catequesis, escuela católica y familias. Portada a color y actividad en blanco y negro, en inglés y español.",
    prayerTextEn:
      "Bless us, O Lord, and these Thy gifts,\nwhich we are about to receive from Thy bounty,\nthrough Christ our Lord. Amen.",
    prayerTextEs:
      "Bendícenos, Señor, y bendice estos alimentos\nque vamos a recibir de tu generosidad,\npor Cristo nuestro Señor. Amén.",
    classroomEn:
      "Practice the blessing before snack time in class, then send the B&W page home so families can keep it at the table.",
    classroomEs:
      "Practica la bendición antes del refrigerio en clase, y luego envía la página en blanco y negro a casa para que la familia la tenga en la mesa.",
    tagsEn: ["Grades K–5", "Catechism Class (CCD)", "Family Prayer", "Color Version + Coloring Page"],
    tagsEs: ["Grados K–5", "Catecismo", "Oración familiar", "A color + Para colorear"],
  },
  "prayer-to-st-michael": {
    h1En: "Prayer to St. Michael Printable Worksheet",
    h1Es: "Hoja de Trabajo: Oración a San Miguel Arcángel",
    summaryEn:
      "Pray with St. Michael the Archangel using a Color Cover and B&W Activity sheet. Free English and Spanish PDFs for CCD and older Faith Formation classes.",
    summaryEs:
      "Reza con san Miguel Arcángel usando una portada a color y una actividad en blanco y negro. PDFs gratis en inglés y español para catequesis y clases de Formación en la Fe.",
    seoTitleEn: "Free St. Michael Prayer Worksheet for CCD (Color & B&W PDF)",
    seoTitleEs: "Oración a San Miguel Arcángel — Hoja de Catequesis Gratis (PDF)",
    seoDescriptionEn:
      "Free Prayer to St. Michael printable for CCD and Faith Formation. Color Cover and B&W Activity in English and Spanish.",
    seoDescriptionEs:
      "Oración a san Miguel Arcángel gratis para catequesis. Portada a color y actividad en blanco y negro, en inglés y español.",
    prayerTextEn:
      "Saint Michael the Archangel, defend us in battle.\nBe our protection against the wickedness and snares of the devil.\nMay God rebuke him, we humbly pray;\nand do Thou, O Prince of the Heavenly Host,\nby the power of God, cast into hell Satan and all the evil spirits\nwho prowl about the world seeking the ruin of souls. Amen.",
    prayerTextEs:
      "San Miguel Arcángel, defiéndenos en la batalla.\nSé nuestro amparo contra la perversidad y las asechanzas del demonio.\nQue Dios manifieste sobre él su poder, es nuestra humilde súplica.\nY tú, Príncipe de la milicia celestial,\ncon el poder que Dios te ha conferido, arroja al infierno a Satanás\ny a los demás espíritus malignos que andan por el mundo\npara la perdición de las almas. Amén.",
    classroomEn:
      "Good for older CCD classes and Confirmation prep. Read the prayer together, talk briefly about asking St. Michael's help, then let students color while reviewing the words.",
    classroomEs:
      "Sirve bien para catequesis de niños mayores y preparación a la Confirmación. Lean juntos la oración, hablen un momento de pedir la ayuda de san Miguel, y luego dejen que coloreen mientras repasan las palabras.",
    tagsEn: ["Grades 3–8", "CCD & Confirmation Prep", "Color Version + Coloring Page", "English & Español"],
    tagsEs: ["Grados 3–8", "Catequesis y Confirmación", "A color + Para colorear", "Inglés y Español"],
  },
  "the-apostles-creed": {
    h1En: "The Apostles' Creed Printable Worksheet",
    h1Es: "Hoja de Trabajo: El Credo de los Apóstoles",
    summaryEn:
      "A clear bilingual Creed sheet for teaching the essentials of the Catholic faith. Color Cover and B&W Activity PDFs, free for parish and home.",
    summaryEs:
      "Una hoja bilingüe clara del Credo para enseñar lo esencial de la fe católica. Portada a color y actividad en blanco y negro, gratis para la parroquia y el hogar.",
    seoTitleEn: "Free Apostles' Creed Printable Worksheet for CCD (PDF)",
    seoTitleEs: "Credo de los Apóstoles para Niños — Hoja de Catequesis Gratis (PDF)",
    seoDescriptionEn:
      "Free Apostles' Creed printable for CCD and Faith Formation. Color Cover and B&W Activity in English and Spanish.",
    seoDescriptionEs:
      "Credo de los Apóstoles gratis para catequesis. Portada a color y actividad en blanco y negro, en inglés y español.",
    prayerTextEn:
      "I believe in God, the Father almighty,\nCreator of heaven and earth,\nand in Jesus Christ, his only Son, our Lord,\nwho was conceived by the Holy Spirit,\nborn of the Virgin Mary,\nsuffered under Pontius Pilate,\nwas crucified, died and was buried;\nhe descended into hell;\non the third day he rose again from the dead;\nhe ascended into heaven,\nand is seated at the right hand of God the Father almighty;\nfrom there he will come to judge the living and the dead.\nI believe in the Holy Spirit,\nthe holy catholic Church,\nthe communion of saints,\nthe forgiveness of sins,\nthe resurrection of the body,\nand life everlasting. Amen.",
    prayerTextEs:
      "Creo en Dios, Padre todopoderoso,\nCreador del cielo y de la tierra.\nCreo en Jesucristo, su único Hijo, nuestro Señor,\nque fue concebido por obra y gracia del Espíritu Santo,\nnació de santa María Virgen,\npadeció bajo el poder de Poncio Pilato,\nfue crucificado, muerto y sepultado,\ndescendió a los infiernos,\nal tercer día resucitó de entre los muertos,\nsubió a los cielos\ny está sentado a la derecha de Dios, Padre todopoderoso.\nDesde allí ha de venir a juzgar a vivos y muertos.\nCreo en el Espíritu Santo,\nla santa Iglesia católica,\nla comunión de los santos,\nel perdón de los pecados,\nla resurrección de la carne\ny la vida eterna. Amén.",
    classroomEn:
      "Break the Creed into short sections across a few weeks. Students can color while listening, then practice saying one section from memory before class ends.",
    classroomEs:
      "Divide el Credo en secciones cortas a lo largo de varias semanas. Los alumnos pueden colorear mientras escuchan, y luego practicar de memoria una sección antes de terminar la clase.",
    tagsEn: ["Grades 2–8", "Catechism Class (CCD)", "First Communion", "Color Version + Coloring Page"],
    tagsEs: ["Grados 2–8", "Catecismo", "Primera Comunión", "A color + Para colorear"],
  },
};

const PUBLIC_PRINTABLE_SELECT = [
  "id",
  "slug",
  "category",
  "title_en",
  "title_es",
  "description_en",
  "description_es",
  "grade_range",
  "resource_type",
  "en_color_pdf_path",
  "en_bw_pdf_path",
  "es_color_pdf_path",
  "es_bw_pdf_path",
  "en_color_preview_path",
  "en_bw_preview_path",
  "es_color_preview_path",
  "es_bw_preview_path",
  "status",
  "sort_order",
  "created_by",
  "created_at",
  "updated_at",
].join(", ");

export function isResourceCategorySlug(value: string): value is ResourceCategory {
  return (RESOURCE_CATEGORIES as readonly string[]).includes(value);
}

export function categoryFromEsSlug(slug: string): ResourceCategory | null {
  return ES_SLUG_TO_CATEGORY[slug] ?? null;
}

export function esCategorySlug(category: ResourceCategory) {
  return CATEGORY_ES_SLUG[category];
}

export function printableHubPath(lang: ResourceLang) {
  return lang === "es" ? PRINTABLES_HUB_ES : PRINTABLES_HUB_EN;
}

export function printableCategoryPath(lang: ResourceLang, category: ResourceCategory) {
  return lang === "es"
    ? `${PRINTABLES_HUB_ES}/${CATEGORY_ES_SLUG[category]}`
    : `${PRINTABLES_HUB_EN}/${category}`;
}

export function printableDetailPath(lang: ResourceLang, category: ResourceCategory, slug: string) {
  return `${printableCategoryPath(lang, category)}/${encodeURIComponent(slug)}`;
}

export function printableLanguageAlternates(category: ResourceCategory, slug?: string) {
  const en = slug ? printableDetailPath("en", category, slug) : printableCategoryPath("en", category);
  const es = slug ? printableDetailPath("es", category, slug) : printableCategoryPath("es", category);
  return { en, es, "x-default": en };
}

export function printableHubAlternates() {
  return {
    en: PRINTABLES_HUB_EN,
    es: PRINTABLES_HUB_ES,
    "x-default": PRINTABLES_HUB_EN,
  };
}

export function absoluteUrl(path: string) {
  return `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function categoryLabel(category: ResourceCategory, lang: ResourceLang) {
  return RESOURCE_CATEGORY_LABELS[category][lang];
}

function firstPreview(...paths: Array<string | null | undefined>) {
  for (const path of paths) {
    const url = previewPublicUrl(path);
    if (url) return url;
  }
  return "";
}

export function printablePreviewUrls(resource: ResourceRecord, lang: ResourceLang) {
  if (lang === "es") {
    return {
      color: firstPreview(
        resource.es_color_preview_path,
        resource.en_color_preview_path,
        resource.es_bw_preview_path,
        resource.en_bw_preview_path,
      ),
      bw: firstPreview(resource.es_bw_preview_path, resource.en_bw_preview_path),
    };
  }
  return {
    color: firstPreview(
      resource.en_color_preview_path,
      resource.es_color_preview_path,
      resource.en_bw_preview_path,
      resource.es_bw_preview_path,
    ),
    bw: firstPreview(resource.en_bw_preview_path, resource.es_bw_preview_path),
  };
}

function genericClassroom(lang: ResourceLang) {
  return lang === "es"
    ? "Imprime la versión a color para mostrar en clase y reparte la página para colorear. Sirve bien en el catecismo y en casa."
    : "Print the Color Version to show in class, then hand out the Coloring Page. It works well in catechism class and at home.";
}

function genericSummary(resource: ResourceRecord, lang: ResourceLang) {
  return catalogSheetDescription(resource.slug, lang) || resourceDescription(resource, lang);
}

function genericSeoTitle(resource: ResourceRecord, lang: ResourceLang) {
  const custom = storybookSeoTitle(resource.slug, lang);
  if (custom) return custom;
  const title = displayResourceTitle(resource, lang);
  const kind = librarySheetKind(resource);
  if (lang === "es") {
    const name = seoSaintOrTopicName(resource, "es");
    if (kind === "storybook") return `${name} para colorear: minilibro gratis (PDF)`;
    if (kind === "coloring") return `${name} para colorear: dibujo gratis (PDF)`;
    if (kind === "reference") return `${name}: hoja católica gratis (PDF)`;
    return `${title}: hoja católica gratis (PDF)`;
  }
  if (kind === "storybook") {
    const natural = title.replace(/^The Story of /i, "").trim();
    return `Free ${natural} (Color & B&W PDF)`;
  }
  if (kind === "reference") return `Free ${title} Catholic Learn About It Sheet (Color & B&W PDF)`;
  if (kind === "coloring") return `Free ${title} (Color & B&W PDF)`;
  return `Free ${title} Printable Worksheet (Color & B&W PDF)`;
}

function genericSeoDescription(resource: ResourceRecord, lang: ResourceLang) {
  return genericSummary(resource, lang);
}

export function getPrintableSeoContent(
  resource: ResourceRecord,
  lang: ResourceLang,
  options: PackageContentsOptions = {},
): PrintableSeoContent {
  const known = BUNDLED_PRAYER_COPY[resource.slug];
  const title = displayResourceTitle(resource, lang);
  const included = printableIncludedItems(resource, lang, options);
  const packageNote = printablePackageNote(resource, lang, options);

  if (known) {
    return {
      h1: lang === "es" ? known.h1Es : known.h1En,
      summary: genericSummary(resource, lang),
      seoTitle: `${lang === "es" ? known.seoTitleEs : known.seoTitleEn} | CatholicProjects.org`,
      seoDescription: genericSummary(resource, lang),
      prayerText: lang === "es" ? known.prayerTextEs : known.prayerTextEn,
      classroom: lang === "es" ? known.classroomEs : known.classroomEn,
      tags: lang === "es" ? known.tagsEs : known.tagsEn,
      included,
      relatedHeading:
        lang === "es" ? "Más hojas gratis de oraciones católicas" : "More Free Catholic Prayer Worksheets",
      classroomHeading: lang === "es" ? "En la catequesis" : "In the Classroom",
      prayerHeading: lang === "es" ? "Texto tradicional de la oración" : "Traditional Prayer Text",
      includedHeading: lang === "es" ? "Incluido en este imprimible" : "Included in this printable",
      packageNote,
    };
  }

  const tags =
    lang === "es"
      ? [
          gradeRangeTag(resource.grade_range, "es"),
          "Catecismo",
          "A color + Para colorear",
          "Inglés y Español",
        ]
      : [
          gradeRangeTag(resource.grade_range, "en"),
          "Catechism Class (CCD)",
          "Color Version + Coloring Page",
          "English & Español",
        ];

  const kind = librarySheetKind(resource);
  return {
    h1:
      kind === "storybook" || kind === "coloring"
        ? title
        : kind === "reference"
          ? lang === "es"
            ? `${title} · Para aprender`
            : `${title} · Learn About It`
          : lang === "es"
            ? `Hoja de Trabajo: ${title}`
            : `${title} Printable Worksheet`,
    summary: genericSummary(resource, lang),
    seoTitle: `${genericSeoTitle(resource, lang)} | CatholicProjects.org`,
    seoDescription: genericSeoDescription(resource, lang),
    prayerText: null,
    classroom: classroomCopyForSheet(resource, lang) || genericClassroom(lang),
    tags,
    included,
    relatedHeading:
      lang === "es"
        ? `Más hojas gratis: ${categoryLabel(resource.category, "es")}`
        : `More Free ${categoryLabel(resource.category, "en")} Worksheets`,
    classroomHeading: lang === "es" ? "En la catequesis" : "In the Classroom",
    prayerHeading: lang === "es" ? "Texto de la oración" : "Prayer Text",
    includedHeading: lang === "es" ? "Incluido en este imprimible" : "Included in this printable",
    packageNote,
  };
}

async function loadPublishedResources(): Promise<ResourceRecord[]> {
  const data = await loadPublishedResourceRows(PUBLIC_PRINTABLE_SELECT);
  return data
    .map((row) => asResourceRecord(row))
    .filter((row): row is ResourceRecord => Boolean(row) && row.status === "published");
}

/** All published printables: Supabase rows merged with bundled, deduped by slug (Supabase wins). */
export async function getPublishedPrintables(): Promise<ResourceRecord[]> {
  const published = await loadPublishedResources();
  return mergePublishedWithBundled(published)
    .filter((item) => item.status === "published")
    .sort(compareLibraryOrder);
}

export async function getPublishedPrintablesByCategory(category: ResourceCategory): Promise<ResourceRecord[]> {
  const all = await getPublishedPrintables();
  return all.filter((item) => item.category === category);
}

export async function getPublishedPrintable(slug: string): Promise<ResourceRecord | null> {
  const clean = slug.trim();
  if (!clean || clean.includes("/") || clean.includes("\\") || clean.includes("..")) return null;
  const all = await getPublishedPrintables();
  return all.find((item) => item.slug === clean) ?? null;
}

export async function getRelatedPrintables(resource: ResourceRecord, limit = 4): Promise<ResourceRecord[]> {
  const all = await getPublishedPrintablesByCategory(resource.category);
  return all.filter((item) => item.slug !== resource.slug).slice(0, limit);
}

/** Curated related sheets for a slug. Only published rows are returned, in list order. */
export async function getCuratedRelatedPrintables(slug: string): Promise<ResourceRecord[]> {
  const slugs = relatedPrintableSlugs(slug);
  if (!slugs.length) return [];
  const published = await getPublishedPrintables();
  return resolveRelatedPrintables(slugs, published);
}

export function categoriesWithPrintables(printables: ResourceRecord[]): ResourceCategory[] {
  const present = new Set(printables.map((item) => item.category));
  return RESOURCE_CATEGORIES.filter((category) => present.has(category));
}

const LANDING_SHOWCASE_CATEGORIES: ResourceCategory[] = ["prayers", "sacraments", "saints"];

type LandingSheetFormat = "storybook" | "coloring" | "reference" | "worksheet";

function normalizedResourceType(resource: ResourceRecord): ResourceType {
  return canonicalResourceType(resource.resource_type) ?? "worksheet";
}

export function printableHasPreviewImage(resource: ResourceRecord) {
  return Boolean(
    resource.en_color_preview_path ||
      resource.en_bw_preview_path ||
      resource.es_color_preview_path ||
      resource.es_bw_preview_path,
  );
}

function landingRecency(resource: ResourceRecord) {
  return Date.parse(resource.updated_at || resource.created_at || "") || 0;
}

function landingSheetFormat(resource: ResourceRecord): LandingSheetFormat {
  const slug = resource.slug.toLowerCase();
  const title = `${resource.title_en} ${resource.title_es ?? ""}`.toLowerCase();
  if (slug.includes("storybook") || title.includes("storybook") || title.includes("mini-story") || title.includes("minilibro")) {
    return "storybook";
  }
  if (slug.includes("coloring") || title.includes("coloring") || title.includes("colorear")) return "coloring";
  if (normalizedResourceType(resource) === "reference") return "reference";
  return "worksheet";
}

function compareLandingCandidates(a: ResourceRecord, b: ResourceRecord, category?: ResourceCategory) {
  const previewDelta = Number(printableHasPreviewImage(b)) - Number(printableHasPreviewImage(a));
  if (previewDelta) return previewDelta;

  if ((category ?? a.category) === "saints") {
    const storyDelta = Number(landingSheetFormat(b) === "storybook") - Number(landingSheetFormat(a) === "storybook");
    if (storyDelta) return storyDelta;
  }

  if ((category ?? a.category) === "prayers") {
    const hailMaryDelta = Number(b.slug === "the-hail-mary") - Number(a.slug === "the-hail-mary");
    const recencyDelta = landingRecency(b) - landingRecency(a);
    if (recencyDelta > 36 * 60 * 60 * 1000) return recencyDelta;
    if (hailMaryDelta) return hailMaryDelta;
  }

  return landingRecency(b) - landingRecency(a);
}

function pickLandingCandidate(
  pool: ResourceRecord[],
  used: Set<string>,
  category?: ResourceCategory,
) {
  const candidates = pool.filter((item) => !used.has(item.slug) && (!category || item.category === category));
  candidates.sort((a, b) => compareLandingCandidates(a, b, category));
  return candidates[0] ?? null;
}

function landingDisplayOrder(resource: ResourceRecord) {
  const index = LANDING_SHOWCASE_CATEGORIES.indexOf(resource.category);
  return index === -1 ? LANDING_SHOWCASE_CATEGORIES.length : index;
}

function ensureLandingTypeMix(pool: ResourceRecord[], selected: ResourceRecord[], used: Set<string>) {
  const poolHasWorksheet = pool.some((item) => normalizedResourceType(item) === "worksheet");
  const poolHasReference = pool.some((item) => normalizedResourceType(item) === "reference");
  if (!poolHasWorksheet || !poolHasReference || selected.length === 0) return;

  const selectedHasWorksheet = selected.some((item) => normalizedResourceType(item) === "worksheet");
  const selectedHasReference = selected.some((item) => normalizedResourceType(item) === "reference");
  const missing: ResourceType | null = !selectedHasReference
    ? "reference"
    : !selectedHasWorksheet
      ? "worksheet"
      : null;
  if (!missing) return;

  const replacement =
    pool.find((item) => !used.has(item.slug) && normalizedResourceType(item) === missing) ??
    pool.find((item) => normalizedResourceType(item) === missing);
  if (!replacement) return;

  const duplicateIndexes = selected
    .map((item, index) => ({ item, index }))
    .filter(({ item, index }) =>
      selected.some(
        (other, otherIndex) =>
          otherIndex !== index && normalizedResourceType(other) === normalizedResourceType(item),
      ),
    );
  const replaceIndex =
    [...duplicateIndexes].reverse().find(({ item }) => item.category !== "prayers")?.index ??
    duplicateIndexes[duplicateIndexes.length - 1]?.index ??
    selected.length - 1;
  const outgoing = selected[replaceIndex];
  if (outgoing && outgoing.slug !== replacement.slug) {
    used.delete(outgoing.slug);
    selected[replaceIndex] = replacement;
    used.add(replacement.slug);
  }
}

function pickLibraryExtras(pool: ResourceRecord[], used: Set<string>, limit: number) {
  const extras: ResourceRecord[] = [];
  const preferredFormats: LandingSheetFormat[] = ["storybook", "reference", "coloring", "worksheet"];

  const take = (candidates: ResourceRecord[]) => {
    candidates.sort((a, b) => compareLandingCandidates(a, b));
    const pick = candidates[0];
    if (!pick) return false;
    extras.push(pick);
    used.add(pick.slug);
    return true;
  };

  while (extras.length < limit) {
    const unused = pool.filter((item) => !used.has(item.slug));
    if (unused.length === 0) break;

    const unusedSacraments = unused.filter((item) => item.category === "sacraments");
    if (unusedSacraments.length > 0 && take(unusedSacraments)) continue;

    const hasSaintReference = pool.some(
      (item) => used.has(item.slug) && item.category === "saints" && landingSheetFormat(item) === "reference",
    );
    const unusedSaintReferences = unused.filter(
      (item) => item.category === "saints" && landingSheetFormat(item) === "reference",
    );
    if (!hasSaintReference && unusedSaintReferences.length > 0 && take(unusedSaintReferences)) continue;

    const usedFormats = new Set(pool.filter((item) => used.has(item.slug)).map(landingSheetFormat));
    const nextFormat = preferredFormats.find(
      (format) => !usedFormats.has(format) && unused.some((item) => landingSheetFormat(item) === format),
    );
    const formatPool = nextFormat ? unused.filter((item) => landingSheetFormat(item) === nextFormat) : unused;
    if (!take(formatPool)) break;
  }

  return extras;
}

/**
 * Live homepage mix from published Supabase sheets.
 * Hero uses the first three: one prayer, sacrament, and saint when those categories exist,
 * preferring newer uploads so fresh storybooks and reference sheets appear automatically.
 * Extra slots fill the library row with remaining live formats such as coloring pages.
 * Falls back to bundled prayer sheets when uploaded categories are missing.
 */
export function selectLandingShowcasePrintables(printables: ResourceRecord[], limit = 6): ResourceRecord[] {
  const published = printables.filter((item) => item.status === "published");
  const withPreview = published.filter(printableHasPreviewImage);
  const pool = withPreview.length > 0 ? withPreview : published;
  const selected: ResourceRecord[] = [];
  const used = new Set<string>();

  for (const category of LANDING_SHOWCASE_CATEGORIES) {
    if (selected.length >= Math.min(limit, 3)) break;
    const pick = pickLandingCandidate(pool, used, category);
    if (!pick) continue;
    selected.push(pick);
    used.add(pick.slug);
  }

  ensureLandingTypeMix(pool, selected, used);

  for (const item of [...pool].sort((a, b) => compareLandingCandidates(a, b))) {
    if (selected.length >= Math.min(limit, 3)) break;
    if (used.has(item.slug)) continue;
    selected.push(item);
    used.add(item.slug);
  }

  const featuredStorybook = pool.find((item) => item.slug === "st-tarcisius-storybook-wks") ?? null;
  let hero = selected.sort((a, b) => landingDisplayOrder(a) - landingDisplayOrder(b)).slice(0, Math.min(limit, 3));
  if (featuredStorybook) {
    hero = [featuredStorybook, ...hero.filter((item) => item.slug !== featuredStorybook.slug)].slice(0, Math.min(limit, 3));
    used.add(featuredStorybook.slug);
  }
  if (limit <= 3) return hero;

  return [...hero, ...pickLibraryExtras(pool, used, limit - hero.length)];
}

const LANDING_CAROUSEL_CATEGORY_ORDER: ResourceCategory[] = [
  "saints",
  "prayers",
  "sacraments",
  ...RESOURCE_CATEGORIES.filter((category) => category !== "saints" && category !== "prayers" && category !== "sacraments"),
];

function isLandingCarouselWorksheet(resource: ResourceRecord) {
  return (canonicalResourceType(resource.resource_type) ?? "worksheet") !== "reference" && !isReferenceSheet(resource);
}

function compareLandingCarouselSheets(a: ResourceRecord, b: ResourceRecord) {
  const previewDelta = Number(printableHasPreviewImage(b)) - Number(printableHasPreviewImage(a));
  if (previewDelta) return previewDelta;
  const recencyDelta = landingRecency(b) - landingRecency(a);
  if (recencyDelta) return recencyDelta;
  if (a.sort_order !== b.sort_order) return a.sort_order - b.sort_order;
  return a.slug.localeCompare(b.slug);
}

/**
 * Homepage carousel slides for "From the free library".
 * One pill per populated category; each pill can hold every published worksheet
 * in that category so new uploads appear automatically. Categories that only
 * have reference sheets still get a pill. Falls back to bundled prayer sheets.
 */
export function selectLandingCarouselPrintables(printables: ResourceRecord[]): ResourceRecord[] {
  const published = printables.filter((item) => item.status === "published");
  const withPreview = published.filter(printableHasPreviewImage);
  const pool = withPreview.length > 0 ? withPreview : published;
  const slides: ResourceRecord[] = [];
  const seen = new Set<string>();

  for (const category of LANDING_CAROUSEL_CATEGORY_ORDER) {
    const inCategory = pool.filter((item) => item.category === category && !seen.has(item.slug));
    if (inCategory.length === 0) continue;
    const worksheets = inCategory.filter(isLandingCarouselWorksheet);
    const chosen = (worksheets.length > 0 ? worksheets : inCategory).sort(compareLandingCarouselSheets);
    for (const item of chosen) {
      slides.push(item);
      seen.add(item.slug);
    }
  }

  return slides;
}

/** Safe fallback list for static params when Supabase is unavailable at build time. */
export function bundledPrintableParams() {
  return BUNDLED_PRINTABLES.map((item) => ({
    category: item.category,
    esCategory: CATEGORY_ES_SLUG[item.category],
    slug: item.slug,
  }));
}

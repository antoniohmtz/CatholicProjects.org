import type { Lang } from "./seo";

/* Featured Saint Stories shorts, sorted by view count descending.
   Existing 8 covers stay in public/images/saint-stories/.
   New covers follow the same 1080×1920 local WebP pipeline. */

export type SaintVideo = {
  id: string;
  titleEn: string;
  titleEs: string;
  capEn: string;
  capEs: string;
  cover: string;
  lang: Lang;
  views: number;
};

export const SAINT_VIDEOS: readonly SaintVideo[] = [
  {
    id: "f3Asd9aBMhE",
    titleEn: "St. John Berchmans",
    titleEs: "San Juan Berchmans",
    capEn: "Jesuit novice who lived ordinary holiness",
    capEs: "Novicio jesuita de santidad cotidiana",
    cover: "/images/saint-stories/john-berchmans.webp",
    lang: "en",
    views: 346397,
  },
  {
    id: "pohNCoMmal0",
    titleEn: "St. Stanislaus Kostka",
    titleEs: "San Estanislao de Kostka",
    capEn: "Young Jesuit who fled for his vocation",
    capEs: "Joven jesuita que huyó por su vocación",
    cover: "/images/saint-stories/stanislaus-kostka.webp",
    lang: "es",
    views: 203183,
  },
  {
    id: "5IcgeeDwpSs",
    titleEn: "Saints Perpetua & Felicity",
    titleEs: "Santas Perpetua y Felicidad",
    capEn: "Martyrs of Carthage who died together",
    capEs: "Mártires de Cartago que murieron juntas",
    cover: "/images/saint-stories/perpetua-felicity.webp",
    lang: "en",
    views: 99865,
  },
  {
    id: "DmHCISwfNvI",
    titleEn: "St. Dominic Savio",
    titleEs: "Santo Domingo Savio",
    capEn: "Teenage student of St. John Bosco who chose holiness",
    capEs: "Joven discípulo de san Juan Bosco que eligió la santidad",
    cover: "/images/saint-stories/dominic-savio.webp",
    lang: "es",
    views: 92240,
  },
  {
    id: "8HtfK_rAPTc",
    titleEn: "St. Gabriel of Our Lady of Sorrows",
    titleEs: "San Gabriel de la Dolorosa",
    capEn: "Passionist youth devoted to Mary",
    capEs: "Joven pasionista dedicado a María",
    cover: "/images/saint-stories/gabriel-sorrows.webp",
    lang: "es",
    views: 76058,
  },
  {
    id: "voY9w9AAjeU",
    titleEn: "St. Toribio Romo",
    titleEs: "San Toribio Romo",
    capEn: "Mexican priest and Cristero martyr",
    capEs: "Sacerdote mexicano y mártir cristero",
    cover: "/images/saint-stories/toribio-romo.webp",
    lang: "es",
    views: 63444,
  },
  {
    id: "ct-cVfDcT3Q",
    titleEn: "St. Nunzio Sulprizio",
    titleEs: "San Nunzio Sulprizio",
    capEn: "Blacksmith apprentice who offered suffering",
    capEs: "Aprendiz de herrero que ofreció su dolor",
    cover: "/images/saint-stories/nunzio-sulprizio.webp",
    lang: "es",
    views: 50027,
  },
  {
    id: "f4M2yXgXuC8",
    titleEn: "St. Roque González",
    titleEs: "San Roque González",
    capEn: "Jesuit missionary martyr of Paraguay",
    capEs: "Misionero jesuita mártir del Paraguay",
    cover: "/images/saint-stories/roque-gonzalez.webp",
    lang: "es",
    views: 46246,
  },
  {
    id: "8hsPKzz4ptk",
    titleEn: "St. Rose of Viterbo",
    titleEs: "Santa Rosa de Viterbo",
    capEn: "Young preacher who defended the faith",
    capEs: "Joven predicadora que defendió la fe",
    cover: "/images/saint-stories/rose-of-viterbo.webp",
    lang: "es",
    views: 44621,
  },
  {
    id: "UfepE1l3SKA",
    titleEn: "St. Tarcisius",
    titleEs: "San Tarsicio",
    capEn: "Young martyr who died defending the Eucharist",
    capEs: "Joven mártir que dio la vida por la Eucaristía",
    cover: "/images/saint-stories/tarcisius.webp",
    lang: "es",
    views: 28390,
  },
  {
    id: "T_5SurPYGFo",
    titleEn: "St. Fidelis of Sigmaringen",
    titleEs: "San Fiel de Sigmaringa",
    capEn: "Capuchin preacher slain for the faith",
    capEs: "Predicador capuchino muerto por la fe",
    cover: "/images/saint-stories/fidelis-sigmaringen.webp",
    lang: "es",
    views: 27905,
  },
  {
    id: "avEo94QDVSg",
    titleEn: "St. Thomas Becket",
    titleEs: "Santo Tomás Becket",
    capEn: "Archbishop of Canterbury martyred in his cathedral",
    capEs: "Arzobispo de Canterbury martirizado en su catedral",
    cover: "/images/saint-stories/thomas-becket.webp",
    lang: "en",
    views: 25795,
  },
  {
    id: "MUyzDTMMRsA",
    titleEn: "St. Joan of Arc",
    titleEs: "Santa Juana de Arco",
    capEn: "Condemned at 19, later canonized",
    capEs: "Condenada a los 19 años y declarada santa",
    cover: "/images/saint-stories/joan-of-arc.webp",
    lang: "en",
    views: 23741,
  },
  {
    id: "afacFux87sk",
    titleEn: "St. Faustina",
    titleEs: "Santa Faustina",
    capEn: "Polish mystic and apostle of Divine Mercy",
    capEs: "Mística polaca y apóstol de la Divina Misericordia",
    cover: "/images/saint-stories/faustina.webp",
    lang: "en",
    views: 17119,
  },
  {
    id: "0XZ1Yo1vI94",
    titleEn: "St. José Sánchez del Río",
    titleEs: "San José Sánchez del Río",
    capEn: "14-year-old boy martyred for Christ in Mexico",
    capEs: "Niño de 14 años martirizado por Cristo en México",
    cover: "/images/saint-stories/jose-sanchez-del-rio.webp",
    lang: "en",
    views: 12111,
  },
  {
    id: "32oIHY7tLXI",
    titleEn: "St. Juan Diego",
    titleEs: "San Juan Diego",
    capEn: "Humble messenger of Our Lady of Guadalupe",
    capEs: "Humilde mensajero de la Virgen de Guadalupe",
    cover: "/images/saint-stories/juan-diego.webp",
    lang: "en",
    views: 7551,
  },
] as const;

export const SUPPORT_PREVIEW_VIDEOS = SAINT_VIDEOS.slice(0, 4);

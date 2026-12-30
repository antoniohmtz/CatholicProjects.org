/**
 * Bundled saint-story share portraits.
 * Leave a slug out to keep the text-only card.
 * Files live in public/og-art and are already cropped to the figure.
 */
export type SaintOgPortrait = {
  file: string;
  credit: string;
  pageCredit?: { en: string; es: string };
};

export const SAINT_OG_PORTRAITS: Record<string, SaintOgPortrait> = {
  sebastian: {
    file: "sebastian.jpg",
    credit: "Camelia.boban, CC BY-SA",
    pageCredit: {
      en: "Camelia.boban, CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0), via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Mosaico_di_San_Sebastiano.JPG)",
      es: "Camelia.boban, CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0), vía Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Mosaico_di_San_Sebastiano.JPG)",
    },
  },
  "vincent-de-paul": { file: "vincent-de-paul.jpg", credit: "Anonymous, c. 1660" },
  "margaret-mary-alacoque": {
    file: "margaret-mary-alacoque.jpg",
    credit: "Sheila1988, CC BY-SA",
    pageCredit: {
      en: "Sheila1988, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0), via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Margaret_Mary_Alacoque_window,_Clonmel.jpg)",
      es: "Sheila1988, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0), vía Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Margaret_Mary_Alacoque_window,_Clonmel.jpg)",
    },
  },
  "damien-of-molokai": { file: "damien-of-molokai.jpg", credit: "Henry Lyman Chase, 1878" },
  "fulton-sheen": { file: "fulton-sheen.jpg", credit: "Fred Palumbo, 1952" },
  "mary-mother-of-god": { file: "mary-mother-of-god.jpg", credit: "Sassoferrato, 17th century" },
  joseph: { file: "joseph.jpg", credit: "Guido Reni, 1620s" },
  genesius: { file: "genesius.jpg", credit: "Cristoforo Moretti, 15th century" },
  "pier-giorgio-frassati": { file: "pier-giorgio-frassati.jpg", credit: "Unknown photographer, before 1925" },
  "anthony-of-padua": { file: "anthony-of-padua.jpg", credit: "Francisco de Zurbarán, 1627-1630" },
  "maximilian-kolbe": { file: "maximilian-kolbe.jpg", credit: "Unknown photographer, 1936" },
  "our-lady-of-guadalupe": { file: "our-lady-of-guadalupe.jpg", credit: "Unknown artist, 1531" },
  "jude-thaddeus": { file: "jude-thaddeus.jpg", credit: "Anthony van Dyck, c. 1619-1621" },
  "michael-the-archangel": { file: "michael-the-archangel.jpg", credit: "Guido Reni, c. 1630-1635" },
  "francis-of-assisi": { file: "francis-of-assisi.jpg", credit: "Guido Reni, 1622" },
  "rita-of-cascia": { file: "rita-of-cascia.jpg", credit: "Unknown Portuguese painter, 16th century" },
  "john-paul-ii": { file: "john-paul-ii.jpg", credit: "White House Photographic Office, 1987" },
  agnes: { file: "agnes.jpg", credit: "Unknown, Sant'Agnese fuori le mura" },
  "thomas-aquinas": { file: "thomas-aquinas.jpg", credit: "Carlo Crivelli, 1476" },
  "ignatius-of-loyola": { file: "ignatius-of-loyola.jpg", credit: "Peter Paul Rubens, c. 1620" },
  "clare-of-assisi": { file: "clare-of-assisi.jpg", credit: "Simone Martini, 1322-1326" },
  monica: { file: "monica.jpg", credit: "Ary Scheffer, 19th century" },
  augustine: { file: "augustine.jpg", credit: "Ary Scheffer, 19th century" },
  lucy: { file: "lucy.jpg", credit: "Francesco del Cossa, 1473" },
  nicholas: { file: "nicholas.jpg", credit: "Unknown, before 1650" },
  "john-bosco": { file: "john-bosco.jpg", credit: "Carlo Felice Deasti, 1880" },
  valentine: { file: "valentine.jpg", credit: "Leonhard Beck, c. 1510" },
  patrick: { file: "patrick.jpg", credit: "Giovanni Battista Tiepolo, 1746" },
  benedict: { file: "benedict.jpg", credit: "Fra Angelico, 15th century" },
  "catherine-of-siena": { file: "catherine-of-siena.jpg", credit: "Giovanni di Paolo, c. 1460" },
  "our-lady-of-fatima": { file: "our-lady-of-fatima.jpg", credit: "Joshua Benoliel, 1917" },
  "joan-of-arc": { file: "joan-of-arc.jpg", credit: "Jean-Auguste-Dominique Ingres, 1854" },
  "anne-and-joachim": { file: "anne-and-joachim.jpg", credit: "Giotto, c. 1305" },
  "rose-of-lima": { file: "rose-of-lima.jpg", credit: "Claudio Coello, 1683" },
  "martin-de-porres": {
    file: "martin-de-porres.jpg",
    credit: "Anonymous Andean painter",
    pageCredit: {
      en: "Anonymous Andean painter, Saint Martin de Porres. Photograph by PPazo1995, CC BY 4.0, via Wikimedia Commons.",
      es: "Pintor anónimo andino, San Martín de Porres. Fotografía de PPazo1995, CC BY 4.0, vía Wikimedia Commons.",
    },
  },
  tarcisius: { file: "tarcisius.jpg", credit: "Alexandre Falguière, 1868" },
  "juan-diego": { file: "juan-diego.jpg", credit: "Miguel Cabrera, 18th century" },
  "peter-and-paul": { file: "peter-and-paul.jpg", credit: "El Greco, c. 1590-1600" },
  kateri: { file: "kateri.jpg", credit: "Claude Chauchetière, c. 1690" },
  "elizabeth-ann-seton": { file: "elizabeth-ann-seton.jpg", credit: "Saint-Mémin, 1797" },
  "our-lady-of-lourdes": { file: "our-lady-of-lourdes.jpg", credit: "Virgilio Tojetti, 1877" },
  "bernadette-soubirous": { file: "bernadette-soubirous.jpg", credit: "Abbé P. Bernadou, c. 1861-1862" },
  "francis-xavier": { file: "francis-xavier.jpg", credit: "Joaquín Sorolla, 1891" },
  "dominic": { file: "dominic.jpg", credit: "Fra Angelico, public domain" },
  "charbel-makhlouf": { file: "charbel-makhlouf.jpg", credit: "Unknown photographer, before 1898" },
  "gabriel-the-archangel": { file: "gabriel-the-archangel.jpg", credit: "Fra Angelico, 15th century" },
  "raphael-the-archangel": { file: "raphael-the-archangel.jpg", credit: "Filippino Lippi, c. 1472-1482" },
  "john-the-baptist": { file: "john-the-baptist.jpg", credit: "Anonymous Russian icon, 1420s; photo Ola74, CC0" },
  "teresa-of-avila": { file: "teresa-of-avila.jpg", credit: "Juan de la Miseria, 1576" },
  "christopher": { file: "christopher.jpg", credit: "Anonymous, 1423" },
};

export function saintOgPageCredit(slug: string, lang: "en" | "es") {
  return SAINT_OG_PORTRAITS[slug]?.pageCredit?.[lang] ?? "";
}

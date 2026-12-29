export type LibraryNeedId = "first-communion" | "confession" | "prayers" | "saints" | "altar-servers";

export const LIBRARY_NEEDS: Array<{ id: LibraryNeedId; en: string; es: string }> = [
  { id: "first-communion", en: "First Communion", es: "Primera Comunión" },
  { id: "confession", en: "Confession", es: "Confesión" },
  { id: "prayers", en: "Learn the Prayers", es: "Aprender las oraciones" },
  { id: "saints", en: "Saints", es: "Santos" },
  { id: "altar-servers", en: "Altar Servers", es: "Monaguillos" },
];

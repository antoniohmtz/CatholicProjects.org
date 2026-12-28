import { printableOgContentType, printableOgSize, renderPrintableOgImage } from "../../../../../lib/printableOgImage";

export const runtime = "nodejs";
export const alt = "Portada de hoja de CatholicProjects.org";
export const size = printableOgSize;
export const contentType = printableOgContentType;

export default async function Image({ params }: { params: { esCategory: string; slug: string } }) {
  return renderPrintableOgImage(params.slug, "es");
}

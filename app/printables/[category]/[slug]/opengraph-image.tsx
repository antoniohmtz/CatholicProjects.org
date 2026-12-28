import { printableOgContentType, printableOgSize, renderPrintableOgImage } from "../../../../lib/printableOgImage";

export const runtime = "nodejs";
export const alt = "CatholicProjects.org printable cover";
export const size = printableOgSize;
export const contentType = printableOgContentType;

export default async function Image({ params }: { params: { category: string; slug: string } }) {
  return renderPrintableOgImage(params.slug, "en");
}

import { notFound } from "next/navigation";
import { renderSaintOgImage, SAINT_OG_SIZE, SAINT_OG_TYPE, saintForOgSlug } from "../../_lib/saintOg";

export const runtime = "nodejs";
export const alt = "Catholic Saint Stories";
export const size = SAINT_OG_SIZE;
export const contentType = SAINT_OG_TYPE;

export default async function Image({ params }: { params: { slug: string } }) {
  const saint = saintForOgSlug(params.slug);
  if (!saint) notFound();
  return renderSaintOgImage("es", saint);
}

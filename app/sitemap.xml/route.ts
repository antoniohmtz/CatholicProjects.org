import { renderSitemapIndex, sitemapXmlResponse } from "../../lib/sitemapXml";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export function GET() {
  return sitemapXmlResponse(renderSitemapIndex());
}

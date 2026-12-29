import { printablesSitemapEntries, renderUrlset, sitemapXmlResponse } from "../../lib/sitemapXml";

export const dynamic = "force-dynamic";
export const revalidate = 60;

export async function GET() {
  return sitemapXmlResponse(renderUrlset(await printablesSitemapEntries()));
}

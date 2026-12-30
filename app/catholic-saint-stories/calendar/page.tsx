import type { Metadata } from "next";
import { SaintCalendarPage } from "../_components/SaintCalendarPage";
import { buildSaintCalendarMetadata } from "../_lib/saintSeo";
import { getPublishedPrintables } from "../../../lib/publicPrintables";

export const metadata: Metadata = buildSaintCalendarMetadata("en");
export const revalidate = 3600;

export default async function Page() {
  const printables = await getPublishedPrintables();
  return <SaintCalendarPage lang="en" printables={printables} />;
}

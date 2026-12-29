import type { Metadata } from "next";
import { SaintCalendarPage } from "../_components/SaintCalendarPage";
import { buildSaintCalendarMetadata } from "../_lib/saintSeo";

export const metadata: Metadata = buildSaintCalendarMetadata("es");
export const revalidate = 86400;

export default function Page() {
  return <SaintCalendarPage lang="es" />;
}

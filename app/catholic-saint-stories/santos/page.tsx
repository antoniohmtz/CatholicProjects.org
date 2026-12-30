import type { Metadata } from "next";
import SaintStoriesPage from "../_components/SaintStoriesPage";
import { SaintStoryIndex } from "../_components/SaintStoryIndex";
import { MonthSaintsBlock } from "../../../components/MonthSaintsBlock";
import { buildSaintIndexJsonLd, buildSaintIndexMetadata } from "../_lib/saintSeo";
import { getPublishedPrintables } from "../../../lib/publicPrintables";
import { monthSaintItems } from "../../../lib/monthSaints";

export const metadata: Metadata = buildSaintIndexMetadata("es");
export const revalidate = 3600;

export default async function Page({ searchParams }: { searchParams?: { month?: string; q?: string } }) {
  const month = Number(searchParams?.month);
  const selected = Number.isInteger(month) && month >= 1 && month <= 12 ? month : undefined;
  const query = typeof searchParams?.q === "string" ? searchParams.q : "";
  const published = await getPublishedPrintables();
  const monthSaints = monthSaintItems("es", published);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSaintIndexJsonLd("es")) }} />
      <SaintStoriesPage
        lang="es"
        index={
          <SaintStoryIndex
            lang="es"
            month={selected}
            query={query}
            afterSearch={
              <MonthSaintsBlock
                lang="es"
                monthLabel={monthSaints.monthLabel}
                saints={monthSaints.saints}
                calendarHref={monthSaints.calendarHref}
              />
            }
          />
        }
      />
    </>
  );
}

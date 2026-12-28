import { getSupabasePublicConfig } from "./supabaseConfig";
import { getSupabaseServer, getSupabaseService } from "./supabaseServer";

async function fetchPublishedRows(select: string): Promise<Record<string, unknown>[] | null> {
  const { url, anonKey, configured } = getSupabasePublicConfig();
  if (!configured) return null;

  try {
    const endpoint = new URL("/rest/v1/resources", url);
    endpoint.searchParams.set("select", select);
    endpoint.searchParams.set("status", "eq.published");
    endpoint.searchParams.set("order", "sort_order.asc,created_at.desc");

    const response = await fetch(endpoint, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      cache: "no-store",
    });
    if (!response.ok) return null;

    const rows = (await response.json()) as unknown;
    return Array.isArray(rows) ? (rows as Record<string, unknown>[]) : null;
  } catch {
    return null;
  }
}

async function queryPublishedRows(select: string): Promise<Record<string, unknown>[] | null> {
  const clients = [getSupabaseService(), getSupabaseServer()].filter(
    (client): client is NonNullable<typeof client> => Boolean(client),
  );

  for (const supabase of clients) {
    const { data, error } = await supabase
      .from("resources")
      .select(select)
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (!error && data) return data as unknown as Record<string, unknown>[];
  }

  return null;
}

/** Load published printable rows for public pages, sitemap, and landing cards. */
export async function loadPublishedResourceRows(select: string): Promise<Record<string, unknown>[]> {
  const fetched = await fetchPublishedRows(select);
  if (fetched) return fetched;

  const queried = await queryPublishedRows(select);
  return queried ?? [];
}

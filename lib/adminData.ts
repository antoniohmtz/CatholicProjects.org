import type { SupabaseClient } from "@supabase/supabase-js";
import { isMissingRelation } from "./parishForms";

export type AdminRow = Record<string, unknown>;

export type CountBucket = {
  key: string;
  label: string;
  count: number;
};

export type PopularWorksheet = {
  slug: string;
  title: string;
  total: number;
  en: number;
  es: number;
};

export type RecentSignup = {
  id: string;
  name: string;
  email: string;
  title: string;
  place: string;
  created_at: string | null;
};

export type TrafficPeriod = {
  pageViews: number;
  clicks: number;
  downloads: number;
  pages: CountBucket[];
  clickLabels: CountBucket[];
  sources: CountBucket[];
};

export type FunnelPeriod = {
  previewViews: number;
  downloadClicks: number;
  authPrompts: number;
  authMethods: number;
  signups: number;
  pdfDownloads: number;
};

export type AdminOverview = {
  users: {
    total: number;
    last7: number;
  };
  downloads: {
    total: number;
  };
  worksheets: {
    published: number;
  };
  inbox: {
    worksheetRequests: number;
    subscribers: number;
  };
  popular: PopularWorksheet[];
  audience: {
    language: CountBucket[];
    title: CountBucket[];
    parishes: CountBucket[];
    states: CountBucket[];
  };
  recentSignups: RecentSignup[];
  traffic: {
    available: boolean;
    d7: TrafficPeriod;
    d30: TrafficPeriod;
    all: TrafficPeriod;
  };
  funnel: {
    available: boolean;
    d7: FunnelPeriod;
    d30: FunnelPeriod;
    all: FunnelPeriod;
  };
  availability: Record<string, boolean>;
};

export type AdminMember = {
  id: string;
  email: string;
  full_name: string;
  title: string;
  parish_name: string;
  city: string;
  state_region: string;
  country: string;
  grade_level: string;
  faith_background: string;
  how_heard: string;
  primary_interest: string;
  preferred_language: string;
  account_role: string;
  onboarding_completed: boolean;
  created_at: string | null;
  updated_at: string | null;
  downloads: number;
};

export type AdminMemberDownload = {
  id: string;
  slug: string;
  title: string;
  action: string;
  language: string;
  created_at: string | null;
};

export type AdminWorksheetRequest = {
  id: string;
  topic: string;
  grade_level: string;
  email: string;
  created_at: string | null;
};

export type AdminSubscriber = {
  id: string;
  email: string;
  role: string;
  language: string;
  created_at: string | null;
};

export type AdminFeedback = {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  parish_name: string;
  city: string;
  category: string;
  subject: string;
  message: string;
  status: string;
  created_at: string | null;
};

const PAGE_SIZE = 1000;
const MAX_PAGES = 40;

export function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function asBool(value: unknown) {
  return value === true;
}

function asIso(value: unknown) {
  return typeof value === "string" && value ? value : null;
}

function isMissingColumn(error: { code?: string; message?: string } | null) {
  if (!error) return false;
  const message = (error.message || "").toLowerCase();
  return (
    error.code === "PGRST204" ||
    error.code === "42703" ||
    (message.includes("column") && (message.includes("does not exist") || message.includes("schema cache")))
  );
}

export async function fetchAllRows(
  client: SupabaseClient,
  table: string,
  columns = "*",
): Promise<{ rows: AdminRow[]; available: boolean }> {
  const rows: AdminRow[] = [];

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const from = page * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    const { data, error } = await client.from(table).select(columns).range(from, to);

    if (error) {
      if (isMissingRelation(error) || isMissingColumn(error)) {
        if (columns !== "*" && isMissingColumn(error)) {
          return fetchAllRows(client, table, "*");
        }
        return { rows: [], available: false };
      }
      return { rows: [], available: false };
    }

    const batch = ((data || []) as unknown) as AdminRow[];
    rows.push(...batch);
    if (batch.length < PAGE_SIZE) break;
  }

  return { rows, available: true };
}

function daysAgo(days: number) {
  return Date.now() - days * 24 * 60 * 60 * 1000;
}

function parseTime(value: unknown) {
  const text = asIso(value);
  if (!text) return null;
  const time = Date.parse(text);
  return Number.isFinite(time) ? time : null;
}

function countSince(rows: AdminRow[], field: string, since: number) {
  return rows.filter((row) => {
    const time = parseTime(row[field]);
    return time != null && time >= since;
  }).length;
}

function tally(rows: AdminRow[], field: string, emptyLabel = "Not given") {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const key = asText(row[field]) || emptyLabel;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([key, count]) => ({ key, label: key, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

function topNamed(rows: AdminRow[], field: string, limit = 6) {
  return tally(rows, field)
    .filter((item) => item.key !== "Not given")
    .slice(0, limit);
}

function emptyTraffic(): TrafficPeriod {
  return { pageViews: 0, clicks: 0, downloads: 0, pages: [], clickLabels: [], sources: [] };
}

function emptyFunnel(): FunnelPeriod {
  return {
    previewViews: 0,
    downloadClicks: 0,
    authPrompts: 0,
    authMethods: 0,
    signups: 0,
    pdfDownloads: 0,
  };
}

function summarizeFunnel(events: AdminRow[], since: number | null): FunnelPeriod {
  const windowEvents = events.filter((row) => inWindow(row, since));
  const count = (type: string) => windowEvents.filter((row) => asText(row.event_type) === type).length;
  return {
    previewViews: count("preview_view"),
    downloadClicks: count("download_click"),
    authPrompts: count("auth_prompt_shown"),
    authMethods: count("auth_method_selected"),
    signups: count("signup_complete"),
    pdfDownloads: count("pdf_download_complete"),
  };
}

function inWindow(row: AdminRow, since: number | null) {
  if (since == null) return true;
  const time = parseTime(row.created_at);
  return time != null && time >= since;
}

function summarizeTraffic(events: AdminRow[], downloads: AdminRow[], since: number | null): TrafficPeriod {
  const windowEvents = events.filter((row) => inWindow(row, since));
  const views = windowEvents.filter((row) => asText(row.event_type) === "page_view");
  const clicks = windowEvents.filter((row) => asText(row.event_type) === "click");
  const sources = new Map<string, number>();
  for (const row of views) {
    const host = asText(row.referrer_host) || "Direct";
    sources.set(host, (sources.get(host) || 0) + 1);
  }
  return {
    pageViews: views.length,
    clicks: clicks.length,
    downloads: downloads.filter((row) => inWindow(row, since)).length,
    pages: tally(views, "path").slice(0, 8),
    clickLabels: tally(clicks, "label").filter((item) => item.key !== "Not given").slice(0, 8),
    sources: Array.from(sources.entries())
      .map(([key, count]) => ({ key, label: key, count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
      .slice(0, 8),
  };
}

function placeLine(row: AdminRow) {
  return [asText(row.parish_name), asText(row.city), asText(row.state_region), asText(row.country)]
    .filter(Boolean)
    .join(" · ");
}

function memberFromRow(row: AdminRow, downloads: number): AdminMember {
  return {
    id: asText(row.id),
    email: asText(row.email),
    full_name: asText(row.full_name),
    title: asText(row.title),
    parish_name: asText(row.parish_name),
    city: asText(row.city),
    state_region: asText(row.state_region),
    country: asText(row.country),
    grade_level: asText(row.grade_level),
    faith_background: asText(row.faith_background),
    how_heard: asText(row.how_heard),
    primary_interest: asText(row.primary_interest),
    preferred_language: asText(row.preferred_language) || "en",
    account_role: asText(row.account_role) || "member",
    onboarding_completed: asBool(row.onboarding_completed),
    created_at: asIso(row.created_at),
    updated_at: asIso(row.updated_at),
    downloads,
  };
}

function downloadCounts(downloads: AdminRow[]) {
  const counts = new Map<string, number>();
  for (const row of downloads) {
    const userId = asText(row.user_id);
    if (!userId) continue;
    counts.set(userId, (counts.get(userId) || 0) + 1);
  }
  return counts;
}

async function listAuthUsers(service: SupabaseClient) {
  const users: Array<{ id: string; email: string; created_at: string | null }> = [];
  try {
    for (let page = 1; page <= 20; page += 1) {
      const { data, error } = await service.auth.admin.listUsers({ page, perPage: 200 });
      if (error) return users;
      const batch = data?.users || [];
      for (const user of batch) {
        users.push({
          id: user.id,
          email: user.email || "",
          created_at: user.created_at || null,
        });
      }
      if (batch.length < 200) break;
    }
  } catch {
    return users;
  }
  return users;
}

export async function loadAdminOverview(service: SupabaseClient): Promise<AdminOverview> {
  const [profiles, downloads, resources, requests, subscribers, events] = await Promise.all([
    fetchAllRows(service, "profiles"),
    fetchAllRows(service, "printable_downloads"),
    fetchAllRows(service, "resources", "id, slug, title_en, title_es, status"),
    fetchAllRows(service, "worksheet_requests"),
    fetchAllRows(service, "parish_prep_subscribers"),
    fetchAllRows(service, "site_events"),
  ]);

  let profileRows = profiles.rows;
  if (!profiles.available || profileRows.length === 0) {
    const authUsers = await listAuthUsers(service);
    if (authUsers.length && profileRows.length === 0) {
      profileRows = authUsers.map((user) => ({
        id: user.id,
        email: user.email,
        created_at: user.created_at,
        preferred_language: "en",
      }));
    }
  }

  const since7 = daysAgo(7);
  const downloadRows = downloads.rows;
  const resourceRows = resources.rows;
  const titles = new Map(
    resourceRows.map((row) => [asText(row.slug), asText(row.title_en) || asText(row.slug)]),
  );

  const popularMap = new Map<string, PopularWorksheet>();
  for (const row of downloadRows) {
    const slug = asText(row.resource_slug);
    if (!slug) continue;
    const current = popularMap.get(slug) || {
      slug,
      title: asText(row.resource_title) || titles.get(slug) || slug,
      total: 0,
      en: 0,
      es: 0,
    };
    current.total += 1;
    const language = asText(row.language);
    if (language === "es") current.es += 1;
    else if (language === "en") current.en += 1;
    if (!current.title || current.title === slug) {
      current.title = asText(row.resource_title) || titles.get(slug) || slug;
    }
    popularMap.set(slug, current);
  }

  const recentSignups = [...profileRows]
    .sort((a, b) => (parseTime(b.created_at) || 0) - (parseTime(a.created_at) || 0))
    .slice(0, 8)
    .map((row) => ({
      id: asText(row.id),
      name: asText(row.full_name),
      email: asText(row.email),
      title: asText(row.title),
      place: placeLine(row),
      created_at: asIso(row.created_at),
    }));

  return {
    users: {
      total: profileRows.length,
      last7: countSince(profileRows, "created_at", since7),
    },
    downloads: {
      total: downloadRows.length,
    },
    worksheets: {
      published: resourceRows.filter((row) => asText(row.status) === "published").length,
    },
    inbox: {
      worksheetRequests: requests.rows.length,
      subscribers: subscribers.rows.length,
    },
    popular: Array.from(popularMap.values())
      .sort((a, b) => b.total - a.total || a.title.localeCompare(b.title))
      .slice(0, 8),
    audience: {
      language: tally(profileRows, "preferred_language").filter((item) => item.key !== "Not given"),
      title: tally(profileRows, "title").filter((item) => item.key !== "Not given").slice(0, 6),
      parishes: topNamed(profileRows, "parish_name"),
      states: topNamed(profileRows, "state_region"),
    },
    recentSignups,
    traffic: {
      available: events.available,
      d7: events.available ? summarizeTraffic(events.rows, downloadRows, daysAgo(7)) : { ...emptyTraffic(), downloads: downloadRows.filter((row) => inWindow(row, daysAgo(7))).length },
      d30: events.available ? summarizeTraffic(events.rows, downloadRows, daysAgo(30)) : { ...emptyTraffic(), downloads: downloadRows.filter((row) => inWindow(row, daysAgo(30))).length },
      all: events.available ? summarizeTraffic(events.rows, downloadRows, null) : { ...emptyTraffic(), downloads: downloadRows.length },
    },
    funnel: {
      available: events.available,
      d7: events.available ? summarizeFunnel(events.rows, daysAgo(7)) : emptyFunnel(),
      d30: events.available ? summarizeFunnel(events.rows, daysAgo(30)) : emptyFunnel(),
      all: events.available ? summarizeFunnel(events.rows, null) : emptyFunnel(),
    },
    availability: {
      profiles: profiles.available,
      printable_downloads: downloads.available,
      resources: resources.available,
      worksheet_requests: requests.available,
      parish_prep_subscribers: subscribers.available,
      site_events: events.available,
    },
  };
}

export async function loadAdminMembers(service: SupabaseClient): Promise<{
  members: AdminMember[];
  available: boolean;
}> {
  const [profiles, downloads] = await Promise.all([
    fetchAllRows(service, "profiles"),
    fetchAllRows(service, "printable_downloads", "user_id"),
  ]);

  let rows = profiles.rows;
  if (!profiles.available || rows.length === 0) {
    const authUsers = await listAuthUsers(service);
    if (authUsers.length && rows.length === 0) {
      rows = authUsers.map((user) => ({
        id: user.id,
        email: user.email,
        created_at: user.created_at,
        preferred_language: "en",
        account_role: "member",
        onboarding_completed: false,
      }));
    }
  }

  const counts = downloadCounts(downloads.rows);
  const members = rows
    .map((row) => memberFromRow(row, counts.get(asText(row.id)) || 0))
    .filter((member) => member.id)
    .sort((a, b) => (parseTime(b.created_at) || 0) - (parseTime(a.created_at) || 0));

  return { members, available: profiles.available || members.length > 0 };
}

export async function loadAdminMemberDetail(
  service: SupabaseClient,
  id: string,
): Promise<{ member: AdminMember | null; downloads: AdminMemberDownload[] }> {
  const { data, error } = await service.from("profiles").select("*").eq("id", id).maybeSingle();
  let row = !error && data ? ((data as unknown) as AdminRow) : null;

  if (!row) {
    try {
      const authUser = await service.auth.admin.getUserById(id);
      if (authUser.data.user) {
        row = {
          id: authUser.data.user.id,
          email: authUser.data.user.email || "",
          created_at: authUser.data.user.created_at || null,
        };
      }
    } catch {
      row = null;
    }
  }

  if (!row) return { member: null, downloads: [] };

  const downloadResult = await service
    .from("printable_downloads")
    .select("*")
    .eq("user_id", id)
    .order("created_at", { ascending: false })
    .limit(25);

  const countResult = await service
    .from("printable_downloads")
    .select("id", { count: "exact", head: true })
    .eq("user_id", id);

  const downloadRows = downloadResult.error ? [] : (((downloadResult.data || []) as unknown) as AdminRow[]);
  const downloadTotal = typeof countResult.count === "number" ? countResult.count : downloadRows.length;
  const member = memberFromRow(row, downloadTotal);
  const downloads = downloadRows.map((item) => ({
    id: asText(item.id) || `${asText(item.resource_slug)}-${asText(item.created_at)}`,
    slug: asText(item.resource_slug),
    title: asText(item.resource_title) || asText(item.resource_slug),
    action: asText(item.action_type) || "download",
    language: asText(item.language),
    created_at: asIso(item.created_at),
  }));

  return { member, downloads };
}

export async function loadAdminInbox(service: SupabaseClient): Promise<{
  requests: AdminWorksheetRequest[];
  subscribers: AdminSubscriber[];
  feedback: AdminFeedback[];
  availability: Record<string, boolean>;
}> {
  const [requests, subscribers, feedback] = await Promise.all([
    fetchAllRows(service, "worksheet_requests"),
    fetchAllRows(service, "parish_prep_subscribers"),
    fetchAllRows(service, "feedback_messages"),
  ]);

  const byNewest = (a: AdminRow, b: AdminRow) => (parseTime(b.created_at) || 0) - (parseTime(a.created_at) || 0);

  return {
    requests: [...requests.rows].sort(byNewest).map((row) => ({
      id: asText(row.id),
      topic: asText(row.topic),
      grade_level: asText(row.grade_level),
      email: asText(row.email),
      created_at: asIso(row.created_at),
    })),
    subscribers: [...subscribers.rows].sort(byNewest).map((row) => ({
      id: asText(row.id),
      email: asText(row.email),
      role: asText(row.role),
      language: asText(row.language),
      created_at: asIso(row.created_at),
    })),
    feedback: [...feedback.rows].sort(byNewest).map((row) => ({
      id: asText(row.id),
      user_id: asText(row.user_id),
      email: asText(row.email),
      full_name: asText(row.full_name),
      parish_name: asText(row.parish_name),
      city: asText(row.city),
      category: asText(row.category) || "general",
      subject: asText(row.subject),
      message: asText(row.message),
      status: asText(row.status) || "new",
      created_at: asIso(row.created_at),
    })),
    availability: {
      worksheet_requests: requests.available,
      parish_prep_subscribers: subscribers.available,
      feedback_messages: feedback.available,
    },
  };
}

export async function updateFeedbackStatus(
  service: SupabaseClient,
  id: string,
  status: string,
): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  const { data, error } = await service
    .from("feedback_messages")
    .update({ status })
    .eq("id", id)
    .select("id")
    .maybeSingle();

  if (error) {
    if (isMissingRelation(error) || isMissingColumn(error)) {
      return { ok: false, error: "unavailable", status: 503 };
    }
    return { ok: false, error: "unavailable", status: 503 };
  }
  if (!data) return { ok: false, error: "not_found", status: 404 };
  return { ok: true };
}

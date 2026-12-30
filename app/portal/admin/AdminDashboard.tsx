"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import PortalNav from "../../../components/PortalNav";
import {
  PORTAL_FEEDBACK_CATEGORY_LABELS,
  PORTAL_FEEDBACK_STATUS_LABELS,
  PORTAL_GRADE_LABELS,
  PORTAL_HOW_HEARD_LABELS,
  PORTAL_TITLE_LABELS,
  isPortalFeedbackCategory,
  isPortalFeedbackStatus,
  isPortalGradeGroup,
  isPortalHowHeard,
  isPortalTitle,
} from "../../../lib/portal";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { useSiteLang } from "../../../lib/useSiteLang";
import type {
  AdminFeedback,
  AdminMember,
  AdminMemberDownload,
  AdminOverview,
  AdminSubscriber,
  AdminWorksheetRequest,
  CountBucket,
} from "../../../lib/adminData";
import AdminLibrary from "./AdminLibrary";
import styles from "./dashboard.module.css";

type TabId = "overview" | "users" | "inbox" | "worksheets";
type UserSort = "newest" | "downloads" | "name";
type LangFilter = "all" | "en" | "es";

const COPY = {
  en: {
    kicker: "Admin",
    title: "Admin dashboard",
    lead: "Members, downloads, requests, and the worksheet library.",
    overview: "Overview",
    users: "Users",
    inbox: "Requests & Feedback",
    worksheets: "Worksheets",
    totalUsers: "Total Users",
    prints: "Total Downloads",
    published: "Published Worksheets",
    requests: "Subscribers & Requests",
    requestShort: "requests",
    subscriberShort: "subscribers",
    last7: "this week",
    downloads: "Downloads",
    pageViews: "Page Views",
    keyClicks: "Key Clicks",
    period7: "7 days",
    period30: "30 days",
    periodAll: "All time",
    lookedAt: "What people looked at & clicked",
    topPages: "Top pages viewed",
    topClicks: "Top clicks",
    topSources: "Top traffic sources",
    trackingNote: "Visit counts will appear after the site_events table is created in Supabase.",
    funnelTitle: "Download sign-up steps",
    funnelNote: "Anonymous counts only. No names or emails.",
    previewViews: "Preview views",
    downloadClicks: "Download clicks",
    authPrompts: "Sign-up panels",
    authMethods: "Sign-in methods chosen",
    funnelSignups: "Accounts finished",
    pdfDownloads: "PDFs saved",
    joining: "Who's joining",
    popular: "Top downloaded worksheets",
    audience: "Who's using the site",
    language: "English vs Spanish",
    languageCol: "Language",
    role: "Roles",
    roleCol: "Role",
    parishes: "Top parishes",
    states: "Top states",
    recentSignups: "Latest signups",
    search: "Search name, email, parish, city, or state",
    allLang: "All languages",
    allRoles: "All roles",
    newest: "Newest signup",
    mostDownloads: "Most downloads",
    byName: "Name",
    exportSubs: "Export subscribers",
    name: "Name",
    email: "Email",
    parish: "Parish & location",
    grades: "Grade levels",
    heard: "How they heard",
    signedUp: "Joined",
    downloadCount: "Downloads",
    loading: "Loading the dashboard…",
    failed: "The dashboard could not be loaded just now.",
    emptyUsers: "No members match these filters.",
    emptyUsersSetup: "No users loaded yet. Run the admin setup SQL in Supabase so your admin account can read the member list.",
    empty: "Nothing recorded yet.",
    worksheetRequests: "Worksheet requests",
    subscribers: "Thursday Parish Sheet subscribers",
    feedback: "Feedback messages",
    topic: "Topic",
    grade: "Grade",
    date: "Date",
    sender: "Sender",
    category: "Category",
    subject: "Subject",
    message: "Message",
    status: "Status",
    markReviewed: "Mark reviewed",
    markResolved: "Mark resolved",
    details: "Member details",
    recentMemberDownloads: "Recent downloads",
    close: "Close",
    footer: "Private admin console · CatholicProjects.org",
    untitled: "Untitled member",
    notGiven: "Not given",
  },
  es: {
    kicker: "Administración",
    title: "Panel de administración",
    lead: "Miembros, descargas, solicitudes y la biblioteca de hojas.",
    overview: "Resumen",
    users: "Usuarios",
    inbox: "Solicitudes y comentarios",
    worksheets: "Hojas",
    totalUsers: "Usuarios totales",
    prints: "Descargas totales",
    published: "Hojas publicadas",
    requests: "Suscriptores y solicitudes",
    requestShort: "solicitudes",
    subscriberShort: "suscriptores",
    last7: "esta semana",
    downloads: "Descargas",
    pageViews: "Páginas vistas",
    keyClicks: "Clics clave",
    period7: "7 días",
    period30: "30 días",
    periodAll: "Todo el tiempo",
    lookedAt: "Qué miraron y pulsaron",
    topPages: "Páginas más vistas",
    topClicks: "Clics principales",
    topSources: "Fuentes de tráfico",
    trackingNote: "Los conteos de visitas aparecerán cuando se cree la tabla site_events en Supabase.",
    funnelTitle: "Pasos para descargar",
    funnelNote: "Solo conteos anónimos. Sin nombres ni correos.",
    previewViews: "Vistas previas",
    downloadClicks: "Clics de descarga",
    authPrompts: "Paneles de cuenta",
    authMethods: "Métodos de acceso elegidos",
    funnelSignups: "Cuentas terminadas",
    pdfDownloads: "PDF guardados",
    joining: "Quién se está uniendo",
    popular: "Hojas más descargadas",
    audience: "Quién usa el sitio",
    language: "Inglés y español",
    languageCol: "Idioma",
    role: "Roles",
    roleCol: "Rol",
    parishes: "Parroquias principales",
    states: "Estados principales",
    recentSignups: "Últimas altas",
    search: "Buscar nombre, correo, parroquia, ciudad o estado",
    allLang: "Todos los idiomas",
    allRoles: "Todos los roles",
    newest: "Alta más reciente",
    mostDownloads: "Más descargas",
    byName: "Nombre",
    exportSubs: "Exportar suscriptores",
    name: "Nombre",
    email: "Correo",
    parish: "Parroquia y lugar",
    grades: "Niveles de grado",
    heard: "Cómo nos conocieron",
    signedUp: "Alta",
    downloadCount: "Descargas",
    loading: "Cargando el panel…",
    failed: "No se pudo cargar el panel en este momento.",
    emptyUsers: "Ningún miembro coincide con estos filtros.",
    emptyUsersSetup: "Todavía no se cargaron usuarios. Ejecuta el SQL de configuración en Supabase para que tu cuenta de administrador pueda leer la lista de miembros.",
    empty: "Todavía no hay registros.",
    worksheetRequests: "Solicitudes de hojas",
    subscribers: "Suscriptores de la hoja parroquial del jueves",
    feedback: "Mensajes",
    topic: "Tema",
    grade: "Grado",
    date: "Fecha",
    sender: "Remitente",
    category: "Categoría",
    subject: "Asunto",
    message: "Mensaje",
    status: "Estado",
    markReviewed: "Marcar revisado",
    markResolved: "Marcar resuelto",
    details: "Datos del miembro",
    recentMemberDownloads: "Descargas recientes",
    close: "Cerrar",
    footer: "Consola privada · CatholicProjects.org",
    untitled: "Miembro sin nombre",
    notGiven: "Sin dato",
  },
} as const;

const EMPTY_TRAFFIC = {
  pageViews: 0,
  clicks: 0,
  downloads: 0,
  pages: [],
  clickLabels: [],
  sources: [],
};

const EMPTY_OVERVIEW: AdminOverview = {
  users: { total: 0, last7: 0 },
  downloads: { total: 0 },
  worksheets: { published: 0 },
  inbox: { worksheetRequests: 0, subscribers: 0 },
  popular: [],
  audience: { language: [], title: [], parishes: [], states: [] },
  recentSignups: [],
  traffic: { available: false, d7: EMPTY_TRAFFIC, d30: EMPTY_TRAFFIC, all: EMPTY_TRAFFIC },
  funnel: {
    available: false,
    d7: { previewViews: 0, downloadClicks: 0, authPrompts: 0, authMethods: 0, signups: 0, pdfDownloads: 0 },
    d30: { previewViews: 0, downloadClicks: 0, authPrompts: 0, authMethods: 0, signups: 0, pdfDownloads: 0 },
    all: { previewViews: 0, downloadClicks: 0, authPrompts: 0, authMethods: 0, signups: 0, pdfDownloads: 0 },
  },
  availability: {},
};

async function adminFetch(path: string, init?: RequestInit) {
  const supabase = getSupabaseBrowser();
  const session = supabase ? (await supabase.auth.getSession()).data.session : null;
  return fetch(path, {
    ...init,
    headers: {
      ...(init?.headers || {}),
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
  });
}

function formatDate(value: string | null, lang: "en" | "es") {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(lang === "es" ? "es" : "en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function csvEscape(value: unknown) {
  const text = String(value ?? "");
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function downloadCsv(filename: string, rows: Array<Array<unknown>>) {
  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function titleLabel(value: string, lang: "en" | "es", fallback: string) {
  return isPortalTitle(value) ? PORTAL_TITLE_LABELS[value][lang] : value || fallback;
}

function gradeLabel(value: string, lang: "en" | "es", fallback: string) {
  return isPortalGradeGroup(value) ? PORTAL_GRADE_LABELS[value][lang] : value || fallback;
}

function heardLabel(value: string, lang: "en" | "es", fallback: string) {
  return isPortalHowHeard(value) ? PORTAL_HOW_HEARD_LABELS[value][lang] : value || fallback;
}

function languageLabel(value: string, lang: "en" | "es") {
  if (value === "es") return lang === "es" ? "Español" : "Spanish";
  if (value === "en") return lang === "es" ? "Inglés" : "English";
  if (value === "both") return lang === "es" ? "Ambos" : "Both";
  return value;
}

function placeLine(member: Pick<AdminMember, "parish_name" | "city" | "state_region" | "country">) {
  return [member.parish_name, member.city, member.state_region, member.country].filter(Boolean).join(" · ");
}

function labeledBuckets(
  buckets: CountBucket[],
  lang: "en" | "es",
  kind: "language" | "title" | "heard" | "grade" | "plain",
  empty: string,
) {
  return buckets.map((bucket) => {
    let label = bucket.label;
    if (bucket.key === "Not given") label = empty;
    else if (kind === "language") label = languageLabel(bucket.key, lang);
    else if (kind === "title") label = titleLabel(bucket.key, lang, bucket.label);
    else if (kind === "heard") label = heardLabel(bucket.key, lang, bucket.label);
    else if (kind === "grade") label = gradeLabel(bucket.key, lang, bucket.label);
    return { ...bucket, label };
  });
}

function Breakdown({ items, empty }: { items: CountBucket[]; empty: string }) {
  const max = Math.max(...items.map((item) => item.count), 1);
  if (!items.length) return <p className={styles.empty}>{empty}</p>;
  return (
    <div className={styles.bars}>
      {items.slice(0, 8).map((item) => (
        <div key={item.key} className={styles.barRow}>
          <div className={styles.barMeta}>
            <span>{item.label}</span>
            <span>{item.count}</span>
          </div>
          <div className={styles.track}>
            <div className={styles.fill} style={{ width: `${Math.max(6, (item.count / max) * 100)}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AdminDashboard() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [tab, setTab] = useState<TabId>("overview");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [members, setMembers] = useState<AdminMember[]>([]);
  const [requests, setRequests] = useState<AdminWorksheetRequest[]>([]);
  const [subscribers, setSubscribers] = useState<AdminSubscriber[]>([]);
  const [feedback, setFeedback] = useState<AdminFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [langFilter, setLangFilter] = useState<LangFilter>("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [sort, setSort] = useState<UserSort>("newest");
  const [period, setPeriod] = useState<"d7" | "d30" | "all">("d30");
  const [openId, setOpenId] = useState("");
  const [detail, setDetail] = useState<{ member: AdminMember; downloads: AdminMemberDownload[] } | null>(null);
  const [detailBusy, setDetailBusy] = useState(false);

  const loadOverview = useCallback(async () => {
    const response = await adminFetch("/api/portal/admin/overview");
    if (!response.ok) throw new Error("overview");
    const payload = await response.json();
    setOverview(payload.overview as AdminOverview);
  }, []);

  const loadUsers = useCallback(async () => {
    const response = await adminFetch("/api/portal/admin/users");
    if (!response.ok) throw new Error("users");
    const payload = await response.json();
    setMembers((payload.members || []) as AdminMember[]);
  }, []);

  const loadInbox = useCallback(async () => {
    const response = await adminFetch("/api/portal/admin/inbox");
    if (!response.ok) throw new Error("inbox");
    const payload = await response.json();
    setRequests((payload.requests || []) as AdminWorksheetRequest[]);
    setSubscribers((payload.subscribers || []) as AdminSubscriber[]);
    setFeedback((payload.feedback || []) as AdminFeedback[]);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        if (tab === "overview") await loadOverview();
        if (tab === "users") await loadUsers();
        if (tab === "inbox") await loadInbox();
      } catch {
        if (!cancelled) {
          setError(t.failed);
          if (tab === "overview") setOverview(EMPTY_OVERVIEW);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (tab !== "worksheets") void load();
    else setLoading(false);
    return () => {
      cancelled = true;
    };
  }, [loadInbox, loadOverview, loadUsers, t.failed, tab]);

  const roles = useMemo(() => {
    return Array.from(new Set(members.map((member) => member.title).filter(Boolean))).sort();
  }, [members]);

  const filteredMembers = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const next = members.filter((member) => {
      if (langFilter !== "all" && member.preferred_language !== langFilter) return false;
      if (roleFilter !== "all" && member.title !== roleFilter) return false;
      if (!needle) return true;
      const haystack = [
        member.full_name,
        member.email,
        member.parish_name,
        member.city,
        member.state_region,
        member.country,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
    next.sort((a, b) => {
      if (sort === "downloads") return b.downloads - a.downloads || a.full_name.localeCompare(b.full_name);
      if (sort === "name") return (a.full_name || a.email).localeCompare(b.full_name || b.email);
      return (Date.parse(b.created_at || "") || 0) - (Date.parse(a.created_at || "") || 0);
    });
    return next;
  }, [langFilter, members, query, roleFilter, sort]);

  async function openMember(id: string) {
    setOpenId(id);
    setDetailBusy(true);
    try {
      const response = await adminFetch(`/api/portal/admin/users/${id}`);
      if (!response.ok) throw new Error("detail");
      const payload = await response.json();
      setDetail({ member: payload.member as AdminMember, downloads: (payload.downloads || []) as AdminMemberDownload[] });
    } catch {
      setDetail(null);
    } finally {
      setDetailBusy(false);
    }
  }

  function exportSubscribers() {
    downloadCsv("catholicprojects-parish-subscribers.csv", [
      ["Email", "Role", "Language", "Date"],
      ...subscribers.map((row) => [row.email, row.role, row.language, row.created_at || ""]),
    ]);
  }

  async function setFeedbackStatus(id: string, status: "reviewed" | "resolved") {
    const response = await adminFetch("/api/portal/admin/feedback", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!response.ok) return;
    setFeedback((current) => current.map((item) => (item.id === id ? { ...item, status } : item)));
  }

  const traffic = overview?.traffic?.[period] || EMPTY_TRAFFIC;
  const funnel = overview?.funnel?.[period] || EMPTY_OVERVIEW.funnel.d30;

  return (
    <div className={styles.page}>
      <PortalNav />
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.kicker}>{t.kicker}</p>
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
        </section>

        <div className={styles.tabs} role="tablist">
          {(
            [
              ["overview", t.overview],
              ["users", t.users],
              ["inbox", t.inbox],
              ["worksheets", t.worksheets],
            ] as Array<[TabId, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={tab === id ? styles.tabOn : styles.tab}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        {error ? <p className={styles.error}>{error}</p> : null}
        {loading && tab !== "worksheets" ? <p className={styles.muted}>{t.loading}</p> : null}

        {tab === "overview" && overview ? (
          <>
            <div className={styles.period} role="group" aria-label={t.period30}>
              {([
                ["d7", t.period7],
                ["d30", t.period30],
                ["all", t.periodAll],
              ] as Array<["d7" | "d30" | "all", string]>).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={period === id ? styles.tabOn : styles.tab}
                  aria-pressed={period === id}
                  onClick={() => setPeriod(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            {!overview.traffic.available ? <p className={styles.noteLine}>{t.trackingNote}</p> : null}

            <section className={styles.metrics}>
              <article className={styles.metric}>
                <p>{t.pageViews}</p>
                <strong>{traffic.pageViews}</strong>
              </article>
              <article className={styles.metric}>
                <p>{t.keyClicks}</p>
                <strong>{traffic.clicks}</strong>
              </article>
              <article className={styles.metric}>
                <p>{t.totalUsers}</p>
                <strong>{overview.users.total}</strong>
                <span>+{overview.users.last7} {t.last7}</span>
              </article>
              <article className={styles.metric}>
                <p>{t.prints}</p>
                <strong>{traffic.downloads}</strong>
              </article>
            </section>

            <section className={styles.panel}>
              <div className={styles.sectionHead}>
                <h2>{t.funnelTitle}</h2>
              </div>
              <p className={styles.noteLine}>{t.funnelNote}</p>
              <div className={styles.metrics}>
                <article className={styles.metric}>
                  <p>{t.previewViews}</p>
                  <strong>{funnel.previewViews}</strong>
                </article>
                <article className={styles.metric}>
                  <p>{t.downloadClicks}</p>
                  <strong>{funnel.downloadClicks}</strong>
                </article>
                <article className={styles.metric}>
                  <p>{t.authPrompts}</p>
                  <strong>{funnel.authPrompts}</strong>
                </article>
                <article className={styles.metric}>
                  <p>{t.authMethods}</p>
                  <strong>{funnel.authMethods}</strong>
                </article>
                <article className={styles.metric}>
                  <p>{t.funnelSignups}</p>
                  <strong>{funnel.signups}</strong>
                </article>
                <article className={styles.metric}>
                  <p>{t.pdfDownloads}</p>
                  <strong>{funnel.pdfDownloads}</strong>
                </article>
              </div>
            </section>

            <section className={styles.panel}>
              <div className={styles.sectionHead}>
                <h2>{t.lookedAt}</h2>
              </div>
              <div className={styles.audience}>
                <div>
                  <h3>{t.topPages}</h3>
                  <Breakdown items={traffic.pages} empty={t.empty} />
                </div>
                <div>
                  <h3>{t.topClicks}</h3>
                  <Breakdown items={traffic.clickLabels} empty={t.empty} />
                </div>
                <div>
                  <h3>{t.topSources}</h3>
                  <Breakdown items={traffic.sources} empty={t.empty} />
                </div>
              </div>
            </section>

            <div className={styles.split}>
              <section className={styles.panel}>
                <div className={styles.sectionHead}>
                  <h2>{t.popular}</h2>
                </div>
                {overview.popular.length ? (
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>{t.topic}</th>
                          <th>Total</th>
                          <th>EN</th>
                          <th>ES</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.popular.map((row) => (
                          <tr key={row.slug}>
                            <td>{row.title}</td>
                            <td>{row.total}</td>
                            <td>{row.en}</td>
                            <td>{row.es}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className={styles.empty}>{t.empty}</p>
                )}
                {overview.popular.length ? (
                  <div className={styles.cards}>
                    {overview.popular.map((row) => (
                      <article key={row.slug} className={styles.card}>
                        <strong>{row.title}</strong>
                        <span>{row.total} · EN {row.en} · ES {row.es}</span>
                      </article>
                    ))}
                  </div>
                ) : null}
              </section>

              <section className={styles.panel}>
                <div className={styles.sectionHead}>
                  <h2>{t.recentSignups}</h2>
                </div>
                {overview.recentSignups.length ? (
                  <div className={styles.stack}>
                    {overview.recentSignups.map((row) => (
                      <p key={row.id} className={styles.muted}>
                        <strong>{row.name || t.untitled}</strong>
                        <br />
                        {row.email || "—"}
                        <br />
                        {titleLabel(row.title, lang, t.notGiven)} · {row.place || t.notGiven} · {formatDate(row.created_at, lang)}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className={styles.empty}>{t.empty}</p>
                )}
              </section>
            </div>

            <section className={styles.panel}>
              <div className={styles.sectionHead}>
                <h2>{t.joining}</h2>
              </div>
              <div className={styles.audience}>
                <div>
                  <h3>{t.language}</h3>
                  <Breakdown items={labeledBuckets(overview.audience.language, lang, "language", t.notGiven)} empty={t.empty} />
                </div>
                <div>
                  <h3>{t.role}</h3>
                  <Breakdown items={labeledBuckets(overview.audience.title, lang, "title", t.notGiven)} empty={t.empty} />
                </div>
                <div>
                  <h3>{t.parishes}</h3>
                  <Breakdown items={overview.audience.parishes} empty={t.empty} />
                </div>
                <div>
                  <h3>{t.states}</h3>
                  <Breakdown items={overview.audience.states} empty={t.empty} />
                </div>
              </div>
            </section>
          </>
        ) : null}

        {tab === "users" && !loading ? (
          <section className={styles.panel}>
            <div className={styles.toolbar}>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
              <select value={langFilter} onChange={(event) => setLangFilter(event.target.value as LangFilter)}>
                <option value="all">{t.allLang}</option>
                <option value="en">EN</option>
                <option value="es">ES</option>
              </select>
              <select value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}>
                <option value="all">{t.allRoles}</option>
                {roles.map((role) => (
                  <option key={role} value={role}>{titleLabel(role, lang, role)}</option>
                ))}
              </select>
              <select value={sort} onChange={(event) => setSort(event.target.value as UserSort)}>
                <option value="newest">{t.newest}</option>
                <option value="downloads">{t.mostDownloads}</option>
                <option value="name">{t.byName}</option>
              </select>
            </div>

            {!filteredMembers.length ? (
              <p className={styles.empty}>
                {members.length === 0 ? t.emptyUsersSetup : t.emptyUsers}
              </p>
            ) : null}

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>{t.name}</th>
                    <th>{t.email}</th>
                    <th>{t.roleCol}</th>
                    <th>{t.parish}</th>
                    <th>{t.languageCol}</th>
                    <th>{t.signedUp}</th>
                    <th>{t.downloadCount}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member) => (
                    <tr key={member.id}>
                      <td>
                        <button type="button" className={styles.linkish} onClick={() => void openMember(member.id)}>
                          {member.full_name || t.untitled}
                        </button>
                      </td>
                      <td>{member.email || "—"}</td>
                      <td>{titleLabel(member.title, lang, "—")}</td>
                      <td>{placeLine(member) || "—"}</td>
                      <td>{languageLabel(member.preferred_language, lang)}</td>
                      <td>{formatDate(member.created_at, lang)}</td>
                      <td>{member.downloads}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.cards}>
              {filteredMembers.map((member) => (
                <button key={member.id} type="button" className={styles.card} onClick={() => void openMember(member.id)}>
                  <strong>{member.full_name || t.untitled}</strong>
                  <span>{member.email || "—"}</span>
                  <span>{titleLabel(member.title, lang, "—")} · {languageLabel(member.preferred_language, lang)}</span>
                  <span>{placeLine(member) || "—"}</span>
                  <span>{formatDate(member.created_at, lang)} · {member.downloads} {t.downloadCount.toLowerCase()}</span>
                </button>
              ))}
            </div>

            {openId ? (
              <div className={styles.detail}>
                <div className={styles.sectionHead}>
                  <h2>{t.details}</h2>
                  <button type="button" className={styles.ghost} onClick={() => { setOpenId(""); setDetail(null); }}>{t.close}</button>
                </div>
                {detailBusy ? <p className={styles.muted}>{t.loading}</p> : null}
                {detail ? (
                  <>
                    <dl className={styles.detailGrid}>
                      {[
                        [t.name, detail.member.full_name],
                        [t.email, detail.member.email],
                        [t.roleCol, titleLabel(detail.member.title, lang, t.notGiven)],
                        [t.parish, placeLine(detail.member) || t.notGiven],
                        [t.grades, gradeLabel(detail.member.grade_level, lang, t.notGiven)],
                        [t.languageCol, languageLabel(detail.member.preferred_language, lang)],
                        [t.heard, heardLabel(detail.member.how_heard, lang, t.notGiven)],
                        ["Account", detail.member.account_role],
                        [t.signedUp, formatDate(detail.member.created_at, lang)],
                        [t.downloadCount, String(detail.member.downloads)],
                        ["Faith", detail.member.faith_background || t.notGiven],
                        ["Interest", detail.member.primary_interest || t.notGiven],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{value || "—"}</dd>
                        </div>
                      ))}
                    </dl>
                    <h3>{t.recentMemberDownloads}</h3>
                    {detail.downloads.length ? (
                      <div className={styles.stack}>
                        {detail.downloads.map((row) => (
                          <p key={row.id} className={styles.muted}>
                            {row.title || row.slug} · {row.action} · {row.language || "—"} · {formatDate(row.created_at, lang)}
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className={styles.empty}>{t.empty}</p>
                    )}
                  </>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {tab === "inbox" && !loading ? (
          <>
            <section className={styles.panel}>
              <div className={styles.sectionHead}>
                <h2>{t.worksheetRequests}</h2>
              </div>
              {requests.length ? (
                <>
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>{t.topic}</th>
                          <th>{t.grade}</th>
                          <th>{t.email}</th>
                          <th>{t.date}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {requests.map((row) => (
                          <tr key={row.id}>
                            <td>{row.topic}</td>
                            <td>{row.grade_level}</td>
                            <td>{row.email || "—"}</td>
                            <td>{formatDate(row.created_at, lang)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className={styles.cards}>
                    {requests.map((row) => (
                      <article key={row.id} className={styles.card}>
                        <strong>{row.topic}</strong>
                        <span>{row.grade_level}</span>
                        <span>{row.email || "—"} · {formatDate(row.created_at, lang)}</span>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <p className={styles.empty}>{t.empty}</p>
              )}
            </section>

            <section className={styles.panel}>
              <div className={styles.sectionHead}>
                <h2>{t.subscribers}</h2>
                <button type="button" className={styles.secondary} onClick={exportSubscribers}>{t.exportSubs}</button>
              </div>
              {subscribers.length ? (
                <>
                  <div className={styles.tableWrap}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          <th>{t.email}</th>
                          <th>{t.roleCol}</th>
                          <th>{t.languageCol}</th>
                          <th>{t.date}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {subscribers.map((row) => (
                          <tr key={row.id}>
                            <td>{row.email}</td>
                            <td>{row.role || "—"}</td>
                            <td>{languageLabel(row.language, lang)}</td>
                            <td>{formatDate(row.created_at, lang)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className={styles.cards}>
                    {subscribers.map((row) => (
                      <article key={row.id} className={styles.card}>
                        <strong>{row.email}</strong>
                        <span>{row.role || "—"} · {languageLabel(row.language, lang)}</span>
                        <span>{formatDate(row.created_at, lang)}</span>
                      </article>
                    ))}
                  </div>
                </>
              ) : (
                <p className={styles.empty}>{t.empty}</p>
              )}
            </section>

            <section className={styles.panel}>
              <div className={styles.sectionHead}>
                <h2>{t.feedback}</h2>
              </div>
              {feedback.length ? (
                <div className={styles.stack}>
                  {feedback.map((row) => (
                    <article key={row.id} className={styles.note}>
                      <header>
                        <h3>{row.subject || t.subject}</h3>
                        <span className={styles.pill}>
                          {isPortalFeedbackStatus(row.status) ? PORTAL_FEEDBACK_STATUS_LABELS[row.status][lang] : row.status}
                        </span>
                      </header>
                      <p className={styles.muted}>
                        {row.full_name || t.untitled} · {row.email || "—"} · {[row.parish_name, row.city].filter(Boolean).join(" · ") || "—"}
                      </p>
                      <p className={styles.muted}>
                        {isPortalFeedbackCategory(row.category) ? PORTAL_FEEDBACK_CATEGORY_LABELS[row.category][lang] : row.category}
                        {" · "}
                        {formatDate(row.created_at, lang)}
                      </p>
                      <p>{row.message}</p>
                      <div className={styles.actions}>
                        <button type="button" className={styles.secondary} onClick={() => void setFeedbackStatus(row.id, "reviewed")}>
                          {t.markReviewed}
                        </button>
                        <button type="button" className={styles.primary} onClick={() => void setFeedbackStatus(row.id, "resolved")}>
                          {t.markResolved}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className={styles.empty}>{t.empty}</p>
              )}
            </section>
          </>
        ) : null}

        {tab === "worksheets" ? <AdminLibrary embedded /> : null}
      </main>
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}

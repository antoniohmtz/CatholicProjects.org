"use client";

import { FormEvent, useEffect, useState } from "react";
import PortalNav from "../../../components/PortalNav";
import {
  PORTAL_FEEDBACK_CATEGORIES,
  PORTAL_FEEDBACK_CATEGORY_LABELS,
  PORTAL_FEEDBACK_STATUS_LABELS,
  isPortalFeedbackCategory,
  isPortalFeedbackStatus,
  type PortalFeedbackCategory,
  type PortalFeedbackStatus,
} from "../../../lib/portal";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { usePortalUser } from "../../../lib/usePortalUser";
import { useSiteLang } from "../../../lib/useSiteLang";
import BusyLabel from "../../../components/BusyLabel";
import styles from "../portal.module.css";

type FeedbackItem = {
  id: string;
  category: PortalFeedbackCategory;
  subject: string;
  message: string;
  status: PortalFeedbackStatus;
  created_at: string;
};

const COPY = {
  en: {
    kicker: "Founding members",
    title: "Contact / Feedback",
    lead: "Ask for a resource, share a suggestion, or tell us if something is unclear. Your note helps us prepare the free library with care.",
    category: "Category",
    subject: "Subject",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    loading: "Loading…",
    sent: "Thank you. Your note is with us, and we will read it with care.",
    history: "Your earlier notes",
    empty: "You have not sent a note yet.",
    unavailable:
      "Messages cannot be stored just yet. Please try again after the account tables are ready, or write again in a little while.",
    missing: "Your account is being connected. Please try again shortly.",
    invalid: "Please choose a category and write a subject and a message.",
    generic: "Something went quiet on our side. Please try again.",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale · A.M.D.G.",
  },
  es: {
    kicker: "Miembros fundadores",
    title: "Contacto",
    lead: "Pide un recurso, comparte una sugerencia o dinos si algo no está claro. Tu nota nos ayuda a preparar la biblioteca gratuita con cuidado.",
    category: "Categoría",
    subject: "Asunto",
    message: "Mensaje",
    send: "Enviar mensaje",
    sending: "Enviando…",
    loading: "Cargando…",
    sent: "Gracias. Tu nota ya está con nosotros y la leeremos con cuidado.",
    history: "Tus notas anteriores",
    empty: "Aún no has enviado una nota.",
    unavailable:
      "Todavía no se pueden guardar los mensajes. Inténtalo cuando las tablas de la cuenta estén listas, o escribe de nuevo en un momento.",
    missing: "Tu cuenta se está conectando. Inténtalo de nuevo en un momento.",
    invalid: "Elige una categoría y escribe un asunto y un mensaje.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    footer: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa · A.M.D.G.",
  },
} as const;

function formatWhen(value: string, lang: "en" | "es") {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(lang === "es" ? "es" : "en", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function PortalFeedback() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const { ready } = usePortalUser();
  const [category, setCategory] = useState<PortalFeedbackCategory>("resource_request");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<FeedbackItem[]>([]);
  const [historyReady, setHistoryReady] = useState(false);

  async function authHeader() {
    const supabase = getSupabaseBrowser();
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    return token ? { Authorization: `Bearer ${token}` } : null;
  }

  async function loadHistory() {
    const headers = await authHeader();
    if (!headers) {
      setHistoryReady(true);
      return;
    }
    try {
      const response = await fetch("/api/portal/feedback", { headers });
      const payload = await response.json().catch(() => ({}));
      if (response.ok && Array.isArray(payload.messages)) {
        setHistory(
          payload.messages
            .map((row: Record<string, unknown>) => ({
              id: String(row.id || ""),
              category: isPortalFeedbackCategory(row.category) ? row.category : "general",
              subject: typeof row.subject === "string" ? row.subject : "",
              message: typeof row.message === "string" ? row.message : "",
              status: isPortalFeedbackStatus(row.status) ? row.status : "new",
              created_at: typeof row.created_at === "string" ? row.created_at : "",
            }))
            .filter((row: FeedbackItem) => row.id),
        );
      }
    } catch {
      // History is optional; the form can still be used.
    } finally {
      setHistoryReady(true);
    }
  }

  useEffect(() => {
    if (!ready) return;
    void loadHistory();
  }, [ready]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSent(false);

    if (!subject.trim() || !message.trim()) {
      setError(t.invalid);
      return;
    }

    const headers = await authHeader();
    if (!headers) {
      setError(t.missing);
      return;
    }

    setBusy(true);
    try {
      const response = await fetch("/api/portal/feedback", {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({
          category,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (response.status === 503 || payload.error === "unavailable") {
        setError(t.unavailable);
        return;
      }
      if (!response.ok || !payload.ok) {
        setError(payload.error === "invalid_input" ? t.invalid : t.generic);
        return;
      }
      setSubject("");
      setMessage("");
      setSent(true);
      await loadHistory();
    } catch {
      setError(t.generic);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.page}>
      <PortalNav />
      <main className={styles.main}>
        <section className={styles.profileHead}>
          <p className={styles.kicker}>{t.kicker}</p>
          <h1>{t.title}</h1>
          <p className={styles.profileLead}>{t.lead}</p>
        </section>

        <section className={styles.formCard}>
          <form className={styles.form} onSubmit={onSubmit}>
            <label>
              {t.category}
              <select
                name="category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value as PortalFeedbackCategory);
                  setSent(false);
                }}
              >
                {PORTAL_FEEDBACK_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {PORTAL_FEEDBACK_CATEGORY_LABELS[item][lang]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t.subject}
              <input
                type="text"
                name="subject"
                value={subject}
                onChange={(event) => {
                  setSubject(event.target.value);
                  setSent(false);
                }}
              />
            </label>

            <label>
              {t.message}
              <textarea
                name="message"
                rows={7}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setSent(false);
                }}
              />
            </label>

            <button type="submit" className={styles.submit} disabled={busy || !ready} aria-busy={busy}>
              {busy ? <BusyLabel label={t.sending} /> : t.send}
            </button>
          </form>

          {sent ? (
            <p className={styles.notice} role="status">
              {t.sent}
            </p>
          ) : null}
          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}
        </section>

        {!historyReady ? (
          <p className={styles.historyEmpty} role="status">
            {t.loading}
          </p>
        ) : null}

        {historyReady && history.length > 0 ? (
          <section className={styles.history} aria-labelledby="feedback-history-title">
            <h2 id="feedback-history-title">{t.history}</h2>
            <ul className={styles.historyList}>
              {history.map((item) => (
                <li key={item.id} className={styles.historyItem}>
                  <div className={styles.historyMeta}>
                    <span>{PORTAL_FEEDBACK_CATEGORY_LABELS[item.category][lang]}</span>
                    <span>{PORTAL_FEEDBACK_STATUS_LABELS[item.status][lang]}</span>
                    <span>{formatWhen(item.created_at, lang)}</span>
                  </div>
                  <h3>{item.subject}</h3>
                  <p>{item.message}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {historyReady && history.length === 0 && !error ? (
          <p className={styles.historyEmpty}>{t.empty}</p>
        ) : null}
      </main>
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}

"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSiteLang } from "../lib/useSiteLang";
import styles from "./parishTools.module.css";

const COPY = {
  en: {
    kicker: "Parish request",
    title: "Request a worksheet for your parish",
    body: "Catechist, DRE, or parishioner: teaching or praying with a saint, feast day, or sacrament we don't have yet? Tell us—we make requested sheets free for every parish.",
    topic: "Saint, feast day, or sacrament needed",
    grade: "Grade level",
    gradeNone: "Choose a grade band",
    k2: "K–2 (Early Elementary)",
    g35: "3–5 (Upper Elementary)",
    g68: "6–8 (Middle School)",
    all: "All grades",
    email: "Email (optional, so we can tell you when it is posted)",
    submit: "Send the parish request",
    sending: "Sending…",
    note: "No account needed. A topic and grade are enough.",
    invalid: "Please name the saint, feast day, or sacrament, and choose a grade level.",
    confirm:
      "Thank you. We received the request for your parish. Requested sheets are made free for every parish.",
    confirmPending:
      "Thank you. We received the request for your parish. It will be kept as soon as the parish list is connected. Requested sheets stay free for every parish.",
  },
  es: {
    kicker: "Pedido parroquial",
    title: "Pide una hoja para tu parroquia",
    body: "Catequista, director de educación religiosa o feligrés: ¿enseñas o rezas en familia con un santo, una fiesta litúrgica o un sacramento que aún no tenemos? Dínoslo: preparamos las hojas pedidas, gratis, para cada parroquia.",
    topic: "Santo, fiesta litúrgica o sacramento que necesitas",
    grade: "Grado",
    gradeNone: "Elige un grupo de grados",
    k2: "K–2 (Primaria inicial)",
    g35: "3–5 (Primaria superior)",
    g68: "6–8 (Secundaria)",
    all: "Todos los grados",
    email: "Correo (opcional, para avisarte cuando esté publicada)",
    submit: "Enviar el pedido parroquial",
    sending: "Enviando…",
    note: "Sin cuenta. Bastan el tema y el grado.",
    invalid: "Nombra el santo, la fiesta litúrgica o el sacramento, y elige un grado.",
    confirm:
      "Gracias. Recibimos el pedido para tu parroquia. Las hojas pedidas se preparan gratis para cada parroquia.",
    confirmPending:
      "Gracias. Recibimos el pedido para tu parroquia. Quedará guardado en cuanto la lista parroquial esté conectada. Las hojas pedidas siguen siendo gratis para cada parroquia.",
  },
} as const;

export default function WorksheetRequestCard() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [topic, setTopic] = useState("");
  const [gradeLevel, setGradeLevel] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "pending" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const detail = (event as CustomEvent<{ topic?: string; grade?: string }>).detail;
      if (detail?.topic) setTopic(detail.topic);
      if (detail?.grade) setGradeLevel(detail.grade);
    };
    window.addEventListener("cp-worksheet-prefill", onPrefill);
    return () => window.removeEventListener("cp-worksheet-prefill", onPrefill);
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/worksheet-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, gradeLevel, email: email || null }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setStatus("error");
        setError(t.invalid);
        return;
      }
      setStatus(data.stored ? "done" : "pending");
    } catch {
      setStatus("pending");
    }
  }

  const confirmed = status === "done" || status === "pending";

  return (
    <section className={styles.card} id="ask" aria-labelledby="worksheet-request-title">
      <p className={styles.kicker}>{t.kicker}</p>
      <h2 id="worksheet-request-title" className={styles.title}>{t.title}</h2>
      <p className={styles.copy}>{t.body}</p>
      {confirmed ? (
        <p className={styles.confirm} role="status">
          {status === "done" ? t.confirm : t.confirmPending}
        </p>
      ) : (
        <form className={styles.form} onSubmit={onSubmit}>
          <label>
            {t.topic}
            <input
              type="text"
              name="topic"
              required
              maxLength={160}
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            />
          </label>
          <label>
            {t.grade}
            <select
              name="gradeLevel"
              required
              value={gradeLevel}
              onChange={(event) => setGradeLevel(event.target.value)}
            >
              <option value="">{t.gradeNone}</option>
              <option value="k2">{t.k2}</option>
              <option value="g35">{t.g35}</option>
              <option value="g68">{t.g68}</option>
              <option value="all">{t.all}</option>
            </select>
          </label>
          <label>
            {t.email}
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <button className={styles.submit} type="submit" disabled={status === "sending"}>
            {status === "sending" ? t.sending : t.submit}
          </button>
          {error ? <p className={styles.error}>{error}</p> : <p className={styles.note}>{t.note}</p>}
        </form>
      )}
    </section>
  );
}

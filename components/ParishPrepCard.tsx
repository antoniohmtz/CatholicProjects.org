"use client";

import { FormEvent, useState } from "react";
import { useSiteLang } from "../lib/useSiteLang";
import styles from "./parishTools.module.css";

const COPY = {
  en: {
    kicker: "Thursday Parish Prep",
    title: "A free sheet for catechists and parish families",
    body: "Get next Sunday's free sheet and saint story every Thursday morning. Always free. No sign-up needed.",
    email: "Email",
    role: "I am a (optional)",
    roleNone: "Choose if you wish",
    catechist: "Parish catechist or director",
    parishioner: "Parishioner or family",
    teacher: "Catholic school teacher",
    language: "Language",
    english: "English",
    spanish: "Español",
    both: "Both / Ambos",
    submit: "Send me the Thursday sheet",
    sending: "Sending…",
    note: "No sign-up needed. Only the email you choose to share.",
    invalid: "Please enter a valid email address.",
    confirm:
      "Thank you. If Thursday Parish Prep is connected, the next bilingual sheet and saint story will arrive Thursday morning. Always free, no account required.",
    confirmPending:
      "Thank you. We received your request for Thursday Parish Prep. The weekly letter will begin as soon as the parish list is connected. Always free, no account required.",
  },
  es: {
    kicker: "Preparación parroquial del jueves",
    title: "Una hoja gratuita para catequistas y familias parroquiales",
    body: "Recibe cada jueves por la mañana la hoja gratuita del domingo y la historia del santo. Siempre gratis. Sin registro.",
    email: "Correo electrónico",
    role: "Soy (opcional)",
    roleNone: "Elige si lo deseas",
    catechist: "Catequista o director parroquial",
    parishioner: "Feligrés o familia",
    teacher: "Maestro de escuela católica",
    language: "Idioma",
    english: "English",
    spanish: "Español",
    both: "Both / Ambos",
    submit: "Enviarme la hoja del jueves",
    sending: "Enviando…",
    note: "Sin registro. Solo el correo que desees compartir.",
    invalid: "Escribe un correo electrónico válido.",
    confirm:
      "Gracias. Si la Preparación parroquial del jueves ya está conectada, la próxima hoja bilingüe y la historia del santo llegarán el jueves por la mañana. Siempre gratis, sin necesidad de cuenta.",
    confirmPending:
      "Gracias. Recibimos tu pedido de la Preparación parroquial del jueves. La carta semanal comenzará en cuanto la lista parroquial esté conectada. Siempre gratis, sin necesidad de cuenta.",
  },
} as const;

export default function ParishPrepCard({ variant = "card" }: { variant?: "card" | "band" }) {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [language, setLanguage] = useState("both");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "pending" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const response = await fetch("/api/parish-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role: role || null, language }),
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
  const form = confirmed ? (
    <p className={styles.confirm} role="status">
      {status === "done" ? t.confirm : t.confirmPending}
    </p>
  ) : (
    <form className={styles.form} onSubmit={onSubmit}>
      <label>
        {t.email}
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <div className={styles.row}>
        <label>
          {t.role}
          <select name="role" value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="">{t.roleNone}</option>
            <option value="catechist">{t.catechist}</option>
            <option value="parishioner">{t.parishioner}</option>
            <option value="teacher">{t.teacher}</option>
          </select>
        </label>
        <label>
          {t.language}
          <select name="language" value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="en">{t.english}</option>
            <option value="es">{t.spanish}</option>
            <option value="both">{t.both}</option>
          </select>
        </label>
      </div>
      <button className={styles.submit} type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.submit}
      </button>
      {error ? <p className={styles.error}>{error}</p> : <p className={styles.note}>{t.note}</p>}
    </form>
  );

  if (variant === "band") {
    return (
      <section className={styles.band} id="parish-prep" aria-labelledby="parish-prep-title">
        <div className={styles.bandInner}>
          <div>
            <p className={styles.kicker}>{t.kicker}</p>
            <h2 id="parish-prep-title" className={styles.title}>{t.title}</h2>
            <p className={styles.copy}>{t.body}</p>
          </div>
          {form}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.card} id="parish-prep" aria-labelledby="parish-prep-title">
      <p className={styles.kicker}>{t.kicker}</p>
      <h2 id="parish-prep-title" className={styles.title}>{t.title}</h2>
      <p className={styles.copy}>{t.body}</p>
      {form}
    </section>
  );
}

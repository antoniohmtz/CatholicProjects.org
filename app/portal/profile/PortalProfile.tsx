"use client";

import { FormEvent, useEffect, useState } from "react";
import PortalNav from "../../../components/PortalNav";
import {
  PORTAL_GRADE_GROUPS,
  PORTAL_GRADE_LABELS,
  PORTAL_LANGUAGE_LABELS,
  PORTAL_LOGIN,
  PORTAL_PREFERRED_LANGUAGES,
  PORTAL_PROFILE_ROLE_LABELS,
  PORTAL_PROFILE_ROLES,
  readPortalProfile,
  type PortalGradeGroup,
  type PortalPreferredLanguage,
  type PortalProfileRole,
} from "../../../lib/portal";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { notifyPortalProfileUpdated, usePortalUser } from "../../../lib/usePortalUser";
import { useSiteLang } from "../../../lib/useSiteLang";
import styles from "../portal.module.css";

const LANG_KEY = "cp-lang";

const COPY = {
  en: {
    kicker: "Member Account",
    title: "Edit your profile",
    lead: "A few quiet details help us prepare Wave 1 for the parish classroom, the school, and the home.",
    name: "Display Name",
    optional: "optional",
    role: "Role",
    roleNone: "Choose if you wish",
    parish: "Parish Name & City",
    grade: "Age / Grade Group Taught",
    gradeNone: "Choose if you wish",
    language: "Preferred Language",
    languageNone: "Choose if you wish",
    save: "Save profile",
    saving: "Saving…",
    saved: "Your profile is saved. Thank you.",
    missing: "Your account is being connected. Please try again shortly.",
    generic: "Something went quiet on our side. Please try again.",
    signOut: "Sign out",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale · A.M.D.G.",
  },
  es: {
    kicker: "Cuenta",
    title: "Edita tu perfil",
    lead: "Unos datos sencillos nos ayudan a preparar la Oleada 1 para el aula parroquial, la escuela y el hogar.",
    name: "Nombre para mostrar",
    optional: "opcional",
    role: "Función",
    roleNone: "Elige si lo deseas",
    parish: "Nombre de la parroquia y ciudad",
    grade: "Edad o grado que enseñas",
    gradeNone: "Elige si lo deseas",
    language: "Idioma preferido",
    languageNone: "Elige si lo deseas",
    save: "Guardar perfil",
    saving: "Guardando…",
    saved: "Tu perfil quedó guardado. Gracias.",
    missing: "Tu cuenta se está conectando. Inténtalo de nuevo en un momento.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    signOut: "Salir",
    footer: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa · A.M.D.G.",
  },
} as const;

export default function PortalProfile() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const { user, ready } = usePortalUser();
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<PortalProfileRole | "">("");
  const [parishName, setParishName] = useState("");
  const [gradeLevel, setGradeLevel] = useState<PortalGradeGroup | "">("");
  const [preferredLanguage, setPreferredLanguage] = useState<PortalPreferredLanguage | "">("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    const profile = readPortalProfile(user);
    setFullName(profile.full_name);
    setRole(profile.role);
    setParishName(profile.parish_name);
    setGradeLevel(profile.grade_level);
    setPreferredLanguage(profile.preferred_language);
  }, [user]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSaved(false);

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError(t.missing);
      return;
    }

    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({
      data: {
        full_name: fullName.trim(),
        role,
        parish_name: parishName.trim(),
        grade_level: gradeLevel,
        preferred_language: preferredLanguage,
      },
    });
    setBusy(false);

    if (updateError) {
      setError(updateError.message || t.generic);
      return;
    }

    if (preferredLanguage === "en" || preferredLanguage === "es") {
      window.localStorage.setItem(LANG_KEY, preferredLanguage);
      window.dispatchEvent(new CustomEvent("cp-lang", { detail: preferredLanguage }));
      document.documentElement.lang = preferredLanguage;
    }

    notifyPortalProfileUpdated();
    setSaved(true);
  }

  async function signOut() {
    const supabase = getSupabaseBrowser();
    if (supabase) await supabase.auth.signOut();
    window.location.assign(PORTAL_LOGIN);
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
              <span>
                {t.name} <span className={styles.optional}>({t.optional})</span>
              </span>
              <input
                type="text"
                name="full_name"
                autoComplete="name"
                value={fullName}
                onChange={(event) => {
                  setFullName(event.target.value);
                  setSaved(false);
                }}
              />
            </label>

            <label>
              {t.role}
              <select
                name="role"
                value={role}
                onChange={(event) => {
                  setRole(event.target.value as PortalProfileRole | "");
                  setSaved(false);
                }}
              >
                <option value="">{t.roleNone}</option>
                {PORTAL_PROFILE_ROLES.map((item) => (
                  <option key={item} value={item}>
                    {PORTAL_PROFILE_ROLE_LABELS[item][lang]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>
                {t.parish} <span className={styles.optional}>({t.optional})</span>
              </span>
              <input
                type="text"
                name="parish_name"
                value={parishName}
                onChange={(event) => {
                  setParishName(event.target.value);
                  setSaved(false);
                }}
              />
            </label>

            <label>
              <span>
                {t.grade} <span className={styles.optional}>({t.optional})</span>
              </span>
              <select
                name="grade_level"
                value={gradeLevel}
                onChange={(event) => {
                  setGradeLevel(event.target.value as PortalGradeGroup | "");
                  setSaved(false);
                }}
              >
                <option value="">{t.gradeNone}</option>
                {PORTAL_GRADE_GROUPS.map((item) => (
                  <option key={item} value={item}>
                    {PORTAL_GRADE_LABELS[item][lang]}
                  </option>
                ))}
              </select>
            </label>

            <label>
              {t.language}
              <select
                name="preferred_language"
                value={preferredLanguage}
                onChange={(event) => {
                  setPreferredLanguage(event.target.value as PortalPreferredLanguage | "");
                  setSaved(false);
                }}
              >
                <option value="">{t.languageNone}</option>
                {PORTAL_PREFERRED_LANGUAGES.map((item) => (
                  <option key={item} value={item}>
                    {PORTAL_LANGUAGE_LABELS[item][lang]}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className={styles.submit} disabled={busy || !ready}>
              {busy ? t.saving : t.save}
            </button>
          </form>

          {saved ? (
            <p className={styles.notice} role="status">
              {t.saved}
            </p>
          ) : null}
          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}

          <button type="button" className={styles.signOut} onClick={signOut}>
            {t.signOut}
          </button>
        </section>
      </main>
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}

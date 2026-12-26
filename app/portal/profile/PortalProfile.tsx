"use client";

import { FormEvent, useEffect, useState } from "react";
import PortalNav from "../../../components/PortalNav";
import { loadMemberProfile, saveMemberProfile } from "../../../lib/memberProfile";
import {
  PORTAL_GRADE_GROUPS,
  PORTAL_GRADE_LABELS,
  PORTAL_LOGIN,
  PORTAL_PROFILE_LANGUAGE_LABELS,
  PORTAL_PROFILE_LANGUAGES,
  PORTAL_TITLE_LABELS,
  PORTAL_TITLES,
  type PortalGradeGroup,
  type PortalProfileLanguage,
  type PortalTitle,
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
    name: "Full Name",
    optional: "optional",
    titleRole: "Title / Role",
    titleNone: "Choose if you wish",
    parish: "Parish or School Name",
    city: "City",
    state: "State / Region",
    grade: "Age / Grade Group Taught",
    gradeNone: "Choose if you wish",
    language: "Preferred Language",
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
    name: "Nombre completo",
    optional: "opcional",
    titleRole: "Título / función",
    titleNone: "Elige si lo deseas",
    parish: "Nombre de la parroquia o escuela",
    city: "Ciudad",
    state: "Estado / región",
    grade: "Edad o grado que enseñas",
    gradeNone: "Elige si lo deseas",
    language: "Idioma preferido",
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
  const [title, setTitle] = useState<PortalTitle | "">("");
  const [parishName, setParishName] = useState("");
  const [city, setCity] = useState("");
  const [stateRegion, setStateRegion] = useState("");
  const [gradeLevel, setGradeLevel] = useState<PortalGradeGroup | "">("");
  const [preferredLanguage, setPreferredLanguage] = useState<PortalProfileLanguage | "">("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!user) return;
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setLoaded(true);
      return;
    }

    let active = true;
    loadMemberProfile(supabase, user).then((loadedProfile) => {
      if (!active) return;
      const profile = loadedProfile.profile;
      setFullName(profile.full_name);
      setTitle(profile.title);
      setParishName(profile.parish_name);
      setCity(profile.city);
      setStateRegion(profile.state_region);
      setGradeLevel(profile.grade_level);
      setPreferredLanguage(profile.preferred_language);
      setLoaded(true);
    });

    return () => {
      active = false;
    };
  }, [user]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSaved(false);

    const supabase = getSupabaseBrowser();
    if (!supabase || !user) {
      setError(t.missing);
      return;
    }

    setBusy(true);
    const result = await saveMemberProfile(supabase, user, {
      full_name: fullName,
      title,
      parish_name: parishName,
      city,
      state_region: stateRegion,
      grade_level: gradeLevel,
      preferred_language: preferredLanguage || "en",
      onboarding_completed: true,
    });
    setBusy(false);

    if (result.ok === false) {
      setError(result.error || t.generic);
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
              {t.name}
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
              {t.titleRole}
              <select
                name="title"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value as PortalTitle | "");
                  setSaved(false);
                }}
              >
                <option value="">{t.titleNone}</option>
                {PORTAL_TITLES.map((item) => (
                  <option key={item} value={item}>
                    {PORTAL_TITLE_LABELS[item][lang]}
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
                autoComplete="organization"
                value={parishName}
                onChange={(event) => {
                  setParishName(event.target.value);
                  setSaved(false);
                }}
              />
            </label>

            <div className={styles.formRow}>
              <label>
                <span>
                  {t.city} <span className={styles.optional}>({t.optional})</span>
                </span>
                <input
                  type="text"
                  name="city"
                  autoComplete="address-level2"
                  value={city}
                  onChange={(event) => {
                    setCity(event.target.value);
                    setSaved(false);
                  }}
                />
              </label>
              <label>
                <span>
                  {t.state} <span className={styles.optional}>({t.optional})</span>
                </span>
                <input
                  type="text"
                  name="state_region"
                  autoComplete="address-level1"
                  value={stateRegion}
                  onChange={(event) => {
                    setStateRegion(event.target.value);
                    setSaved(false);
                  }}
                />
              </label>
            </div>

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
                  setPreferredLanguage(event.target.value as PortalProfileLanguage | "");
                  setSaved(false);
                }}
              >
                <option value="">{lang === "es" ? "Elige si lo deseas" : "Choose if you wish"}</option>
                {PORTAL_PROFILE_LANGUAGES.map((item) => (
                  <option key={item} value={item}>
                    {PORTAL_PROFILE_LANGUAGE_LABELS[item][lang]}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className={styles.submit} disabled={busy || !ready || !loaded}>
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

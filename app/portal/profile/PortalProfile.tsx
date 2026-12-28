"use client";

import { FormEvent, useEffect, useState } from "react";
import MemberProfileFields, {
  emptyMemberProfileForm,
  type MemberProfileFormState,
} from "../../../components/MemberProfileFields";
import PortalNav from "../../../components/PortalNav";
import { loadMemberProfile, saveMemberProfile } from "../../../lib/memberProfile";
import { PORTAL_LOGIN } from "../../../lib/portal";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { notifyPortalProfileUpdated, usePortalUser } from "../../../lib/usePortalUser";
import { useSiteLang } from "../../../lib/useSiteLang";
import BusyLabel from "../../../components/BusyLabel";
import styles from "../portal.module.css";

const LANG_KEY = "cp-lang";

const COPY = {
  en: {
    kicker: "Member Account",
    title: "Edit your profile",
    lead: "A few quiet details help us prepare free pages for catechists, families, and anyone exploring the Catholic faith.",
    save: "Save profile",
    saving: "Saving…",
    loading: "Loading…",
    signingOut: "Signing out…",
    saved: "Your profile is saved. Thank you.",
    missing: "Your account is being connected. Please try again shortly.",
    generic: "Something went quiet on our side. Please try again.",
    signOut: "Sign out",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale · A.M.D.G.",
  },
  es: {
    kicker: "Cuenta",
    title: "Edita tu perfil",
    lead: "Unos datos sencillos nos ayudan a preparar páginas gratuitas para catequistas, familias y cualquiera que esté explorando la fe católica.",
    save: "Guardar perfil",
    saving: "Guardando…",
    loading: "Cargando…",
    signingOut: "Saliendo…",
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
  const [values, setValues] = useState<MemberProfileFormState>(emptyMemberProfileForm(lang));
  const [busy, setBusy] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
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
      setValues({
        fullName: profile.full_name,
        title: profile.title,
        parishName: profile.parish_name,
        city: profile.city,
        stateRegion: profile.state_region,
        country: profile.country,
        gradeLevel: profile.grade_level,
        faithBackground: profile.faith_background,
        howHeard: profile.how_heard,
        primaryInterest: profile.primary_interest,
        preferredLanguage: profile.preferred_language,
      });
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
      full_name: values.fullName,
      title: values.title,
      parish_name: values.parishName,
      city: values.city,
      state_region: values.stateRegion,
      country: values.country,
      grade_level: values.gradeLevel,
      faith_background: values.faithBackground,
      how_heard: values.howHeard,
      primary_interest: values.primaryInterest,
      preferred_language: values.preferredLanguage || "en",
      onboarding_completed: true,
    });
    setBusy(false);

    if (result.ok === false) {
      setError(result.error || t.generic);
      return;
    }

    if (values.preferredLanguage === "en" || values.preferredLanguage === "es") {
      window.localStorage.setItem(LANG_KEY, values.preferredLanguage);
      window.dispatchEvent(new CustomEvent("cp-lang", { detail: values.preferredLanguage }));
      document.documentElement.lang = values.preferredLanguage;
    }

    notifyPortalProfileUpdated();
    setSaved(true);
  }

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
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

        <section className={styles.formCard} aria-busy={!loaded || busy || signingOut}>
          {!loaded ? (
            <p className={styles.notice} role="status">
              {t.loading}
            </p>
          ) : null}
          <form className={styles.form} onSubmit={onSubmit}>
            <MemberProfileFields
              lang={lang}
              values={values}
              onChange={(patch) => {
                setValues((current) => ({ ...current, ...patch }));
                setSaved(false);
              }}
            />
            <button type="submit" className={styles.submit} disabled={busy || signingOut || !ready || !loaded} aria-busy={busy}>
              {busy ? <BusyLabel label={t.saving} /> : t.save}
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

          <button type="button" className={styles.signOut} onClick={signOut} disabled={signingOut || busy} aria-busy={signingOut}>
            {signingOut ? t.signingOut : t.signOut}
          </button>
        </section>
      </main>
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}

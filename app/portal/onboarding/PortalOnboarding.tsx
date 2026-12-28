"use client";

import { FormEvent, useEffect, useState } from "react";
import MemberProfileFields, {
  emptyMemberProfileForm,
  type MemberProfileFormState,
} from "../../../components/MemberProfileFields";
import PortalNav from "../../../components/PortalNav";
import { loadMemberProfile, markOnboardingComplete, saveMemberProfile } from "../../../lib/memberProfile";
import { PORTAL_HOME, rememberPortalOnboardingSkip, type PortalProfileLanguage } from "../../../lib/portal";
import { getSupabaseBrowser } from "../../../lib/supabaseBrowser";
import { notifyPortalProfileUpdated, usePortalUser } from "../../../lib/usePortalUser";
import { useSiteLang } from "../../../lib/useSiteLang";
import BusyLabel from "../../../components/BusyLabel";
import styles from "../portal.module.css";

const LANG_KEY = "cp-lang";

const COPY = {
  en: {
    kicker: "A quiet welcome",
    title: "Tell us a little about yourself",
    lead: "A few optional details help us prepare free pages for catechists, families, and anyone exploring the Catholic faith. You can finish this in a minute, or skip for now.",
    save: "Save and continue",
    saving: "Saving…",
    loading: "Loading…",
    skip: "Skip for now",
    skipping: "Continuing…",
    missing: "Your account is being connected. Please try again shortly.",
    generic: "Something went quiet on our side. Please try again.",
    footer: "Free for parish, school & home use · CatholicProjects.org · Not for resale · A.M.D.G.",
  },
  es: {
    kicker: "Una bienvenida serena",
    title: "Cuéntanos un poco de ti",
    lead: "Unos datos opcionales nos ayudan a preparar páginas gratuitas para catequistas, familias y cualquiera que esté explorando la fe católica. Puedes terminar en un minuto, u omitirlo por ahora.",
    save: "Guardar y continuar",
    saving: "Guardando…",
    loading: "Cargando…",
    skip: "Omitir por ahora",
    skipping: "Continuando…",
    missing: "Tu cuenta se está conectando. Inténtalo de nuevo en un momento.",
    generic: "Algo se detuvo de nuestro lado. Inténtalo de nuevo.",
    footer: "Gratis para uso parroquial, escolar y familiar · CatholicProjects.org · Prohibida su reventa · A.M.D.G.",
  },
} as const;

function applyLanguage(next: PortalProfileLanguage | "") {
  if (next !== "en" && next !== "es") return;
  window.localStorage.setItem(LANG_KEY, next);
  window.dispatchEvent(new CustomEvent("cp-lang", { detail: next }));
  document.documentElement.lang = next;
}

export default function PortalOnboarding() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const { user, ready } = usePortalUser();
  const [values, setValues] = useState<MemberProfileFormState>(emptyMemberProfileForm(lang));
  const [busy, setBusy] = useState(false);
  const [skipping, setSkipping] = useState(false);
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
        preferredLanguage: profile.preferred_language || lang,
      });
      setLoaded(true);
    });

    return () => {
      active = false;
    };
  }, [user, lang]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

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
      preferred_language: values.preferredLanguage || lang,
      onboarding_completed: true,
    });
    setBusy(false);

    if (result.ok === false) {
      setError(result.error || t.generic);
      return;
    }

    applyLanguage(values.preferredLanguage || lang);
    notifyPortalProfileUpdated();
    window.location.assign(PORTAL_HOME);
  }

  async function skip() {
    setError("");
    rememberPortalOnboardingSkip();
    const supabase = getSupabaseBrowser();
    if (!supabase || !user) {
      window.location.assign(`${PORTAL_HOME}?skip_onboarding=1`);
      return;
    }

    setSkipping(true);
    const result = await markOnboardingComplete(supabase, user);
    setSkipping(false);

    if (result.ok === false) {
      window.location.assign(`${PORTAL_HOME}?skip_onboarding=1`);
      return;
    }

    notifyPortalProfileUpdated();
    window.location.assign(PORTAL_HOME);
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

        <section className={styles.formCard} aria-busy={!loaded || busy || skipping}>
          {!loaded ? (
            <p className={styles.notice} role="status">
              {t.loading}
            </p>
          ) : null}
          <form className={styles.form} onSubmit={onSubmit}>
            <MemberProfileFields
              lang={lang}
              values={values}
              onChange={(patch) => setValues((current) => ({ ...current, ...patch }))}
            />
            <button type="submit" className={styles.submit} disabled={busy || skipping || !ready || !loaded} aria-busy={busy}>
              {busy ? <BusyLabel label={t.saving} /> : t.save}
            </button>
          </form>

          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}

          <button type="button" className={styles.skip} onClick={skip} disabled={busy || skipping}>
            {skipping ? t.skipping : t.skip}
          </button>
        </section>
      </main>
      <footer className={styles.footer}>{t.footer}</footer>
    </div>
  );
}

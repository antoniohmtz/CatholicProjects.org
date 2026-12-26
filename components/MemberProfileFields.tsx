"use client";

import {
  PORTAL_FAITH_BACKGROUND_LABELS,
  PORTAL_FAITH_BACKGROUNDS,
  PORTAL_GRADE_GROUPS,
  PORTAL_GRADE_LABELS,
  PORTAL_HOW_HEARD,
  PORTAL_HOW_HEARD_LABELS,
  PORTAL_PRIMARY_INTEREST_LABELS,
  PORTAL_PRIMARY_INTERESTS,
  PORTAL_PROFILE_LANGUAGE_LABELS,
  PORTAL_PROFILE_LANGUAGES,
  PORTAL_TITLE_LABELS,
  PORTAL_TITLES,
  type PortalFaithBackground,
  type PortalGradeGroup,
  type PortalHowHeard,
  type PortalPrimaryInterest,
  type PortalProfileLanguage,
  type PortalTitle,
} from "../lib/portal";
import type { Lang } from "../lib/useSiteLang";
import styles from "../app/portal/portal.module.css";

export type MemberProfileFormState = {
  fullName: string;
  title: PortalTitle | "";
  parishName: string;
  city: string;
  stateRegion: string;
  country: string;
  gradeLevel: PortalGradeGroup | "";
  faithBackground: PortalFaithBackground | "";
  howHeard: PortalHowHeard | "";
  primaryInterest: PortalPrimaryInterest | "";
  preferredLanguage: PortalProfileLanguage | "";
};

const COPY = {
  en: {
    name: "Full Name",
    titleRole: "Title / Role",
    titleNone: "Choose if you wish",
    parish: "Parish, School, or Organization (optional)",
    city: "City",
    state: "State / Region",
    country: "Country (optional)",
    grade: "Age / Grade Group Taught (optional)",
    gradeNone: "Choose if you wish",
    language: "Preferred Language",
    faith: "Faith Background (optional)",
    heard: "How did you find us? (optional)",
    interest: "What are you looking for most? (optional)",
    choose: "Choose if you wish",
  },
  es: {
    name: "Nombre completo",
    titleRole: "Título / función",
    titleNone: "Elige si lo deseas",
    parish: "Parroquia, escuela u organización (opcional)",
    city: "Ciudad",
    state: "Estado / región",
    country: "País (opcional)",
    grade: "Edad o grado que enseñas (opcional)",
    gradeNone: "Elige si lo deseas",
    language: "Idioma preferido",
    faith: "Trasfondo de fe (opcional)",
    heard: "¿Cómo nos encontraste? (opcional)",
    interest: "¿Qué buscas principalmente? (opcional)",
    choose: "Elige si lo deseas",
  },
} as const;

export default function MemberProfileFields({
  lang,
  values,
  onChange,
}: {
  lang: Lang;
  values: MemberProfileFormState;
  onChange: (patch: Partial<MemberProfileFormState>) => void;
}) {
  const t = COPY[lang];

  return (
    <>
      <label>
        {t.name}
        <input
          type="text"
          name="full_name"
          autoComplete="name"
          value={values.fullName}
          onChange={(event) => onChange({ fullName: event.target.value })}
        />
      </label>

      <label>
        {t.titleRole}
        <select
          name="title"
          value={values.title}
          onChange={(event) => onChange({ title: event.target.value as PortalTitle | "" })}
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
        {t.parish}
        <input
          type="text"
          name="parish_name"
          autoComplete="organization"
          value={values.parishName}
          onChange={(event) => onChange({ parishName: event.target.value })}
        />
      </label>

      <div className={styles.formRow}>
        <label>
          {t.city}
          <input
            type="text"
            name="city"
            autoComplete="address-level2"
            value={values.city}
            onChange={(event) => onChange({ city: event.target.value })}
          />
        </label>
        <label>
          {t.state}
          <input
            type="text"
            name="state_region"
            autoComplete="address-level1"
            value={values.stateRegion}
            onChange={(event) => onChange({ stateRegion: event.target.value })}
          />
        </label>
      </div>

      <label>
        {t.country}
        <input
          type="text"
          name="country"
          autoComplete="country-name"
          value={values.country}
          onChange={(event) => onChange({ country: event.target.value })}
        />
      </label>

      <label>
        {t.grade}
        <select
          name="grade_level"
          value={values.gradeLevel}
          onChange={(event) => onChange({ gradeLevel: event.target.value as PortalGradeGroup | "" })}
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
          value={values.preferredLanguage}
          onChange={(event) => onChange({ preferredLanguage: event.target.value as PortalProfileLanguage | "" })}
        >
          {PORTAL_PROFILE_LANGUAGES.map((item) => (
            <option key={item} value={item}>
              {PORTAL_PROFILE_LANGUAGE_LABELS[item][lang]}
            </option>
          ))}
        </select>
      </label>

      <label>
        {t.faith}
        <select
          name="faith_background"
          value={values.faithBackground}
          onChange={(event) => onChange({ faithBackground: event.target.value as PortalFaithBackground | "" })}
        >
          <option value="">{t.choose}</option>
          {PORTAL_FAITH_BACKGROUNDS.map((item) => (
            <option key={item} value={item}>
              {PORTAL_FAITH_BACKGROUND_LABELS[item][lang]}
            </option>
          ))}
        </select>
      </label>

      <label>
        {t.heard}
        <select
          name="how_heard"
          value={values.howHeard}
          onChange={(event) => onChange({ howHeard: event.target.value as PortalHowHeard | "" })}
        >
          <option value="">{t.choose}</option>
          {PORTAL_HOW_HEARD.map((item) => (
            <option key={item} value={item}>
              {PORTAL_HOW_HEARD_LABELS[item][lang]}
            </option>
          ))}
        </select>
      </label>

      <label>
        {t.interest}
        <select
          name="primary_interest"
          value={values.primaryInterest}
          onChange={(event) => onChange({ primaryInterest: event.target.value as PortalPrimaryInterest | "" })}
        >
          <option value="">{t.choose}</option>
          {PORTAL_PRIMARY_INTERESTS.map((item) => (
            <option key={item} value={item}>
              {PORTAL_PRIMARY_INTEREST_LABELS[item][lang]}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}

export function emptyMemberProfileForm(lang: Lang): MemberProfileFormState {
  return {
    fullName: "",
    title: "",
    parishName: "",
    city: "",
    stateRegion: "",
    country: "",
    gradeLevel: "",
    faithBackground: "",
    howHeard: "",
    primaryInterest: "",
    preferredLanguage: lang,
  };
}

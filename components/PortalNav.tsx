"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getWeekInTheChurch } from "../lib/liturgicalCalendar";
import { SEASON_LABEL, observanceLabel } from "../app/landingCopy";
import {
  PORTAL_HOME,
  PORTAL_LOGIN,
  PORTAL_PROFILE,
  PORTAL_SAINT_STORIES,
  PORTAL_SUPPORT,
} from "../lib/portal";
import { getSupabaseBrowser } from "../lib/supabaseBrowser";
import { usePortalUser } from "../lib/usePortalUser";
import { useSiteLang, type Lang } from "../lib/useSiteLang";
import styles from "./portalNav.module.css";

const CROSS_SRC = "/brand/catholicprojects-crucifix.png";
const LANG_KEY = "cp-lang";

const COPY = {
  en: {
    portal: "Member Account",
    welcome: "Welcome",
    profile: "Edit Profile",
    saints: "Saint Stories",
    support: "Support the Mission",
    donate: "Donate",
    signOut: "Sign out",
    language: "Language",
    weekday: "Weekday in the Church year",
    menu: "Open menu",
    close: "Close menu",
  },
  es: {
    portal: "Cuenta",
    welcome: "Bienvenida",
    profile: "Editar perfil",
    saints: "Historias de los santos",
    support: "Apoyar la misión",
    donate: "Donar",
    signOut: "Salir",
    language: "Idioma",
    weekday: "Día de semana del año de la Iglesia",
    menu: "Abrir menú",
    close: "Cerrar menú",
  },
} as const;

function chooseLang(next: Lang) {
  window.localStorage.setItem(LANG_KEY, next);
  window.dispatchEvent(new CustomEvent("cp-lang", { detail: next }));
  document.documentElement.lang = next;
}

export default function PortalNav() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const pathname = usePathname();
  const { displayName, email, ready } = usePortalUser();
  const [open, setOpen] = useState(false);
  const [liturgy, setLiturgy] = useState("†");

  useEffect(() => {
    const week = getWeekInTheChurch(new Date());
    const season = SEASON_LABEL[lang][week.season];
    const feast = week.today.id === "weekday" ? COPY[lang].weekday : observanceLabel(lang, week.today.id);
    setLiturgy(`† ${season} · ${feast}`);
  }, [lang]);

  const close = () => setOpen(false);

  async function signOut() {
    const supabase = getSupabaseBrowser();
    if (supabase) await supabase.auth.signOut();
    close();
    window.location.assign(PORTAL_LOGIN);
  }

  const badge = displayName || email;

  return (
    <header className={styles.header}>
      <div className={styles.utility}>
        <p className={styles.liturgy}>{liturgy}</p>
        <div className={styles.lang} role="group" aria-label={t.language}>
          <button type="button" className={lang === "en" ? styles.langOn : styles.langBtn} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>
            EN
          </button>
          <span aria-hidden="true">|</span>
          <button type="button" className={lang === "es" ? styles.langOn : styles.langBtn} aria-pressed={lang === "es"} onClick={() => chooseLang("es")}>
            ES
          </button>
        </div>
      </div>

      <div className={styles.barWrap}>
        <div className={styles.bar}>
          <Link className={styles.brand} href={PORTAL_HOME} onClick={close} aria-label="CatholicProjects.org">
            <Image src={CROSS_SRC} alt="" width={160} height={160} priority className={styles.cross} />
            <span className={styles.brandText}>
              <span className={styles.word}>
                CatholicProjects<span>.org</span>
              </span>
              <span className={styles.portalName}>{t.portal}</span>
            </span>
          </Link>

          <nav className={styles.nav} aria-label={t.welcome}>
            <Link className={pathname === PORTAL_HOME ? styles.linkOn : styles.link} href={PORTAL_HOME}>
              {t.welcome}
            </Link>
            <Link className={pathname === PORTAL_PROFILE ? styles.linkOn : styles.link} href={PORTAL_PROFILE}>
              {t.profile}
            </Link>
            <Link className={styles.link} href={PORTAL_SAINT_STORIES}>
              {t.saints}
            </Link>
          </nav>

          <div className={styles.actions}>
            <Link className={styles.donate} href={PORTAL_SUPPORT}>
              <span className={styles.donateFull}>{t.support}</span>
              <span className={styles.donateShort}>{t.donate}</span>
            </Link>
            {ready && badge ? (
              <span className={styles.badge} title={email || badge}>
                {badge}
              </span>
            ) : (
              <span className={styles.badgeGhost} aria-hidden="true" />
            )}
            <button type="button" className={styles.signOut} onClick={signOut}>
              {t.signOut}
            </button>
            <button
              type="button"
              className={styles.burger}
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? t.close : t.menu}
              aria-expanded={open}
            >
              {open ? "✕" : "☰"}
            </button>
          </div>

          {open ? (
            <div className={styles.sheet}>
              <Link className={styles.sheetRow} href={PORTAL_HOME} onClick={close}>
                {t.welcome}
              </Link>
              <Link className={styles.sheetRow} href={PORTAL_PROFILE} onClick={close}>
                {t.profile}
              </Link>
              <Link className={styles.sheetRow} href={PORTAL_SAINT_STORIES} onClick={close}>
                {t.saints}
              </Link>
              {badge ? <p className={styles.sheetBadge}>{badge}</p> : null}
              <Link className={styles.sheetDonate} href={PORTAL_SUPPORT} onClick={close}>
                {t.support}
              </Link>
              <button type="button" className={styles.sheetOut} onClick={signOut}>
                {t.signOut}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { getWeekInTheChurch } from "../lib/liturgicalCalendar";
import { SEASON_LABEL, observanceLabel } from "../app/landingCopy";
import { isSpanishPath, languageSwitchHref } from "../lib/languageRoutes";
import PortalAccount from "./PortalAccount";

/* -----------------------------------------------------------
   SiteNav — welcoming white header for every CatholicProjects page.

   Razor-thin crimson liturgical bar + pure white main bar. The
   crucifix crest and wordmark sit directly on white, with no tile.
------------------------------------------------------------ */

const CROSS_SRC = "/brand/catholicprojects-crucifix.png";
const HOME_URL = "/";
const LANG_KEY = "cp-lang";

type Lang = "en" | "es";

const COPY = {
  en: {
    printables: "Printables",
    saints: "Saint Stories",
    year: "Liturgical Year",
    mission: "Mission",
    support: "Support the Mission",
    storiesLink: "Catholic Saint Stories",
    saintsHref: "/catholic-saint-stories/saints",
    supportHref: "/catholic-saint-stories/support",
    printablesHref: "/printables",
    yearHref: "/#this-week",
    missionHref: "/#mission",
    weekday: "Weekday in the Church year",
  },
  es: {
    printables: "Hojas para imprimir",
    saints: "Historias de los santos",
    year: "Año Litúrgico",
    mission: "Misión",
    support: "Apoyar la misión",
    storiesLink: "Catholic Saint Stories",
    saintsHref: "/catholic-saint-stories/santos",
    supportHref: "/catholic-saint-stories/apoyo",
    printablesHref: "/es/imprimibles",
    yearHref: "/#this-week",
    missionHref: "/#mission",
    weekday: "Día de semana del año de la Iglesia",
  },
} as const;

type SiteNavProps = {
  onHome?: () => void;
  onSearch?: () => void;
  onJump?: (id: string) => void;
  variant?: "library" | "site";
};

const Icon = ({ children, className }: { children: ReactNode; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export default function SiteNav({ onHome }: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("en");
  const [liturgy, setLiturgy] = useState("†");
  const t = COPY[lang];

  useEffect(() => {
    const path = window.location.pathname;
    const query = new URLSearchParams(window.location.search).get("lang");
    const stored = window.localStorage.getItem(LANG_KEY);
    if (isSpanishPath(path)) setLang("es");
    else if (query === "es" || query === "en") {
      setLang(query);
      window.localStorage.setItem(LANG_KEY, query);
    } else if (stored === "es" || stored === "en") setLang(stored);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail;
      if (next === "es" || next === "en") setLang(next);
    };
    window.addEventListener("cp-lang", onLang);
    return () => window.removeEventListener("cp-lang", onLang);
  }, []);

  useEffect(() => {
    const week = getWeekInTheChurch(new Date());
    const season = SEASON_LABEL[lang][week.season];
    const feast = week.today.id === "weekday" ? COPY[lang].weekday : observanceLabel(lang, week.today.id);
    setLiturgy(`† ${season} · ${feast}`);
    document.documentElement.lang = lang;
  }, [lang]);

  const close = () => setOpen(false);

  const chooseLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    window.dispatchEvent(new CustomEvent("cp-lang", { detail: next }));
    document.documentElement.lang = next;
    close();
    const destination = languageSwitchHref(window.location.pathname, next);
    if (destination && destination !== window.location.pathname) {
      window.location.assign(destination);
    }
  };

  const brand = (
    <>
      <Image src={CROSS_SRC} alt="" width={160} height={160} priority className="cpn-cross" />
      <span className="cpn-word">
        CatholicProjects<span>.org</span>
      </span>
    </>
  );

  return (
    <header className="cpn">
      <style>{CSS}</style>

      <div className="cpn-utility">
        <p className="cpn-liturgy">{liturgy}</p>
        <div className="cpn-utilityRight">
          <div className="cpn-lang cpn-langUtility" role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <button type="button" className={lang === "en" ? "cpn-langOn" : "cpn-langBtn"} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" className={lang === "es" ? "cpn-langOn" : "cpn-langBtn"} aria-pressed={lang === "es"} onClick={() => chooseLang("es")}>ES</button>
          </div>
          <Link className="cpn-stories" href={t.saintsHref}>{t.storiesLink}</Link>
        </div>
      </div>

      <div className="cpn-barWrap">
      <div className="cpn-bar">
        {onHome ? (
          <button className="cpn-brand" type="button" onClick={() => { close(); onHome(); }} aria-label="CatholicProjects.org home">{brand}</button>
        ) : (
          <Link className="cpn-brand" href={HOME_URL} onClick={close} aria-label="CatholicProjects.org home">{brand}</Link>
        )}

        <nav className="cpn-nav" aria-label="Primary">
          <Link className="cpn-link" href={t.printablesHref}>{t.printables}</Link>
          <Link className="cpn-link" href={t.saintsHref}>{t.saints}</Link>
          <Link className="cpn-link" href={t.yearHref}>{t.year}</Link>
          <Link className="cpn-link" href={t.missionHref}>{t.mission}</Link>
        </nav>

        <div className="cpn-actions">
          <div className="cpn-lang cpn-langMobile" role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <button type="button" className={lang === "en" ? "cpn-langOn" : "cpn-langBtn"} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" className={lang === "es" ? "cpn-langOn" : "cpn-langBtn"} aria-pressed={lang === "es"} onClick={() => chooseLang("es")}>ES</button>
          </div>
          <PortalAccount lang={lang} />
          <Link className="cpn-cta" href={t.supportHref}>{t.support}</Link>
          <button className="cpn-burger" onClick={() => setOpen((v) => !v)} aria-label={open ? (lang === "es" ? "Cerrar menú" : "Close menu") : (lang === "es" ? "Abrir menú" : "Open menu")} aria-expanded={open}>
            <Icon>{open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 8h16M4 16h16" />}</Icon>
          </button>
        </div>

        {open && (
          <div className="cpn-sheet">
            <Link className="cpn-sheetRow" href={t.printablesHref} onClick={close}>{t.printables}</Link>
            <Link className="cpn-sheetRow" href={t.saintsHref} onClick={close}>{t.saints}</Link>
            <Link className="cpn-sheetRow" href={t.yearHref} onClick={close}>{t.year}</Link>
            <Link className="cpn-sheetRow" href={t.missionHref} onClick={close}>{t.mission}</Link>
            <PortalAccount lang={lang} variant="sheet" onNavigate={close} />
            <Link className="cpn-sheetCta" href={t.supportHref} onClick={close}>{t.support}</Link>
          </div>
        )}
      </div>
      </div>
    </header>
  );
}

const CSS = `
.cpn{
  --n-gold:#9E7328;--n-crimson:#6E1926;--n-charcoal:#1A1410;--n-ivory:#FAF9F6;--n-line:#E8E3DC;
  position:sticky;top:0;z-index:50;
  font-family:Georgia,"Times New Roman",serif;
  background:#FFFFFF;
  color:#1F1A17;
}
.cpn,.cpn *,.cpn *::before,.cpn *::after{box-sizing:border-box;}
.cpn :where(button){font-family:inherit;color:inherit;}
.cpn button.cpn-burger,.cpn button.cpn-langBtn,.cpn button.cpn-langOn{color:inherit;}
.cpn a{color:inherit;text-decoration:none;}
.cpn a.cpn-link,.cpn a.cpn-sheetRow{color:#1A1410;}
.cpn a.cpn-cta,.cpn a.cpn-sheetCta{color:#FFFFFF;}
.cpn a.cpn-stories{color:#FAF9F6;}
.cpn a.cpn-brand{color:#1A1410;}
.cpn a:focus-visible,.cpn button:focus-visible{outline:2px solid var(--n-crimson);outline-offset:3px;}

.cpn-utility{
  min-height:34px;padding:0 28px;
  display:flex;align-items:center;justify-content:space-between;gap:16px;
  background:#6E1926;border-bottom:0;
}
.cpn-liturgy{
  margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  color:#FAF9F6;font-family:"DM Sans",system-ui,sans-serif;font-size:12px;font-weight:600;letter-spacing:.04em;
}
.cpn-utilityRight{display:flex;align-items:center;gap:16px;flex:0 0 auto;}
.cpn-stories{
  color:#FAF9F6;font-family:"DM Sans",system-ui,sans-serif;font-size:12px;font-weight:700;letter-spacing:.04em;white-space:nowrap;
}
.cpn a.cpn-stories:hover{color:#FFFFFF;box-shadow:inset 0 -1px 0 rgba(250,249,246,.7);}

.cpn-barWrap{width:100%;background:#FFFFFF;border-bottom:1px solid #E8E3DC;}
.cpn-bar{
  position:relative;max-width:1240px;min-height:86px;margin:0 auto;padding:10px 28px;
  display:flex;align-items:center;justify-content:space-between;gap:24px;
  background:#FFFFFF;
}

.cpn-brand{display:flex;align-items:center;gap:12px;padding:0;border:0;background:none;cursor:pointer;flex:0 0 auto;}
.cpn-cross{height:58px;width:58px;object-fit:contain;display:block;padding:0;background:transparent;}
.cpn-word{
  color:#1A1410;font-family:"Cormorant Garamond",Georgia,serif;
  font-size:1.7rem;font-weight:600;letter-spacing:-.02em;line-height:1;white-space:nowrap;
}
.cpn-word span{color:#9E7328;}

.cpn-nav{display:flex;align-items:center;justify-content:center;gap:8px;flex:1 1 auto;min-width:0;}
.cpn-link{
  position:relative;display:inline-flex;align-items:center;height:40px;padding:0 12px;
  color:#1A1410;font-family:"DM Sans",system-ui,sans-serif;font-size:14.5px;font-weight:650;letter-spacing:.02em;white-space:nowrap;
}
.cpn a.cpn-link:hover{color:#6E1926;box-shadow:inset 0 -1px 0 #9E7328;}

.cpn-actions{display:flex;align-items:center;justify-content:flex-end;gap:16px;flex:0 0 auto;white-space:nowrap;}
.cpn-lang{display:inline-flex;align-items:center;gap:7px;font-family:"DM Sans",system-ui,sans-serif;font-size:12px;font-weight:700;letter-spacing:.08em;}
.cpn-langUtility{color:rgba(250,249,246,.78);}
.cpn-langUtility .cpn-langBtn,.cpn-langUtility .cpn-langOn{color:rgba(250,249,246,.78);}
.cpn-langUtility .cpn-langOn{color:#FAF9F6;box-shadow:inset 0 -1px 0 #FAF9F6;}
.cpn-langMobile{display:none;color:#5F5348;}
.cpn-langBtn,.cpn-langOn{border:0;background:none;padding:4px 1px;cursor:pointer;font:inherit;font-weight:700;}
.cpn-langMobile .cpn-langBtn,.cpn-langMobile .cpn-langOn{color:#5F5348;}
.cpn-langMobile .cpn-langOn{color:#1A1410;box-shadow:inset 0 -1px 0 #6E1926;}

.cpn-cta{
  height:42px;padding:0 16px;display:inline-flex;align-items:center;justify-content:center;
  border:1px solid #6E1926;background:#6E1926;color:#FFFFFF;
  font-family:"DM Sans",system-ui,sans-serif;font-size:14px;font-weight:700;white-space:nowrap;
}
.cpn-cta:hover{background:#5A1420;border-color:#5A1420;}
.cpn-portalLink,.cpn-accountLink,.cpn-accountOut{
  border:0;background:none;padding:0;cursor:pointer;
  color:#1F1A17;font-family:"DM Sans",system-ui,sans-serif;font-size:13.5px;font-weight:700;white-space:nowrap;flex-shrink:0;
}
.cpn a.cpn-portalLink,.cpn a.cpn-accountLink{color:#1F1A17;}
.cpn a.cpn-portalLink:hover,.cpn a.cpn-accountLink:hover,.cpn-accountOut:hover{color:#5C1822;box-shadow:inset 0 -1px 0 #9E7328;}
.cpn-portalGhost{display:inline-block;width:72px;height:18px;flex-shrink:0;}
.cpn-account{
  display:flex;align-items:center;gap:12px;flex-shrink:0;white-space:nowrap;
}
.cpn-sheetAccount{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  min-height:46px;padding:0 4px;
}

.cpn-burger{display:none;width:44px;height:44px;align-items:center;justify-content:center;border:1px solid #E8E3DC;background:#FFFFFF;cursor:pointer;color:#1A1410;}
.cpn-burger svg{width:22px;height:22px;}
.cpn-sheet{display:none;}

@media (max-width:1180px){
  .cpn-bar{gap:16px;padding:10px 20px;}
  .cpn-word{font-size:1.45rem;}
  .cpn-link{padding:0 8px;font-size:13.5px;}
  .cpn-cta{padding:0 12px;font-size:13px;}
  .cpn-actions{gap:12px;}
}
@media (max-width:980px){
  .cpn-utility{padding:0 16px;}
  .cpn-stories,.cpn-langUtility{display:none;}
  .cpn-bar{min-height:72px;padding:8px 16px;gap:10px;}
  .cpn-cross{height:42px;width:42px;}
  .cpn-word{font-size:1.2rem;}
  .cpn-nav,.cpn-cta,.cpn-portalLink,.cpn-account,.cpn-accountLink,.cpn-portalGhost{display:none;}
  .cpn-langMobile{display:inline-flex;}
  .cpn-burger{display:inline-flex;}
  .cpn-sheet{
    position:absolute;top:100%;left:0;right:0;display:flex;flex-direction:column;
    padding:8px 16px 16px;background:#FFFFFF;border-bottom:1px solid #E8E3DC;
  }
  .cpn-sheetRow{
    display:flex;align-items:center;min-height:46px;padding:0 4px;
    color:#1A1410;font-family:"DM Sans",system-ui,sans-serif;font-size:16px;font-weight:650;
  }
  .cpn-sheetCta{
    margin-top:8px;min-height:46px;display:flex;align-items:center;justify-content:center;
    border:1px solid #6E1926;background:#6E1926;color:#FFFFFF;
    font-family:"DM Sans",system-ui,sans-serif;font-size:15px;font-weight:700;
  }
}
@media (max-width:520px){
  .cpn-utility{min-height:32px;}
  .cpn-liturgy{font-size:11px;}
  .cpn-word{font-size:1.05rem;}
}
`;

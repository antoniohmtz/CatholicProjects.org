"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

/* -----------------------------------------------------------
   SiteNav — universal CatholicProjects navigation

   Drop <SiteNav /> at the top of any page. It is self-contained
   (own styles, own tokens) and works two ways:

   1. Anywhere: every item is a real link (/resources#topics, /resources#ask ...),
      so it navigates to the library from any other page.
   2. On the library page itself: pass onHome / onSearch / onJump
      and the same items become in-page smooth-scrolls instead.

   Pass variant="site" on the public homepage for parish, saint,
   and support links with the EN | ES toggle.
------------------------------------------------------------ */

const LOGO_SRC = "/brand/catholicprojects-logo.png";
const HOME_URL = "/";
const LIBRARY_URL = "/resources";
const LANG_KEY = "cp-lang";

type Lang = "en" | "es";

/** id = the section id on the library home page (used for /#id and scroll-spy) */
export const NAV_ITEMS = [
  { id: "topics", label: { en: "Topics", es: "Temas" } },
  { id: "finder", label: { en: "Grades", es: "Grados" } },
  { id: "how", label: { en: "How it works", es: "Cómo funciona" } },
] as const;

const CTA = { id: "ask", label: { en: "Request a worksheet", es: "Pedir una hoja" } };

const SITE_LINKS = {
  en: {
    resources: "Resources",
    saints: "Saints",
    support: "Support",
    about: "About",
    saintsHref: "/catholic-saint-stories/saints",
    supportHref: "/catholic-saint-stories/support",
    cta: "Open printables",
    search: "Search",
    searchTopics: "Search topics",
    aboutHref: "/#mission",
  },
  es: {
    resources: "Recursos",
    saints: "Santos",
    support: "Apoyar",
    about: "Acerca de",
    saintsHref: "/catholic-saint-stories/santos",
    supportHref: "/catholic-saint-stories/apoyo",
    cta: "Abrir las hojas",
    search: "Buscar",
    searchTopics: "Buscar temas",
    aboutHref: "/#mission",
  },
} as const;

type SiteNavProps = {
  /** Called when the logo is clicked. If omitted, the logo links to "/". */
  onHome?: () => void;
  /** Called by the Search button. If omitted, it links to "/resources#finder". */
  onSearch?: () => void;
  /** Called with a section id. If omitted, items link to "/resources#id". */
  onJump?: (id: string) => void;
  /** "library" keeps in-page resource tools. "site" is the public homepage bar. */
  variant?: "library" | "site";
};

const Icon = ({ children, className }: { children: ReactNode; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

const I = {
  search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></>),
  close: (<path d="M18 6 6 18M6 6l12 12" />),
  menu: (<path d="M4 8h16M4 16h16" />),
  mail: (<><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>),
};

export default function SiteNav({ onHome, onSearch, onJump, variant = "library" }: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [lang, setLang] = useState<Lang>("en");
  const t = SITE_LINKS[lang];
  const isSite = variant === "site";

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "es" || stored === "en") setLang(stored);

    const onLang = (event: Event) => {
      const next = (event as CustomEvent<Lang>).detail;
      if (next === "es" || next === "en") setLang(next);
    };
    window.addEventListener("cp-lang", onLang);
    return () => window.removeEventListener("cp-lang", onLang);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isSite) return;
    const ids = NAV_ITEMS.map((n) => n.id);
    const seen: Record<string, number> = {};
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { seen[e.target.id] = e.isIntersecting ? e.intersectionRatio : 0; });
        const best = ids.filter((i) => seen[i] > 0).sort((x, y) => seen[y] - seen[x])[0];
        setCurrent(best ?? null);
      },
      { rootMargin: "-110px 0px -35% 0px", threshold: [0, 0.15, 0.4, 0.75] }
    );
    ids.forEach((i) => { const el = document.getElementById(i); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [isSite]);

  const close = () => setOpen(false);

  const chooseLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    window.dispatchEvent(new CustomEvent("cp-lang", { detail: next }));
    document.documentElement.lang = next;
    close();
  };

  const Item = ({ id, className, children }: { id: string; className: string; children: ReactNode }) =>
    onJump ? (
      <button className={className} onClick={() => { close(); onJump(id); }}>{children}</button>
    ) : (
      <Link className={className} href={`${LIBRARY_URL}#${id}`} onClick={close}>{children}</Link>
    );

  const logo = (
    <Image src={LOGO_SRC} alt="CatholicProjects.org" width={900} height={260} priority className="cpn-logo" />
  );

  return (
    <header className={scrolled ? "cpn cpn-on" : "cpn"}>
      <style>{CSS}</style>

      <div className="cpn-bar">
        {onHome ? (
          <button className="cpn-brand" type="button" onClick={() => { close(); onHome(); }} aria-label="CatholicProjects.org home">{logo}</button>
        ) : (
          <Link className="cpn-brand" href={HOME_URL} onClick={close} aria-label="CatholicProjects.org home">{logo}</Link>
        )}

        {isSite ? (
          <nav className="cpn-nav" aria-label="Primary">
            <Link className="cpn-link" href={LIBRARY_URL}>{t.resources}</Link>
            <Link className="cpn-link" href={t.saintsHref}>{t.saints}</Link>
            <Link className="cpn-link" href={t.supportHref}>{t.support}</Link>
            <Link className="cpn-link" href={t.aboutHref}>{t.about}</Link>
          </nav>
        ) : (
          <nav className="cpn-nav" aria-label="Primary">
            {NAV_ITEMS.map((n) => (
              <Item key={n.id} id={n.id} className={current === n.id ? "cpn-link cpn-linkOn" : "cpn-link"}>{n.label[lang]}</Item>
            ))}
            <Link className="cpn-link" href={t.aboutHref}>{t.about}</Link>
          </nav>
        )}

        <div className="cpn-actions">
          <div className="cpn-lang" role="group" aria-label={lang === "es" ? "Idioma" : "Language"}>
            <button type="button" className={lang === "en" ? "cpn-langOn" : "cpn-langBtn"} aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>EN</button>
            <span aria-hidden="true">|</span>
            <button type="button" className={lang === "es" ? "cpn-langOn" : "cpn-langBtn"} aria-pressed={lang === "es"} onClick={() => chooseLang("es")}>ES</button>
          </div>

          {!isSite && (onSearch ? (
            <button className="cpn-search" onClick={() => { close(); onSearch(); }} aria-label={t.searchTopics}>
              <Icon className="cpn-searchIcon">{I.search}</Icon><span>{t.search}</span>
            </button>
          ) : (
            <Link className="cpn-search" href={`${LIBRARY_URL}#finder`} aria-label={t.searchTopics}>
              <Icon className="cpn-searchIcon">{I.search}</Icon><span>{t.search}</span>
            </Link>
          ))}

          {isSite ? (
            <Link className="cpn-cta" href={LIBRARY_URL}>{t.cta}</Link>
          ) : (
            <Item id={CTA.id} className="cpn-cta"><Icon>{I.mail}</Icon>{CTA.label[lang]}</Item>
          )}

          <button className="cpn-burger" onClick={() => setOpen((v) => !v)} aria-label={open ? (lang === "es" ? "Cerrar menú" : "Close menu") : (lang === "es" ? "Abrir menú" : "Open menu")} aria-expanded={open}>
            <Icon>{open ? I.close : I.menu}</Icon>
          </button>
        </div>

        {open && (
          <div className="cpn-sheet">
            {isSite ? (
              <>
                <Link className="cpn-sheetRow" href={LIBRARY_URL} onClick={close}>{t.resources}</Link>
                <Link className="cpn-sheetRow" href={t.saintsHref} onClick={close}>{t.saints}</Link>
                <Link className="cpn-sheetRow" href={t.supportHref} onClick={close}>{t.support}</Link>
                <Link className="cpn-sheetRow" href={t.aboutHref} onClick={close}>{t.about}</Link>
                <Link className="cpn-sheetCta" href={LIBRARY_URL} onClick={close}>{t.cta}</Link>
              </>
            ) : (
              <>
                {onSearch ? (
                  <button className="cpn-sheetRow" onClick={() => { close(); onSearch(); }}><Icon>{I.search}</Icon>{t.searchTopics}</button>
                ) : (
                  <Link className="cpn-sheetRow" href={`${LIBRARY_URL}#finder`} onClick={close}><Icon>{I.search}</Icon>{t.searchTopics}</Link>
                )}
                {NAV_ITEMS.map((n) => (
                  <Item key={n.id} id={n.id} className="cpn-sheetRow">{n.label[lang]}</Item>
                ))}
                <Link className="cpn-sheetRow" href={t.aboutHref} onClick={close}>{t.about}</Link>
                <Item id={CTA.id} className="cpn-sheetCta">{CTA.label[lang]}</Item>
              </>
            )}
          </div>
        )}
      </div>
      <div className="cpn-rule" aria-hidden="true" />
    </header>
  );
}

const CSS = `
.cpn{
  --n-gold:#B68D3E;--n-gold-bright:#C9A24B;--n-crimson:#6E1D1D;--n-charcoal:#1A1410;--n-vellum:#F6F0E4;--n-ink:#2A241C;
  position:sticky;top:0;z-index:50;
  font-family:Georgia,"Times New Roman",serif;
  background:var(--n-vellum);
}
.cpn,.cpn *,.cpn *::before,.cpn *::after{box-sizing:border-box;}
.cpn :where(button){font-family:inherit;color:inherit;}
.cpn :where(a){color:inherit;text-decoration:none;}
.cpn a:focus-visible,.cpn button:focus-visible{outline:2px solid var(--n-gold);outline-offset:3px;}

.cpn-bar{
  position:relative;max-width:1240px;min-height:84px;margin:0 auto;padding:10px 28px;
  display:flex;align-items:center;gap:22px;
  background:var(--n-vellum);
}
.cpn-on .cpn-bar{background:#F3EBDD;}
.cpn-rule{
  height:5px;
  background:
    linear-gradient(var(--n-gold-bright),var(--n-gold-bright)) 0 0 / 100% 1px no-repeat,
    linear-gradient(var(--n-gold),var(--n-gold)) 0 4px / 100% 1px no-repeat;
}

.cpn-brand{display:flex;align-items:center;flex:0 0 auto;padding:0;border:0;background:none;cursor:pointer;}
.cpn-logo{height:58px;width:auto;display:block;}

.cpn-nav{margin-left:8px;display:flex;align-items:center;gap:4px;}
.cpn-link{
  position:relative;display:inline-flex;align-items:center;height:40px;padding:0 12px;
  border:0;background:transparent;cursor:pointer;
  font-family:"DM Sans",system-ui,sans-serif;font-size:14.5px;font-weight:650;letter-spacing:.02em;
  color:#5A4C3E;white-space:nowrap;
}
.cpn-link:hover,.cpn-link.cpn-linkOn{color:var(--n-charcoal);}
.cpn-link.cpn-linkOn{box-shadow:inset 0 -1px 0 var(--n-gold);}

.cpn-actions{margin-left:auto;display:flex;align-items:center;gap:14px;}
.cpn-lang{display:inline-flex;align-items:center;gap:7px;color:#8A7B6C;font-family:"DM Sans",system-ui,sans-serif;font-size:13px;font-weight:700;letter-spacing:.08em;}
.cpn-langBtn,.cpn-langOn{border:0;background:none;padding:4px 1px;cursor:pointer;color:#8A7B6C;font:inherit;font-weight:700;}
.cpn-langOn{color:var(--n-charcoal);box-shadow:inset 0 -1px 0 var(--n-gold);}

.cpn-search{
  height:42px;padding:0 12px;display:inline-flex;align-items:center;gap:8px;
  border:1px solid rgba(26,20,16,.16);background:transparent;cursor:pointer;
  font-family:"DM Sans",system-ui,sans-serif;font-size:14px;font-weight:650;color:#5A4C3E;
}
.cpn-search:hover{border-color:var(--n-gold);color:var(--n-charcoal);}
.cpn-searchIcon{width:16px;height:16px;color:var(--n-gold);}

.cpn-cta{
  height:42px;padding:0 16px;display:inline-flex;align-items:center;gap:8px;
  border:1px solid #8A6A28;background:var(--n-gold-bright);color:#24180C;cursor:pointer;
  font-family:"DM Sans",system-ui,sans-serif;font-size:14px;font-weight:700;white-space:nowrap;
}
.cpn-cta:hover{background:#B68D3E;}
.cpn-cta svg{width:16px;height:16px;}

.cpn-burger{display:none;width:44px;height:44px;align-items:center;justify-content:center;border:1px solid rgba(26,20,16,.16);background:transparent;cursor:pointer;}
.cpn-burger svg{width:22px;height:22px;}
.cpn-sheet{display:none;}

@media (max-width:1080px){
  .cpn-link{padding:0 8px;font-size:13.5px;}
  .cpn-search span{display:none;}
}
@media (max-width:980px){
  .cpn-bar{min-height:76px;padding:8px 16px;gap:12px;}
  .cpn-logo{height:44px;}
  .cpn-nav,.cpn-search,.cpn-cta{display:none;}
  .cpn-burger{display:inline-flex;}
  .cpn-lang{margin-left:auto;}
  .cpn-sheet{
    position:absolute;top:100%;left:0;right:0;display:flex;flex-direction:column;
    padding:8px 16px 16px;background:var(--n-vellum);
    border-bottom:1px solid rgba(182,141,62,.45);
  }
  .cpn-sheetRow{
    display:flex;align-items:center;gap:10px;min-height:46px;padding:0 4px;
    border:0;background:none;cursor:pointer;text-align:left;
    font-family:"DM Sans",system-ui,sans-serif;font-size:16px;font-weight:650;color:var(--n-charcoal);
  }
  .cpn-sheetRow svg{width:18px;height:18px;color:var(--n-gold);}
  .cpn-sheetCta{
    margin-top:8px;min-height:46px;display:flex;align-items:center;justify-content:center;
    border:1px solid #8A6A28;background:var(--n-gold-bright);color:#24180C;
    font-family:"DM Sans",system-ui,sans-serif;font-size:15px;font-weight:700;
  }
}
@media (max-width:520px){
  .cpn-bar{min-height:72px;}
  .cpn-logo{height:44px;}
}
`;

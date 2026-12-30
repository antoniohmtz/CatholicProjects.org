import type { ReactNode } from "react";
import type { Lang } from "../_lib/seo";
import SiteNav from "../../../components/SiteNav";
import SiteFooter from "../../../components/SiteFooter";

/* =============================================================
   Lives of the Saints — hub (EN + ES)
     /catholic-saint-stories/saints  → lang="en"
     /catholic-saint-stories/santos  → lang="es"
   ============================================================= */

const COPY = {
  en: {
    h1: "Lives of the Saints",
    lead: "Short lives of the saints, with the feast day of each.",
  },
  es: {
    h1: "Vidas de los santos",
    lead: "Vidas breves de los santos, con el día de fiesta de cada uno.",
  },
} as const;

export default function SaintStoriesPage({
  lang = "en",
  index,
  monthSaints,
}: {
  lang?: Lang;
  index?: ReactNode;
  monthSaints?: ReactNode;
}) {
  const t = COPY[lang];

  return (
    <div className="ss" lang={lang}>
      <style>{CSS}</style>
      <SiteNav variant="site" />

      <main className="ss-main">
        <article className="ss-sheet">
          <header className="ss-intro">
            <h1 className="ss-h1">{t.h1}</h1>
            <p className="ss-lead">{t.lead}</p>
          </header>
          {monthSaints}
          {index}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}

const CSS = `
.ss{
  --bg:#FAF8F4;
  --paper:#FFFFFF;
  --ink:#1F1B18;
  --body:#3B3530;
  --muted:#5F5348;
  --faint:#8A7D70;
  --line:#E6DFD5;
  --crimson:#6E1926;
  --serif:var(--cst-serif),var(--font-cormorant), "Cormorant Garamond",Georgia,serif;
  --sans:var(--lp-sans),var(--font-dm-sans), "DM Sans",system-ui,sans-serif;
  min-height:100svh;
  display:flex;
  flex-direction:column;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.ss,.ss *,.ss *::before,.ss *::after{box-sizing:border-box;}
.ss a{color:inherit;}
.ss a:focus-visible,.ss button:focus-visible{outline:2px solid var(--crimson);outline-offset:3px;}

.ss-main{
  flex:1;
  width:100%;
  padding:clamp(20px,3.5vw,36px) 20px clamp(36px,6vw,56px);
}

.ss-sheet{
  width:min(1080px,100%);
  margin:0 auto;
  padding:clamp(22px,3.2vw,32px) clamp(18px,3vw,36px) clamp(24px,3.2vw,32px);
  background:var(--paper);
  border:1px solid var(--line);
}

.ss-intro{margin:0 0 28px;}
.ss-h1{
  margin:0 0 12px;
  font-family:var(--serif);
  font-weight:600;
  font-size:clamp(1.9rem,3vw,2.45rem);
  line-height:1.15;
  letter-spacing:-.01em;
  color:var(--ink);
}
.ss-lead{
  margin:0;
  max-width:58ch;
  color:var(--body);
  font-size:1.05rem;
  line-height:1.6;
}

.ss-index{margin:0;}
.ss-search{margin:0 0 16px;}
.ss-searchLabel{
  position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;
  clip:rect(0,0,0,0);white-space:nowrap;border:0;
}
.ss-searchField{position:relative;display:block;}
.ss-searchIcon{
  position:absolute;left:14px;top:50%;width:18px;height:18px;margin-top:-9px;
  color:var(--faint);pointer-events:none;
}
.ss-searchInput{
  display:block;width:100%;min-height:48px;padding:10px 14px 10px 42px;
  border:1px solid var(--line);background:var(--bg);color:var(--ink);
  font-family:var(--serif);font-size:1.125rem;line-height:1.3;
}
.ss-searchInput::placeholder{color:var(--faint);font-style:italic;}
.ss-searchInput:focus{outline:2px solid var(--crimson);outline-offset:2px;border-color:rgba(110,25,38,.35);}
.ss-searchEmpty{margin:18px 0 0;color:var(--muted);font-family:var(--serif);font-size:1.15rem;line-height:1.45;}
.ss-cardGrid > li[hidden]{display:none;}
.ss-monthFilter{
  display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;
}
.ss-filter,.ss-filterOn{
  display:inline-flex;align-items:center;min-height:34px;padding:5px 10px;
  border:1px solid var(--line);background:var(--bg);
  color:var(--muted);font-size:13px;text-decoration:none;line-height:1.2;
}
.ss-filter:hover{color:var(--crimson);border-color:#CDBFAE;}
.ss-filterOn{color:var(--crimson);font-weight:600;border-color:rgba(110,25,38,.35);}
.ss-indexLead{margin:0 0 18px;}
.ss-indexLead a{
  display:inline-flex;align-items:center;min-height:40px;padding:8px 14px;
  border:1px solid rgba(110,25,38,.28);color:var(--crimson);
  font-weight:600;font-size:14px;text-decoration:none;background:var(--bg);
}
.ss-indexLead a:hover{border-color:var(--crimson);}
.ss-monthSaints{margin:0 0 28px;padding:0 0 8px;}
.ss-monthSaints h2{margin:0 0 8px;font-family:var(--serif);font-weight:600;font-size:1.45rem;line-height:1.2;}
.ss-monthSaints p{margin:0 0 12px;color:var(--body);line-height:1.55;}
.ss-monthSaints ul{margin:0;padding:0;list-style:none;}
.ss-monthSaints li{display:grid;gap:4px;padding:10px 0;border-top:1px solid var(--line);}
.ss-monthSaints li > a{font-weight:650;text-decoration:none;color:var(--ink);}
.ss-monthSaints li > a:hover{color:var(--crimson);}
.ss-monthSaints li > span{color:var(--muted);font-size:13px;}
.ss-monthPrintables{display:flex;flex-wrap:wrap;gap:8px 12px;}
.ss-monthPrintables a{color:var(--crimson);font-weight:650;font-size:13px;text-decoration:none;}

.ss-cardGrid{
  margin:0;padding:0;list-style:none;
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;
}
.ss-card{
  display:flex;align-items:stretch;gap:16px;min-height:100%;
  padding:14px;border:1px solid var(--line);background:var(--bg);
  text-decoration:none;color:inherit;
}
.ss-card:hover{border-color:#CDBFAE;}
.ss-cardArt{
  position:relative;display:block;width:84px;height:112px;flex:0 0 84px;
  overflow:hidden;border:1px solid #D8CBB2;background:#F4EFE6;
}
.ss-cardArt img{display:block;width:100%;height:100%;object-fit:cover;}
.ss-cardMono{
  display:flex;align-items:center;justify-content:center;width:100%;height:100%;
  color:#9E7328;font-family:var(--serif);font-size:1.7rem;font-weight:600;
}
.ss-cardCopy{display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0;}
.ss-cardName{
  color:var(--ink);font-family:var(--serif);font-weight:600;font-size:1.28rem;line-height:1.15;
}
.ss-cardTitle{color:var(--muted);font-family:var(--serif);font-style:italic;font-size:1.02rem;line-height:1.3;}
.ss-cardFeast{color:var(--faint);font-size:13px;letter-spacing:.02em;}
.ss-card:hover .ss-cardName{color:var(--crimson);}

@media (max-width:720px){
  .ss-cardGrid{grid-template-columns:1fr;}
}
@media (max-width:520px){
  .ss-main{padding:16px 14px 32px;}
  .ss-sheet{padding:18px 14px 22px;}
  .ss-h1{font-size:1.75rem;}
  .ss-intro{margin-bottom:22px;}
  .ss-searchInput{font-size:16px;}
  .ss-cardArt{width:72px;height:96px;flex-basis:72px;}
  .ss-monthFilter{
    flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px;
    -webkit-overflow-scrolling:touch;
  }
  .ss-filter,.ss-filterOn{flex:0 0 auto;}
}
`;

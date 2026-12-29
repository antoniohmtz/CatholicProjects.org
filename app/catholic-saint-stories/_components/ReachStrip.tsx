"use client";

import { REACH_COPY, REACH_PLATFORMS, REACH_STATS } from "../_lib/reach";
import type { Lang } from "../_lib/seo";

export function LangBadge({ videoLang }: { videoLang: Lang }) {
  const label = videoLang === "en" ? "English" : "Español";
  return (
    <span className="cst-langBadge" lang={videoLang}>
      {label}
    </span>
  );
}

export default function ReachStrip({
  lang,
  compact = false,
}: {
  lang: Lang;
  compact?: boolean;
}) {
  const t = REACH_COPY[lang];

  return (
    <aside className={`cst-reach${compact ? " cst-reachCompact" : ""}`} aria-label={lang === "es" ? "Alcance verificado" : "Verified reach"}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <ul className="cst-reachStats">
        {REACH_STATS.map((stat) => (
          <li key={stat.key} className="cst-reachStat">
            <strong className="cst-reachValue">{stat.value}</strong>
            <span className="cst-reachLabel">{t[stat.key]}</span>
          </li>
        ))}
      </ul>
      {compact ? null : (
        <p className="cst-reachPlatforms">
          {REACH_PLATFORMS.map((platform, index) => (
            <span key={platform.name} className="cst-reachPlatform">
              <a href={platform.href} target="_blank" rel="noopener noreferrer">
                {platform.name} <span className="cst-reachCount">{platform.count}</span>
              </a>
              {index < REACH_PLATFORMS.length - 1 ? <span className="cst-reachDot" aria-hidden="true">·</span> : null}
            </span>
          ))}
        </p>
      )}
    </aside>
  );
}

const CSS = `
.cst-langBadge{
  position:absolute;
  top:8px;
  left:8px;
  z-index:2;
  display:inline-flex;
  align-items:center;
  min-height:22px;
  padding:3px 8px;
  border-radius:999px;
  background:rgba(26,20,16,.88);
  color:#FAF8F4;
  font-family:var(--lp-sans),var(--font-dm-sans), "DM Sans",system-ui,sans-serif;
  font-size:11px;
  font-weight:600;
  letter-spacing:.02em;
  line-height:1;
  pointer-events:none;
  box-shadow:0 1px 0 rgba(250,248,244,.08);
}
.cst-reach{
  margin:22px 0 0;
  padding:16px 0 0;
  border-top:1px solid #E6DFD5;
}
.cst-reachCompact{
  margin:22px 0 0;
  padding:16px 0 0;
  border-top:1px solid #E6DFD5;
}
.cst-reachStats{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:14px 16px;
  margin:0;
  padding:0;
  list-style:none;
}
.cst-reachStat{
  min-width:0;
}
.cst-reachValue{
  display:block;
  color:#1F1B18;
  font-family:var(--cst-serif),var(--font-cormorant), "Cormorant Garamond",Georgia,serif;
  font-size:clamp(1.35rem,2vw,1.6rem);
  font-weight:600;
  letter-spacing:-.02em;
  line-height:1.1;
  font-variant-numeric:lining-nums tabular-nums;
}
.cst-reachLabel{
  display:block;
  margin:5px 0 0;
  color:#5F5348;
  font-family:var(--lp-sans),var(--font-dm-sans), "DM Sans",system-ui,sans-serif;
  font-size:12.5px;
  line-height:1.4;
}
.cst-reachPlatforms{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:0;
  margin:14px 0 0;
  color:#8A7D70;
  font-family:var(--lp-sans),var(--font-dm-sans), "DM Sans",system-ui,sans-serif;
  font-size:12.5px;
  line-height:1.5;
}
.cst-reachPlatform{
  display:inline-flex;
  align-items:center;
  white-space:nowrap;
}
.cst-reachDot{
  display:inline-block;
  margin:0 .55em;
  color:#8A7D70;
}
.cst-reachPlatforms a{
  color:#5F5348;
  text-decoration:none;
  border-bottom:1px solid rgba(110,25,38,.18);
}
.cst-reachPlatforms a:hover{
  color:#6E1926;
  border-bottom-color:#6E1926;
}
.cst-reachCount{
  font-variant-numeric:lining-nums tabular-nums;
}
@media (max-width:720px){
  .cst-reachStats{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 12px;}
  .cst-langBadge{top:7px;left:7px;font-size:10.5px;padding:3px 7px;}
  .cst-reachPlatforms{gap:4px 14px;}
  .cst-reachDot{display:none;}
}
`;

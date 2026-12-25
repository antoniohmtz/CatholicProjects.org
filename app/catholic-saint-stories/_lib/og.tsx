import { ImageResponse } from "next/og";
import { SEO, type Lang } from "./seo";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

/* Load a Google Font subset for the glyphs we actually draw. Falls back to a
   system serif if the fetch fails, so the image never breaks the build. */
async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`,
    )).text();
    const m = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:opentype|truetype|woff)'\)/);
    if (!m) return null;
    return await (await fetch(m[1])).arrayBuffer();
  } catch { return null; }
}

export async function renderOg(lang: Lang) {
  const s = SEO[lang];
  const text = `${s.ogTitle}${s.ogSub}CATHOLIC SAINT STORIES A project of CatholicProjects.org Un proyecto de`;
  const [serif, serifItalic] = await Promise.all([
    googleFont("Cormorant Garamond", 600, text),
    googleFont("Cormorant Garamond", 500, text),
  ]);
  const fonts = [
    serif && { name: "Cormorant", data: serif, weight: 600 as const, style: "normal" as const },
    serifItalic && { name: "CormorantLight", data: serifItalic, weight: 500 as const, style: "normal" as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 600 | 500; style: "normal" }[];
  const ff = serif ? "Cormorant" : "Georgia, serif";
  const ffLight = serifItalic ? "CormorantLight" : "Georgia, serif";

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        padding: "64px 72px", background: "#120D09",
        color: "#F4ECDD", fontFamily: ff, position: "relative",
      }}>
        <div style={{ display: "flex", position: "absolute", left: 0, right: 0, top: 0, height: 3, background: "#C9A356" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: "0.22em", color: "#C9A356", textTransform: "uppercase" }}>
          <span>Catholic Saint Stories</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 72, lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.01em", maxWidth: 980 }}>{s.ogTitle}</div>
          <div style={{ marginTop: 18, fontSize: 28, color: "rgba(244,236,221,.78)", fontFamily: ffLight }}>{s.ogSub}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 22, color: "rgba(244,236,221,.6)" }}>
          <span>{lang === "en" ? "A project of CatholicProjects.org" : "Un proyecto de CatholicProjects.org"}</span>
          <span style={{ color: "#C9A356" }}>app.catholicprojects.org</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}

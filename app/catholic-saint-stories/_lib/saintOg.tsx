import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getSaint, type Saint } from "./saints";
import { saintNameLayout } from "./saintOgName";
import type { Lang } from "./seo";

export const SAINT_OG_SIZE = { width: 1200, height: 630 };
export const SAINT_OG_TYPE = "image/png";

const ART_FILES: Record<string, string> = {
  sebastian: "sebastian.jpg",
  "vincent-de-paul": "vincent-de-paul.jpg",
  "margaret-mary-alacoque": "margaret-mary-alacoque.jpg",
  "damien-of-molokai": "damien-of-molokai.jpg",
  "fulton-sheen": "fulton-sheen.jpg",
  "mary-mother-of-god": "mary-mother-of-god.jpg",
  joseph: "joseph.jpg",
  genesius: "genesius.jpg",
  "pier-giorgio-frassati": "pier-giorgio-frassati.jpg",
  "carlo-acutis": "carlo-acutis.jpg",
  "padre-pio": "padre-pio.jpg",
  "anthony-of-padua": "anthony-of-padua.jpg",
  "maximilian-kolbe": "maximilian-kolbe.jpg",
  "therese-of-lisieux": "therese-of-lisieux.jpg",
  "our-lady-of-guadalupe": "our-lady-of-guadalupe.jpg",
  "michael-the-archangel": "michael-the-archangel.jpg",
  "francis-of-assisi": "francis-of-assisi.jpg",
  "rita-of-cascia": "rita-of-cascia.jpg",
  "juan-diego": "juan-diego.jpg",
};

const HUB_ART = ["francis-of-assisi", "rita-of-cascia", "joseph"] as const;

function artPath(file: string) {
  return path.join(process.cwd(), "public/images/saint-stories/og-art/figures", file);
}

function fontPath(file: string) {
  return path.join(process.cwd(), "app/catholic-saint-stories/_lib/fonts", file);
}

async function dataUrl(file: string) {
  const bytes = await readFile(artPath(file));
  return `data:image/jpeg;base64,${bytes.toString("base64")}`;
}

async function loadFonts() {
  const [serif, sans, sansSemibold] = await Promise.all([
    readFile(fontPath("CormorantGaramond-Medium.ttf")),
    readFile(fontPath("DMSans-Medium.ttf")),
    readFile(fontPath("DMSans-SemiBold.ttf")),
  ]);
  return [
    { name: "Cormorant Garamond", data: serif, weight: 500 as const, style: "normal" as const },
    { name: "DM Sans", data: sans, weight: 500 as const, style: "normal" as const },
    { name: "DM Sans", data: sansSemibold, weight: 600 as const, style: "normal" as const },
  ];
}


function kicker() {
  return "Catholic Saint Stories";
}

function ArtPanel({ src, width }: { src: string; width: number }) {
  const innerWidth = width - 88;
  const innerHeight = 542;
  return (
    <div
      style={{
        width,
        height: 630,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#faf9f6",
        padding: 44,
      }}
    >
      <div
        style={{
          width: innerWidth,
          height: innerHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid #e4d8c4",
          background: "#faf9f6",
          padding: 18,
        }}
      >
        <img
          src={src}
          alt=""
          width={innerWidth - 36}
          height={innerHeight - 36}
          style={{ objectFit: "contain", width: innerWidth - 36, height: innerHeight - 36 }}
        />
      </div>
    </div>
  );
}

export async function renderSaintOgCard(lang: Lang, slug: string, name: string) {
  const fonts = await loadFonts();
  const artFile = ART_FILES[slug];
  const artSrc = artFile ? await dataUrl(artFile) : "";
  const hasArt = Boolean(artSrc);
  const nameFont = fonts.find((font) => font.name === "DM Sans" && font.weight === 600)?.data;
  if (!nameFont) throw new Error("DM Sans semibold is required for saint share images");
  const nameLayout = saintNameLayout(nameFont, name, hasArt ? 456 : 1040);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#faf9f6",
          color: "#1a1410",
        }}
      >
        {hasArt ? <ArtPanel src={artSrc} width={640} /> : null}
        <div
          style={{
            width: hasArt ? 560 : 1200,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: hasArt ? "56px 52px" : "56px 80px",
            background: "#faf9f6",
          }}
        >
          <div
            style={{
              fontFamily: "DM Sans",
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "#9e7328",
              marginBottom: 22,
            }}
          >
            {kicker()}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "DM Sans",
              fontSize: nameLayout.fontSize,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1.12,
              color: "#1a1410",
            }}
          >
            {nameLayout.lines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: "DM Sans",
              fontSize: 22,
              fontWeight: 500,
              color: "#5f5348",
            }}
          >
            CatholicProjects.org
          </div>
        </div>
      </div>
    ),
    { ...SAINT_OG_SIZE, fonts },
  );
}

export async function renderSaintOgImage(lang: Lang, saint: Saint) {
  return renderSaintOgCard(lang, saint.slug, saint[lang].name);
}

export async function renderSaintHubOgImage(lang: Lang) {
  const fonts = await loadFonts();
  const panels = [];
  for (const slug of HUB_ART) {
    const file = ART_FILES[slug];
    panels.push({ slug, src: file ? await dataUrl(file) : "" });
  }
  const title = lang === "es" ? "Historias de los Santos" : "Catholic Saint Stories";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#faf9f6",
        }}
      >
        <div style={{ display: "flex", width: 1200, height: 500 }}>
          {panels.map((panel) => (
            <div
              key={panel.slug}
              style={{
                width: 400,
                height: 500,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 28,
                background: "#faf9f6",
              }}
            >
              {panel.src ? (
                <div
                  style={{
                    width: 344,
                    height: 444,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #e4d8c4",
                    background: "#faf9f6",
                    padding: 16,
                  }}
                >
                  <img
                    src={panel.src}
                    alt=""
                    width={312}
                    height={412}
                    style={{ objectFit: "contain", width: 312, height: 412 }}
                  />
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 48px 28px",
          }}
        >
          <div
            style={{
              fontFamily: "Cormorant Garamond",
              fontSize: 42,
              fontWeight: 500,
              color: "#1a1410",
            }}
          >
            {title}
          </div>
          <div style={{ fontFamily: "DM Sans", fontSize: 20, fontWeight: 500, color: "#9e7328", marginTop: 6 }}>
            CatholicProjects.org
          </div>
        </div>
      </div>
    ),
    { ...SAINT_OG_SIZE, fonts },
  );
}

export function saintForOgSlug(slug: string) {
  return getSaint(slug);
}

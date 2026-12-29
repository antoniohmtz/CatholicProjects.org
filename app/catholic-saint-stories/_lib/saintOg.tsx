import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import { getSaint, type Saint } from "./saints";
import { saintNameLayout } from "./saintOgName";
import { SAINT_OG_PORTRAITS } from "./saintOgPortraits";
import type { Lang } from "./seo";

export const SAINT_OG_SIZE = { width: 1200, height: 630 };
export const SAINT_OG_TYPE = "image/png";

const CREAM = "#faf9f6";
const INK = "#1a1410";
const GOLD = "#9e7328";
const MUTED = "#5f5348";
const HAIRLINE = "#e4d8c4";

function fontPath(file: string) {
  return path.join(process.cwd(), "app/catholic-saint-stories/_lib/fonts", file);
}

async function loadFonts() {
  const [sans, sansSemibold] = await Promise.all([
    readFile(fontPath("DMSans-Medium.ttf")),
    readFile(fontPath("DMSans-SemiBold.ttf")),
  ]);
  return [
    { name: "DM Sans", data: sans, weight: 500 as const, style: "normal" as const },
    { name: "DM Sans", data: sansSemibold, weight: 600 as const, style: "normal" as const },
  ];
}

function feastLine(lang: Lang, feast: string) {
  const value = feast.trim();
  if (!value) return "";
  return lang === "es" ? `Fiesta ${value}` : `Feast day ${value}`;
}

async function portraitSrc(slug: string) {
  const portrait = SAINT_OG_PORTRAITS[slug];
  if (!portrait?.url) return null;
  try {
    const response = await fetch(portrait.url);
    if (!response.ok) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    const type = response.headers.get("content-type") || "image/jpeg";
    return {
      src: `data:${type};base64,${bytes.toString("base64")}`,
      credit: portrait.credit.trim(),
    };
  } catch {
    return null;
  }
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: CREAM,
        padding: 28,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          border: `1px solid ${HAIRLINE}`,
          background: CREAM,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function NameBlock({
  kicker,
  lines,
  fontSize,
  feast,
  align,
}: {
  kicker: string;
  lines: string[];
  fontSize: number;
  feast: string;
  align: "center" | "left";
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "DM Sans",
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: "0.14em",
          color: GOLD,
          marginBottom: 28,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: align === "center" ? "center" : "flex-start",
          fontFamily: "DM Sans",
          fontSize,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          lineHeight: 1.12,
          color: INK,
        }}
      >
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
      {feast ? (
        <div
          style={{
            marginTop: 26,
            fontFamily: "DM Sans",
            fontSize: 24,
            fontWeight: 500,
            color: MUTED,
          }}
        >
          {feast}
        </div>
      ) : null}
      <div
        style={{
          marginTop: feast ? 18 : 28,
          fontFamily: "DM Sans",
          fontSize: 20,
          fontWeight: 500,
          color: GOLD,
        }}
      >
        CatholicProjects.org
      </div>
    </div>
  );
}

export async function renderSaintOgImage(lang: Lang, saint: Saint) {
  const fonts = await loadFonts();
  const nameFont = fonts.find((font) => font.name === "DM Sans" && font.weight === 600)?.data;
  if (!nameFont) throw new Error("DM Sans semibold is required for saint share images");
  const portrait = await portraitSrc(saint.slug);
  const name = saint[lang].name;
  const feast = feastLine(lang, saint[lang].feast);
  const nameLayout = saintNameLayout(nameFont, name, portrait ? 520 : 980);
  const kicker = "Catholic Saint Stories";

  return new ImageResponse(
    (
      <Frame>
        {portrait ? (
          <div style={{ display: "flex", width: "100%", height: "100%" }}>
            <div
              style={{
                width: 520,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "36px 28px 28px",
              }}
            >
              <img
                src={portrait.src}
                alt=""
                width={440}
                height={460}
                style={{ objectFit: "contain", width: 440, height: 460 }}
              />
              {portrait.credit ? (
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: "DM Sans",
                    fontSize: 14,
                    fontWeight: 500,
                    color: MUTED,
                  }}
                >
                  {portrait.credit}
                </div>
              ) : null}
            </div>
            <div
              style={{
                width: 624,
                height: "100%",
                display: "flex",
                padding: "48px 56px",
              }}
            >
              <NameBlock
                kicker={kicker}
                lines={nameLayout.lines}
                fontSize={nameLayout.fontSize}
                feast={feast}
                align="left"
              />
            </div>
          </div>
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "48px 72px",
            }}
          >
            <NameBlock
              kicker={kicker}
              lines={nameLayout.lines}
              fontSize={nameLayout.fontSize}
              feast={feast}
              align="center"
            />
          </div>
        )}
      </Frame>
    ),
    { ...SAINT_OG_SIZE, fonts },
  );
}

export async function renderSaintHubOgImage(lang: Lang) {
  const fonts = await loadFonts();
  const title = lang === "es" ? "Historias de los Santos" : "Catholic Saint Stories";
  return new ImageResponse(
    (
      <Frame>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "48px 72px",
          }}
        >
          <NameBlock
            kicker="Catholic Saint Stories"
            lines={[title]}
            fontSize={56}
            feast=""
            align="center"
          />
        </div>
      </Frame>
    ),
    { ...SAINT_OG_SIZE, fonts },
  );
}

export function saintForOgSlug(slug: string) {
  return getSaint(slug);
}

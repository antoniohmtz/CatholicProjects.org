import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "CatholicProjects.org — free Catholic printables and lives of the saints";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#1A1410",
          color: "#F4ECDD",
        }}
      >
        <div style={{ display: "flex", color: "#C9A24B", fontSize: 24, letterSpacing: "0.22em" }}>
          CATHOLICPROJECTS.ORG
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, fontWeight: 600 }}>
            Fresh, free Catholic resources
          </div>
          <div style={{ display: "flex", fontSize: 36, color: "#E6C97F" }}>
            and saint films for the feeds where young people live
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "rgba(244,236,221,0.72)" }}>
          Always free · English & Español
        </div>
      </div>
    ),
    size,
  );
}

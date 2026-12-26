import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Free Catholic CCD worksheets for catechists and families from CatholicProjects.org";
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
          background: "#FAF9F6",
          color: "#1A1410",
        }}
      >
        <div style={{ display: "flex", color: "#7A1E2B", fontSize: 24, letterSpacing: "0.18em" }}>
          FOR CATECHISTS AND PARISHIONERS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 60, lineHeight: 1.08, fontWeight: 600 }}>
            Fresh, free Catholic resources
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#3D342E" }}>
            Ready-to-print pages in English and Spanish
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#7A1E2B" }}>
          CatholicProjects.org
        </div>
      </div>
    ),
    size,
  );
}

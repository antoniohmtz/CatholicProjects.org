import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#6E1926",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 64 64">
          <path d="M29.2 8.5h5.6v11.2H46v5.6H34.8V40H29.2V25.3H18v-5.6h11.2V8.5Z" fill="#C9A24D" />
          <path d="M12.5 44.2c6.6-3.2 12.4-4.4 19.5-4.4s12.9 1.2 19.5 4.4v9.2c-6.6-2.6-12.4-3.6-19.5-3.6s-12.9 1-19.5 3.6v-9.2Z" fill="#C9A24D" />
          <path d="M32 39.8v13.6" fill="none" stroke="#6E1926" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";
import { displayResourceTitle } from "./printableKind";
import { getPublishedPrintable, printablePreviewUrls } from "./publicPrintables";
import type { ResourceLang } from "./resources";
import { SITE } from "./siteSeo";

export const printableOgSize = { width: 1200, height: 630 };
export const printableOgContentType = "image/png";

function absolutePreviewUrl(path: string) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function renderPrintableOgImage(slug: string, lang: ResourceLang) {
  const resource = await getPublishedPrintable(slug);
  const title = resource ? displayResourceTitle(resource, lang) : "CatholicProjects.org";
  const preview = resource ? printablePreviewUrls(resource, lang).color : "";
  const src = absolutePreviewUrl(preview);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf9f6",
          padding: 36,
        }}
      >
        {src ? (
          // ImageResponse rasterizes this cover to PNG for WhatsApp and Facebook.
          <img
            src={src}
            alt=""
            width={520}
            height={558}
            style={{ objectFit: "contain", width: 520, height: 558 }}
          />
        ) : (
          <div
            style={{
              display: "flex",
              color: "#1a1410",
              fontSize: 42,
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {title}
          </div>
        )}
      </div>
    ),
    printableOgSize,
  );
}

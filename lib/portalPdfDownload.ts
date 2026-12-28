import { writePortalAccessCookie } from "./portalAuth";
import { getSupabaseBrowser } from "./supabaseBrowser";

function filenameFromDisposition(header: string | null, fallback: string) {
  if (!header) return fallback;
  const utf = header.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf?.[1]) {
    try {
      return decodeURIComponent(utf[1]);
    } catch {
      return utf[1];
    }
  }
  const plain = header.match(/filename="([^"]+)"/i) || header.match(/filename=([^;]+)/i);
  return plain?.[1]?.trim() || fallback;
}

export async function downloadPortalPdf(href: string, fallbackName: string) {
  const supabase = getSupabaseBrowser();
  const session = supabase ? (await supabase.auth.getSession()).data.session : null;
  const token = session?.access_token || "";
  if (token) writePortalAccessCookie(token);

  const headers = new Headers();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(href, {
    method: "GET",
    headers,
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("download_failed");
  }

  const blob = await response.blob();
  const type = (response.headers.get("content-type") || blob.type || "").toLowerCase();
  if (!type.includes("application/pdf") && blob.type && !blob.type.includes("pdf")) {
    throw new Error("download_failed");
  }

  const filename = filenameFromDisposition(response.headers.get("content-disposition"), fallbackName);
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

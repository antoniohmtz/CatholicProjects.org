"use client";

import { track } from "@vercel/analytics";
import { getSupabaseBrowser } from "./supabaseBrowser";

export type PrintableAction = "print" | "download";

export async function logPrintableDownload({
  slug,
  title,
  action,
  lang,
}: {
  slug: string;
  title: string;
  action: PrintableAction;
  lang: "en" | "es";
}) {
  try {
    track("printable_download", { slug, action, lang });
  } catch {
    // Analytics must never block printing or opening a sheet.
  }

  try {
    const supabase = getSupabaseBrowser();
    const session = supabase ? (await supabase.auth.getSession()).data.session : null;
    await fetch("/api/printables/download", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
      },
      body: JSON.stringify({
        resource_slug: slug,
        resource_title: title,
        action_type: action,
        language: lang,
      }),
    });
  } catch {
    // Logging fails open so a missing table or network never blocks the sheet.
  }
}

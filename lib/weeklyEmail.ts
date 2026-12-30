import { getSupabaseBrowser } from "./supabaseBrowser";

export async function saveWeeklyEmailOptIn(optedIn: boolean) {
  const supabase = getSupabaseBrowser();
  const session = supabase ? (await supabase.auth.getSession()).data.session : null;
  if (!session?.access_token) return;

  try {
    await fetch("/api/portal/weekly-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify({ opted_in: optedIn }),
    });
  } catch {
    // Consent storage must never block sign-in or download.
  }
}

import { redirect } from "next/navigation";

export default function LoginRedirectPage({
  searchParams,
}: {
  searchParams?: { next?: string };
}) {
  const next = searchParams?.next;
  redirect(next ? `/portal/login?next=${encodeURIComponent(next)}` : "/portal/login?next=/portal");
}

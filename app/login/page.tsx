import { redirect } from "next/navigation";

export const metadata = {
  title: { absolute: "Sign in | Catholic Projects" },
  robots: { index: false, follow: false },
};

export default function LoginRedirectPage({
  searchParams,
}: {
  searchParams?: { next?: string };
}) {
  const next = searchParams?.next;
  redirect(next ? `/portal/login?next=${encodeURIComponent(next)}` : "/portal/login?next=/portal");
}

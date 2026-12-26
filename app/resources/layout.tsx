import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { PORTAL_HOME, PORTAL_LIBRARY_LAUNCHED } from "../../lib/portal";

export default function ResourcesLayout({ children }: { children: ReactNode }) {
  if (!PORTAL_LIBRARY_LAUNCHED) redirect(PORTAL_HOME);
  return children;
}

"use client";

import { usePathname } from "next/navigation";
import { isSpanishPath } from "./languageRoutes";

export type Lang = "en" | "es";

export function useSiteLang() {
  const pathname = usePathname() || "/";
  return isSpanishPath(pathname) ? "es" : "en";
}

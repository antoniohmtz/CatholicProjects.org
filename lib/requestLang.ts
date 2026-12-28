import { headers } from "next/headers";

export function requestLang(): "en" | "es" {
  return headers().get("x-cp-lang") === "es" ? "es" : "en";
}

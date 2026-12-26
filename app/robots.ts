import type { MetadataRoute } from "next";
import { PORTAL_LIBRARY_LAUNCHED } from "../lib/portal";
import { SITE } from "./catholic-saint-stories/_lib/seo";

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/dashboard/", "/admin/", "/login", "/portal/", "/auth/"];
  if (!PORTAL_LIBRARY_LAUNCHED) disallow.push("/resources");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}

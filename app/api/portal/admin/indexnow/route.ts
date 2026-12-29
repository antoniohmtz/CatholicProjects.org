import { adminResponse, isAdminAccess, requireAdminService } from "../../../../../lib/adminAccess";
import { pingIndexNow, printableIndexNowUrls } from "../../../../../lib/indexnow";
import { isResourceCategorySlug } from "../../../../../lib/publicPrintables";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const access = await requireAdminService(request);
  if (!isAdminAccess(access)) return access;

  try {
    const body = (await request.json()) as { slug?: unknown; category?: unknown };
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "";
    if (!slug || !isResourceCategorySlug(category)) {
      return adminResponse({ ok: false, error: "invalid" }, 400);
    }

    if (process.env.VERCEL_ENV === "production") {
      const result = await pingIndexNow(printableIndexNowUrls(category, slug));
      if (!result.ok) {
        console.log(`[indexnow] admin ping failed: ${result.error ?? "unknown error"}`);
      }
    }

    return adminResponse({ ok: true });
  } catch (caught) {
    const message = caught instanceof Error ? caught.message : "unknown error";
    console.log(`[indexnow] admin ping failed: ${message}`);
    return adminResponse({ ok: true });
  }
}

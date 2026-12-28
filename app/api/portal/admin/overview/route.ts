import { adminResponse, isAdminAccess, requireAdminService } from "../../../../../lib/adminAccess";
import { loadAdminOverview } from "../../../../../lib/adminData";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const access = await requireAdminService(request);
  if (!isAdminAccess(access)) return access;

  try {
    const overview = await loadAdminOverview(access.service);
    return adminResponse({ ok: true, overview });
  } catch {
    return adminResponse({ ok: false, error: "unavailable" }, 503);
  }
}

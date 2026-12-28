import { adminResponse, isAdminAccess, requireAdminService } from "../../../../../lib/adminAccess";
import { loadAdminMembers } from "../../../../../lib/adminData";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const access = await requireAdminService(request);
  if (!isAdminAccess(access)) return access;

  try {
    const result = await loadAdminMembers(access.service);
    return adminResponse({ ok: true, members: result.members, available: result.available });
  } catch {
    return adminResponse({ ok: false, error: "unavailable", members: [] }, 503);
  }
}

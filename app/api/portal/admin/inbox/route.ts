import { adminResponse, isAdminAccess, requireAdminService } from "../../../../../lib/adminAccess";
import { loadAdminInbox } from "../../../../../lib/adminData";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const access = await requireAdminService(request);
  if (!isAdminAccess(access)) return access;

  try {
    const inbox = await loadAdminInbox(access.service);
    return adminResponse({ ok: true, ...inbox });
  } catch {
    return adminResponse(
      { ok: false, error: "unavailable", requests: [], subscribers: [], feedback: [] },
      503,
    );
  }
}

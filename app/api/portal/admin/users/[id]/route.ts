import { adminResponse, isAdminAccess, requireAdminService } from "../../../../../../lib/adminAccess";
import { loadAdminMemberDetail } from "../../../../../../lib/adminData";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const access = await requireAdminService(request);
  if (!isAdminAccess(access)) return access;

  const id = decodeURIComponent(params.id || "").trim();
  if (!UUID_RE.test(id)) {
    return adminResponse({ ok: false, error: "invalid_id" }, 400);
  }

  try {
    const detail = await loadAdminMemberDetail(access.service, id);
    if (!detail.member) {
      return adminResponse({ ok: false, error: "not_found" }, 404);
    }
    return adminResponse({ ok: true, member: detail.member, downloads: detail.downloads });
  } catch {
    return adminResponse({ ok: false, error: "unavailable" }, 503);
  }
}

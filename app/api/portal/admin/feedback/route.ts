import { adminResponse, isAdminAccess, requireAdminService } from "../../../../../lib/adminAccess";
import { updateFeedbackStatus } from "../../../../../lib/adminData";
import { isPortalFeedbackStatus } from "../../../../../lib/portal";

export const dynamic = "force-dynamic";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function PATCH(request: Request) {
  const access = await requireAdminService(request);
  if (!isAdminAccess(access)) return access;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return adminResponse({ ok: false, error: "invalid_json" }, 400);
  }

  const payload = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const id = typeof payload.id === "string" ? payload.id.trim() : "";
  const status = typeof payload.status === "string" ? payload.status.trim() : "";

  if (!UUID_RE.test(id) || !isPortalFeedbackStatus(status)) {
    return adminResponse({ ok: false, error: "invalid_input" }, 400);
  }

  try {
    const result = await updateFeedbackStatus(access.service, id, status);
    if (result.ok === false) {
      return adminResponse({ ok: false, error: result.error }, result.status);
    }
    return adminResponse({ ok: true, id, status });
  } catch {
    return adminResponse({ ok: false, error: "unavailable" }, 503);
  }
}

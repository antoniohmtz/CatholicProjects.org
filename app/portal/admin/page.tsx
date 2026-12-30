import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminGate from "../../../components/AdminGate";
import PortalGate from "../../../components/PortalGate";
import { PORTAL_ADMIN, PORTAL_HOME, portalLoginHref } from "../../../lib/portal";
import { PORTAL_ACCESS_COOKIE } from "../../../lib/portalAuth";
import { getSignedInAuthFromToken } from "../../../lib/portalServerAuth";
import AdminDashboard from "./AdminDashboard";

export const metadata = {
  title: { absolute: "Admin Dashboard | Catholic Projects" },
  description: "Private CatholicProjects.org admin dashboard and worksheet library.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function PortalAdminPage() {
  const token = cookies().get(PORTAL_ACCESS_COOKIE)?.value || "";
  if (!token) redirect(portalLoginHref(PORTAL_ADMIN));
  const auth = await getSignedInAuthFromToken(token);
  if (!auth) redirect(portalLoginHref(PORTAL_ADMIN));
  if (!auth.admin) redirect(PORTAL_HOME);

  return (
    <PortalGate>
      <AdminGate>
        <AdminDashboard />
      </AdminGate>
    </PortalGate>
  );
}

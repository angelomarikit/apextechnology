import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth/session";
import { canAccessAdmin } from "@/lib/permissions/check";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

const DEMO_PROFILE = {
  fullName: "Demo Administrator",
  email: "admin@apextechnology.ph",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const configured = isSupabaseConfigured();
  const session = configured ? await getSession() : null;

  if (configured) {
    if (!session) {
      redirect("/login?next=/admin");
    }
    if (!canAccessAdmin(session.role)) {
      redirect("/forbidden");
    }
  }

  const userName = session?.fullName ?? DEMO_PROFILE.fullName;
  const userEmail = session?.email ?? DEMO_PROFILE.email;

  return (
    <DashboardShell
      variant="admin"
      homeHref="/admin"
      notificationsHref="/admin/notifications"
      settingsHref="/admin/settings"
      userName={userName}
      userEmail={userEmail}
      demoMode={!configured}
    >
      {children}
    </DashboardShell>
  );
}

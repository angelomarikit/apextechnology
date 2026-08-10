import { redirect } from "next/navigation";

import { HelpAssistant } from "@/components/dashboard/help-assistant";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

const DEMO_PROFILE = {
  fullName: "Demo Customer",
  email: "demo@apextechnology.ph",
};

export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const configured = isSupabaseConfigured();
  const session = configured ? await getSession() : null;

  if (configured && !session) {
    redirect("/login?next=/dashboard");
  }

  const userName = session?.fullName ?? DEMO_PROFILE.fullName;
  const userEmail = session?.email ?? DEMO_PROFILE.email;

  return (
    <DashboardShell
      variant="customer"
      homeHref="/dashboard"
      notificationsHref="/dashboard/notifications"
      settingsHref="/dashboard/settings"
      userName={userName}
      userEmail={userEmail}
      demoMode={!configured}
    >
      {children}
      <HelpAssistant />
    </DashboardShell>
  );
}

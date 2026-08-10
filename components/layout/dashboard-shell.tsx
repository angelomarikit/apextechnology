"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { DashboardMobileNav } from "@/components/layout/dashboard-mobile-nav";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { createClient } from "@/lib/supabase/client";
import { adminNav, customerNav } from "@/lib/constants/navigation";

type DashboardShellProps = {
  variant: "customer" | "admin";
  homeHref: string;
  notificationsHref: string;
  settingsHref: string;
  userName?: string | null;
  userEmail?: string;
  demoMode?: boolean;
  children: React.ReactNode;
};

export function DashboardShell({
  variant,
  homeHref,
  notificationsHref,
  settingsHref,
  userName,
  userEmail,
  demoMode = false,
  children,
}: DashboardShellProps) {
  const [collapsed, setCollapsed] = React.useState(false);
  const router = useRouter();
  const navItems = variant === "customer" ? customerNav : adminNav;

  const handleSignOut = React.useCallback(async () => {
    if (demoMode) {
      toast.info("You're viewing a demo preview", {
        description: "Connect Supabase to enable real authentication.",
      });
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error("Could not sign out", { description: error.message });
      return;
    }

    toast.success("Signed out");
    router.push("/login");
    router.refresh();
  }, [demoMode, router]);

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar
        items={navItems}
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
        variant={variant}
      />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <DashboardMobileNav items={navItems} homeHref={homeHref} />
        <DashboardTopbar
          userName={userName}
          userEmail={userEmail}
          notificationsHref={notificationsHref}
          settingsHref={settingsHref}
          onSignOut={handleSignOut}
        />
        {demoMode ? (
          <div className="border-b border-warning/30 bg-warning/10 px-4 py-2 text-center text-xs font-medium text-warning sm:px-6">
            Preview mode with demo data — connect Supabase to enable live accounts and data.
          </div>
        ) : null}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[90rem]">{children}</div>
        </main>
      </div>
    </div>
  );
}

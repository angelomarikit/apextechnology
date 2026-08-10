import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";

import { SettingsForm } from "./settings-form";

export const metadata: Metadata = {
  title: "Settings",
};

export default function CustomerSettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        description="Manage your profile, notification preferences, and account security."
      />
      <SettingsForm />
    </div>
  );
}

import type { Metadata } from "next";

import { AdminSettingsForm } from "./admin-settings-form";

export const metadata: Metadata = {
  title: "Admin Settings",
};

export default function AdminSettingsPage() {
  return <AdminSettingsForm />;
}

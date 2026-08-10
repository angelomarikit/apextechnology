import type { Metadata } from "next";

import { NotificationsList } from "@/app/(customer)/dashboard/notifications/notifications-list";
import { getCustomerPortalData } from "@/lib/data/customer-portal";

export const metadata: Metadata = {
  title: "Notifications",
};

export default async function CustomerNotificationsPage() {
  const { notifications } = await getCustomerPortalData();
  return <NotificationsList initial={notifications} />;
}

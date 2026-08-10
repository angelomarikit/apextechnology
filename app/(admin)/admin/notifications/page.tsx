import type { Metadata } from "next";
import { Bell, CheckCheck } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utilities/cn";
import { demoActivityFeed } from "@/lib/demo/admin-data";
import { formatRelative } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Notifications",
};

export default function AdminNotificationsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Notifications"
        description="System and account activity across the platform."
        actions={
          <Button variant="outline">
            <CheckCheck className="mr-2 size-4" />
            Mark all as read
          </Button>
        }
      />

      {demoActivityFeed.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications yet" />
      ) : (
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-card">
          {demoActivityFeed.map((activity, index) => (
            <div
              key={activity.id}
              className={cn("flex items-start gap-3 p-4", index === 0 && "bg-accent/5")}
            >
              <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Bell className="size-4" />
              </div>
              <div className="flex flex-1 flex-col gap-0.5">
                <p className="text-sm text-foreground">
                  <span className="font-medium">{activity.actor}</span> {activity.action}{" "}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <span className="text-xs text-muted-foreground">{formatRelative(activity.at)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

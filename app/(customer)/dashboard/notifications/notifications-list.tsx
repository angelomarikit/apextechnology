"use client";

import * as React from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { demoNotifications } from "@/lib/demo/dashboard-data";
import { cn } from "@/lib/utilities/cn";
import { formatRelative } from "@/lib/utilities/format";

type Notification = (typeof demoNotifications)[number];

export function NotificationsList({ initial }: { initial: Notification[] }) {
  const [items, setItems] = React.useState(initial);
  const unreadCount = items.filter((item) => !item.isRead).length;

  const markAllRead = () => {
    setItems((current) => current.map((item) => ({ ...item, isRead: true })));
    toast.success("All notifications marked as read");
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Notifications"
        description={
          unreadCount > 0
            ? `You have ${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}.`
            : "You're all caught up."
        }
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={markAllRead}
            disabled={unreadCount === 0}
          >
            Mark all as read
          </Button>
        }
      />

      {items.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" />
      ) : (
        <Card>
          <CardContent className="flex flex-col divide-y divide-border p-0">
            {items.map((notification) => (
              <Link
                key={notification.id}
                href={notification.link}
                onClick={() =>
                  setItems((current) =>
                    current.map((item) =>
                      item.id === notification.id
                        ? { ...item, isRead: true }
                        : item
                    )
                  )
                }
                className={cn(
                  "flex items-start gap-3 p-4 transition-colors hover:bg-muted/40",
                  !notification.isRead && "bg-accent/5"
                )}
              >
                <div
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full",
                    !notification.isRead ? "bg-accent" : "bg-transparent"
                  )}
                />
                <div className="flex flex-1 flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {notification.title}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {formatRelative(notification.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {notification.body}
                  </p>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

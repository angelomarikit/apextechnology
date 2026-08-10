import type { Metadata } from "next";
import { MessageSquare } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { demoAdminMessages } from "@/lib/demo/admin-data";
import { formatRelative } from "@/lib/utilities/format";
import { cn } from "@/lib/utilities/cn";

export const metadata: Metadata = {
  title: "Messages",
};

export default function AdminMessagesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Messages"
        description="Customer conversations across all active projects."
      />

      {demoAdminMessages.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No conversations yet" />
      ) : (
        <Card>
          <CardContent className="flex flex-col divide-y divide-border p-0">
            {demoAdminMessages.map((thread) => (
              <div
                key={thread.id}
                className={cn(
                  "flex items-start justify-between gap-3 p-4 transition-colors hover:bg-muted/40",
                  thread.unread && "bg-accent/5"
                )}
              >
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{thread.subject}</span>
                    {thread.unread ? <span className="size-2 rounded-full bg-accent" /> : null}
                  </div>
                  <span className="text-xs text-muted-foreground">{thread.customerName}</span>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground">
                    {formatRelative(thread.lastMessageAt)}
                  </span>
                  {thread.unread ? <Badge variant="accent">Unread</Badge> : null}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

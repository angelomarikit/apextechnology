"use client";

import * as React from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { formatDate } from "@/lib/utilities/format";
import type { DemoApproval } from "@/lib/demo/dashboard-data";

export function ProjectApprovals({
  initial,
}: {
  initial: DemoApproval[];
}) {
  const [items, setItems] = React.useState(initial);

  const updateStatus = (id: string, status: string, title: string) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item))
    );
    toast.success(title, {
      description: "Your decision was recorded for the project team.",
    });
  };

  if (items.length === 0) {
    return <EmptyState icon={CheckCircle2} title="No approvals requested" />;
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((approval) => (
        <div
          key={approval.id}
          className="flex flex-col gap-2 rounded-md border border-border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-foreground">
              {approval.title}
            </span>
            <StatusBadge status={approval.status} />
          </div>
          <p className="text-sm text-muted-foreground">{approval.description}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Requested {formatDate(approval.requestedAt)}</span>
            <span>Due {formatDate(approval.dueDate)}</span>
          </div>
          {approval.status === "pending" ? (
            <div className="mt-1 flex gap-2">
              <Button
                size="sm"
                onClick={() =>
                  updateStatus(approval.id, "approved", "Deliverable approved")
                }
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  updateStatus(
                    approval.id,
                    "changes_requested",
                    "Changes requested"
                  )
                }
              >
                Request changes
              </Button>
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

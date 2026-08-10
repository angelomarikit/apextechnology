"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { demoApprovals } from "@/lib/demo/dashboard-data";
import { formatDate } from "@/lib/utilities/format";

type Approval = (typeof demoApprovals)[number];

export function ApprovalsList({ initial }: { initial: Approval[] }) {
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
    return (
      <EmptyState
        icon={CheckCircle2}
        title="Nothing to approve"
        description="You're all caught up."
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((approval) => (
        <Card key={approval.id}>
          <CardContent className="flex flex-col gap-3 p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-foreground">
                  {approval.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {approval.projectTitle}
                </span>
              </div>
              <StatusBadge status={approval.status} />
            </div>
            <p className="text-sm text-muted-foreground">{approval.description}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>Requested {formatDate(approval.requestedAt)}</span>
              <span>Due {formatDate(approval.dueDate)}</span>
            </div>
            {approval.status === "pending" ? (
              <div className="flex gap-2 pt-1">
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
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

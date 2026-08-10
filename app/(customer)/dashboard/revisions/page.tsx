import type { Metadata } from "next";
import { RefreshCw } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { demoRevisions } from "@/lib/demo/dashboard-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Revisions",
};

export default function CustomerRevisionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Revisions"
        description="Track revision requests you've submitted across your projects."
      />

      {demoRevisions.length === 0 ? (
        <EmptyState
          icon={RefreshCw}
          title="No revisions requested"
          description="Revision requests you submit from a project will appear here."
        />
      ) : (
        <div className="flex flex-col gap-4">
          {demoRevisions.map((revision) => (
            <Card key={revision.id}>
              <CardContent className="flex flex-col gap-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-foreground">{revision.title}</span>
                    <span className="text-xs text-muted-foreground">{revision.projectTitle}</span>
                  </div>
                  <StatusBadge status={revision.status} />
                </div>
                <p className="text-sm text-muted-foreground">{revision.description}</p>
                <span className="text-xs text-muted-foreground">
                  Requested {formatDate(revision.requestedAt)}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

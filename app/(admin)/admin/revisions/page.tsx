import type { Metadata } from "next";
import { RefreshCw } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { demoAdminRevisions } from "@/lib/demo/admin-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Revisions",
};

export default function AdminRevisionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Revisions"
        description="Revision requests submitted by customers across all projects."
      />

      {demoAdminRevisions.length === 0 ? (
        <EmptyState icon={RefreshCw} title="No revisions yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Requested</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoAdminRevisions.map((revision) => (
              <TableRow key={revision.id}>
                <TableCell className="font-medium">{revision.title}</TableCell>
                <TableCell className="text-muted-foreground">{revision.customerName}</TableCell>
                <TableCell className="text-muted-foreground">{revision.projectTitle}</TableCell>
                <TableCell>
                  <StatusBadge status={revision.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">{formatDate(revision.requestedAt)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

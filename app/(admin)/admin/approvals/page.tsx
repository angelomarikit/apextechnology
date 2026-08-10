import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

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
import { demoAdminApprovals } from "@/lib/demo/admin-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Approvals",
};

export default function AdminApprovalsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Approvals"
        description="Deliverables awaiting or completed customer sign-off."
      />

      {demoAdminApprovals.length === 0 ? (
        <EmptyState icon={CheckCircle2} title="No approvals yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Requested</TableHead>
              <TableHead>Due</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoAdminApprovals.map((approval) => (
              <TableRow key={approval.id}>
                <TableCell className="font-medium">{approval.title}</TableCell>
                <TableCell className="text-muted-foreground">{approval.customerName}</TableCell>
                <TableCell className="text-muted-foreground">{approval.projectTitle}</TableCell>
                <TableCell>
                  <StatusBadge status={approval.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">{formatDate(approval.requestedAt)}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(approval.dueDate)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

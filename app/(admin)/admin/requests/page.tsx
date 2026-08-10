import type { Metadata } from "next";
import { ClipboardList, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { demoServiceRequests } from "@/lib/demo/dashboard-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Customer requests",
};

const TYPE_LABELS: Record<string, string> = {
  new_service: "New service",
  task: "Task",
  change: "Change",
  support_related: "Support related",
  other: "Other",
};

export default function AdminRequestsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Customer requests"
        description="Service and task requests submitted by customers. Assign and track these for the delivery team."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search requests…" className="pl-9" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="submitted">Submitted</SelectItem>
            <SelectItem value="in_review">In review</SelectItem>
            <SelectItem value="in_progress">In progress</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {demoServiceRequests.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No customer requests"
          description="New requests from the customer portal will appear here."
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Request</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submitted</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoServiceRequests.map((request) => (
              <TableRow key={request.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium">{request.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {request.requestNumber}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">
                    {TYPE_LABELS[request.requestType] ?? request.requestType}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {request.serviceName}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {request.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <StatusBadge status={request.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(request.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

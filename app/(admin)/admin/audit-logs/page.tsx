import type { Metadata } from "next";
import { ScrollText, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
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
import { demoAuditLogs } from "@/lib/demo/admin-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Audit Logs",
};

export default function AdminAuditLogsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Audit logs"
        description="A record of sensitive actions taken across the platform."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by actor or action…" className="pl-9" disabled />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="Actor" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All actors</SelectItem>
            <SelectItem value="team">Team members</SelectItem>
            <SelectItem value="system">System</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {demoAuditLogs.length === 0 ? (
        <EmptyState icon={ScrollText} title="No audit log entries yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Actor</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Target</TableHead>
              <TableHead>IP address</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoAuditLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell className="font-medium">{log.actor}</TableCell>
                <TableCell className="text-muted-foreground">{log.action}</TableCell>
                <TableCell className="text-muted-foreground">{log.target}</TableCell>
                <TableCell className="text-muted-foreground">{log.ip}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(log.at, { hour: "2-digit", minute: "2-digit" })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

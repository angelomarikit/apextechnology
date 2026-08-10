import type { Metadata } from "next";
import Link from "next/link";
import { LifeBuoy, Plus } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getCustomerPortalData } from "@/lib/data/customer-portal";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Support",
};

export default async function CustomerSupportPage() {
  const { tickets, source } = await getCustomerPortalData();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Support"
        description={
          source === "live"
            ? "Track support tickets and get help from the Apex Technology team."
            : "Sample tickets shown in preview mode."
        }
        actions={
          <Button asChild>
            <Link href="/dashboard/support/new">
              <Plus className="mr-1 size-4" />
              New ticket
            </Link>
          </Button>
        }
      />

      {tickets.length === 0 ? (
        <EmptyState
          icon={LifeBuoy}
          title="No support tickets"
          description="Need help? Open a new ticket and our team will respond shortly."
          action={
            <Button asChild>
              <Link href="/dashboard/support/new">Open a ticket</Link>
            </Button>
          }
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell>
                  <Link
                    href={`/dashboard/support/${ticket.id}`}
                    className="font-medium text-accent hover:underline"
                  >
                    {ticket.ticketNumber}
                  </Link>
                </TableCell>
                <TableCell className="max-w-xs truncate text-foreground">
                  {ticket.subject}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">
                    {ticket.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <StatusBadge status={ticket.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(ticket.updatedAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

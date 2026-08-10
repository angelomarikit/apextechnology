import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCustomerTicketById } from "@/lib/data/customer-portal";
import { formatDate, formatRelative } from "@/lib/utilities/format";

import { TicketReplyForm } from "./ticket-reply-form";

export const metadata: Metadata = {
  title: "Ticket Details",
};

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { ticket } = await getCustomerTicketById(id);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2">
          <Link href="/dashboard/support">
            <ArrowLeft className="mr-1 size-4" />
            Back to support
          </Link>
        </Button>
        <PageHeader
          title={ticket.subject}
          description={`${ticket.ticketNumber} · Opened ${formatDate(ticket.createdAt)}`}
          actions={
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="capitalize">
                {ticket.priority}
              </Badge>
              <StatusBadge status={ticket.status} />
            </div>
          }
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {ticket.messages.map((message, index) => (
            <div
              key={index}
              className={`flex flex-col gap-1 rounded-md border p-4 text-sm ${
                message.isTeam
                  ? "border-border bg-muted/40"
                  : "border-accent/30 bg-accent/5"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-foreground">{message.from}</span>
                <span className="text-xs text-muted-foreground">
                  {formatRelative(message.at)}
                </span>
              </div>
              <p className="text-muted-foreground">{message.body}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {ticket.status !== "closed" ? (
        <TicketReplyForm ticketId={ticket.id} />
      ) : null}
    </div>
  );
}

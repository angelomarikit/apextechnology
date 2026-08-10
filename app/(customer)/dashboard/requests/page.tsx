import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList } from "lucide-react";

import { PayRequestButton } from "@/components/dashboard/pay-request-button";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getCustomerPortalData } from "@/lib/data/customer-portal";
import { formatCurrency, formatRelative } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Requests",
};

const TYPE_LABELS: Record<string, string> = {
  new_service: "New service",
  task: "Task",
  change: "Change",
  support_related: "Support related",
  other: "Other",
};

export default async function CustomerRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  const { payment } = await searchParams;
  const { requests, source } = await getCustomerPortalData();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Requests"
        description={
          source === "live"
            ? "Ask for tasks, changes, or new services — then pay securely with PayMongo when needed."
            : "Sample requests shown in preview mode."
        }
        actions={
          <Button asChild>
            <Link href="/dashboard/requests/new">New request</Link>
          </Button>
        }
      />

      {payment === "cancelled" ? (
        <div className="rounded-md border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning">
          Checkout was cancelled. Your request is still saved — you can pay anytime below.
        </div>
      ) : null}

      {requests.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No requests yet"
          description="Need something done on your plan? Submit a request and we'll take it from there."
          action={
            <Button asChild>
              <Link href="/dashboard/requests/new">New request</Link>
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-3">
          {requests.map((request) => {
            const paymentStatus =
              (request as { paymentStatus?: string }).paymentStatus ?? "unpaid";
            const amountCentavos = (request as { amountCentavos?: number | null })
              .amountCentavos;
            const needsPayment =
              paymentStatus === "unpaid" || paymentStatus === "pending";

            return (
              <Card key={request.id}>
                <CardContent className="flex flex-col gap-3 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {request.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {request.requestNumber} · {request.serviceName} ·{" "}
                        {formatRelative(request.createdAt)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">
                        {TYPE_LABELS[request.requestType] ?? request.requestType}
                      </Badge>
                      <StatusBadge status={request.status} />
                      {paymentStatus !== "not_required" ? (
                        <StatusBadge status={paymentStatus === "paid" ? "paid" : paymentStatus} />
                      ) : null}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{request.description}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-muted-foreground">
                      {amountCentavos
                        ? `Amount: ${formatCurrency(amountCentavos / 100)}`
                        : null}
                    </p>
                    {needsPayment && source === "live" ? (
                      <PayRequestButton requestId={request.id} />
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

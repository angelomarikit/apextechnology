import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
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
import { formatCurrency, formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Subscriptions",
};

export default async function CustomerSubscriptionsPage() {
  const { subscriptions, source } = await getCustomerPortalData();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Subscriptions"
        description={
          source === "live"
            ? "Your active plans, billing cycles, and renewal dates."
            : "Sample subscriptions shown in preview mode."
        }
        actions={
          <Button asChild variant="outline">
            <Link href="/dashboard/services">Browse services</Link>
          </Button>
        }
      />

      {subscriptions.length === 0 ? (
        <EmptyState
          icon={CreditCard}
          title="No subscriptions yet"
          description="Subscribe to a plan to see it listed here."
          action={
            <Button asChild>
              <Link href="/dashboard/services">Browse services</Link>
            </Button>
          }
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Plan</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Billing</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Renews</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptions.map((subscription) => (
              <TableRow key={subscription.id}>
                <TableCell className="font-medium">{subscription.planName}</TableCell>
                <TableCell className="text-muted-foreground">
                  {subscription.service}
                </TableCell>
                <TableCell>
                  <StatusBadge status={subscription.status} />
                </TableCell>
                <TableCell className="capitalize text-muted-foreground">
                  {subscription.billingCycle}
                </TableCell>
                <TableCell>{formatCurrency(subscription.monthlyPrice)}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(subscription.renewsAt)}
                </TableCell>
                <TableCell className="text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/dashboard/subscriptions/${subscription.id}`}>
                      View
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import { CreditCard, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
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
import { demoAdminSubscriptions } from "@/lib/demo/admin-data";
import { formatCurrency, formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Subscriptions",
};

export default function AdminSubscriptionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Subscriptions"
        description="All active, past due, and cancelled customer subscriptions."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search subscriptions…" className="pl-9" disabled />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="past_due">Past due</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {demoAdminSubscriptions.length === 0 ? (
        <EmptyState icon={CreditCard} title="No subscriptions yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Billing</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Renews</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoAdminSubscriptions.map((subscription) => (
              <TableRow key={subscription.id}>
                <TableCell className="font-medium">{subscription.customerName}</TableCell>
                <TableCell className="text-muted-foreground">{subscription.planName}</TableCell>
                <TableCell className="capitalize text-muted-foreground">
                  {subscription.billingCycle}
                </TableCell>
                <TableCell>{formatCurrency(subscription.monthlyPrice)}/mo</TableCell>
                <TableCell>
                  <StatusBadge status={subscription.status} />
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(subscription.renewsAt)}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Manage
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

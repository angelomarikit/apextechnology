import type { Metadata } from "next";
import { CreditCard, Wallet } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { demoAdminPayments } from "@/lib/demo/admin-data";
import { formatCurrency, formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Payments",
};

export default function AdminPaymentsPage() {
  const totalCollected = demoAdminPayments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Payments"
        description="Payments collected across all customers and invoices."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Total collected" value={formatCurrency(totalCollected)} icon={Wallet} />
        <StatCard label="Successful payments" value={demoAdminPayments.length} icon={CreditCard} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment gateway</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={CreditCard}
            title="No payment gateway connected"
            description="Connect Stripe or PayMongo to accept payments directly and automatically reconcile invoices."
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent payments</CardTitle>
        </CardHeader>
        <CardContent>
          {demoAdminPayments.length === 0 ? (
            <EmptyState title="No payments yet" />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {demoAdminPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.invoiceNumber}</TableCell>
                    <TableCell className="text-muted-foreground">{payment.customerName}</TableCell>
                    <TableCell className="text-muted-foreground">{payment.method}</TableCell>
                    <TableCell>{formatCurrency(payment.amount)}</TableCell>
                    <TableCell>
                      <StatusBadge status={payment.status} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(payment.paidAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

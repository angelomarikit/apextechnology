import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import { ActionButton } from "@/components/dashboard/action-button";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getCustomerSubscriptionById } from "@/lib/data/customer-portal";
import { formatCurrency, formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Subscription Details",
};

export default async function SubscriptionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { subscription } = await getCustomerSubscriptionById(id);

  if (!subscription) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2">
          <Link href="/dashboard/subscriptions">
            <ArrowLeft className="mr-1 size-4" />
            Back to subscriptions
          </Link>
        </Button>
        <PageHeader
          title={subscription.planName}
          description={subscription.service}
          actions={
            <>
              <ActionButton
                variant="outline"
                successTitle="Plan change requested"
                successDescription="Our team will review your upgrade/downgrade request shortly."
                demoDescription="Request noted in demo mode. Connect Supabase to process live subscription changes."
              >
                Change plan
              </ActionButton>
              <ActionButton
                variant="destructive"
                successTitle="Cancellation requested"
                successDescription="We'll confirm the effective end date and transition steps by email."
                confirmMessage="Request cancellation for this subscription?"
                demoDescription="Cancellation request recorded in demo mode."
              >
                Cancel subscription
              </ActionButton>
            </>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>What&apos;s included</CardTitle>
          </CardHeader>
          <CardContent>
            {subscription.features.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Feature details will appear once your plan catalog is linked.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {subscription.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Billing summary</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Status</span>
              <StatusBadge status={subscription.status} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Price</span>
              <span className="font-medium">
                {formatCurrency(subscription.monthlyPrice)}/
                {subscription.billingCycle === "annual" ? "yr" : "mo"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Started</span>
              <span>{formatDate(subscription.startedAt)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Renews</span>
              <span>{formatDate(subscription.renewsAt)}</span>
            </div>
            <Separator />
            <Button asChild variant="outline" size="sm">
              <Link href="/dashboard/contracts">View contract</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

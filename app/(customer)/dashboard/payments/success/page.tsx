import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { createAdminClient } from "@/lib/supabase/admin";
import { asLooseClient } from "@/lib/supabase/loose-client";
import { getSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

export const metadata: Metadata = {
  title: "Payment successful",
};

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ request?: string }>;
}) {
  const { request: requestId } = await searchParams;

  if (isSupabaseConfigured() && requestId) {
    try {
      const session = await getSession();
      if (session?.customerId) {
        const admin = asLooseClient(createAdminClient());
        await admin
          .from("service_requests")
          .update({
            payment_status: "paid",
            paid_at: new Date().toISOString(),
            status: "in_review",
          })
          .eq("id", requestId)
          .eq("customer_id", session.customerId)
          .neq("payment_status", "paid");
      }
    } catch {
      // Webhook remains the source of truth when available.
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Payment successful"
        description="Thanks — your PayMongo payment was received."
      />
      <Card>
        <CardContent className="flex flex-col items-start gap-4 p-6">
          <div className="flex size-12 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 className="size-6" />
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Your request is now in review. Our team will follow up in Messages or
            Support if anything else is needed. A receipt may also be sent to your
            email by PayMongo.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/dashboard/requests">View requests</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard/payments">Payment history</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

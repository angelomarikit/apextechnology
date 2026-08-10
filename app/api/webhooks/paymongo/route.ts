import { NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";

type PayMongoEvent = {
  data?: {
    id?: string;
    type?: string;
    attributes?: {
      type?: string;
      data?: {
        id?: string;
        attributes?: {
          reference_number?: string | null;
          metadata?: Record<string, string>;
          payments?: { id?: string; attributes?: { status?: string; amount?: number } }[];
          status?: string;
        };
      };
    };
  };
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as PayMongoEvent;
    const eventType =
      payload.data?.attributes?.type || payload.data?.type || "";
    const session = payload.data?.attributes?.data;
    const sessionId = session?.id || payload.data?.id;
    const referenceNumber = session?.attributes?.reference_number;
    const metadata = session?.attributes?.metadata ?? {};
    const requestId = metadata.service_request_id;
    const customerId = metadata.apex_customer_id;

    if (
      eventType !== "checkout_session.payment.paid" &&
      eventType !== "payment.paid"
    ) {
      return NextResponse.json({ received: true, ignored: eventType });
    }

    const admin = createAdminClient() as unknown as { from: (t: string) => any };
    const paidAt = new Date().toISOString();
    const amount =
      session?.attributes?.payments?.[0]?.attributes?.amount ?? null;

    if (sessionId) {
      await admin
        .from("payment_checkouts")
        .update({
          status: "paid",
          paid_at: paidAt,
        } as never)
        .eq("checkout_session_id", sessionId);
    } else if (referenceNumber) {
      await admin
        .from("payment_checkouts")
        .update({
          status: "paid",
          paid_at: paidAt,
        } as never)
        .eq("reference_number", referenceNumber);
    }

    let resolvedRequestId = requestId;
    if (!resolvedRequestId && sessionId) {
      const { data: checkout } = await admin
        .from("payment_checkouts")
        .select("service_request_id, customer_id, amount_centavos")
        .eq("checkout_session_id", sessionId)
        .maybeSingle();
      resolvedRequestId = checkout?.service_request_id ?? undefined;
      if (!customerId && checkout?.customer_id) {
        // keep local
      }
      if (checkout?.service_request_id) {
        await admin
          .from("service_requests")
          .update({
            payment_status: "paid",
            paid_at: paidAt,
            status: "in_review",
            amount_centavos: amount ?? checkout.amount_centavos,
          } as never)
          .eq("id", checkout.service_request_id);
      }
    } else if (resolvedRequestId) {
      await admin
        .from("service_requests")
        .update({
          payment_status: "paid",
          paid_at: paidAt,
          status: "in_review",
          ...(amount ? { amount_centavos: amount } : {}),
        } as never)
        .eq("id", resolvedRequestId);
    }

    const { data: checkoutRow } = sessionId
      ? await admin
          .from("payment_checkouts")
          .select("id, customer_id, amount_centavos, service_request_id")
          .eq("checkout_session_id", sessionId)
          .maybeSingle()
      : { data: null };

    const paymentCustomerId = customerId || checkoutRow?.customer_id;
    if (paymentCustomerId) {
      await admin.from("payments").insert({
        customer_id: paymentCustomerId,
        amount: (amount ?? checkoutRow?.amount_centavos ?? 0) / 100,
        currency: "PHP",
        method: "other",
        status: "completed",
        transaction_ref: sessionId ?? referenceNumber ?? null,
        paid_at: paidAt,
        notes: resolvedRequestId
          ? `PayMongo checkout for request ${resolvedRequestId}`
          : "PayMongo checkout payment",
      } as never);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Webhook handling failed.",
      },
      { status: 500 }
    );
  }
}

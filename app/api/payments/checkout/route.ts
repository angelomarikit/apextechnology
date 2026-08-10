import { NextResponse } from "next/server";
import { z } from "zod";

import { getAuthenticatedCustomer } from "@/lib/payments/customer-billing";
import {
  pesosToCentavos,
  resolveRequestAmountPesos,
} from "@/lib/payments/pricing";
import { createAdminClient } from "@/lib/supabase/admin";
import { asLooseClient } from "@/lib/supabase/loose-client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import { SITE_URL } from "@/lib/constants/site";
import {
  createCheckoutSession,
  isPayMongoConfigured,
} from "@/services/integrations/paymongo";

const bodySchema = z.object({
  requestId: z.string().uuid(),
});

export async function POST(request: Request) {
  try {
    if (!isPayMongoConfigured()) {
      return NextResponse.json(
        { error: "PayMongo is not configured." },
        { status: 503 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase is not configured." },
        { status: 503 }
      );
    }

    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request id." }, { status: 400 });
    }

    const auth = await getAuthenticatedCustomer();
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = asLooseClient(createAdminClient());

    const { data: serviceRequest, error } = await admin
      .from("service_requests")
      .select(
        "id, request_number, title, service_name, request_type, payment_status, customer_id, amount_centavos"
      )
      .eq("id", parsed.data.requestId)
      .eq("customer_id", auth.customer.id)
      .maybeSingle();

    if (error || !serviceRequest) {
      return NextResponse.json({ error: "Request not found." }, { status: 404 });
    }

    if (serviceRequest.payment_status === "paid") {
      return NextResponse.json(
        { error: "This request is already paid." },
        { status: 400 }
      );
    }

    const amountPesos =
      serviceRequest.amount_centavos != null
        ? Number(serviceRequest.amount_centavos) / 100
        : resolveRequestAmountPesos({
            requestType: String(serviceRequest.request_type ?? ""),
            serviceName: String(serviceRequest.service_name ?? ""),
          });

    if (amountPesos == null || !Number.isFinite(amountPesos) || amountPesos <= 0) {
      return NextResponse.json(
        {
          error:
            "This request needs a custom quote before checkout. Our team will follow up with pricing.",
        },
        { status: 400 }
      );
    }

    const amountCentavos = pesosToCentavos(amountPesos);
    const appUrl = (process.env.NEXT_PUBLIC_APP_URL || SITE_URL).replace(/\/$/, "");
    const requestNumber = String(serviceRequest.request_number ?? "REQ");
    const requestTitle = String(serviceRequest.title ?? "Service request");
    const serviceRequestId = String(serviceRequest.id);
    const referenceNumber = `${requestNumber}-${Date.now().toString().slice(-6)}`;

    const checkout = await createCheckoutSession({
      amountCentavos,
      description: `${requestNumber}: ${requestTitle}`,
      referenceNumber,
      successUrl: `${appUrl}/dashboard/payments/success?request=${serviceRequestId}`,
      cancelUrl: `${appUrl}/dashboard/requests?payment=cancelled&request=${serviceRequestId}`,
      metadata: {
        apex_customer_id: auth.customer.id,
        service_request_id: serviceRequestId,
        request_number: requestNumber,
      },
    });

    if (!checkout.ok) {
      return NextResponse.json({ error: checkout.error }, { status: 400 });
    }

    await admin.from("payment_checkouts").insert({
      customer_id: auth.customer.id,
      service_request_id: serviceRequestId,
      checkout_session_id: checkout.sessionId,
      reference_number: checkout.referenceNumber,
      amount_centavos: amountCentavos,
      currency: "PHP",
      status: "pending",
      checkout_url: checkout.checkoutUrl,
      description: requestTitle,
      metadata: {
        request_number: requestNumber,
      },
    });

    await admin
      .from("service_requests")
      .update({
        payment_status: "pending",
        amount_centavos: amountCentavos,
        checkout_session_id: checkout.sessionId,
      })
      .eq("id", serviceRequestId);

    return NextResponse.json({
      checkoutUrl: checkout.checkoutUrl,
      sessionId: checkout.sessionId,
      amountCentavos,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Could not start checkout.",
      },
      { status: 500 }
    );
  }
}

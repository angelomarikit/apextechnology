import { NextResponse } from "next/server";

import {
  ensurePayMongoCustomer,
  getAuthenticatedCustomer,
} from "@/lib/payments/customer-billing";
import { SITE_URL } from "@/lib/constants/site";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import {
  createSetupPaymentIntent,
  getPayMongoPublicKey,
  isPayMongoConfigured,
} from "@/services/integrations/paymongo";

export async function POST() {
  try {
    if (!isPayMongoConfigured() || !getPayMongoPublicKey()) {
      return NextResponse.json(
        { error: "PayMongo keys are not configured." },
        { status: 503 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        { error: "Supabase is not configured." },
        { status: 503 }
      );
    }

    const auth = await getAuthenticatedCustomer();
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const displayName =
      auth.profile?.display_name ||
      [auth.profile?.first_name, auth.profile?.last_name].filter(Boolean).join(" ") ||
      auth.user.email?.split("@")[0] ||
      "Customer";
    const [firstName, ...rest] = displayName.split(" ");
    const lastName = rest.join(" ") || "Account";

    const paymongoCustomer = await ensurePayMongoCustomer({
      customerId: auth.customer.id,
      email: auth.profile?.email || auth.user.email || auth.customer.billing_email || "",
      firstName,
      lastName,
      phone: auth.profile?.phone,
      existingPaymongoCustomerId: auth.customer.paymongo_customer_id,
    });

    if (!paymongoCustomer.ok) {
      return NextResponse.json({ error: paymongoCustomer.error }, { status: 400 });
    }

    const appUrl = (process.env.NEXT_PUBLIC_APP_URL || SITE_URL).replace(/\/$/, "");
    const setup = await createSetupPaymentIntent({
      customerId: paymongoCustomer.paymongoCustomerId,
      amountCentavos: 2000,
      description: "Card verification — Apex Technology",
    });

    if (!setup.ok) {
      return NextResponse.json({ error: setup.error }, { status: 400 });
    }

    return NextResponse.json({
      publicKey: getPayMongoPublicKey(),
      paymentIntentId: setup.paymentIntentId,
      clientKey: setup.clientKey,
      amountCentavos: setup.amount,
      returnUrl: `${appUrl}/dashboard/settings?payment_method=added`,
      paymongoCustomerId: paymongoCustomer.paymongoCustomerId,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not start payment method setup.",
      },
      { status: 500 }
    );
  }
}

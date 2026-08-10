import { NextResponse } from "next/server";
import { z } from "zod";

import { getAuthenticatedCustomer } from "@/lib/payments/customer-billing";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import {
  deleteCustomerPaymentMethod,
  isPayMongoConfigured,
  listCustomerPaymentMethods,
} from "@/services/integrations/paymongo";

export async function GET() {
  try {
    if (!isPayMongoConfigured() || !isSupabaseConfigured()) {
      return NextResponse.json({ methods: [], configured: false });
    }

    const auth = await getAuthenticatedCustomer();
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient() as unknown as { from: (t: string) => any };

    if (!auth.customer.paymongo_customer_id) {
      const { data: local } = await admin
        .from("customer_payment_methods")
        .select("*")
        .eq("customer_id", auth.customer.id)
        .eq("status", "active")
        .order("created_at", { ascending: false });

      return NextResponse.json({
        configured: true,
        methods: local ?? [],
      });
    }

    const remote = await listCustomerPaymentMethods(
      auth.customer.paymongo_customer_id
    );

    if (remote.ok) {
      for (const method of remote.methods) {
        await admin.from("customer_payment_methods").upsert(
          {
            customer_id: auth.customer.id,
            paymongo_customer_id: auth.customer.paymongo_customer_id,
            paymongo_payment_method_id: method.paymentMethodId,
            type: method.type,
            brand: method.brand,
            last4: method.last4,
            exp_month: method.expMonth,
            exp_year: method.expYear,
            status: "active",
          } as never,
          { onConflict: "customer_id,paymongo_payment_method_id" }
        );
      }
    }

    const { data: methods } = await admin
      .from("customer_payment_methods")
      .select("*")
      .eq("customer_id", auth.customer.id)
      .eq("status", "active")
      .order("created_at", { ascending: false });

    return NextResponse.json({
      configured: true,
      methods: methods ?? [],
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Could not load payment methods.",
      },
      { status: 500 }
    );
  }
}

const deleteSchema = z.object({
  paymentMethodId: z.string().min(3),
});

export async function DELETE(request: Request) {
  try {
    const auth = await getAuthenticatedCustomer();
    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const parsed = deleteSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payment method." }, { status: 400 });
    }

    const admin = createAdminClient() as unknown as { from: (t: string) => any };

    if (auth.customer.paymongo_customer_id) {
      await deleteCustomerPaymentMethod(
        auth.customer.paymongo_customer_id,
        parsed.data.paymentMethodId
      );
    }

    await admin
      .from("customer_payment_methods")
      .update({ status: "removed" } as never)
      .eq("customer_id", auth.customer.id)
      .eq("paymongo_payment_method_id", parsed.data.paymentMethodId);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not remove payment method.",
      },
      { status: 500 }
    );
  }
}

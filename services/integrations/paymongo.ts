/**
 * PayMongo integration — hosted checkout, customers, and payment methods.
 */

const PAYMONGO_API = "https://api.paymongo.com";

export function isPayMongoConfigured() {
  return Boolean(process.env.PAYMONGO_SECRET_KEY);
}

export function getPayMongoPublicKey() {
  return (
    process.env.NEXT_PUBLIC_PAYMONGO_PUBLIC_KEY ||
    process.env.PAYMONGO_PUBLIC_KEY ||
    ""
  );
}

function getSecretKey() {
  const key = process.env.PAYMONGO_SECRET_KEY?.trim();
  if (!key) throw new Error("PAYMONGO_SECRET_KEY is not configured");
  return key;
}

function authHeader(key = getSecretKey()) {
  return `Basic ${Buffer.from(`${key}:`).toString("base64")}`;
}

async function paymongoFetch<T>(
  path: string,
  init: RequestInit & { publicKey?: boolean } = {}
): Promise<{ ok: true; data: T } | { ok: false; error: string; status: number }> {
  const key = init.publicKey ? getPayMongoPublicKey() : getSecretKey();
  if (!key) {
    return { ok: false, error: "PayMongo key is not configured.", status: 500 };
  }

  const response = await fetch(`${PAYMONGO_API}${path}`, {
    ...init,
    headers: {
      Authorization: authHeader(key),
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(init.headers ?? {}),
    },
  });

  const json = (await response.json().catch(() => ({}))) as {
    data?: T;
    errors?: { detail?: string; code?: string }[];
  };

  if (!response.ok) {
    const detail =
      json.errors?.[0]?.detail ||
      json.errors?.[0]?.code ||
      `PayMongo request failed (${response.status})`;
    return { ok: false, error: detail, status: response.status };
  }

  return { ok: true, data: (json.data ?? json) as T };
}

export type PayMongoCheckoutSession = {
  id: string;
  attributes: {
    checkout_url: string;
    reference_number?: string | null;
    status?: string;
    payments?: unknown[];
    metadata?: Record<string, string>;
    line_items?: { name: string; amount: number; currency: string; quantity: number }[];
  };
};

export type PayMongoCustomer = {
  id: string;
  attributes: {
    email?: string;
    first_name?: string;
    last_name?: string;
  };
};

export type PayMongoPaymentIntent = {
  id: string;
  attributes: {
    client_key: string;
    status: string;
    amount: number;
    currency: string;
  };
};

export type PayMongoPaymentMethod = {
  id: string;
  attributes: {
    type: string;
    details?: {
      last4?: string;
      brand?: string;
      exp_month?: number;
      exp_year?: number;
    };
  };
};

export async function createCheckoutSession(input: {
  amountCentavos: number;
  description: string;
  referenceNumber: string;
  successUrl: string;
  cancelUrl: string;
  metadata?: Record<string, string>;
  paymentMethodTypes?: string[];
}) {
  if (!isPayMongoConfigured()) {
    return { ok: false as const, error: "PayMongo is not configured." };
  }

  if (input.amountCentavos < 2000) {
    return {
      ok: false as const,
      error: "Minimum checkout amount is ₱20.00.",
    };
  }

  const result = await paymongoFetch<PayMongoCheckoutSession>(
    "/v2/checkout_sessions",
    {
      method: "POST",
      body: JSON.stringify({
        data: {
          attributes: {
            send_email_receipt: true,
            show_description: true,
            show_line_items: true,
            description: input.description,
            line_items: [
              {
                name: input.description.slice(0, 100),
                amount: input.amountCentavos,
                currency: "PHP",
                quantity: 1,
              },
            ],
            payment_method_types: input.paymentMethodTypes ?? [
              "card",
              "gcash",
              "paymaya",
              "grab_pay",
              "qrph",
            ],
            success_url: input.successUrl,
            cancel_url: input.cancelUrl,
            reference_number: input.referenceNumber,
            metadata: input.metadata ?? {},
          },
        },
      }),
    }
  );

  if (!result.ok) return { ok: false as const, error: result.error };

  return {
    ok: true as const,
    sessionId: result.data.id,
    checkoutUrl: result.data.attributes.checkout_url,
    referenceNumber: result.data.attributes.reference_number ?? input.referenceNumber,
  };
}

export async function retrieveCheckoutSession(sessionId: string) {
  return paymongoFetch<PayMongoCheckoutSession>(
    `/v1/checkout_sessions/${sessionId}`,
    { method: "GET" }
  );
}

export async function createCustomer(input: {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  metadata?: Record<string, string>;
}) {
  if (!isPayMongoConfigured()) {
    return { ok: false as const, error: "PayMongo is not configured." };
  }

  const attributes: Record<string, unknown> = {
    first_name: input.firstName || "Customer",
    last_name: input.lastName || "Account",
    email: input.email,
    default_device: "email",
    metadata: input.metadata ?? {},
  };

  if (input.phone) {
    attributes.phone = input.phone.replace(/[^\d+]/g, "");
  }

  const result = await paymongoFetch<PayMongoCustomer>("/v1/customers", {
    method: "POST",
    body: JSON.stringify({ data: { attributes } }),
  });

  if (!result.ok) return { ok: false as const, error: result.error };
  return { ok: true as const, customer: result.data };
}

export async function createSetupPaymentIntent(input: {
  customerId: string;
  amountCentavos?: number;
  description?: string;
}) {
  if (!isPayMongoConfigured()) {
    return { ok: false as const, error: "PayMongo is not configured." };
  }

  const amount = input.amountCentavos ?? 2000;
  const result = await paymongoFetch<PayMongoPaymentIntent>("/v1/payment_intents", {
    method: "POST",
    body: JSON.stringify({
      data: {
        attributes: {
          amount,
          currency: "PHP",
          payment_method_allowed: ["card"],
          description: input.description ?? "Save card on file",
          setup_future_usage: {
            session_type: "on_session",
            customer_id: input.customerId,
          },
        },
      },
    }),
  });

  if (!result.ok) return { ok: false as const, error: result.error };

  return {
    ok: true as const,
    paymentIntentId: result.data.id,
    clientKey: result.data.attributes.client_key,
    amount,
  };
}

export async function retrievePaymentIntent(id: string) {
  return paymongoFetch<PayMongoPaymentIntent>(`/v1/payment_intents/${id}`, {
    method: "GET",
  });
}

export async function listCustomerPaymentMethods(customerId: string) {
  const result = await paymongoFetch<
    | {
        id: string;
        attributes: {
          payment_method_id?: string;
          payment_method_type?: string;
          details?: { brand?: string; last4?: string };
        };
      }[]
    | { data: unknown }
  >(`/v1/customers/${customerId}/payment_methods`, { method: "GET" });

  if (!result.ok) return { ok: false as const, error: result.error };

  const rows = Array.isArray(result.data)
    ? result.data
    : Array.isArray((result.data as { data?: unknown }).data)
      ? ((result.data as { data: typeof result.data }).data as never)
      : [];

  return {
    ok: true as const,
    methods: (rows as {
      id: string;
      attributes: {
        payment_method_id?: string;
        payment_method_type?: string;
        details?: { brand?: string; last4?: string; exp_month?: number; exp_year?: number };
      };
    }[]).map((row) => ({
      id: row.id,
      paymentMethodId: row.attributes.payment_method_id ?? row.id,
      type: row.attributes.payment_method_type ?? "card",
      brand: row.attributes.details?.brand ?? null,
      last4: row.attributes.details?.last4 ?? null,
      expMonth: row.attributes.details?.exp_month ?? null,
      expYear: row.attributes.details?.exp_year ?? null,
    })),
  };
}

export async function deleteCustomerPaymentMethod(
  customerId: string,
  paymentMethodId: string
) {
  return paymongoFetch(`/v1/customers/${customerId}/payment_methods/${paymentMethodId}`, {
    method: "DELETE",
  });
}

/** @deprecated Prefer createCheckoutSession for hosted checkout. */
export async function createPaymentIntent(input: {
  amount: number;
  description: string;
  currency?: string;
}) {
  return createCheckoutSession({
    amountCentavos: Math.round(input.amount * 100),
    description: input.description,
    referenceNumber: `PAY-${Date.now()}`,
    successUrl: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/payments/success`,
    cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/payments`,
  });
}

/**
 * Stripe integration stub.
 * Configure STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to enable.
 */

export function isStripeConfigured() {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  );
}

export async function createCheckoutSession(_input: {
  planId: string;
  customerId: string;
  billingCycle: "monthly" | "annual";
  successUrl: string;
  cancelUrl: string;
}) {
  if (!isStripeConfigured()) {
    return {
      ok: false as const,
      error: "Stripe is not configured. Add keys to enable checkout.",
    };
  }

  // Future: initialize Stripe SDK and create a Checkout Session.
  return {
    ok: false as const,
    error: "Stripe checkout is prepared but not yet connected.",
  };
}

export async function constructWebhookEvent(_payload: string, _signature: string) {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    throw new Error("STRIPE_WEBHOOK_SECRET is not configured");
  }
  // Future: stripe.webhooks.constructEvent(...)
  throw new Error("Stripe webhook handling is not yet connected");
}

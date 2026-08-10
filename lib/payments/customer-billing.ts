import { createAdminClient } from "@/lib/supabase/admin";
import { asLooseClient } from "@/lib/supabase/loose-client";
import { createClient } from "@/lib/supabase/server";
import { createCustomer, isPayMongoConfigured } from "@/services/integrations/paymongo";

export async function getAuthenticatedCustomer() {
  const supabase = asLooseClient(await createClient());
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: customer } = await supabase
    .from("customers")
    .select("id, company_name, billing_email, paymongo_customer_id, profile_id")
    .eq("profile_id", user.id)
    .maybeSingle();

  if (!customer) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, first_name, last_name, email, phone")
    .eq("id", user.id)
    .maybeSingle();

  return {
    user,
    customer: {
      id: String(customer.id),
      company_name: (customer.company_name as string | null) ?? null,
      billing_email: (customer.billing_email as string | null) ?? null,
      paymongo_customer_id:
        (customer.paymongo_customer_id as string | null) ?? null,
      profile_id: String(customer.profile_id),
    },
    profile: profile
      ? {
          display_name: (profile.display_name as string | null) ?? null,
          first_name: (profile.first_name as string | null) ?? null,
          last_name: (profile.last_name as string | null) ?? null,
          email: (profile.email as string | null) ?? null,
          phone: (profile.phone as string | null) ?? null,
        }
      : null,
  };
}

export async function ensurePayMongoCustomer(input: {
  customerId: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  existingPaymongoCustomerId?: string | null;
}) {
  if (!isPayMongoConfigured()) {
    return { ok: false as const, error: "PayMongo is not configured." };
  }

  if (input.existingPaymongoCustomerId) {
    return {
      ok: true as const,
      paymongoCustomerId: input.existingPaymongoCustomerId,
    };
  }

  const created = await createCustomer({
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    phone: input.phone,
    metadata: {
      apex_customer_id: input.customerId,
    },
  });

  if (!created.ok) return created;

  const admin = asLooseClient(createAdminClient());
  await admin
    .from("customers")
    .update({ paymongo_customer_id: created.customer.id })
    .eq("id", input.customerId);

  return { ok: true as const, paymongoCustomerId: created.customer.id };
}

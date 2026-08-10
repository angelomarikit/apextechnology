import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { createCustomer, isPayMongoConfigured } from "@/services/integrations/paymongo";

type Db = {
  from: (table: string) => any;
};

function asDb(client: unknown) {
  return client as Db;
}

export async function getAuthenticatedCustomer() {
  const supabase = asDb(await createClient());
  const {
    data: { user },
  } = await (supabase as any).auth.getUser();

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
    customer: customer as {
      id: string;
      company_name: string | null;
      billing_email: string | null;
      paymongo_customer_id: string | null;
      profile_id: string;
    },
    profile: (profile as {
      display_name: string | null;
      first_name: string | null;
      last_name: string | null;
      email: string | null;
      phone: string | null;
    } | null) ?? null,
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

  const admin = asDb(createAdminClient());
  await admin
    .from("customers")
    .update({ paymongo_customer_id: created.customer.id } as never)
    .eq("id", input.customerId);

  return { ok: true as const, paymongoCustomerId: created.customer.id };
}

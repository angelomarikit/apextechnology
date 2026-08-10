import { createClient } from "@/lib/supabase/server";
import type { Role } from "@/lib/constants/permissions";

export type SessionProfile = {
  id: string;
  email: string;
  fullName: string | null;
  avatarUrl: string | null;
  role: Role;
  customerId: string | null;
};

type ProfileRow = {
  id: string;
  email: string | null;
  display_name: string | null;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  role_id: string | null;
  account_type: string | null;
};

export async function getSession() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "id, email, display_name, first_name, last_name, avatar_url, role_id, account_type"
    )
    .eq("id", user.id)
    .maybeSingle();

  const row = profile as ProfileRow | null;

  if (!row) {
    return {
      id: user.id,
      email: user.email ?? "",
      fullName:
        (user.user_metadata?.full_name as string | undefined) ??
        (user.user_metadata?.display_name as string | undefined) ??
        null,
      avatarUrl: null,
      role: "customer" as Role,
      customerId: null,
    };
  }

  const [roleResult, customerResult] = await Promise.all([
    row.role_id
      ? supabase.from("roles").select("slug").eq("id", row.role_id).maybeSingle()
      : Promise.resolve({ data: null as { slug: string } | null }),
    supabase
      .from("customers")
      .select("id")
      .eq("profile_id", row.id)
      .maybeSingle(),
  ]);

  const roleSlug = (roleResult.data as { slug?: string } | null)?.slug;
  const role: Role =
    roleSlug &&
    ["customer", "employee", "project_manager", "administrator", "owner"].includes(
      roleSlug
    )
      ? (roleSlug as Role)
      : "customer";

  return {
    id: row.id,
    email: row.email ?? user.email ?? "",
    fullName:
      row.display_name ??
      ([row.first_name, row.last_name].filter(Boolean).join(" ") || null),
    avatarUrl: row.avatar_url,
    role,
    customerId: (customerResult.data as { id?: string } | null)?.id ?? null,
  } satisfies SessionProfile;
}

export async function requireSession() {
  const session = await getSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}

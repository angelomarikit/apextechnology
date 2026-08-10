import { createClient } from "@/lib/supabase/server";
import { getSession } from "@/lib/auth/session";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";
import {
  demoContracts,
  demoInvoices,
  demoMessageThreads,
  demoNotifications,
  demoPayments,
  demoServiceRequests,
  demoSubscriptions,
  demoTickets,
  getDemoSubscriptionById,
  getDemoTicketById,
  type DemoContract,
  type DemoInvoice,
  type DemoMessageThread,
  type DemoNotification,
  type DemoPayment,
  type DemoServiceRequest,
  type DemoSubscription,
  type DemoTicket,
} from "@/lib/demo/dashboard-data";

export type CustomerPortalSource = "live" | "demo";

export type CustomerPortalBundle = {
  source: CustomerPortalSource;
  customerId: string | null;
  subscriptions: DemoSubscription[];
  invoices: DemoInvoice[];
  payments: DemoPayment[];
  requests: DemoServiceRequest[];
  tickets: DemoTicket[];
  notifications: DemoNotification[];
  messages: DemoMessageThread[];
  contracts: DemoContract[];
};

type DbClient = {
  from: (table: string) => {
    select: (columns?: string) => any;
  };
};

async function getDb() {
  const supabase = await createClient();
  return supabase as unknown as DbClient;
}

async function resolveCustomerId(): Promise<{
  customerId: string | null;
  profileId: string | null;
}> {
  const session = await getSession();
  if (!session) return { customerId: null, profileId: null };
  return {
    customerId: session.customerId,
    profileId: session.id,
  };
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function firstRelation<T>(value: T | T[] | null | undefined): T | null {
  if (!value) return null;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

function mapSubscription(row: Record<string, unknown>): DemoSubscription {
  const plan = firstRelation<{
    name?: string;
    plan_features?: { feature_text?: string; sort_order?: number }[] | null;
    services?: { name?: string } | { name?: string }[] | null;
  }>(row.service_plans as never);

  const service = firstRelation<{ name?: string }>(plan?.services as never);
  const features = asArray<{ feature_text?: string; sort_order?: number }>(
    plan?.plan_features
  )
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((feature) => feature.feature_text)
    .filter((text): text is string => Boolean(text));

  const billingCycle =
    row.billing_cycle === "annual" || row.billing_cycle === "yearly"
      ? "annual"
      : "monthly";

  return {
    id: String(row.id),
    planName: plan?.name ?? "Subscription",
    service: service?.name ?? plan?.name ?? "Service",
    status: String(row.status ?? "active"),
    billingCycle,
    monthlyPrice: Number(row.price ?? 0),
    startedAt: String(row.start_date ?? row.created_at ?? new Date().toISOString()),
    renewsAt: String(
      row.next_billing_date ?? row.end_date ?? row.start_date ?? new Date().toISOString()
    ),
    features,
  };
}

function mapInvoice(row: Record<string, unknown>): DemoInvoice {
  const subscription = firstRelation<{
    service_plans?: { name?: string } | { name?: string }[] | null;
  }>(row.subscriptions as never);
  const plan = firstRelation<{ name?: string }>(subscription?.service_plans as never);

  return {
    id: String(row.id),
    invoiceNumber: String(row.invoice_number ?? "Invoice"),
    subscriptionPlan: plan?.name ?? "Subscription",
    amount: Number(row.total_amount ?? 0),
    status: String(row.status ?? "pending"),
    issuedAt: String(row.issue_date ?? row.created_at ?? new Date().toISOString()),
    dueDate: String(row.due_date ?? row.issue_date ?? new Date().toISOString()),
    paidAt: row.paid_at ? String(row.paid_at) : null,
  };
}

function mapPayment(row: Record<string, unknown>): DemoPayment {
  const invoice = firstRelation<{ invoice_number?: string }>(row.invoices as never);
  return {
    id: String(row.id),
    invoiceNumber: invoice?.invoice_number ?? "—",
    amount: Number(row.amount ?? 0),
    method: String(row.method ?? "other").replace(/_/g, " "),
    status: String(row.status ?? "pending"),
    paidAt: String(row.paid_at ?? row.created_at ?? new Date().toISOString()),
  };
}

function mapRequest(row: Record<string, unknown>): DemoServiceRequest {
  return {
    id: String(row.id),
    requestNumber: String(row.request_number ?? "REQ"),
    title: String(row.title ?? "Request"),
    description: String(row.description ?? ""),
    requestType: (row.request_type as DemoServiceRequest["requestType"]) ?? "task",
    serviceName: String(row.service_name ?? "General"),
    priority: String(row.priority ?? "medium"),
    status: String(row.status ?? "submitted"),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    paymentStatus: String(row.payment_status ?? "unpaid"),
    amountCentavos:
      row.amount_centavos == null ? null : Number(row.amount_centavos),
  };
}

function mapTicket(
  row: Record<string, unknown>,
  replies: Record<string, unknown>[] = []
): DemoTicket {
  const id = String(row.id);
  const ticketNumber = `TCK-${id.slice(0, 8).toUpperCase()}`;
  const description = String(row.description ?? "");

  const messages = [
    {
      from: "You",
      body: description || String(row.subject ?? ""),
      at: String(row.created_at ?? new Date().toISOString()),
      isTeam: false,
    },
    ...replies.map((reply) => ({
      from: reply.is_internal_note ? "Team (internal)" : "Support team",
      body: String(reply.message ?? ""),
      at: String(reply.created_at ?? new Date().toISOString()),
      isTeam: true,
    })),
  ];

  return {
    id,
    ticketNumber,
    subject: String(row.subject ?? "Support request"),
    category: "general",
    priority: String(row.priority ?? "medium"),
    status: String(row.status ?? "open"),
    createdAt: String(row.created_at ?? new Date().toISOString()),
    updatedAt: String(row.updated_at ?? row.created_at ?? new Date().toISOString()),
    description,
    messages,
  };
}

function mapNotification(row: Record<string, unknown>): DemoNotification {
  return {
    id: String(row.id),
    title: String(row.title ?? "Notification"),
    body: String(row.message ?? ""),
    link: String(row.link_url ?? "/dashboard"),
    isRead: Boolean(row.is_read),
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapContractsFromSubscriptions(
  subscriptions: DemoSubscription[]
): DemoContract[] {
  return subscriptions
    .filter((subscription) => subscription.status !== "cancelled")
    .map((subscription) => ({
      id: `ctr_${subscription.id}`,
      title: `${subscription.planName} Subscription Agreement`,
      planName: subscription.planName,
      status: subscription.status === "active" ? "active" : subscription.status,
      signedAt: subscription.startedAt,
      renewsAt: subscription.renewsAt,
      documentLabel: "Subscription contract",
    }));
}

async function fetchLivePortalData(
  customerId: string,
  profileId: string
): Promise<Omit<CustomerPortalBundle, "source" | "customerId">> {
  const db = await getDb();

  const [
    subscriptionsResult,
    invoicesResult,
    paymentsResult,
    requestsResult,
    ticketsResult,
    notificationsResult,
    projectsResult,
  ] = await Promise.all([
    db
      .from("subscriptions")
      .select(
        `
        id, status, billing_cycle, price, start_date, next_billing_date, end_date, created_at,
        service_plans (
          name,
          plan_features ( feature_text, sort_order ),
          services ( name )
        )
      `
      )
      .eq("customer_id", customerId)
      .order("created_at", { ascending: false }),
    db
      .from("invoices")
      .select(
        `
        id, invoice_number, status, total_amount, issue_date, due_date, paid_at, created_at,
        subscriptions ( service_plans ( name ) )
      `
      )
      .eq("customer_id", customerId)
      .order("issue_date", { ascending: false }),
    db
      .from("payments")
      .select(
        `
        id, amount, method, status, paid_at, created_at,
        invoices ( invoice_number )
      `
      )
      .eq("customer_id", customerId)
      .order("created_at", { ascending: false }),
    db
      .from("service_requests")
      .select(
        "id, request_number, title, description, request_type, service_name, priority, status, created_at, payment_status, amount_centavos"
      )
      .eq("customer_id", customerId)
      .order("created_at", { ascending: false }),
    db
      .from("support_tickets")
      .select(
        "id, subject, description, status, priority, created_at, updated_at"
      )
      .eq("customer_id", customerId)
      .order("updated_at", { ascending: false }),
    db
      .from("notifications")
      .select("id, title, message, link_url, is_read, created_at")
      .eq("profile_id", profileId)
      .order("created_at", { ascending: false })
      .limit(50),
    db
      .from("projects")
      .select("id, name")
      .eq("customer_id", customerId)
      .order("updated_at", { ascending: false }),
  ]);

  const subscriptions = asArray<Record<string, unknown>>(
    subscriptionsResult.data
  ).map(mapSubscription);
  const invoices = asArray<Record<string, unknown>>(invoicesResult.data).map(
    mapInvoice
  );
  const payments = asArray<Record<string, unknown>>(paymentsResult.data).map(
    mapPayment
  );
  const requests = asArray<Record<string, unknown>>(requestsResult.data).map(
    mapRequest
  );
  const ticketRows = asArray<Record<string, unknown>>(ticketsResult.data);
  const ticketIds = ticketRows.map((row) => String(row.id));

  let repliesByTicket = new Map<string, Record<string, unknown>[]>();
  if (ticketIds.length > 0) {
    const repliesResult = await db
      .from("ticket_replies")
      .select("id, ticket_id, message, is_internal_note, created_at")
      .in("ticket_id", ticketIds)
      .eq("is_internal_note", false)
      .order("created_at", { ascending: true });

    repliesByTicket = asArray<Record<string, unknown>>(repliesResult.data).reduce(
      (map, reply) => {
        const ticketId = String(reply.ticket_id);
        const list = map.get(ticketId) ?? [];
        list.push(reply);
        map.set(ticketId, list);
        return map;
      },
      new Map<string, Record<string, unknown>[]>()
    );
  }

  const tickets = ticketRows.map((row) =>
    mapTicket(row, repliesByTicket.get(String(row.id)) ?? [])
  );

  const notifications = asArray<Record<string, unknown>>(
    notificationsResult.data
  ).map(mapNotification);

  const projects = asArray<{ id: string; name: string }>(projectsResult.data);
  const projectIds = projects.map((project) => project.id);
  const projectNameById = new Map(projects.map((project) => [project.id, project.name]));

  let messages: DemoMessageThread[] = [];
  if (projectIds.length > 0) {
    const messagesResult = await db
      .from("project_messages")
      .select(
        `
        id, project_id, message, is_system_message, created_at,
        profiles:sender_id ( display_name, first_name, last_name )
      `
      )
      .in("project_id", projectIds)
      .order("created_at", { ascending: true });

    const grouped = new Map<string, DemoMessageThread>();
    for (const row of asArray<Record<string, unknown>>(messagesResult.data)) {
      const projectId = String(row.project_id);
      const profile = firstRelation<{
        display_name?: string | null;
        first_name?: string | null;
        last_name?: string | null;
      }>(row.profiles as never);
      const fromName =
        profile?.display_name ||
        [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") ||
        (row.is_system_message ? "System" : "Team");

      const existing = grouped.get(projectId);
      const message = {
        id: String(row.id),
        from: fromName,
        body: String(row.message ?? ""),
        sentAt: String(row.created_at ?? new Date().toISOString()),
        isTeam: Boolean(row.is_system_message) || fromName !== "You",
      };

      if (!existing) {
        grouped.set(projectId, {
          id: projectId,
          subject: `${projectNameById.get(projectId) ?? "Project"} conversation`,
          projectTitle: projectNameById.get(projectId) ?? "Project",
          participants: [fromName, "You"],
          unread: false,
          lastMessageAt: message.sentAt,
          messages: [message],
        });
      } else {
        existing.messages.push(message);
        existing.lastMessageAt = message.sentAt;
        if (!existing.participants.includes(fromName)) {
          existing.participants.push(fromName);
        }
      }
    }
    messages = Array.from(grouped.values()).sort((a, b) =>
      b.lastMessageAt.localeCompare(a.lastMessageAt)
    );
  }

  return {
    subscriptions,
    invoices,
    payments,
    requests,
    tickets,
    notifications,
    messages,
    contracts: mapContractsFromSubscriptions(subscriptions),
  };
}

export async function getCustomerPortalData(): Promise<CustomerPortalBundle> {
  if (!isSupabaseConfigured()) {
    return {
      source: "demo",
      customerId: null,
      subscriptions: demoSubscriptions,
      invoices: demoInvoices,
      payments: demoPayments,
      requests: demoServiceRequests,
      tickets: demoTickets,
      notifications: demoNotifications,
      messages: demoMessageThreads,
      contracts: demoContracts,
    };
  }

  const { customerId, profileId } = await resolveCustomerId();
  if (!customerId || !profileId) {
    return {
      source: "live",
      customerId: null,
      subscriptions: [],
      invoices: [],
      payments: [],
      requests: [],
      tickets: [],
      notifications: [],
      messages: [],
      contracts: [],
    };
  }

  try {
    const live = await fetchLivePortalData(customerId, profileId);
    return {
      source: "live",
      customerId,
      ...live,
    };
  } catch {
    return {
      source: "live",
      customerId,
      subscriptions: [],
      invoices: [],
      payments: [],
      requests: [],
      tickets: [],
      notifications: [],
      messages: [],
      contracts: [],
    };
  }
}

export async function getCustomerSubscriptionById(id: string) {
  if (!isSupabaseConfigured()) {
    return {
      source: "demo" as const,
      subscription: getDemoSubscriptionById(id) ?? null,
    };
  }

  const { customerId } = await resolveCustomerId();
  if (!customerId) {
    return { source: "live" as const, subscription: null };
  }

  const db = await getDb();
  const { data } = await db
    .from("subscriptions")
    .select(
      `
      id, status, billing_cycle, price, start_date, next_billing_date, end_date, created_at,
      service_plans (
        name,
        plan_features ( feature_text, sort_order ),
        services ( name )
      )
    `
    )
    .eq("customer_id", customerId)
    .eq("id", id)
    .maybeSingle();

  if (!data) {
    return { source: "live" as const, subscription: null };
  }

  return {
    source: "live" as const,
    subscription: mapSubscription(data as Record<string, unknown>),
  };
}

export async function getCustomerTicketById(id: string) {
  if (!isSupabaseConfigured()) {
    return {
      source: "demo" as const,
      ticket: getDemoTicketById(id) ?? null,
    };
  }

  const { customerId } = await resolveCustomerId();
  if (!customerId) {
    return { source: "live" as const, ticket: null };
  }

  const db = await getDb();
  const { data: ticket } = await db
    .from("support_tickets")
    .select("id, subject, description, status, priority, created_at, updated_at")
    .eq("customer_id", customerId)
    .eq("id", id)
    .maybeSingle();

  if (!ticket) {
    return { source: "live" as const, ticket: null };
  }

  const { data: replies } = await db
    .from("ticket_replies")
    .select("id, ticket_id, message, is_internal_note, created_at")
    .eq("ticket_id", id)
    .eq("is_internal_note", false)
    .order("created_at", { ascending: true });

  return {
    source: "live" as const,
    ticket: mapTicket(
      ticket as Record<string, unknown>,
      asArray<Record<string, unknown>>(replies)
    ),
  };
}

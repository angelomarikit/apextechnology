import type { Metadata } from "next";
import Link from "next/link";
import {
  ClipboardList,
  CreditCard,
  LifeBuoy,
  MessageSquare,
  Receipt,
  ShoppingBag,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCustomerPortalData } from "@/lib/data/customer-portal";
import { formatCurrency, formatDate, formatRelative } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function CustomerDashboardPage() {
  const data = await getCustomerPortalData();
  const activeSubscriptions = data.subscriptions.filter((s) => s.status !== "cancelled");
  const openTickets = data.tickets.filter((t) => t.status === "open");
  const openRequests = data.requests.filter(
    (r) => !["completed", "cancelled"].includes(r.status)
  );
  const unreadMessages = data.messages.filter((t) => t.unread);
  const outstanding = data.invoices.filter(
    (i) => !["paid", "void", "draft"].includes(i.status)
  );
  const nextBill = outstanding[0] ?? data.invoices[0];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Welcome back"
        description={
          data.source === "live"
            ? "Your subscriptions, bills, and requests — updated from your account."
            : "Preview mode with sample data. Connect Supabase to load your live account."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline">
              <Link href="/dashboard/services">Browse services</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard/requests/new">New request</Link>
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active plans"
          value={activeSubscriptions.length}
          icon={CreditCard}
          description="Your current subscriptions"
        />
        <StatCard
          label="Open requests"
          value={openRequests.length}
          icon={ClipboardList}
          description="Waiting on our team"
        />
        <StatCard
          label="Bills due"
          value={outstanding.length}
          icon={Receipt}
          description={
            nextBill
              ? `${formatCurrency(nextBill.amount)} next`
              : "You're all caught up"
          }
        />
        <StatCard
          label="Support"
          value={openTickets.length}
          icon={LifeBuoy}
          description={`${unreadMessages.length} unread message${unreadMessages.length === 1 ? "" : "s"}`}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            href: "/dashboard/services",
            title: "Browse services",
            description: "Find the plan that fits your business.",
            icon: ShoppingBag,
          },
          {
            href: "/dashboard/requests/new",
            title: "Request a task",
            description: "Ask for updates, changes, or new work.",
            icon: ClipboardList,
          },
          {
            href: "/dashboard/invoices",
            title: "Pay billing",
            description: "View invoices and monthly charges.",
            icon: Receipt,
          },
          {
            href: "/dashboard/support/new",
            title: "Contact support",
            description: "Get help from our customer team.",
            icon: LifeBuoy,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/40 hover:bg-muted/40"
            >
              <Icon className="size-5 text-accent" />
              <span className="text-sm font-semibold text-foreground">{item.title}</span>
              <span className="text-xs text-muted-foreground">{item.description}</span>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Your subscriptions</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/subscriptions">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {activeSubscriptions.length === 0 ? (
              <EmptyState
                icon={CreditCard}
                title="No active plans"
                description="Browse services to get started."
                action={
                  <Button asChild size="sm">
                    <Link href="/dashboard/services">Browse services</Link>
                  </Button>
                }
              />
            ) : (
              activeSubscriptions.slice(0, 4).map((sub) => (
                <Link
                  key={sub.id}
                  href={`/dashboard/subscriptions/${sub.id}`}
                  className="flex items-center justify-between gap-3 rounded-md border border-border p-3 transition-colors hover:bg-muted/40"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {sub.planName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Renews {formatDate(sub.renewsAt)} · {formatCurrency(sub.monthlyPrice)}
                      /mo
                    </p>
                  </div>
                  <StatusBadge status={sub.status} />
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent requests</CardTitle>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/requests">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {data.requests.length === 0 ? (
              <EmptyState
                icon={ClipboardList}
                title="No requests yet"
                description="Need something from your service plan? Send a request."
                action={
                  <Button asChild size="sm">
                    <Link href="/dashboard/requests/new">New request</Link>
                  </Button>
                }
              />
            ) : (
              data.requests.slice(0, 4).map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between gap-3 rounded-md border border-border p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {request.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {request.requestNumber} · {formatRelative(request.createdAt)}
                    </p>
                  </div>
                  <StatusBadge status={request.status} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Messages & support</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/messages">
              <MessageSquare className="mr-1 size-4" />
              Inbox
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-border p-4">
            <p className="text-sm font-medium text-foreground">Conversations</p>
            <p className="mt-1 text-2xl font-semibold">{data.messages.length}</p>
            <Button asChild variant="link" className="mt-2 h-auto px-0">
              <Link href="/dashboard/messages">Open messages</Link>
            </Button>
          </div>
          <div className="rounded-md border border-border p-4">
            <p className="text-sm font-medium text-foreground">Open support tickets</p>
            <p className="mt-1 text-2xl font-semibold">{openTickets.length}</p>
            <Button asChild variant="link" className="mt-2 h-auto px-0">
              <Link href="/dashboard/support">View support</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

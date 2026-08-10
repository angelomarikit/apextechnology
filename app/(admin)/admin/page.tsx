import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  DollarSign,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  demoActivityFeed,
  demoAdminMetrics,
  demoLeadsTrend,
  demoRevenueTrend,
} from "@/lib/demo/admin-data";
import { formatCurrency, formatRelative } from "@/lib/utilities/format";

import { RevenueChart } from "./revenue-chart";
import { LeadsChart } from "./leads-chart";

export const metadata: Metadata = {
  title: "Admin Overview",
};

export default function AdminOverviewPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Overview"
        description="Business performance across revenue, customers, and delivery."
        actions={
          <Button asChild variant="outline">
            <Link href="/admin/reports">
              View full reports
              <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Monthly recurring revenue"
          value={formatCurrency(demoAdminMetrics.mrr)}
          icon={DollarSign}
          trend={{ value: `+${demoAdminMetrics.mrrGrowth}% vs last month`, direction: "up" }}
        />
        <StatCard
          label="Annual run rate"
          value={formatCurrency(demoAdminMetrics.arr, { compact: true })}
          icon={TrendingUp}
          description="Projected based on current MRR"
        />
        <StatCard
          label="Active customers"
          value={demoAdminMetrics.activeCustomers}
          icon={Users}
          description={`${demoAdminMetrics.activeSubscriptions} active subscriptions`}
        />
        <StatCard
          label="New leads this month"
          value={demoAdminMetrics.newLeadsThisMonth}
          icon={UserPlus}
          trend={{ value: `${demoAdminMetrics.leadConversionRate}% conversion rate`, direction: "neutral" }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={demoRevenueTrend} />
        <LeadsChart data={demoLeadsTrend} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col divide-y divide-border">
            {demoActivityFeed.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Activity className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{activity.actor}</span> {activity.action}{" "}
                    <span className="font-medium">{activity.target}</span>
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {formatRelative(activity.at)}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key metrics</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Churn rate</span>
              <span className="font-medium text-foreground">{demoAdminMetrics.churnRate}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Avg. project completion</span>
              <span className="font-medium text-foreground">
                {demoAdminMetrics.avgProjectCompletionDays} days
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Open support tickets</span>
              <span className="font-medium text-foreground">{demoAdminMetrics.openTickets}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Lead conversion rate</span>
              <span className="font-medium text-foreground">
                {demoAdminMetrics.leadConversionRate}%
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

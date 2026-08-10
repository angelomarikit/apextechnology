import type { Metadata } from "next";
import { Activity, BarChart3, TrendingUp, Users, Wallet } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { demoAdminMetrics, demoLeadsTrend, demoRevenueTrend } from "@/lib/demo/admin-data";
import { formatCurrency } from "@/lib/utilities/format";

import { RevenueChart } from "../revenue-chart";
import { LeadsChart } from "../leads-chart";

export const metadata: Metadata = {
  title: "Reports",
};

export default function AdminReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reports"
        description="Business performance across revenue, growth, and delivery."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="MRR"
          value={formatCurrency(demoAdminMetrics.mrr)}
          icon={Wallet}
          trend={{ value: `+${demoAdminMetrics.mrrGrowth}% vs last month`, direction: "up" }}
        />
        <StatCard
          label="ARR"
          value={formatCurrency(demoAdminMetrics.arr, { compact: true })}
          icon={TrendingUp}
        />
        <StatCard
          label="Active customers"
          value={demoAdminMetrics.activeCustomers}
          icon={Users}
          description={`${demoAdminMetrics.activeSubscriptions} active subscriptions`}
        />
        <StatCard label="Churn rate" value={`${demoAdminMetrics.churnRate}%`} icon={BarChart3} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={demoRevenueTrend} />
        <LeadsChart data={demoLeadsTrend} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="size-4 text-muted-foreground" />
            Delivery performance
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">Avg. project completion</span>
            <span className="text-2xl font-semibold text-foreground">
              {demoAdminMetrics.avgProjectCompletionDays} days
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">Lead conversion rate</span>
            <span className="text-2xl font-semibold text-foreground">
              {demoAdminMetrics.leadConversionRate}%
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">Open tickets</span>
            <span className="text-2xl font-semibold text-foreground">
              {demoAdminMetrics.openTickets}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

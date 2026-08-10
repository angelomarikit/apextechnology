import type { Metadata } from "next";
import { BarChart3, Clock, FolderCheck, Wallet } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { demoMonthlySpend, demoReportsSummary } from "@/lib/demo/dashboard-data";
import { formatCurrency } from "@/lib/utilities/format";

import { MonthlySpendChart } from "./monthly-spend-chart";

export const metadata: Metadata = {
  title: "Reports",
};

export default function CustomerReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Reports"
        description="A summary of your spend and delivery performance over time."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total spend"
          value={formatCurrency(demoReportsSummary.totalSpend)}
          icon={Wallet}
          description="Across all subscriptions"
        />
        <StatCard
          label="Active services"
          value={demoReportsSummary.activeServices}
          icon={BarChart3}
        />
        <StatCard
          label="Completed projects"
          value={demoReportsSummary.completedProjects}
          icon={FolderCheck}
        />
        <StatCard
          label="Avg. response time"
          value={`${demoReportsSummary.avgResponseTimeHours}h`}
          icon={Clock}
          description="From support and project team"
        />
      </div>

      <MonthlySpendChart data={demoMonthlySpend} />
    </div>
  );
}

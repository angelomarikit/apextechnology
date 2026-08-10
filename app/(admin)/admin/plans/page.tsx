import type { Metadata } from "next";
import { Layers, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { plans } from "@/lib/constants/services";
import { formatPlanPrice } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Plans",
};

export default function AdminPlansPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Plans"
        description="Pricing plans customers choose from when subscribing."
        actions={<Button>Add plan</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search plans…" className="pl-9" disabled />
      </div>

      {plans.length === 0 ? (
        <EmptyState icon={Layers} title="No plans yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Plan</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Monthly</TableHead>
              <TableHead>Annual</TableHead>
              <TableHead>Recommended</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {plans.map((plan) => (
              <TableRow key={plan.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{plan.name}</span>
                    <span className="text-xs text-muted-foreground">{plan.summary}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{plan.category}</TableCell>
                <TableCell>{formatPlanPrice(plan, "monthly")}</TableCell>
                <TableCell className="text-muted-foreground">
                  {formatPlanPrice(plan, "annual")}
                </TableCell>
                <TableCell>
                  {plan.isRecommended ? <Badge variant="accent">Recommended</Badge> : "—"}
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

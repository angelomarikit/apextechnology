import type { Metadata } from "next";
import { FileSignature } from "lucide-react";

import { ActionButton } from "@/components/dashboard/action-button";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { getCustomerPortalData } from "@/lib/data/customer-portal";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Contracts",
};

export default async function CustomerContractsPage() {
  const { contracts, source } = await getCustomerPortalData();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Contracts"
        description={
          source === "live"
            ? "Agreements generated from your active subscriptions."
            : "Sample contracts shown in preview mode."
        }
      />

      {contracts.length === 0 ? (
        <EmptyState
          icon={FileSignature}
          title="No contracts yet"
          description="Agreements for your active plans will appear here once you subscribe."
        />
      ) : (
        <div className="flex flex-col gap-3">
          {contracts.map((contract) => (
            <Card key={contract.id}>
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {contract.title}
                    </p>
                    <StatusBadge status={contract.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {contract.planName} · Signed {formatDate(contract.signedAt)} · Renews{" "}
                    {formatDate(contract.renewsAt)}
                  </p>
                </div>
                <ActionButton
                  variant="outline"
                  size="sm"
                  successTitle="Contract opened"
                  successDescription={`${contract.documentLabel} is ready to view.`}
                  demoDescription={`${contract.documentLabel} preview simulated in demo mode.`}
                >
                  View contract
                </ActionButton>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

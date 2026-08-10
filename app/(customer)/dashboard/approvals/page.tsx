import type { Metadata } from "next";

import { ApprovalsList } from "@/app/(customer)/dashboard/approvals/approvals-list";
import { PageHeader } from "@/components/shared/page-header";
import { demoApprovals } from "@/lib/demo/dashboard-data";

export const metadata: Metadata = {
  title: "Approvals",
};

export default function CustomerApprovalsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Approvals"
        description="Review and sign off on deliverables from your project team."
      />
      <ApprovalsList initial={demoApprovals} />
    </div>
  );
}

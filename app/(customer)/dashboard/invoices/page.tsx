import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { getCustomerPortalData } from "@/lib/data/customer-portal";
import { formatCurrency } from "@/lib/utilities/format";

import { InvoicesBrowser } from "./invoices-browser";

export const metadata: Metadata = {
  title: "Billing",
};

export default async function CustomerInvoicesPage() {
  const { invoices, source } = await getCustomerPortalData();
  const totalDue = invoices
    .filter((invoice) => !["paid", "void", "draft"].includes(invoice.status))
    .reduce((sum, invoice) => sum + invoice.amount, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Billing"
        description={
          source === "live"
            ? "Track monthly invoices and download receipts for your subscriptions."
            : "Sample invoices shown in preview mode."
        }
        actions={
          totalDue > 0 ? (
            <span className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {formatCurrency(totalDue)}
              </span>{" "}
              outstanding
            </span>
          ) : undefined
        }
      />
      <InvoicesBrowser invoices={invoices} />
    </div>
  );
}

import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { getCustomerPortalData } from "@/lib/data/customer-portal";

import { MessagesInbox } from "./messages-inbox";

export const metadata: Metadata = {
  title: "Messages",
};

export default async function CustomerMessagesPage() {
  const { messages, source } = await getCustomerPortalData();

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Messages"
        description={
          source === "live"
            ? "Conversations with your project team and support."
            : "Sample conversations shown in preview mode."
        }
      />
      <MessagesInbox threads={messages} />
    </div>
  );
}

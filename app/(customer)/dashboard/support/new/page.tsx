import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";

import { NewTicketForm } from "./new-ticket-form";

export const metadata: Metadata = {
  title: "New Support Ticket",
};

export default function NewSupportTicketPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="New support ticket"
        description="Tell us what's going on and our team will get back to you shortly."
      />
      <NewTicketForm />
    </div>
  );
}

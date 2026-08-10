import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";

import { NewRequestForm } from "./new-request-form";

export const metadata: Metadata = {
  title: "New request",
};

export default async function NewRequestPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; service?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2">
          <Link href="/dashboard/requests">
            <ArrowLeft className="mr-1 size-4" />
            Back to requests
          </Link>
        </Button>
        <PageHeader
          title="New request"
          description="Describe your needs, configure the features you want, and we’ll compute your PayMongo total from Philippine market rates."
        />
      </div>
      <NewRequestForm
        defaultType={params.type}
        defaultService={params.service}
      />
    </div>
  );
}

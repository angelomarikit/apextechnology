import type { Metadata } from "next";
import { Package, Search } from "lucide-react";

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
import { services } from "@/lib/constants/services";
import { formatServicePrice } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Services",
};

export default function AdminServicesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Services"
        description="The service catalog customers can subscribe to."
        actions={<Button>Add service</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search services…" className="pl-9" disabled />
      </div>

      {services.length === 0 ? (
        <EmptyState icon={Package} title="No services yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Starting price</TableHead>
              <TableHead>Onboarding</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((service) => (
              <TableRow key={service.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{service.name}</span>
                    <span className="text-xs text-muted-foreground">{service.shortDescription}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{service.category}</TableCell>
                <TableCell>
                  {service.isCustomPricing || service.startingPrice == null
                    ? formatServicePrice(service)
                    : `${formatServicePrice(service)}/mo`}
                </TableCell>
                <TableCell className="text-muted-foreground">{service.onboardingDays} days</TableCell>
                <TableCell>
                  <Badge variant="success">Active</Badge>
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

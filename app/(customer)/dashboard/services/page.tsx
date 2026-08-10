import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { plans, services } from "@/lib/constants/services";
import { formatPlanPrice, formatServicePrice } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Browse services",
};

export default function CustomerServicesPage() {
  const featuredPlans = plans.filter((plan) => plan.isRecommended).concat(
    plans.filter((plan) => !plan.isRecommended).slice(0, 3)
  );

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Browse services"
        description="Find the subscription that fits your business. Request a plan or ask our team for a recommendation."
        actions={
          <Button asChild>
            <Link href="/dashboard/requests/new?type=new_service">Request a service</Link>
          </Button>
        }
      />

      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Popular plans</h2>
          <p className="text-sm text-muted-foreground">
            Monthly subscriptions with hosting, updates, and support included.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredPlans.slice(0, 3).map((plan) => (
            <Card key={plan.id} className="flex flex-col">
              <CardHeader className="gap-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{plan.name}</CardTitle>
                  {plan.isRecommended ? <Badge>Recommended</Badge> : null}
                </div>
                <p className="text-sm text-muted-foreground">{plan.summary}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-2xl font-semibold text-foreground">
                  {formatPlanPrice(plan)}
                  {plan.isCustomPricing || plan.monthlyPrice == null ? null : (
                    <span className="text-sm font-normal text-muted-foreground">/mo</span>
                  )}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {plan.features.slice(0, 5).map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button asChild className="flex-1">
                  <Link
                    href={`/dashboard/requests/new?type=new_service&service=${encodeURIComponent(plan.slug)}`}
                  >
                    Configure & request
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/pricing#${plan.slug}`}>Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">All services</h2>
          <p className="text-sm text-muted-foreground">
            Explore what Apex Technology can manage for you each month.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col gap-3 rounded-lg border border-border p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-foreground">{service.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {service.shortDescription}
                  </p>
                </div>
                <Badge variant="outline">{service.category}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {service.isCustomPricing || service.startingPrice == null
                  ? formatServicePrice(service)
                  : `From ${formatServicePrice(service)}/mo`}
              </p>
              <Button asChild variant="outline" size="sm" className="self-start">
                <Link
                  href={`/dashboard/requests/new?type=new_service&service=${encodeURIComponent(service.slug)}`}
                >
                  Configure & request
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

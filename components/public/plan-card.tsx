import Link from "next/link";
import { Check, Minus, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { ServicePlan } from "@/lib/constants/services";
import { cn } from "@/lib/utilities/cn";
import { formatCurrency, formatPlanPrice } from "@/lib/utilities/format";

export interface PlanCardProps {
  plan: ServicePlan;
  billingCycle?: "monthly" | "annual";
}

export function PlanCard({ plan, billingCycle = "monthly" }: PlanCardProps) {
  const isAnnual = billingCycle === "annual";
  const isCustom = plan.isCustomPricing || plan.monthlyPrice == null;
  const priceLabel = formatPlanPrice(plan, billingCycle);
  const period = isCustom ? "" : isAnnual ? "/yr" : "/mo";
  const monthlyEquivalent =
    !isCustom && isAnnual && plan.annualPrice != null
      ? Math.round(plan.annualPrice / 12)
      : null;
  const savingsPercent =
    !isCustom &&
    plan.monthlyPrice != null &&
    plan.annualPrice != null &&
    plan.monthlyPrice > 0
      ? Math.round(
          ((plan.monthlyPrice * 12 - plan.annualPrice) /
            (plan.monthlyPrice * 12)) *
            100
        )
      : null;

  return (
    <Card
      className={cn(
        "relative flex h-full flex-col",
        plan.isRecommended && "border-accent shadow-md ring-1 ring-accent/30"
      )}
    >
      {plan.isRecommended ? (
        <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
          <Star className="size-3" />
          Most subscribed
        </span>
      ) : null}

      <CardHeader>
        <p className="text-sm font-medium text-muted-foreground">{plan.category}</p>
        <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
        <p className="text-sm text-muted-foreground">{plan.summary}</p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-6">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold tracking-tight text-foreground">
              {priceLabel}
            </span>
            {period ? (
              <span className="text-sm text-muted-foreground">{period}</span>
            ) : null}
          </div>
          {isCustom ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Pricing depends on your request
            </p>
          ) : null}
          {!isCustom && isAnnual && monthlyEquivalent != null && savingsPercent != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {formatCurrency(monthlyEquivalent)}/mo billed annually · Save{" "}
              {savingsPercent}%
            </p>
          ) : null}
        </div>

        <ul className="space-y-2.5 text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-foreground">{feature}</span>
            </li>
          ))}
          {plan.limitations.map((limitation) => (
            <li key={limitation} className="flex items-start gap-2.5 text-muted-foreground">
              <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full" variant={plan.isRecommended ? "accent" : "outline"}>
          <Link href={isCustom ? `/contact?plan=${plan.slug}` : `/contact?plan=${plan.slug}`}>
            {isCustom ? "Request a quote" : "Get started"}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { plans } from "@/lib/constants/services";
import { formatPlanPrice } from "@/lib/utilities/format";

export function FeaturedPlans() {
  const featured = plans.find((p) => p.isRecommended) ?? plans[1];
  const secondary = plans.filter((p) => p.id !== featured.id).slice(0, 2);

  return (
    <section className="relative overflow-hidden bg-muted/40 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
      />

      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title="Start with a plan that matches your stage."
          description="Transparent monthly pricing in PHP. Annual billing saves two months."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-primary p-8 text-primary-foreground shadow-[0_30px_80px_-40px_rgba(37,99,235,0.55)] sm:p-10">
            <div
              aria-hidden
              className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/30 blur-3xl"
            />
            <div className="relative">
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                Most subscribed
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {featured.name}
              </h3>
              <p className="mt-2 max-w-md text-sm text-white/65">{featured.summary}</p>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {formatPlanPrice(featured)}
                </span>
                {!featured.isCustomPricing && featured.monthlyPrice != null ? (
                  <span className="pb-1 text-sm text-white/50">/month</span>
                ) : null}
              </div>

              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {featured.features.slice(0, 6).map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-white/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" variant="accent" asChild>
                  <Link href="/register">
                    Get started
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/pricing">Compare all plans</Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {secondary.map((plan) => (
              <div
                key={plan.id}
                className="rounded-2xl border border-border/80 bg-surface p-6 transition-colors hover:border-accent/25"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {plan.category}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-foreground">{plan.name}</h3>
                  </div>
                  <p className="text-right">
                    <span className="text-xl font-bold text-foreground">
                      {formatPlanPrice(plan)}
                    </span>
                    {!plan.isCustomPricing && plan.monthlyPrice != null ? (
                      <span className="block text-xs text-muted-foreground">/mo</span>
                    ) : (
                      <span className="block text-xs text-muted-foreground">
                        quote-based
                      </span>
                    )}
                  </p>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{plan.summary}</p>
                <Link
                  href="/pricing"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                >
                  View details
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

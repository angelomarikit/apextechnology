"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { PricingToggle, type BillingCycle } from "@/components/public/pricing-toggle";
import { Button } from "@/components/ui/button";
import { plans, type ServicePlan } from "@/lib/constants/services";
import { cn } from "@/lib/utilities/cn";
import { formatCurrency, formatPlanPrice } from "@/lib/utilities/format";

export function PricingExperience() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(plans.map((p) => p.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? plans
      : plans.filter((plan) => plan.category === activeCategory);

  const recommended =
    filtered.find((plan) => plan.isRecommended) ??
    plans.find((plan) => plan.isRecommended) ??
    filtered[0];

  const others = filtered.filter((plan) => plan.id !== recommended.id);

  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="hero-grid absolute inset-0 opacity-[0.12] [filter:invert(1)]" />
        <div
          aria-hidden
          className="absolute right-1/4 top-0 h-80 w-80 rounded-full bg-accent/25 blur-[110px]"
        />
        <div className="container-page relative py-16 text-center sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Pricing
            </p>
            <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Clear monthly plans. No large project invoices.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/65">
              Hosting, updates, and support are included. Switch to annual billing and
              get two months free on any plan.
            </p>
            <div className="mt-8 flex justify-center">
              <PricingToggle
                value={billingCycle}
                onChange={setBillingCycle}
                variant="dark"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-14 sm:py-20">
        <div className="container-page">
          <div className="sticky top-24 z-20 lg:top-28 -mx-1 mb-10 overflow-x-auto bg-background/85 px-1 py-3 backdrop-blur-md">
            <div
              className="flex w-max min-w-full justify-center gap-2"
              role="tablist"
              aria-label="Plan categories"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    activeCategory === category
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-surface text-muted-foreground hover:border-accent/30 hover:text-foreground"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${billingCycle}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="space-y-5"
            >
              <RecommendedPlan plan={recommended} billingCycle={billingCycle} />

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {others.map((plan, index) => (
                  <PlanTile
                    key={plan.id}
                    plan={plan}
                    billingCycle={billingCycle}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <ComparisonTable billingCycle={billingCycle} />
        </div>
      </section>
    </>
  );
}

function RecommendedPlan({
  plan,
  billingCycle,
}: {
  plan: ServicePlan;
  billingCycle: BillingCycle;
}) {
  const isCustom = plan.isCustomPricing || plan.monthlyPrice == null;
  const priceLabel = formatPlanPrice(plan, billingCycle);
  const period = isCustom ? "" : billingCycle === "annual" ? "/yr" : "/mo";
  const monthlyEquivalent =
    !isCustom && billingCycle === "annual" && plan.annualPrice != null
      ? Math.round(plan.annualPrice / 12)
      : null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-accent/25 bg-primary p-7 text-primary-foreground shadow-[0_30px_80px_-40px_rgba(37,99,235,0.55)] sm:p-10">
      <div
        aria-hidden
        className="absolute -right-20 -top-20 size-64 rounded-full bg-accent/30 blur-3xl"
      />
      <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            <Star className="size-3" />
            Most subscribed
          </span>
          <p className="mt-5 text-sm text-white/50">{plan.category}</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-white">
            {plan.name}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/65">
            {plan.summary}
          </p>
          <div className="mt-7 flex items-end gap-2">
            <span className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {priceLabel}
            </span>
            {period ? (
              <span className="pb-1 text-sm text-white/50">{period}</span>
            ) : null}
          </div>
          {isCustom ? (
            <p className="mt-1 text-xs text-white/45">Pricing depends on your request</p>
          ) : null}
          {monthlyEquivalent ? (
            <p className="mt-1 text-xs text-white/45">
              About {formatCurrency(monthlyEquivalent)}/mo billed annually
            </p>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" variant="accent" asChild>
              <Link href={isCustom ? "/contact" : "/register"}>
                {isCustom ? "Request a quote" : "Get started"}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/contact">Talk to sales</Link>
            </Button>
          </div>
        </div>

        <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {plan.features.slice(0, 8).map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm text-white/80">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function PlanTile({
  plan,
  billingCycle,
  index,
}: {
  plan: ServicePlan;
  billingCycle: BillingCycle;
  index: number;
}) {
  const isCustom = plan.isCustomPricing || plan.monthlyPrice == null;
  const priceLabel = formatPlanPrice(plan, billingCycle);
  const period = isCustom ? "" : billingCycle === "annual" ? "/yr" : "/mo";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group flex h-full flex-col rounded-2xl border border-border/80 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_22px_44px_-24px_rgba(37,99,235,0.3)]"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {plan.category}
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">
        {plan.name}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">{plan.summary}</p>

      <div className="mt-5 flex items-end gap-1">
        <span className="text-3xl font-bold tracking-tight text-foreground">
          {priceLabel}
        </span>
        {period ? (
          <span className="pb-1 text-sm text-muted-foreground">{period}</span>
        ) : null}
      </div>
      {isCustom ? (
        <p className="mt-1 text-xs text-muted-foreground">Depends on request</p>
      ) : null}

      <ul className="mt-5 flex-1 space-y-2">
        {plan.features.slice(0, 5).map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
            <Check className="mt-0.5 size-4 shrink-0 text-accent" />
            {feature}
          </li>
        ))}
        {plan.limitations.slice(0, 1).map((limitation) => (
          <li key={limitation} className="flex items-start gap-2 text-sm text-muted-foreground">
            <Minus className="mt-0.5 size-4 shrink-0" />
            {limitation}
          </li>
        ))}
      </ul>

      <Button className="mt-6 w-full" variant="outline" asChild>
        <Link href={isCustom ? `/contact?plan=${plan.slug}` : "/register"}>
          {isCustom ? "Request a quote" : "Subscribe"}
        </Link>
      </Button>
    </motion.div>
  );
}

function ComparisonTable({ billingCycle }: { billingCycle: BillingCycle }) {
  const compare = plans.slice(0, 4);

  return (
    <div className="mt-16 overflow-hidden rounded-2xl border border-border/80 bg-surface">
      <div className="border-b border-border/70 px-6 py-5">
        <h2 className="text-lg font-semibold text-foreground">Quick comparison</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A fast look at popular plans side by side.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-muted/40 text-muted-foreground">
            <tr>
              <th className="px-6 py-4 font-medium">Plan</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">
                {billingCycle === "annual" ? "Annual" : "Monthly"}
              </th>
              <th className="px-6 py-4 font-medium">Best for</th>
              <th className="px-6 py-4 font-medium" />
            </tr>
          </thead>
          <tbody>
            {compare.map((plan) => (
              <tr key={plan.id} className="border-t border-border/60">
                <td className="px-6 py-4 font-medium text-foreground">
                  {plan.name}
                  {plan.isRecommended ? (
                    <span className="ml-2 rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent">
                      Popular
                    </span>
                  ) : null}
                </td>
                <td className="px-6 py-4 text-muted-foreground">{plan.category}</td>
                <td className="px-6 py-4 font-semibold text-foreground">
                  {formatPlanPrice(plan, billingCycle)}
                  {!plan.isCustomPricing && plan.monthlyPrice != null
                    ? billingCycle === "annual"
                      ? "/yr"
                      : "/mo"
                    : ""}
                </td>
                <td className="px-6 py-4 text-muted-foreground">{plan.summary}</td>
                <td className="px-6 py-4 text-right">
                  <Link
                    href={
                      plan.isCustomPricing || plan.monthlyPrice == null
                        ? `/contact?plan=${plan.slug}`
                        : "/register"
                    }
                    className="font-medium text-accent hover:underline"
                  >
                    {plan.isCustomPricing || plan.monthlyPrice == null
                      ? "Quote"
                      : "Start"}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

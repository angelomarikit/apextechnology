"use client";

import { useState } from "react";

import { PlanCard } from "@/components/public/plan-card";
import { PricingToggle, type BillingCycle } from "@/components/public/pricing-toggle";
import type { ServicePlan } from "@/lib/constants/services";

export function PricingPlans({ plans }: { plans: ServicePlan[] }) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const categories = Array.from(new Set(plans.map((plan) => plan.category)));

  return (
    <div>
      <div className="flex justify-center">
        <PricingToggle value={billingCycle} onChange={setBillingCycle} />
      </div>

      <div className="mt-14 space-y-16">
        {categories.map((category) => (
          <div key={category}>
            <h2 className="text-xl font-semibold text-foreground">{category}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {plans
                .filter((plan) => plan.category === category)
                .map((plan) => (
                  <PlanCard key={plan.id} plan={plan} billingCycle={billingCycle} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

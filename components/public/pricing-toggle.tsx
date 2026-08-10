"use client";

import { cn } from "@/lib/utilities/cn";

export type BillingCycle = "monthly" | "annual";

export function PricingToggle({
  value,
  onChange,
  variant = "light",
}: {
  value: BillingCycle;
  onChange: (value: BillingCycle) => void;
  variant?: "light" | "dark";
}) {
  const dark = variant === "dark";

  return (
    <div
      role="tablist"
      aria-label="Billing cycle"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border p-1 shadow-sm",
        dark
          ? "border-white/15 bg-white/5"
          : "border-border bg-surface"
      )}
    >
      {(["monthly", "annual"] as const).map((cycle) => (
        <button
          key={cycle}
          type="button"
          role="tab"
          aria-selected={value === cycle}
          onClick={() => onChange(cycle)}
          className={cn(
            "rounded-full px-5 py-2 text-sm font-medium transition-colors",
            value === cycle
              ? dark
                ? "bg-white text-primary shadow-sm"
                : "bg-primary text-primary-foreground shadow-sm"
              : dark
                ? "text-white/60 hover:text-white"
                : "text-muted-foreground hover:text-foreground"
          )}
        >
          {cycle === "monthly" ? "Monthly" : "Annual"}
          {cycle === "annual" ? (
            <span
              className={cn(
                "ml-1.5 rounded-full px-2 py-0.5 text-xs font-semibold",
                dark
                  ? "bg-emerald-400/15 text-emerald-300"
                  : "bg-success/10 text-success"
              )}
            >
              2 months free
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

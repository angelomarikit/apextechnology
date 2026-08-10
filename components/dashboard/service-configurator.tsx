"use client";

import { Checkbox } from "@/components/ui/checkbox";
import {
  getConfiguratorForService,
  groupConfiguratorOptions,
} from "@/lib/constants/service-configurator";
import { computeServiceQuote } from "@/lib/payments/compute-service-quote";
import { formatCurrency } from "@/lib/utilities/format";
import { cn } from "@/lib/utilities/cn";

export function ServiceConfigurator({
  serviceName,
  selectedOptionIds,
  onChange,
}: {
  serviceName: string;
  selectedOptionIds: string[];
  onChange: (nextIds: string[]) => void;
}) {
  const def = getConfiguratorForService(serviceName);
  if (!def) return null;

  const groups = groupConfiguratorOptions(def);
  const quote = computeServiceQuote({
    serviceName,
    selectedOptionIds,
  });
  const selected = new Set(selectedOptionIds);
  const period = def.billingLabel === "mo" ? "/mo" : "";

  const toggle = (optionId: string, checked: boolean) => {
    if (checked) {
      onChange([...selectedOptionIds, optionId]);
      return;
    }
    onChange(selectedOptionIds.filter((id) => id !== optionId));
  };

  return (
    <div className="rounded-xl border border-border bg-muted/20">
      <div className="border-b border-border px-4 py-3">
        <p className="text-sm font-semibold text-foreground">
          Configure {def.serviceName}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{def.intro}</p>
      </div>

      <div className="space-y-5 px-4 py-4">
        <div className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2.5">
          <div>
            <p className="text-xs text-muted-foreground">Base plan</p>
            <p className="text-sm font-medium text-foreground">{def.serviceName}</p>
          </div>
          <p className="text-sm font-semibold text-foreground">
            {formatCurrency(def.basePrice)}
            {period}
          </p>
        </div>

        {groups.map(({ group, options }) => (
          <div key={group}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {group}
            </p>
            <ul className="space-y-2">
              {options.map((option) => {
                const isChecked = selected.has(option.id);
                return (
                  <li key={option.id}>
                    <label
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors",
                        isChecked
                          ? "border-accent/40 bg-accent/5"
                          : "border-border bg-surface hover:border-accent/25"
                      )}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={(value) =>
                          toggle(option.id, Boolean(value))
                        }
                        className="mt-0.5"
                      />
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="flex items-start justify-between gap-3">
                          <span className="text-sm font-medium text-foreground">
                            {option.label}
                          </span>
                          <span className="shrink-0 text-sm font-semibold text-foreground">
                            {option.price > 0
                              ? `+${formatCurrency(option.price)}`
                              : "Included"}
                          </span>
                        </span>
                        {option.description ? (
                          <span className="text-xs text-muted-foreground">
                            {option.description}
                          </span>
                        ) : null}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {quote ? (
        <div className="border-t border-border bg-surface px-4 py-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs text-muted-foreground">Estimated total</p>
              <p className="text-xs text-muted-foreground">
                {def.billingLabel === "mo"
                  ? "Monthly subscription estimate (PH market rates)"
                  : "Project estimate (PH market rates)"}
              </p>
            </div>
            <p className="text-2xl font-bold tracking-tight text-foreground">
              {formatCurrency(quote.total)}
              <span className="text-sm font-normal text-muted-foreground">
                {period}
              </span>
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

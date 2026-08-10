import type { Service, ServiceAddon, ServicePlan } from "@/lib/constants/services";
import { CURRENCY } from "@/lib/constants/site";

export function formatCurrency(
  amount: number,
  options?: { compact?: boolean }
): string {
  if (options?.compact && amount >= 1000) {
    return `${CURRENCY.symbol}${amount.toLocaleString(CURRENCY.locale)}`;
  }

  return new Intl.NumberFormat(CURRENCY.locale, {
    style: "currency",
    currency: CURRENCY.code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatServicePrice(
  service: Pick<Service, "startingPrice" | "priceLabel" | "isCustomPricing">,
  options?: { prefix?: string; suffix?: string }
): string {
  if (service.isCustomPricing || service.startingPrice == null) {
    return service.priceLabel ?? "Custom";
  }
  const prefix = options?.prefix ?? "";
  const suffix = options?.suffix ?? "";
  return `${prefix}${formatCurrency(service.startingPrice)}${suffix}`;
}

export function formatPlanPrice(
  plan: Pick<
    ServicePlan,
    "monthlyPrice" | "annualPrice" | "priceLabel" | "isCustomPricing"
  >,
  billingCycle: "monthly" | "annual" = "monthly"
): string {
  if (plan.isCustomPricing || plan.monthlyPrice == null) {
    return plan.priceLabel ?? "Custom";
  }
  const amount = billingCycle === "annual" ? plan.annualPrice : plan.monthlyPrice;
  if (amount == null) return plan.priceLabel ?? "Custom";
  return formatCurrency(amount);
}

export function formatAddonPrice(addon: ServiceAddon): string {
  if (addon.price == null) return addon.priceLabel ?? "Custom";
  return `+${formatCurrency(addon.price)}/mo`;
}

export function formatDate(
  value: string | Date | null | undefined,
  options?: Intl.DateTimeFormatOptions
): string {
  if (!value) return "—";
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    ...options,
  }).format(date);
}

export function formatRelative(value: string | Date): string {
  const date = typeof value === "string" ? new Date(value) : value;
  const diff = Date.now() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(date);
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

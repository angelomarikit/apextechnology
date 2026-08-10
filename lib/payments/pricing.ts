import { getConfiguratorForService } from "@/lib/constants/service-configurator";
import { computeServiceQuote } from "@/lib/payments/compute-service-quote";
import { plans, services } from "@/lib/constants/services";

/** Resolve a payable amount (PHP pesos) for a customer request. Null = custom/quote-only. */
export function resolveRequestAmountPesos(input: {
  requestType: string;
  serviceName: string;
  selectedOptionIds?: string[];
}): number | null {
  const serviceName = input.serviceName.toLowerCase().trim();

  if (serviceName && input.selectedOptionIds) {
    const quote = computeServiceQuote({
      serviceName: input.serviceName,
      selectedOptionIds: input.selectedOptionIds,
    });
    if (quote && quote.total > 0) return quote.total;
  }

  if (serviceName && getConfiguratorForService(input.serviceName)) {
    const quote = computeServiceQuote({
      serviceName: input.serviceName,
      selectedOptionIds: input.selectedOptionIds ?? [],
    });
    if (quote && quote.total > 0) return quote.total;
  }

  if (!serviceName) {
    if (input.requestType === "new_service") return 2999;
    if (input.requestType === "task" || input.requestType === "change") return 999;
    return 1499;
  }

  const matchedPlan = plans.find(
    (plan) =>
      plan.name.toLowerCase() === serviceName ||
      plan.slug.replace(/-/g, " ") === serviceName ||
      serviceName.includes(plan.name.toLowerCase()) ||
      plan.name.toLowerCase().includes(serviceName)
  );
  if (matchedPlan) {
    if (matchedPlan.isCustomPricing || matchedPlan.monthlyPrice == null) return null;
    return matchedPlan.monthlyPrice;
  }

  const matchedService = services.find(
    (service) =>
      service.name.toLowerCase() === serviceName ||
      serviceName.includes(service.name.toLowerCase())
  );
  if (matchedService) {
    if (matchedService.isCustomPricing || matchedService.startingPrice == null) {
      return null;
    }
    return matchedService.startingPrice;
  }

  if (input.requestType === "new_service") return 2999;
  if (input.requestType === "task" || input.requestType === "change") return 999;

  return 1499;
}

export function pesosToCentavos(pesos: number) {
  return Math.round(pesos * 100);
}

export function centavosToPesos(centavos: number) {
  return centavos / 100;
}

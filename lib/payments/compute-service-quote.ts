import {
  getConfiguratorForService,
  type ConfigOption,
  type ServiceConfiguratorDef,
} from "@/lib/constants/service-configurator";

export type QuoteLine = {
  id: string;
  label: string;
  price: number;
  kind: "base" | "option";
};

export type ServiceQuote = {
  serviceSlug: string;
  serviceName: string;
  billingLabel: "mo" | "project";
  selectedOptionIds: string[];
  lines: QuoteLine[];
  subtotalOptions: number;
  basePrice: number;
  total: number;
};

export function computeServiceQuote(input: {
  serviceName: string;
  selectedOptionIds: string[];
}): ServiceQuote | null {
  const def = getConfiguratorForService(input.serviceName);
  if (!def) return null;

  const selected = new Set(input.selectedOptionIds);
  const selectedOptions = def.options.filter((option) => selected.has(option.id));

  const lines: QuoteLine[] = [
    {
      id: "base",
      label: `${def.serviceName} base plan`,
      price: def.basePrice,
      kind: "base",
    },
    ...selectedOptions.map((option) => ({
      id: option.id,
      label: option.label,
      price: option.price,
      kind: "option" as const,
    })),
  ];

  const subtotalOptions = selectedOptions.reduce(
    (sum, option) => sum + option.price,
    0
  );

  return {
    serviceSlug: def.serviceSlug,
    serviceName: def.serviceName,
    billingLabel: def.billingLabel,
    selectedOptionIds: selectedOptions.map((option) => option.id),
    lines,
    subtotalOptions,
    basePrice: def.basePrice,
    total: def.basePrice + subtotalOptions,
  };
}

export function formatQuoteBreakdown(quote: ServiceQuote): string {
  const period = quote.billingLabel === "mo" ? "/mo" : " (project estimate)";
  const optionLines = quote.lines
    .filter((line) => line.kind === "option")
    .map((line) =>
      line.price > 0
        ? `• ${line.label} — ₱${line.price.toLocaleString("en-PH")}`
        : `• ${line.label} — included`
    )
    .join("\n");

  return [
    `Service configuration for ${quote.serviceName}`,
    `Base: ₱${quote.basePrice.toLocaleString("en-PH")}${period}`,
    optionLines || "• No add-ons selected",
    `Estimated total: ₱${quote.total.toLocaleString("en-PH")}${period}`,
  ].join("\n");
}

export function getSelectedOptions(
  def: ServiceConfiguratorDef,
  selectedOptionIds: string[]
): ConfigOption[] {
  const selected = new Set(selectedOptionIds);
  return def.options.filter((option) => selected.has(option.id));
}

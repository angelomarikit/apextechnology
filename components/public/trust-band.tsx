import { getPricedPlans, services } from "@/lib/constants/services";
import { industries } from "@/lib/constants/content";
import { formatCurrency } from "@/lib/utilities/format";

export function TrustBand() {
  const pricedPlans = getPricedPlans();
  const starting = Math.min(...pricedPlans.map((p) => p.monthlyPrice));

  const items = [
    { value: `${services.length}+`, label: "Service lines" },
    { value: `${industries.length}`, label: "Industries served" },
    { value: formatCurrency(starting), label: "Plans from / month" },
    { value: "1 portal", label: "For projects & billing" },
  ];

  return (
    <section className="relative border-y border-border/70 bg-surface">
      <div className="container-page">
        <dl className="grid grid-cols-2 divide-border/70 sm:grid-cols-4 sm:divide-x">
          {items.map((item) => (
            <div key={item.label} className="px-4 py-7 text-center sm:px-6">
              <dt className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {item.value}
              </dt>
              <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

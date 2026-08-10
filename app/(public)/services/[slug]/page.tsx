import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, Users } from "lucide-react";

import { CtaBanner } from "@/components/public/cta-banner";
import { ServiceCard, serviceCategoryIcons } from "@/components/public/service-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getServiceBySlug, services } from "@/lib/constants/services";
import { formatAddonPrice, formatServicePrice } from "@/lib/utilities/format";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = serviceCategoryIcons[service.category] ?? Check;
  const relatedServices = services
    .filter((item) => item.category === service.category && item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <nav className="text-sm text-muted-foreground">
            <Link href="/services" className="hover:text-accent">
              Services
            </Link>{" "}
            / <span className="text-foreground">{service.name}</span>
          </nav>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <Badge variant="muted">{service.category}</Badge>
              </div>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {service.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>

            <div className="surface-panel w-full max-w-sm shrink-0 p-6">
              <p className="text-sm text-muted-foreground">
                {service.isCustomPricing || service.startingPrice == null
                  ? "Pricing"
                  : "Starting at"}
              </p>
              <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                {formatServicePrice(service)}
                {service.isCustomPricing || service.startingPrice == null ? null : (
                  <span className="text-base font-normal text-muted-foreground">/mo</span>
                )}
              </p>
              {service.isCustomPricing || service.startingPrice == null ? (
                <p className="mt-1 text-xs text-muted-foreground">Depends on request</p>
              ) : null}
              <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4 text-accent" aria-hidden="true" />
                  Recommended for {service.recommendedFor}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="size-4 text-accent" aria-hidden="true" />
                  Typical onboarding in {service.onboardingDays} days
                </div>
              </div>
              <Button asChild className="mt-6 w-full">
                <Link href={`/contact?service=${service.slug}`}>
                  Get started
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-xl font-semibold text-foreground">What&apos;s included</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {service.addons.length > 0 ? (
            <div className="surface-panel p-6">
              <h2 className="text-base font-semibold text-foreground">Optional add-ons</h2>
              <ul className="mt-5 space-y-4">
                {service.addons.map((addon) => (
                  <li
                    key={addon.name}
                    className="flex items-center justify-between gap-4 border-b border-border pb-4 text-sm last:border-b-0 last:pb-0"
                  >
                    <span className="text-foreground">{addon.name}</span>
                    <span className="font-semibold text-muted-foreground">
                      {formatAddonPrice(addon)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {relatedServices.length > 0 ? (
        <section className="bg-muted/40 py-16 sm:py-20">
          <div className="container-page">
            <h2 className="text-xl font-semibold text-foreground">More in {service.category}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((related) => (
                <ServiceCard key={related.id} service={related} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title={`Ready to start with ${service.name}?`}
        description="Complete a short onboarding form and our team will have your plan underway within days."
        primaryCta={{ label: "Get Started", href: `/contact?service=${service.slug}` }}
        secondaryCta={{ label: "Compare Plans", href: "/pricing" }}
      />
    </>
  );
}

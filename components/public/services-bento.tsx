import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Globe,
  Megaphone,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { services } from "@/lib/constants/services";
import { cn } from "@/lib/utilities/cn";
import { formatCurrency } from "@/lib/utilities/format";

const icons: Record<string, LucideIcon> = {
  Websites: Globe,
  Ecommerce: ShoppingCart,
  "Social Media": Share2,
  SEO: Search,
  Marketing: Megaphone,
  Branding: Palette,
  Maintenance: ShieldCheck,
  Development: Code2,
};

const featuredSlugs = [
  "website-development",
  "ecommerce",
  "social-media-management",
  "seo",
  "maintenance",
  "custom-development",
];

export function ServicesBento() {
  const items = featuredSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean) as typeof services;

  return (
    <section className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Services"
            title="Technology and marketing services, under one subscription."
            description="Browse the workstreams we run every month — then open a plan that matches your stage."
          />
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent hover:underline"
          >
            All services
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 grid auto-rows-[minmax(180px,auto)] gap-4 md:grid-cols-6">
          {items.map((service, index) => {
            const Icon = icons[service.category] ?? Globe;
            const large = index === 0 || index === 1;
            const wide = index === 2;

            return (
              <div
                key={service.id}
                className={cn(
                  "md:col-span-2",
                  large && "md:col-span-3 md:row-span-1",
                  wide && "md:col-span-4",
                  index === 3 && "md:col-span-2",
                  index === 4 && "md:col-span-3",
                  index === 5 && "md:col-span-3"
                )}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-surface p-6 transition-colors duration-300 hover:border-accent/30 hover:bg-[linear-gradient(180deg,rgba(37,99,235,0.04),transparent)]"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-10 top-0 size-36 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
                        <Icon className="size-5" />
                      </span>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
                      {service.name}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="relative mt-6 flex items-center justify-between border-t border-border/60 pt-4 text-sm">
                    <span className="text-muted-foreground">
                      {service.isCustomPricing || service.startingPrice == null
                        ? "Pricing"
                        : "From"}
                    </span>
                    <span className="font-semibold text-foreground">
                      {service.isCustomPricing || service.startingPrice == null ? (
                        service.priceLabel ?? "Custom"
                      ) : (
                        <>
                          {formatCurrency(service.startingPrice)}
                          <span className="font-normal text-muted-foreground">/mo</span>
                        </>
                      )}
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

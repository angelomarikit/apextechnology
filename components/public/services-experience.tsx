"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Globe,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { serviceCategoryIcons } from "@/components/public/service-card";
import { Button } from "@/components/ui/button";
import { getPricedServices, services, type Service } from "@/lib/constants/services";
import { cn } from "@/lib/utilities/cn";
import { formatCurrency, formatServicePrice } from "@/lib/utilities/format";

export function ServicesExperience() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(services.map((s) => s.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? services
      : services.filter((service) => service.category === active);

  const featured = filtered[0] ?? services[0];
  const rest = filtered.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="hero-grid absolute inset-0 opacity-[0.12] [filter:invert(1)]" />
        <div
          aria-hidden
          className="absolute left-1/3 top-0 h-72 w-72 rounded-full bg-accent/25 blur-[100px]"
        />
        <div className="container-page relative py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Services
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Technology and marketing services, delivered on subscription.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65">
              Websites, ecommerce, SEO, social, branding, and support — each available
              as a monthly plan, or combined under one accountable team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" variant="accent" asChild>
                <Link href="/pricing">
                  View pricing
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
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {[
              { label: "Service lines", value: `${services.length}` },
              { label: "Categories", value: `${categories.length - 1}` },
              {
                label: "Starting from",
                value: formatCurrency(
                  Math.min(...getPricedServices().map((s) => s.startingPrice))
                ),
              },
              { label: "Delivery model", value: "Subscription" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-xs uppercase tracking-wide text-white/40">{item.label}</dt>
                <dd className="mt-1 text-lg font-semibold text-white">{item.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* Filters + catalog */}
      <section className="relative py-14 sm:py-20">
        <div className="container-page">
          <div className="sticky top-24 z-20 lg:top-28 -mx-1 mb-10 overflow-x-auto bg-background/85 px-1 py-3 backdrop-blur-md">
            <div className="flex w-max min-w-full gap-2" role="tablist" aria-label="Service categories">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active === category}
                  onClick={() => setActive(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    active === category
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
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="space-y-5"
            >
              <FeaturedServiceRow service={featured} />

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {rest.map((service, index) => (
                  <ServiceTile key={service.id} service={service} index={index} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

function FeaturedServiceRow({ service }: { service: Service }) {
  const Icon = serviceCategoryIcons[service.category] ?? Globe;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative grid overflow-hidden rounded-2xl border border-border/80 bg-surface lg:grid-cols-[1.2fr_1fr]"
    >
      <div className="relative p-7 sm:p-9">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-10 -top-10 size-40 rounded-full bg-accent/10 blur-3xl transition-opacity group-hover:opacity-100"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-colors group-hover:bg-accent">
              <Icon className="size-5" />
            </span>
            <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
              {service.category}
            </span>
            <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              Featured
            </span>
          </div>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {service.name}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {service.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-accent" />
              {service.recommendedFor}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4 text-accent" />
              ~{service.onboardingDays} day onboarding
            </span>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col justify-between border-t border-border/70 bg-muted/30 p-7 sm:p-9 lg:border-l lg:border-t-0">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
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
          <ul className="mt-6 space-y-2">
            {service.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-foreground/80">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <span className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-accent">
          View service details
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

function ServiceTile({ service, index }: { service: Service; index: number }) {
  const Icon = serviceCategoryIcons[service.category] ?? Globe;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_22px_44px_-24px_rgba(37,99,235,0.35)]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.06] via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        />
        <div className="relative">
          <div className="flex items-start justify-between gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
              <Icon className="size-5" />
            </span>
            <span className="text-xs font-medium text-muted-foreground">{service.category}</span>
          </div>
          <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
            {service.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {service.shortDescription}
          </p>
        </div>
        <div className="relative mt-6 flex items-center justify-between border-t border-border/60 pt-4">
          <span className="text-sm font-semibold text-foreground">
            {formatServicePrice(service)}
            {service.isCustomPricing || service.startingPrice == null ? null : (
              <span className="font-normal text-muted-foreground">/mo</span>
            )}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            Details
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

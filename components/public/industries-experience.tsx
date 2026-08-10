"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  GraduationCap,
  HardHat,
  Hotel,
  MapPin,
  Rocket,
  ShoppingCart,
  Stethoscope,
  Store,
  UserCircle,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { industries, type Industry } from "@/lib/constants/content";
import { cn } from "@/lib/utilities/cn";

const industryIcons: Record<string, LucideIcon> = {
  retail: Store,
  ecommerce: ShoppingCart,
  restaurants: UtensilsCrossed,
  clinics: Stethoscope,
  "real-estate": Building2,
  education: GraduationCap,
  "professional-services": Briefcase,
  "local-businesses": MapPin,
  startups: Rocket,
  hospitality: Hotel,
  construction: HardHat,
  "personal-brands": UserCircle,
};

export function IndustriesExperience() {
  const [activeSlug, setActiveSlug] = useState(industries[0]?.slug ?? "retail");

  const active = useMemo(
    () => industries.find((item) => item.slug === activeSlug) ?? industries[0],
    [activeSlug]
  );

  const ActiveIcon = industryIcons[active.slug] ?? Briefcase;

  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div aria-hidden className="hero-grid absolute inset-0 opacity-[0.12] [filter:invert(1)]" />
        <div
          aria-hidden
          className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-accent/25 blur-[100px]"
        />
        <div className="container-page relative py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Industries
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Digital plans shaped around how your industry actually works.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/65">
              From clinics to ecommerce and construction — we adapt websites, marketing,
              and support to the decisions your customers make every day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" variant="accent" asChild>
                <Link href="/contact">
                  Talk about your industry
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href="/services">Browse services</Link>
              </Button>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-4"
          >
            {[
              { label: "Industries covered", value: `${industries.length}` },
              { label: "Delivery model", value: "Subscription" },
              { label: "Focus", value: "Local & growth" },
              { label: "Support", value: "Ongoing" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-xs uppercase tracking-wide text-white/40">
                  {item.label}
                </dt>
                <dd className="mt-1 text-lg font-semibold text-white">{item.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      <section className="relative py-14 sm:py-20">
        <div className="container-page">
          <div className="sticky top-24 z-20 lg:top-28 -mx-1 mb-8 overflow-x-auto bg-background/85 px-1 py-3 backdrop-blur-md">
            <div
              className="flex w-max min-w-full gap-2"
              role="tablist"
              aria-label="Industries"
            >
              {industries.map((industry) => {
                const Icon = industryIcons[industry.slug] ?? Briefcase;
                const selected = industry.slug === active.slug;
                return (
                  <button
                    key={industry.slug}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSlug(industry.slug)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                      selected
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-border bg-surface text-muted-foreground hover:border-accent/30 hover:text-foreground"
                    )}
                  >
                    <Icon className="size-3.5" />
                    {industry.name}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              id={active.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="scroll-mt-28 overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-[0_24px_60px_-36px_rgba(16,24,40,0.35)]"
            >
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <ActiveIcon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                        Industry focus
                      </p>
                      <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                        {active.name}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {active.description}
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <InfoBlock title="The challenge" body={active.challenge} />
                    <InfoBlock title="Our approach" body={active.approach} />
                  </div>

                  <div className="mt-8">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Focus areas
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-border/70 bg-muted/30 p-7 sm:p-10 lg:border-l lg:border-t-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    What this unlocks
                  </p>
                  <ul className="mt-4 space-y-3">
                    {active.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {outcome}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Recommended services
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.recommendedServices.map((service) => (
                        <span
                          key={service}
                          className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3">
                    <Button variant="accent" asChild>
                      <Link href="/contact">
                        Get an industry fit
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/pricing">View subscription plans</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  All industries
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  Browse every sector we support
                </h3>
              </div>
              <Link
                href="/portfolio"
                className="hidden text-sm font-medium text-accent hover:underline sm:inline-flex sm:items-center sm:gap-1"
              >
                Related work
                <ArrowUpRight className="size-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {industries.map((industry, index) => (
                <IndustryTile
                  key={industry.slug}
                  industry={industry}
                  index={index}
                  active={industry.slug === active.slug}
                  onSelect={() => setActiveSlug(industry.slug)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-border/70 bg-background/70 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

function IndustryTile({
  industry,
  index,
  active,
  onSelect,
}: {
  industry: Industry;
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  const Icon = industryIcons[industry.slug] ?? Briefcase;

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.03 }}
      className={cn(
        "group h-full rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_40px_-24px_rgba(37,99,235,0.35)]",
        active
          ? "border-accent/40 bg-accent/[0.04] shadow-sm"
          : "border-border/80 bg-surface"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-xl transition-colors",
            active
              ? "bg-accent text-accent-foreground"
              : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground"
          )}
        >
          <Icon className="size-5" />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h4 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
        {industry.name}
      </h4>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {industry.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {industry.focusAreas.slice(0, 2).map((area) => (
          <span
            key={area}
            className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
          >
            {area}
          </span>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent">
        View details
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </motion.button>
  );
}

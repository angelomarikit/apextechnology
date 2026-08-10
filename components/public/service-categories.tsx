"use client";

import Link from "next/link";
import { ArrowRight, Globe, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { SectionHeading } from "@/components/shared/section-heading";
import { serviceCategoryIcons } from "@/components/public/service-card";
import { services } from "@/lib/constants/services";

type CategoryItem = {
  name: string;
  count: number;
  icon: LucideIcon;
};

const accentByIndex = [
  "from-accent/15 via-accent/5 to-transparent",
  "from-primary/10 via-accent/5 to-transparent",
  "from-sky-500/15 via-accent/5 to-transparent",
  "from-indigo-500/12 via-accent/5 to-transparent",
];

export function ServiceCategories() {
  const reduceMotion = useReducedMotion();

  const categories: CategoryItem[] = Array.from(
    new Set(services.map((service) => service.category))
  ).map((name) => ({
    name,
    count: services.filter((service) => service.category === name).length,
    icon: serviceCategoryIcons[name] ?? Globe,
  }));

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="What we deliver"
          title="Every digital service your business needs, under one account."
          description="Mix and match service subscriptions as your business grows — each one managed by the same accountable team."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.07, delayChildren: 0.05 },
            },
          }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            const wash = accentByIndex[index % accentByIndex.length];

            return (
              <motion.div
                key={category.name}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <Link
                  href={`/services?category=${encodeURIComponent(category.name)}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/80 bg-surface p-6 shadow-[0_10px_30px_-18px_rgba(16,24,40,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_22px_45px_-20px_rgba(37,99,235,0.35)]"
                >
                  {/* Soft wash */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${wash} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* Top highlight line */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Corner glow */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full bg-accent/10 blur-2xl transition-all duration-500 group-hover:bg-accent/20"
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-3">
                      <span className="relative flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-sm ring-1 ring-accent/10 transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_12px_24px_-12px_rgba(37,99,235,0.85)] group-hover:ring-accent/30">
                        <Icon className="size-5" aria-hidden="true" />
                        {!reduceMotion ? (
                          <span
                            aria-hidden
                            className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:bg-accent/20 group-hover:opacity-100"
                          />
                        ) : null}
                      </span>

                      <span className="rounded-full border border-border/80 bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground backdrop-blur-sm transition-colors group-hover:border-accent/20 group-hover:text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      {category.count} service{category.count > 1 ? "s" : ""}{" "}
                      available
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                      <span className="text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                        Explore plans
                      </span>
                      <span className="inline-flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-md">
                        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

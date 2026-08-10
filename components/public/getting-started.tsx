"use client";

import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  CreditCard,
  Rocket,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { howItWorks } from "@/lib/constants/content";

const stepIcons: LucideIcon[] = [CreditCard, ClipboardList, Rocket, TrendingUp];

export function GettingStarted() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 h-64 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.06),transparent_65%)]"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Getting started"
          title="From sign-up to launch in four steps."
          description="A clear path from plan selection to ongoing delivery — tracked in your client portal the whole way."
        />

        <div className="relative mt-14">
          {/* Desktop connector line */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent lg:block"
          />

          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } },
            }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {howItWorks.map((step, index) => {
              const Icon = stepIcons[index] ?? Rocket;

              return (
                <motion.li
                  key={step.step}
                  variants={{
                    hidden: { opacity: 0, y: 28 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group relative"
                >
                  <div className="relative h-full overflow-hidden rounded-xl border border-border/80 bg-surface p-6 shadow-[0_12px_32px_-20px_rgba(16,24,40,0.4)] transition-all duration-300 hover:border-accent/30 hover:shadow-[0_24px_48px_-22px_rgba(37,99,235,0.35)]">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
                    />

                    {/* Large watermark number */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-1 -top-3 text-7xl font-bold tracking-tighter text-accent/[0.07] transition-colors duration-300 group-hover:text-accent/15"
                    >
                      {step.step}
                    </span>

                    <div className="relative">
                      <div className="flex items-center gap-3">
                        <span className="relative z-10 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-all duration-300 group-hover:bg-accent group-hover:shadow-[0_12px_24px_-10px_rgba(37,99,235,0.9)]">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <span className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-1 text-xs font-semibold text-accent">
                          Step {step.step}
                        </span>
                      </div>

                      <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button size="lg" variant="accent" asChild>
            <Link href="/pricing">
              Start with a plan
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">Talk to our team</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

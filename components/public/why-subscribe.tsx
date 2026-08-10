"use client";

import {
  CalendarClock,
  FolderKanban,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeading } from "@/components/shared/section-heading";
import { benefits } from "@/lib/constants/content";

const icons: LucideIcon[] = [
  CalendarClock,
  UsersRound,
  ShieldCheck,
  FolderKanban,
];

export function WhySubscribe() {
  return (
    <section className="relative isolate overflow-hidden bg-muted/50 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.08),transparent_55%)]"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Why subscribe"
          title="Built for predictable growth, not one-off projects."
          description="A modern operating model for your website, marketing, and support — without the chaos of scattered freelancers."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefits.map((benefit, index) => {
            const Icon = icons[index] ?? ShieldCheck;

            return (
              <motion.article
                key={benefit.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative overflow-hidden rounded-xl border border-border/80 bg-surface p-6 shadow-[0_12px_32px_-20px_rgba(16,24,40,0.4)] transition-shadow duration-300 hover:border-accent/25 hover:shadow-[0_24px_48px_-22px_rgba(37,99,235,0.35)]"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-accent/10 blur-2xl transition-all duration-500 group-hover:bg-accent/20"
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/10 transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_12px_24px_-12px_rgba(37,99,235,0.9)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-muted-foreground/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>

                  <div className="mt-5 h-1 w-10 rounded-full bg-accent/20 transition-all duration-300 group-hover:w-16 group-hover:bg-accent" />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

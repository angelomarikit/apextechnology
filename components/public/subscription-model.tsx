"use client";

import {
  Check,
  LayoutDashboard,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const benefits = [
  "No large upfront project invoice",
  "One team accountable for design, build, and support",
  "Cancel, pause, or change plans as your business changes",
];

const included: { label: string; icon: LucideIcon; detail: string }[] = [
  {
    label: "Hosting, SSL, and security monitoring",
    detail: "Kept online and protected every month",
    icon: ShieldCheck,
  },
  {
    label: "Ongoing content and feature updates",
    detail: "Continuous improvements without new project fees",
    icon: RefreshCw,
  },
  {
    label: "A dedicated project and billing dashboard",
    detail: "Track progress, files, and invoices in one place",
    icon: LayoutDashboard,
  },
  {
    label: "Direct messaging with your project team",
    detail: "Clear communication without email chase",
    icon: MessageSquare,
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function SubscriptionModel() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 gradient-mesh" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-accent/[0.12] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-primary/[0.08] blur-3xl"
      />
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0 opacity-[0.35]"
      />

      {!reduceMotion ? (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-[12%] top-24 h-2 w-2 rounded-full bg-accent/50"
          animate={{ y: [0, -14, 0], opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}

      <div className="container-page relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            How the subscription works
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            One monthly plan replaces scattered freelancers and one-off projects.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-base leading-relaxed text-muted-foreground"
          >
            Instead of paying a large upfront fee for a website or campaign and then
            scrambling to find help when something breaks, you subscribe to a service
            plan. Our design, development, marketing, and support team works from that
            plan every month — building, maintaining, and improving your digital
            presence without a new contract for every request.
          </motion.p>

          <motion.ul variants={container} className="mt-8 space-y-3">
            {benefits.map((point) => (
              <motion.li
                key={point}
                variants={fadeUp}
                whileHover={reduceMotion ? undefined : { x: 4 }}
                className="group flex items-start gap-3 rounded-lg border border-transparent bg-surface/50 px-3 py-2.5 text-sm text-foreground shadow-sm/0 transition-colors hover:border-accent/15 hover:bg-surface hover:shadow-sm"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {point}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="relative"
        >
          {/* Soft accent frame behind card */}
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[1.35rem] bg-gradient-to-br from-accent/20 via-transparent to-primary/10 blur-sm"
          />
          <div
            aria-hidden
            className="absolute -right-3 -top-3 h-24 w-24 rounded-full bg-accent/20 blur-2xl"
          />

          <div className="relative overflow-hidden rounded-xl border border-border/80 bg-surface/90 p-7 shadow-[0_24px_60px_-32px_rgba(16,24,40,0.45)] backdrop-blur-sm sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            />

            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                What&apos;s included in every plan
              </p>
              <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
                Always on
              </span>
            </div>

            <div className="mt-6 space-y-3">
              {included.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.18 + index * 0.08,
                    ease: "easeOut",
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -2, transition: { duration: 0.2 } }
                  }
                  className="group flex items-start gap-4 rounded-lg border border-border/70 bg-background/70 p-3.5 transition-all hover:border-accent/25 hover:bg-surface hover:shadow-md"
                >
                  <span className="relative flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-all group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_8px_20px_-10px_rgba(37,99,235,0.8)]">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span className="block text-sm font-medium text-foreground">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {item.detail}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Bottom progress accent */}
            <div className="mt-7">
              <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
                <span>Subscription coverage</span>
                <span className="text-accent">Full stack</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accent-hover"
                  initial={reduceMotion ? { width: "100%" } : { width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.45, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

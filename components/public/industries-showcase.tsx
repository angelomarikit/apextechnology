"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  HeartPulse,
  MapPin,
  ShoppingBag,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { industries } from "@/lib/constants/content";

const industryIcons: Record<string, LucideIcon> = {
  retail: Store,
  ecommerce: ShoppingBag,
  restaurants: UtensilsCrossed,
  clinics: HeartPulse,
  "real-estate": Building2,
  education: GraduationCap,
  "professional-services": Briefcase,
  "local-businesses": MapPin,
};

export function IndustriesShowcase() {
  const featured = industries.slice(0, 8);

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(37,99,235,0.06),transparent_55%)]"
      />
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Industries"
          title="Trusted across a range of business types"
          description="From clinics to retail and professional services — we build practical digital systems that fit how your industry actually works."
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
        >
          {featured.map((industry) => {
            const Icon = industryIcons[industry.slug] ?? Building2;

            return (
              <motion.div
                key={industry.slug}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <Link
                  href={`/industries#${industry.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/80 bg-surface p-5 shadow-[0_10px_28px_-18px_rgba(16,24,40,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_22px_44px_-20px_rgba(37,99,235,0.35)] sm:p-6"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent/[0.08] via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-accent/10 blur-2xl transition-all duration-500 group-hover:bg-accent/20"
                  />

                  <div className="relative">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/10 transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:shadow-[0_12px_22px_-12px_rgba(37,99,235,0.9)]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>

                    <h3 className="mt-4 text-sm font-semibold tracking-tight text-foreground sm:text-base">
                      {industry.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {industry.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent opacity-0 transition-all duration-300 group-hover:opacity-100 sm:text-sm">
                      Explore
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-10 flex justify-center"
        >
          <Button variant="outline" asChild>
            <Link href="/industries">
              See all industries
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

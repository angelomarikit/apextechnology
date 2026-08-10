import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { industries } from "@/lib/constants/content";

export function IndustriesMarquee() {
  const loop = [...industries, ...industries];

  return (
    <section className="relative overflow-hidden border-y border-border/70 bg-surface py-16 sm:py-20">
      <div className="container-page mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Industries
          </p>
          <h2 className="mt-3 max-w-xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Built for the way different businesses actually operate.
          </h2>
        </div>
        <Link
          href="/industries"
          className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Explore industries
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface to-transparent sm:w-28"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface to-transparent sm:w-28"
        />

        <div className="apex-marquee flex w-max gap-3 px-4">
          {loop.map((industry, index) => (
            <Link
              key={`${industry.slug}-${index}`}
              href={`/industries#${industry.slug}`}
              className="inline-flex shrink-0 items-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
            >
              {industry.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

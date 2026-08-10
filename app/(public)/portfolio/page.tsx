import type { Metadata } from "next";

import { CtaBanner } from "@/components/public/cta-banner";
import { PortfolioGrid } from "@/components/public/portfolio-grid";
import { portfolio } from "@/lib/constants/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse recent Apex Technology client launches across websites, ecommerce, social media, and SEO.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            Portfolio
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Work delivered through active subscriptions.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Each case study is a client currently on an Apex Technology plan — not a
            one-time project we walked away from.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <PortfolioGrid items={portfolio} />
        </div>
      </section>

      <CtaBanner
        title="Want results like these for your business?"
        description="Tell us about your industry and goals, and we'll show you the plan that fits."
        primaryCta={{ label: "Talk to Sales", href: "/contact" }}
        secondaryCta={{ label: "View Services", href: "/services" }}
      />
    </>
  );
}

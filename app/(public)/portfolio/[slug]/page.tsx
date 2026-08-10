import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { CtaBanner } from "@/components/public/cta-banner";
import { PortfolioCard } from "@/components/public/portfolio-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolio } from "@/lib/constants/content";

export function generateStaticParams() {
  return portfolio.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolio.find((entry) => entry.slug === slug);

  if (!item) {
    return { title: "Case study not found" };
  }

  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = portfolio.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const moreCaseStudies = portfolio.filter((entry) => entry.slug !== item.slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-border bg-primary py-16 text-white sm:py-20">
        <div className="container-page">
          <nav className="text-sm text-white/60">
            <Link href="/portfolio" className="hover:text-white">
              Portfolio
            </Link>{" "}
            / <span className="text-white">{item.title}</span>
          </nav>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge className="border-transparent bg-white/10 text-white">{item.industry}</Badge>
            <Badge className="border-transparent bg-white/10 text-white">
              {item.serviceType}
            </Badge>
          </div>

          <h1 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            {item.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
            {item.summary}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Outcome</h2>
            <div className="mt-4 flex items-start gap-3 rounded-lg border border-border bg-surface p-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-foreground">{item.results}</p>
            </div>

            {item.testimonial ? (
              <div className="mt-8 border-l-2 border-accent pl-5">
                <p className="text-lg leading-relaxed text-foreground">
                  “{item.testimonial}”
                </p>
              </div>
            ) : null}
          </div>

          <div className="surface-panel p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Technologies &amp; tools
            </h2>
            <ul className="mt-4 space-y-2">
              {item.technologies.map((technology) => (
                <li key={technology} className="text-sm text-foreground">
                  {technology}
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6 w-full">
              <Link href="/contact">
                Start a similar project
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {moreCaseStudies.length > 0 ? (
        <section className="bg-muted/40 py-16 sm:py-20">
          <div className="container-page">
            <h2 className="text-xl font-semibold text-foreground">More case studies</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {moreCaseStudies.map((entry) => (
                <PortfolioCard key={entry.slug} item={entry} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title="Ready to see what we can build for you?"
        description="Share your goals with our team and get a recommended plan within one business day."
        primaryCta={{ label: "Talk to Sales", href: "/contact" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </>
  );
}

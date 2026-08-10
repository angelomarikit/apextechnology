import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface CtaBannerProps {
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CtaBanner({
  title,
  description,
  primaryCta,
  secondaryCta,
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-28">
      <div aria-hidden className="hero-grid absolute inset-0 opacity-[0.12] [filter:invert(1)]" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[100px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-sky-400/15 blur-[90px]"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Next step
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65">{description}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button size="lg" variant="accent" asChild>
              <Link href={primaryCta.href}>
                {primaryCta.label}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            {secondaryCta ? (
              <Button
                size="lg"
                variant="outline"
                className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
                asChild
              >
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

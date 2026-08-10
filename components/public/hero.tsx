import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Headset,
  LineChart,
  Monitor,
  ShoppingCart,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const headline = [
  { text: "Powerful", accent: false },
  { text: "solutions.", accent: false },
  { text: "Real", accent: true },
  { text: "results.", accent: true },
];

const serviceChips = [
  { label: "Web Development", icon: Monitor },
  { label: "Custom Software", icon: Code2 },
  { label: "Ecommerce", icon: ShoppingCart },
  { label: "Marketing & SEO", icon: LineChart },
  { label: "Support", icon: Headset },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f4f7fc]">
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/hero-tech-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-right opacity-80"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f7f9fc] via-[#f7f9fc]/92 to-[#f7f9fc]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f4f7fc]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-8 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 right-10 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-8 py-12 sm:gap-10 sm:py-16 lg:min-h-[min(90vh,880px)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:py-20">
        <div className="relative z-10 order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white/85 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent shadow-sm backdrop-blur">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            Apex Technology
          </div>

          <h1 className="mt-5 max-w-xl text-[2rem] font-bold tracking-tight text-primary sm:mt-6 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
            {headline.map((word, index) => (
              <span
                key={`${word.text}-${index}`}
                className={
                  word.accent
                    ? "mr-[0.28em] inline-block text-accent"
                    : "mr-[0.28em] inline-block text-primary"
                }
              >
                {word.text}
              </span>
            ))}
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-secondary sm:mt-5 sm:text-lg">
            We help businesses grow with custom websites, software, ecommerce, and
            digital strategies — built for today, ready for tomorrow, and delivered
            through one affordable subscription.
          </p>

          <div className="mt-7 lg:hidden">
            <HeroFloatImage mobile />
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <Button
              size="lg"
              variant="accent"
              className="w-full shadow-lg shadow-accent/25 sm:w-auto"
              asChild
            >
              <Link href="/pricing">
                View Subscription Plans
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full bg-white/75 backdrop-blur sm:w-auto"
              asChild
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>

          <div className="mt-6 -mx-4 sm:mx-0 sm:mt-8">
            <div className="flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-none sm:flex-wrap sm:overflow-visible sm:px-0">
              {serviceChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-secondary shadow-sm backdrop-blur"
                >
                  <chip.icon className="size-3.5 text-accent" aria-hidden />
                  {chip.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 order-2 hidden lg:block">
          <HeroFloatImage />
        </div>
      </div>
    </section>
  );
}

function HeroFloatImage({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-accent/25 via-sky-200/20 to-primary/10 blur-2xl sm:-inset-5"
      />

      <div className="apex-float relative overflow-hidden rounded-2xl border border-white/80 bg-[#0b1220] shadow-[0_36px_70px_-28px_rgba(16,24,40,0.55)] ring-1 ring-black/5">
        <div
          className={
            mobile
              ? "relative aspect-[4/5]"
              : "relative aspect-[3/4] lg:aspect-[4/5]"
          }
        >
          <Image
            src="/hero-float.png"
            alt="Building solutions that drive business success with Apex Technology"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 90vw, 480px"
          />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/25 via-transparent to-white/5"
        />
      </div>

      <div className="absolute -left-2 top-6 rounded-xl border border-white/70 bg-white/90 px-3 py-2 shadow-lg backdrop-blur sm:-left-4 sm:top-10">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-accent">
          Growth
        </p>
        <p className="text-sm font-bold text-primary">+85%</p>
      </div>

      <div className="absolute -right-1 bottom-8 rounded-xl border border-white/70 bg-white/90 px-3 py-2 shadow-lg backdrop-blur sm:-right-3 sm:bottom-14">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-accent">
          Projects
        </p>
        <p className="text-sm font-bold text-primary">128+</p>
      </div>
    </div>
  );
}

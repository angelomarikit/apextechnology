import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DashboardPanel,
  DeliveryPanel,
  MessagingPanel,
} from "@/components/public/product-panels";

const chapters = [
  {
    id: "subscribe",
    eyebrow: "01 — Subscribe",
    title: "One plan. One accountable team.",
    body: "Replace scattered freelancers and one-off project invoices with a monthly subscription for websites, ecommerce, marketing, and support.",
  },
  {
    id: "collaborate",
    eyebrow: "02 — Collaborate",
    title: "Work happens in one portal.",
    body: "Share requirements, review designs, exchange messages, and approve deliverables without chasing updates across email threads.",
  },
  {
    id: "grow",
    eyebrow: "03 — Grow",
    title: "Launch, maintain, and expand.",
    body: "We keep hosting, updates, and support running — then help you add SEO, social, or ecommerce as your business needs change.",
  },
];

export function SubscriptionStory() {
  return (
    <section className="relative bg-primary text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="hero-grid absolute inset-0 opacity-[0.12] [filter:invert(1)]" />
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/5 h-80 w-80 rounded-full bg-sky-400/10 blur-[110px]" />
      </div>

      <div className="container-page relative py-20 lg:py-28">
        <div className="lg:grid lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              The Apex model
            </p>
            <h2 className="mt-4 max-w-lg text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Digital delivery that feels like a product, not a project scramble.
            </h2>

            <div className="mt-10 space-y-8">
              {chapters.map((chapter) => (
                <div
                  key={chapter.id}
                  className="max-w-md border-l border-white/10 pl-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent/90">
                    {chapter.eyebrow}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {chapter.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Button size="lg" variant="accent" asChild>
                <Link href="/pricing">
                  View subscription plans
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-14 space-y-10 lg:mt-0">
            <PanelFrame label="Client dashboard">
              <DashboardPanel />
            </PanelFrame>
            <PanelFrame label="Project messaging">
              <MessagingPanel />
            </PanelFrame>
            <PanelFrame label="Delivery tracking">
              <DeliveryPanel />
            </PanelFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

function PanelFrame({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-white/40">
        {label}
      </p>
      {children}
    </div>
  );
}

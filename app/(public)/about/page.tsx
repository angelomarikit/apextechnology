import type { Metadata } from "next";
import { Code2, Handshake, Megaphone, ShieldCheck, Sparkles, Target, Users2 } from "lucide-react";

import { CtaBanner } from "@/components/public/cta-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE_NAME } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "About",
  description:
    `Learn why ${SITE_NAME} built its website, ecommerce, marketing, and support services around a monthly subscription model.`,
};

const values = [
  {
    title: "Reliability",
    description:
      "Deliverables ship on the schedule we commit to, and every plan includes the maintenance needed to keep them running.",
    icon: ShieldCheck,
  },
  {
    title: "Transparency",
    description:
      "Clients see project status, invoices, and revision history in one dashboard — never buried in email threads.",
    icon: Target,
  },
  {
    title: "Craft",
    description:
      "Design and development decisions are made by people who specialize in them, not generalists stretched across every request.",
    icon: Sparkles,
  },
  {
    title: "Partnership",
    description:
      "We measure success by how long clients stay subscribed, not by how quickly we can close a one-time project.",
    icon: Handshake,
  },
];

const teamPillars = [
  {
    title: "Design & Development",
    description:
      "Builds and maintains websites, storefronts, and custom features, from first wireframe through ongoing releases.",
    icon: Code2,
  },
  {
    title: "Marketing & Growth",
    description:
      "Runs SEO, social media, and campaign work with monthly reporting so progress is easy to track.",
    icon: Megaphone,
  },
  {
    title: "Client Success",
    description:
      "Owns onboarding, revisions, and support tickets, and is the first point of contact for any request.",
    icon: Users2,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            About {SITE_NAME}
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            We built {SITE_NAME} because businesses shouldn&apos;t have to choose between
            quality and affordability.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Most small and growing businesses face the same problem: agency-quality
            websites and marketing come with agency-sized invoices. {SITE_NAME} exists to
            close that gap with a subscription model that makes professional digital work
            affordable, ongoing, and accountable.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div className="surface-panel p-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
              Our mission
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-foreground">
              Give every business — not just enterprises with large budgets — access to a
              professional digital team through a plan they can actually afford and
              understand.
            </p>
          </div>
          <div className="surface-panel p-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
              Our vision
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-foreground">
              Become the default way growing businesses handle their websites, ecommerce,
              and marketing — subscribed, maintained, and improved every month instead of
              rebuilt from scratch every few years.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="What we value" title="How we operate day to day" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title}>
                <div className="flex size-11 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <value.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              Why subscription
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              A one-time project ends. A subscription doesn&apos;t.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Traditional web and marketing projects are priced to end: you pay once, the
              agency delivers, and the relationship winds down until something breaks. That
              structure works against businesses that need their digital presence to keep
              evolving. A subscription keeps the same team accountable for your results
              every month, with maintenance, updates, and support built into the price
              instead of billed as emergencies.
            </p>
          </div>
          <div className="surface-panel p-8">
            <ul className="space-y-5">
              {[
                {
                  title: "Lower barrier to start",
                  description: "Launch with a monthly payment instead of a large deposit.",
                },
                {
                  title: "Continuous improvement",
                  description: "Your plan includes updates, not just a one-time delivery.",
                },
                {
                  title: "Flexibility to change course",
                  description: "Upgrade, downgrade, or add services as your business shifts.",
                },
              ].map((point) => (
                <li key={point.title} className="border-b border-border pb-5 last:border-b-0 last:pb-0">
                  <p className="font-semibold text-foreground">{point.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{point.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="The team behind your plan"
            title="Every subscription is backed by three coordinated functions"
            description="You work with one account, but three specialized teams keep it moving."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {teamPillars.map((pillar) => (
              <div key={pillar.title} className="rounded-lg border border-border bg-surface p-6">
                <div className="flex size-11 items-center justify-center rounded-md bg-accent/10 text-accent">
                  <pillar.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to see if we're a fit for your business?"
        description="Tell us where you are today and where you want to go. We'll respond within one business day."
        primaryCta={{ label: "Talk to Sales", href: "/contact" }}
        secondaryCta={{ label: "View Subscription Plans", href: "/pricing" }}
      />
    </>
  );
}

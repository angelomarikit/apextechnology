import type { Metadata } from "next";

import { CtaBanner } from "@/components/public/cta-banner";
import { FaqSection } from "@/components/public/faq-section";
import { faqs } from "@/lib/constants/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Apex Technology subscriptions, billing, hosting, revisions, and support.",
};

export default function FaqPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">FAQ</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Answers before you subscribe.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Everything clients ask us before signing up, organized by topic.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <FaqSection items={faqs} grouped />
        </div>
      </section>

      <CtaBanner
        title="Still have a question?"
        description="Send it to our team directly and we'll get back to you within one business day."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}

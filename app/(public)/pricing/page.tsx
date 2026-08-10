import type { Metadata } from "next";
import Link from "next/link";

import { CtaBanner } from "@/components/public/cta-banner";
import { FaqSection } from "@/components/public/faq-section";
import { PricingExperience } from "@/components/public/pricing-experience";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqs } from "@/lib/constants/content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare Apex Technology subscription plans for websites, ecommerce, social media, SEO, and maintenance — monthly or annual billing.",
};

const billingFaqs = faqs.filter((faq) =>
  ["Subscription", "Billing", "Cancellation"].includes(faq.category)
);

export default function PricingPage() {
  return (
    <>
      <PricingExperience />

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Billing FAQ"
              title="Questions about pricing"
            />
            <p className="mt-4 text-sm text-muted-foreground">
              Need a custom package?{" "}
              <Link href="/contact" className="font-medium text-accent hover:underline">
                Contact our team
              </Link>
              .
            </p>
          </div>
          <FaqSection items={billingFaqs} />
        </div>
      </section>

      <CtaBanner
        title="Need a plan that combines multiple services?"
        description="Many clients subscribe to a website plan alongside SEO, social media, or maintenance. Tell us your goals and we'll put together a package."
        primaryCta={{ label: "Talk to Sales", href: "/contact" }}
        secondaryCta={{ label: "Browse Services", href: "/services" }}
      />
    </>
  );
}

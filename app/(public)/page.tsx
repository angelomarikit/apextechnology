import type { Metadata } from "next";
import Link from "next/link";

import { CtaBanner } from "@/components/public/cta-banner";
import { FaqSection } from "@/components/public/faq-section";
import { FeaturedPlans } from "@/components/public/featured-plans";
import { Hero } from "@/components/public/hero";
import { IndustriesMarquee } from "@/components/public/industries-marquee";
import { ServicesBento } from "@/components/public/services-bento";
import { SubscriptionStory } from "@/components/public/subscription-story";
import { TestimonialsSpotlight } from "@/components/public/testimonials-spotlight";
import { TrustBand } from "@/components/public/trust-band";
import { SectionHeading } from "@/components/shared/section-heading";
import { faqs } from "@/lib/constants/content";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants/site";
import { faqSchema, organizationSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Your Digital Team, On Subscription`,
  description: SITE_DESCRIPTION,
};

/** Marketing home can be statically rendered — no cookies/session in this tree. */
export const dynamic = "force-static";

export default function HomePage() {
  const featuredFaqs = faqs.slice(0, 5);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(featuredFaqs)),
        }}
      />

      <Hero />
      <TrustBand />
      <SubscriptionStory />
      <ServicesBento />
      <FeaturedPlans />
      <IndustriesMarquee />
      <TestimonialsSpotlight />

      <section className="bg-muted/40 py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div>
            <SectionHeading align="left" eyebrow="FAQ" title="Common questions" />
            <p className="mt-4 text-sm text-muted-foreground">
              Still have questions?{" "}
              <Link href="/faq" className="font-medium text-accent hover:underline">
                View the full FAQ
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="font-medium text-accent hover:underline">
                contact our team
              </Link>
              .
            </p>
          </div>
          <FaqSection items={featuredFaqs} />
        </div>
      </section>

      <CtaBanner
        title="Ready to put your digital presence on a plan?"
        description="Talk to our team about which subscription fits your business, or browse plans and pricing on your own."
        primaryCta={{ label: "View Subscription Plans", href: "/pricing" }}
        secondaryCta={{ label: "Talk to Sales", href: "/contact" }}
      />
    </>
  );
}

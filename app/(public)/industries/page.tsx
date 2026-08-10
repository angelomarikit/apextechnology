import type { Metadata } from "next";

import { CtaBanner } from "@/components/public/cta-banner";
import { IndustriesExperience } from "@/components/public/industries-experience";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "See how Apex Technology subscription plans serve retail, ecommerce, restaurants, clinics, real estate, education, startups, and more.",
};

export default function IndustriesPage() {
  return (
    <>
      <IndustriesExperience />
      <CtaBanner
        title="Don't see your industry listed?"
        description="We've built for far more business types than we can list here. Tell us about your business and we'll show you what fits."
        primaryCta={{ label: "Talk to Sales", href: "/contact" }}
        secondaryCta={{ label: "View Services", href: "/services" }}
      />
    </>
  );
}

import type { Metadata } from "next";

import { CtaBanner } from "@/components/public/cta-banner";
import { ServicesExperience } from "@/components/public/services-experience";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore every website, ecommerce, marketing, and support service Apex Technology delivers through a monthly subscription.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesExperience />
      <CtaBanner
        title="Not sure which service fits your business?"
        description="Tell us about your goals and we'll recommend the right plan or combination of services."
        primaryCta={{ label: "Talk to Sales", href: "/contact" }}
        secondaryCta={{ label: "View Pricing", href: "/pricing" }}
      />
    </>
  );
}

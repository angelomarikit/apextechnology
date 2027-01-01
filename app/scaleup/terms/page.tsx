import type { Metadata } from "next";

import { LegalDocument } from "@/components/scaleup/legal-document";
import { LegalPageHero } from "@/components/scaleup/legal-page-hero";
import { PrivacyContactPanel } from "@/components/scaleup/privacy-contact-panel";
import { termsSections } from "@/lib/scaleup/terms-content";

export const metadata: Metadata = {
  title: {
    absolute: "Terms and Conditions | Scale Up Digital",
  },
  description:
    "Terms and Conditions for Scale Up Digital automated messaging, AI assistance from Sofia, and preliminary business inquiries.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ScaleUpTermsPage() {
  return (
    <>
      <LegalPageHero
        title="Terms and Conditions"
        description="Terms covering Scale Up Digital automated messaging, preliminary inquiries, and the business rules that apply before a quotation or agreement is confirmed."
      />
      <LegalDocument sections={termsSections}>
        <div className="mb-10 space-y-4 text-base leading-7 text-[#333333]">
          <p>
            These Terms apply to Scale Up Message Automation and to preliminary
            discussions about Scale Up Digital services. Final project terms are
            confirmed through the appropriate quotation or agreement.
          </p>
        </div>
      </LegalDocument>
      <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 lg:grid lg:grid-cols-[240px_minmax(0,850px)] lg:justify-center lg:gap-12 lg:px-8">
        <div className="hidden lg:block" />
        <PrivacyContactPanel heading="Contact for questions about these Terms" />
      </div>
    </>
  );
}

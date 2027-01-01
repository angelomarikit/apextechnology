import type { Metadata } from "next";

import { LegalDocument } from "@/components/scaleup/legal-document";
import { LegalPageHero } from "@/components/scaleup/legal-page-hero";
import { PrivacyContactPanel } from "@/components/scaleup/privacy-contact-panel";
import { privacyPolicySections } from "@/lib/scaleup/privacy-policy-content";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Scale Up Digital",
  },
  description:
    "Privacy Policy for Scale Up Digital, a sister business of Apex Technology PH, covering Scale Up Message Automation, Sofia, Facebook Messenger, and WhatsApp.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ScaleUpPrivacyPolicyPage() {
  return (
    <>
      <LegalPageHero
        title="Privacy Policy"
        description="How Scale Up Digital handles personal information collected through automated messaging, customer inquiries, and related services."
      />
      <LegalDocument sections={privacyPolicySections}>
        <div className="mb-10 space-y-4 text-base leading-7 text-[#333333]">
          <p>
            This Privacy Policy applies to Scale Up Digital and to the Scale Up
            Message Automation service, including conversations handled with the
            AI assistant Sofia.
          </p>
        </div>
      </LegalDocument>
      <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 lg:grid lg:grid-cols-[240px_minmax(0,850px)] lg:justify-center lg:gap-12 lg:px-8">
        <div className="hidden lg:block" />
        <PrivacyContactPanel />
      </div>
    </>
  );
}

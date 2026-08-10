import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";

import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = {
  title: "Onboarding",
};

export default function CustomerOnboardingPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Onboarding"
        description="Tell us about your business so we can tailor your project from day one."
      />
      <OnboardingForm />
    </div>
  );
}

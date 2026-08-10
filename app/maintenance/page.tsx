import type { Metadata } from "next";
import { Wrench } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { CONTACT } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Under Maintenance",
};

export default function MaintenancePage() {
  return (
    <div className="gradient-mesh flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-8">
        <Logo />
      </div>
      <div className="surface-panel flex w-full max-w-md flex-col items-center gap-4 p-8">
        <div className="flex size-14 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Wrench className="size-7" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl font-semibold text-foreground">We&apos;ll be right back</h1>
          <p className="text-sm text-muted-foreground">
            Apex Technology is currently undergoing scheduled maintenance to improve
            your experience. Please check back shortly.
          </p>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Need urgent help? Email{" "}
          <a href={`mailto:${CONTACT.supportEmail}`} className="font-medium text-accent hover:underline">
            {CONTACT.supportEmail}
          </a>
        </p>
      </div>
    </div>
  );
}

import type { Metadata } from "next";

import { ScaleUpFooter } from "@/components/scaleup/scale-up-footer";
import { ScaleUpHeader } from "@/components/scaleup/scale-up-header";
import { SCALE_UP_BUSINESS_NAME } from "@/lib/constants/scale-up";

export const metadata: Metadata = {
  applicationName: SCALE_UP_BUSINESS_NAME,
  robots: {
    index: true,
    follow: true,
  },
};

export default function ScaleUpLegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#333333]">
      <a
        href="#scaleup-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#111111] focus:ring-2 focus:ring-[#E10600]"
      >
        Skip to content
      </a>
      <ScaleUpHeader />
      <main id="scaleup-main" className="flex-1">
        {children}
      </main>
      <ScaleUpFooter />
    </div>
  );
}

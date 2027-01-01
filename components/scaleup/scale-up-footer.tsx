import Link from "next/link";

import {
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_LEGAL_NAV,
  SCALE_UP_LEGAL_UPDATED_LABEL,
  SCALE_UP_ROUTES,
  SCALE_UP_SISTER_BUSINESS,
} from "@/lib/constants/scale-up";

export function ScaleUpFooter() {
  return (
    <footer className="border-t border-[#ececec] bg-[#F7F7F7]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-semibold text-[#111111]">{SCALE_UP_BUSINESS_NAME}</p>
            <p className="mt-1 text-sm text-[#555555]">
              Sister business of {SCALE_UP_SISTER_BUSINESS}
            </p>
            <p className="mt-2 text-sm text-[#555555]">
              Legal information last updated {SCALE_UP_LEGAL_UPDATED_LABEL}
            </p>
          </div>
          <nav aria-label="Legal footer">
            <ul className="flex flex-col gap-2 text-sm sm:items-end">
              {SCALE_UP_LEGAL_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#333333] underline-offset-4 hover:text-[#E10600] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={SCALE_UP_ROUTES.apexHome}
                  className="text-[#333333] underline-offset-4 hover:text-[#E10600] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
                >
                  Back to {SCALE_UP_SISTER_BUSINESS} homepage
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

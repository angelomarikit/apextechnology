import Link from "next/link";

import {
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_LEGAL_NAV,
  SCALE_UP_ROUTES,
  SCALE_UP_SISTER_BUSINESS,
} from "@/lib/constants/scale-up";

export function ScaleUpHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#ececec] bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <Link
            href={SCALE_UP_ROUTES.privacyPolicy}
            className="text-lg font-semibold tracking-tight text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
          >
            {SCALE_UP_BUSINESS_NAME}
          </Link>
          <p className="mt-1 text-sm text-[#555555]">
            A sister business of {SCALE_UP_SISTER_BUSINESS}
          </p>
        </div>
        <nav aria-label="Scale Up Digital legal pages">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {SCALE_UP_LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium text-[#333333] underline-offset-4 hover:text-[#E10600] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

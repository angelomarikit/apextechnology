import {
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_LEGAL_UPDATED_LABEL,
} from "@/lib/constants/scale-up";

export function LegalPageHero({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="border-b border-[#ececec] bg-[#F7F7F7]">
      <div className="mx-auto w-full max-w-[850px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#E10600]">
          {SCALE_UP_BUSINESS_NAME}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-[#555555]">
          Last updated: {SCALE_UP_LEGAL_UPDATED_LABEL}
        </p>
        <p className="mt-5 text-base leading-7 text-[#333333]">{description}</p>
      </div>
    </section>
  );
}

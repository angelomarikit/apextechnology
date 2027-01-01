import Link from "next/link";

import { ScaleUpToc } from "@/components/scaleup/scale-up-toc";
import type { LegalBlock, LegalSection } from "@/lib/scaleup/legal-types";

function LegalBlockView({ block }: { block: LegalBlock }) {
  if (block.type === "p") {
    return <p className="text-base leading-7 text-[#333333]">{block.text}</p>;
  }

  if (block.type === "h3") {
    return (
      <h3 className="text-lg font-semibold tracking-tight text-[#111111]">
        {block.text}
      </h3>
    );
  }

  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-[#333333]">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (block.type === "note") {
    return (
      <p className="border-l-2 border-[#E10600] bg-[#F7F7F7] px-4 py-3 text-sm leading-6 text-[#333333]">
        {block.text}
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {block.items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="font-medium text-[#E10600] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function LegalDocument({
  sections,
  children,
}: {
  sections: LegalSection[];
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[240px_minmax(0,850px)] lg:justify-center lg:gap-12 lg:px-8 lg:py-14">
      <ScaleUpToc sections={sections} />
      <article className="min-w-0 max-w-[850px]">
        {children}
        <div className="flex flex-col gap-10">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-32 flex flex-col gap-4 border-t border-[#ececec] pt-8 first:border-t-0 first:pt-0"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-[#111111]">
                {section.title}
              </h2>
              {section.blocks.map((block, index) => (
                <LegalBlockView key={`${section.id}-${index}`} block={block} />
              ))}
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

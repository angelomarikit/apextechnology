import type { LegalSection } from "@/lib/scaleup/legal-types";

function TocLinks({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {sections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="text-sm leading-snug text-[#333333] underline-offset-4 hover:text-[#E10600] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

export function ScaleUpToc({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      <details className="rounded-md border border-[#e5e5e5] bg-[#F7F7F7] p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-semibold text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2">
          Table of contents
        </summary>
        <nav aria-label="Table of contents" className="mt-4">
          <TocLinks sections={sections} />
        </nav>
      </details>

      <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#555555]">
          On this page
        </p>
        <nav
          aria-label="Table of contents"
          className="mt-4 max-h-[70vh] overflow-y-auto pr-2"
        >
          <TocLinks sections={sections} />
        </nav>
      </aside>
    </>
  );
}

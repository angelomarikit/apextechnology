"use client";

import { useMemo, useState } from "react";

import { PortfolioCard } from "@/components/public/portfolio-card";
import { EmptyState } from "@/components/shared/empty-state";
import type { portfolio } from "@/lib/constants/content";
import { cn } from "@/lib/utilities/cn";

type PortfolioItem = (typeof portfolio)[number];

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  const [activeIndustry, setActiveIndustry] = useState("All");

  const industries = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.industry)))],
    [items]
  );

  const filtered =
    activeIndustry === "All" ? items : items.filter((item) => item.industry === activeIndustry);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {industries.map((industry) => (
          <button
            key={industry}
            type="button"
            onClick={() => setActiveIndustry(industry)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              activeIndustry === industry
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-surface text-muted-foreground hover:text-foreground"
            )}
          >
            {industry}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <PortfolioCard key={item.slug} item={item} />
          ))}
        </div>
      ) : (
        <EmptyState
          className="mt-8"
          title="No case studies yet"
          description="We're adding more work in this category soon."
        />
      )}
    </div>
  );
}

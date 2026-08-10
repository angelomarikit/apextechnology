import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { portfolio } from "@/lib/constants/content";

type PortfolioItem = (typeof portfolio)[number];

export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden">
      <div className="flex h-32 items-end bg-primary p-6" aria-hidden="true">
        <span className="text-sm font-semibold uppercase tracking-wide text-white/50">
          {item.industry}
        </span>
      </div>
      <CardHeader className="flex-1">
        <Badge variant="muted" className="w-fit">
          {item.serviceType}
        </Badge>
        <h3 className="text-lg font-semibold text-foreground">
          <Link href={`/portfolio/${item.slug}`} className="hover:text-accent">
            {item.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
      </CardHeader>
      <CardContent className="pt-0">
        <Link
          href={`/portfolio/${item.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-all group-hover:gap-2"
        >
          View case study
          <ArrowRight className="size-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}

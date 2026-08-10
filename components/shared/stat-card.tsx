import * as React from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utilities/cn";
import { Card, CardContent } from "@/components/ui/card";

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  description?: string;
  trend?: {
    value: string;
    direction?: "up" | "down" | "neutral";
  };
}

const TREND_STYLES: Record<NonNullable<StatCardProps["trend"]>["direction"] & string, string> = {
  up: "text-success",
  down: "text-destructive",
  neutral: "text-muted-foreground",
};

function StatCard({
  label,
  value,
  icon: Icon,
  description,
  trend,
  className,
  ...props
}: StatCardProps) {
  return (
    <Card className={cn(className)} {...props}>
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </span>
          <span className="text-2xl font-semibold tracking-tight text-foreground">
            {value}
          </span>
          {description ? (
            <span className="text-xs text-muted-foreground">{description}</span>
          ) : null}
          {trend ? (
            <span
              className={cn(
                "text-xs font-medium",
                TREND_STYLES[trend.direction ?? "neutral"]
              )}
            >
              {trend.value}
            </span>
          ) : null}
        </div>
        {Icon ? (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
            <Icon className="size-5" aria-hidden="true" />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export { StatCard };

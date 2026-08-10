import * as React from "react";

import { cn } from "@/lib/utilities/cn";
import { Skeleton } from "@/components/ui/skeleton";

export interface LoadingStateProps extends React.HTMLAttributes<HTMLDivElement> {
  count?: number;
  columns?: 1 | 2 | 3 | 4;
  itemHeight?: string;
}

const COLUMN_CLASSES: Record<NonNullable<LoadingStateProps["columns"]>, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

function LoadingState({
  count = 6,
  columns = 3,
  itemHeight = "h-32",
  className,
  ...props
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-label="Loading content"
      className={cn("grid gap-4", COLUMN_CLASSES[columns], className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className={cn("w-full rounded-lg", itemHeight)} />
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export { LoadingState };

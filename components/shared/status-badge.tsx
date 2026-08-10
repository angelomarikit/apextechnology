import * as React from "react";

import { cn } from "@/lib/utilities/cn";
import { getStatusMeta, type StatusTone } from "@/lib/utilities/status";
import { Badge } from "@/components/ui/badge";

const TONE_STYLES: Record<StatusTone, { badge: string; dot: string }> = {
  neutral: { badge: "border-transparent bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
  success: { badge: "border-transparent bg-success/10 text-success", dot: "bg-success" },
  warning: { badge: "border-transparent bg-warning/10 text-warning", dot: "bg-warning" },
  danger: { badge: "border-transparent bg-destructive/10 text-destructive", dot: "bg-destructive" },
  info: { badge: "border-transparent bg-accent/10 text-accent", dot: "bg-accent" },
};

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: string;
  showDot?: boolean;
}

function StatusBadge({ status, showDot = true, className, ...props }: StatusBadgeProps) {
  const { label, tone } = getStatusMeta(status);
  const styles = TONE_STYLES[tone];

  return (
    <Badge className={cn(styles.badge, className)} {...props}>
      {showDot ? <span className={cn("size-1.5 rounded-full", styles.dot)} aria-hidden="true" /> : null}
      {label}
    </Badge>
  );
}

export { StatusBadge };

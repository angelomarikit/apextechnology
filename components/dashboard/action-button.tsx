"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button, type ButtonProps } from "@/components/ui/button";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

type ActionButtonProps = ButtonProps & {
  successTitle: string;
  successDescription?: string;
  demoDescription?: string;
  confirmMessage?: string;
  onAction?: () => Promise<void> | void;
};

export function ActionButton({
  successTitle,
  successDescription,
  demoDescription = "Saved in this browser session. Connect Supabase for live data.",
  confirmMessage,
  onAction,
  children,
  ...props
}: ActionButtonProps) {
  const [loading, setLoading] = React.useState(false);

  const handleClick = async () => {
    if (confirmMessage && !window.confirm(confirmMessage)) return;

    setLoading(true);
    try {
      if (onAction) {
        await onAction();
      } else if (!isSupabaseConfigured()) {
        toast.success(successTitle, { description: demoDescription });
      } else {
        toast.success(successTitle, {
          description: successDescription ?? "Your request was submitted.",
        });
      }
    } catch (error) {
      toast.error("Action failed", {
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      {...props}
      loading={loading || props.loading}
      onClick={(event) => {
        props.onClick?.(event);
        void handleClick();
      }}
    >
      {children}
    </Button>
  );
}

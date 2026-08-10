"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function PayRequestButton({
  requestId,
  label = "Pay with PayMongo",
  variant = "default",
  size = "sm",
}: {
  requestId: string;
  label?: string;
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg";
}) {
  const [loading, setLoading] = React.useState(false);

  const handlePay = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/payments/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId }),
      });
      const data = (await response.json()) as {
        checkoutUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.checkoutUrl) {
        toast.error("Could not start checkout", { description: data.error });
        return;
      }

      window.location.href = data.checkoutUrl;
    } catch (error) {
      toast.error("Could not start checkout", {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      loading={loading}
      onClick={() => void handlePay()}
    >
      {label}
    </Button>
  );
}

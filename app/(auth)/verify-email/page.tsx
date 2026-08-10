"use client";

import * as React from "react";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { MailCheck } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const configured = isSupabaseConfigured();
  const [resending, setResending] = React.useState(false);

  const handleResend = async () => {
    if (!configured || !email) {
      toast.info("Nothing to resend", {
        description: !configured
          ? "Supabase is not configured."
          : "We don't have an email address to resend to.",
      });
      return;
    }

    setResending(true);
    const supabase = createClient();
    const { error } = await supabase.auth.resend({ type: "signup", email });
    setResending(false);

    if (error) {
      toast.error("Could not resend email", { description: error.message });
      return;
    }

    toast.success("Verification email sent again");
  };

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-accent/10 text-accent">
        <MailCheck className="size-6" />
      </div>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Verify your email
        </h1>
        <p className="text-sm text-muted-foreground">
          {email ? (
            <>
              We sent a verification link to{" "}
              <span className="font-medium text-foreground">{email}</span>. Click the
              link to activate your account.
            </>
          ) : (
            "We sent a verification link to your email address. Click the link to activate your account."
          )}
        </p>
      </div>

      <Button variant="outline" className="w-full" onClick={handleResend} loading={resending}>
        Resend verification email
      </Button>
      <Button asChild variant="ghost" className="w-full">
        <Link href="/login">Back to sign in</Link>
      </Button>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailContent />
    </Suspense>
  );
}

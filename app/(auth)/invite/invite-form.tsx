"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AlertTriangle, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { resetPasswordSchema, type ResetPasswordInput } from "@/lib/validations/auth";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

const ROLE_LABELS: Record<string, string> = {
  customer: "Customer",
  employee: "Team Member",
  project_manager: "Project Manager",
  administrator: "Administrator",
  owner: "Owner",
};

export function InviteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const configured = isSupabaseConfigured();
  const [accepted, setAccepted] = React.useState(false);

  const email = searchParams.get("email") ?? "you@business.com";
  const role = searchParams.get("role") ?? "customer";
  const business = searchParams.get("business") ?? "Apex Technology";
  const invitedBy = searchParams.get("invited_by") ?? "the Apex Technology team";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: ResetPasswordInput) => {
    if (!configured) {
      toast.error("Supabase is not configured", {
        description: "Add your Supabase credentials to enable invite acceptance.",
      });
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password: values.password });

    if (error) {
      toast.error("Could not accept invitation", { description: error.message });
      return;
    }

    setAccepted(true);
    toast.success("Invitation accepted!");
    setTimeout(() => router.push(role === "customer" ? "/dashboard/onboarding" : "/dashboard"), 1200);
  };

  if (accepted) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="size-6" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            You&apos;re all set
          </h1>
          <p className="text-sm text-muted-foreground">Taking you to your dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-accent/10 text-accent">
          <Mail className="size-6" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            You&apos;ve been invited
          </h1>
          <p className="text-sm text-muted-foreground">
            {invitedBy} invited you to join <span className="font-medium text-foreground">{business}</span> on
            Apex Technology.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-2 text-sm">
          <ShieldCheck className="size-4 text-accent" />
          <span className="text-muted-foreground">{email}</span>
          <Badge variant="accent">{ROLE_LABELS[role] ?? role}</Badge>
        </div>
      </div>

      {!configured ? (
        <Alert variant="warning">
          <AlertTriangle className="text-warning" />
          <AlertTitle>Supabase is not configured</AlertTitle>
          <AlertDescription>
            This is a demo preview of the invitation flow — accepting invites is
            disabled until Supabase credentials are set.
          </AlertDescription>
        </Alert>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="password">Create a password</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.password)}
            {...register("password")}
          />
          {errors.password ? (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? (
            <p className="text-xs text-destructive">
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>

        <Button type="submit" className="w-full" loading={isSubmitting}>
          Accept invitation
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Not expecting this invite?{" "}
        <Link href="/" className="font-medium text-accent hover:underline">
          Return home
        </Link>
      </p>
    </div>
  );
}

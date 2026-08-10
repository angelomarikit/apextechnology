"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/is-configured";

export default function RegisterPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      businessName: "",
      password: "",
      confirmPassword: "",
      acceptTerms: undefined as unknown as true,
    },
  });

  const acceptTerms = watch("acceptTerms");

  const onSubmit = async (values: RegisterInput) => {
    if (!configured) {
      toast.error("Supabase is not configured", {
        description: "Add your Supabase credentials to enable account creation.",
      });
      return;
    }

    const supabase = createClient();
    // Public registration always creates a customer account.
    // Staff / admin / owner roles are assigned later via SQL / admin tools.
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: {
          full_name: values.fullName,
          display_name: values.fullName,
          company_name: values.businessName || null,
          business_name: values.businessName || null,
          account_type: "customer",
          role: "customer",
        },
        emailRedirectTo:
          typeof window !== "undefined"
            ? `${window.location.origin}/auth/callback`
            : undefined,
      },
    });

    if (error) {
      toast.error("Could not create account", { description: error.message });
      return;
    }

    // Best-effort: keep profile/customer as customer if trigger already ran.
    if (data.user?.id) {
      await supabase
        .from("profiles")
        .update({
          display_name: values.fullName,
          company_name: values.businessName || null,
          account_type: "customer",
        } as never)
        .eq("id", data.user.id);

      await supabase
        .from("customers")
        .upsert(
          {
            profile_id: data.user.id,
            company_name: values.businessName || null,
            billing_email: values.email,
          } as never,
          { onConflict: "profile_id" }
        );
    }

    toast.success("Customer account created!", {
      description: "Check your inbox to verify your email address.",
    });
    router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Start your subscription and manage everything from one dashboard
        </p>
      </div>

      {!configured ? (
        <Alert variant="warning">
          <AlertTriangle className="text-warning" />
          <AlertTitle>Supabase is not configured</AlertTitle>
          <AlertDescription>
            This is a demo preview of the registration form — account creation is
            disabled until Supabase credentials are set.
          </AlertDescription>
        </Alert>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <Input
            id="fullName"
            autoComplete="name"
            placeholder="Juan Dela Cruz"
            aria-invalid={Boolean(errors.fullName)}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p className="text-xs text-destructive">{errors.fullName.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email address</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@business.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="businessName">Business name (optional)</Label>
          <Input
            id="businessName"
            autoComplete="organization"
            placeholder="Your Business Inc."
            aria-invalid={Boolean(errors.businessName)}
            {...register("businessName")}
          />
          {errors.businessName ? (
            <p className="text-xs text-destructive">{errors.businessName.message}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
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
        </div>

        <div className="flex items-start gap-2">
          <Checkbox
            id="acceptTerms"
            checked={acceptTerms === true}
            onCheckedChange={(checked) =>
              setValue("acceptTerms", (checked === true) as unknown as true, {
                shouldValidate: true,
              })
            }
          />
          <Label htmlFor="acceptTerms" className="text-xs font-normal leading-relaxed text-muted-foreground">
            I agree to the Apex Technology{" "}
            <Link href="/terms" className="font-medium text-accent hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </Label>
        </div>
        {errors.acceptTerms ? (
          <p className="text-xs text-destructive">{errors.acceptTerms.message}</p>
        ) : null}

        <Button type="submit" className="w-full" loading={isSubmitting}>
          Create account
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}

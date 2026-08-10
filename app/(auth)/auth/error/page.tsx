import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Authentication Error",
};

function AuthErrorContent({
  searchParams,
}: {
  searchParams: { error?: string; error_description?: string };
}) {
  const description =
    searchParams.error_description ||
    searchParams.error ||
    "The authentication link is invalid or has expired.";

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="size-6" />
      </div>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Authentication error
        </h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex w-full flex-col gap-2">
        <Button asChild className="w-full">
          <Link href="/login">Back to sign in</Link>
        </Button>
        <Button asChild variant="outline" className="w-full">
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </div>
  );
}

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; error_description?: string }>;
}) {
  const params = await searchParams;
  return (
    <Suspense fallback={null}>
      <AuthErrorContent searchParams={params} />
    </Suspense>
  );
}

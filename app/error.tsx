"use client";

import * as React from "react";
import { AlertOctagon, RotateCcw } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="gradient-mesh flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-8">
        <Logo />
      </div>
      <div className="surface-panel flex w-full max-w-md flex-col items-center gap-4 p-8">
        <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertOctagon className="size-7" />
        </div>
        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl font-semibold text-foreground">Something went wrong</h1>
          <p className="text-sm text-muted-foreground">
            An unexpected error occurred while loading this page. You can try again
            or return to the homepage.
          </p>
          {error.digest ? (
            <p className="text-xs text-muted-foreground/70">Error reference: {error.digest}</p>
          ) : null}
        </div>
        <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link href="/">Return home</Link>
          </Button>
          <Button onClick={() => reset()} className="w-full sm:w-auto">
            <RotateCcw className="mr-2 size-4" />
            Try again
          </Button>
        </div>
      </div>
    </div>
  );
}

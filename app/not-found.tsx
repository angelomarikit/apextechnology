import Link from "next/link";
import { Compass } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="gradient-mesh flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-8">
        <Logo />
      </div>
      <div className="surface-panel flex w-full max-w-md flex-col items-center gap-4 p-8">
        <div className="flex size-14 items-center justify-center rounded-full bg-secondary/50 text-primary">
          <Compass className="size-7" />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-accent">404</span>
          <h1 className="text-xl font-semibold text-foreground">Page not found</h1>
          <p className="text-sm text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>
        <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <Link href="/dashboard">Go to dashboard</Link>
          </Button>
          <Button asChild className="w-full sm:w-auto">
            <Link href="/">Return home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

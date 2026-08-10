"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavItem } from "@/lib/constants/navigation";
import { cn } from "@/lib/utilities/cn";

export function DashboardMobileNav({
  items,
  homeHref,
}: {
  items: NavItem[];
  homeHref: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-16 items-center justify-between border-b border-border bg-surface px-4 lg:hidden">
      <Link
        href={homeHref}
        className="text-sm font-semibold tracking-tight text-foreground"
      >
        Apex Technology
      </Link>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="w-[min(100%,20rem)] bg-sidebar p-0 text-sidebar-foreground"
        >
          <SheetHeader className="border-b border-sidebar-border p-4">
            <SheetTitle className="text-left text-base font-semibold text-white">
              <Link href={homeHref} onClick={() => setOpen(false)}>
                Apex Technology
              </Link>
            </SheetTitle>
          </SheetHeader>
          <nav className="p-2">
            {items.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== homeHref && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white",
                    active && "bg-sidebar-accent text-white"
                  )}
                >
                  {Icon ? <Icon className="h-4 w-4" /> : null}
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}

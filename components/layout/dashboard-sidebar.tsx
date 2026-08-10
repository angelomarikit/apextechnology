"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { NavItem } from "@/lib/constants/navigation";
import { SITE_NAME } from "@/lib/constants/site";
import { cn } from "@/lib/utilities/cn";

type DashboardSidebarProps = {
  items: NavItem[];
  collapsed?: boolean;
  onToggle?: () => void;
  variant?: "customer" | "admin";
};

export function DashboardSidebar({
  items,
  collapsed = false,
  onToggle,
  variant = "customer",
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const homeHref = variant === "admin" ? "/admin" : "/dashboard";
  const portalLabel = variant === "admin" ? "Admin portal" : "Customer portal";

  return (
    <aside
      className={cn(
        "sticky top-0 z-30 hidden h-svh shrink-0 flex-col self-start border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      <div
        className={cn(
          "flex h-[4.25rem] shrink-0 items-center border-b border-sidebar-border px-3",
          collapsed ? "justify-center" : "justify-between gap-2"
        )}
      >
        {!collapsed ? (
          <Link href={homeHref} className="min-w-0 flex-1 py-1">
            <span className="block truncate text-[15px] font-semibold tracking-tight text-white">
              Apex Technology
            </span>
            <span className="mt-0.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-sidebar-foreground/55">
              {portalLabel}
            </span>
          </Link>
        ) : (
          <Link
            href={homeHref}
            className="flex size-9 items-center justify-center rounded-md bg-white text-[11px] font-bold tracking-tight text-primary"
            aria-label={SITE_NAME}
            title={SITE_NAME}
          >
            AT
          </Link>
        )}
        {onToggle ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="shrink-0 text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        ) : null}
      </div>

      <nav
        className="min-h-0 flex-1 overflow-y-auto px-2 py-3"
        aria-label={variant === "admin" ? "Admin" : "Customer"}
      >
        <ul className="space-y-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                item.href !== "/admin" &&
                pathname.startsWith(item.href));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={collapsed ? item.title : undefined}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/80 hover:text-white",
                    active && "bg-sidebar-accent text-white shadow-sm",
                    collapsed && "justify-center px-2"
                  )}
                >
                  {active && !collapsed ? (
                    <span
                      aria-hidden
                      className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent"
                    />
                  ) : null}
                  {Icon ? (
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        active
                          ? "text-accent"
                          : "text-sidebar-foreground/55 group-hover:text-white"
                      )}
                    />
                  ) : null}
                  {!collapsed ? <span>{item.title}</span> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

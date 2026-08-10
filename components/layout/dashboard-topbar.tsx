"use client";

import Link from "next/link";
import { Bell, LogOut, Settings, User } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type DashboardTopbarProps = {
  title?: string;
  userName?: string | null;
  userEmail?: string;
  notificationsHref: string;
  settingsHref: string;
  onSignOut?: () => void;
};

export function DashboardTopbar({
  title,
  userName,
  userEmail,
  notificationsHref,
  settingsHref,
  onSignOut,
}: DashboardTopbarProps) {
  const initials =
    userName
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "AT";

  return (
    <div className="flex h-14 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6">
      <div>
        {title ? (
          <h1 className="text-sm font-semibold text-foreground sm:text-base">
            {title}
          </h1>
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" asChild aria-label="Notifications">
          <Link href={notificationsHref}>
            <Bell className="h-4 w-4" />
          </Link>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 px-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className="hidden text-left text-sm sm:block">
                <span className="block font-medium leading-none">
                  {userName || "Account"}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {userEmail}
                </span>
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={settingsHref}>
                <User className="mr-2 h-4 w-4" />
                Profile
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href={settingsHref}>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

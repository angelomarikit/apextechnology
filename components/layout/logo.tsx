import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utilities/cn";

type LogoProps = {
  className?: string;
  href?: string;
  /** Use `onDark` on navy/black backgrounds so the logo stays readable. */
  variant?: "light" | "onDark";
  size?: "sm" | "md" | "lg" | "xl";
};

const sizeClasses = {
  sm: "h-14 w-auto sm:h-16",
  md: "h-16 w-auto sm:h-[4.5rem]",
  lg: "h-[4.75rem] w-auto sm:h-20 lg:h-[5.25rem]",
  xl: "h-20 w-auto sm:h-24",
} as const;

export function Logo({
  className,
  href = "/",
  variant = "light",
  size = "lg",
}: LogoProps) {
  const onDark = variant === "onDark";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex shrink-0 items-center transition-opacity hover:opacity-90",
        onDark &&
          "rounded-xl bg-white px-3 py-2 shadow-sm ring-1 ring-white/20",
        className
      )}
      aria-label="Apex Technology home"
    >
      <Image
        src="/logo-apex.png"
        alt="Apex Technology"
        width={280}
        height={186}
        unoptimized
        priority
        className={cn(
          "max-w-[min(100%,220px)] object-contain object-left sm:max-w-[260px] lg:max-w-none",
          sizeClasses[size]
        )}
      />
    </Link>
  );
}

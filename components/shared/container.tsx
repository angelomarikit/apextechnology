import * as React from "react";

import { cn } from "@/lib/utilities/cn";

const SIZE_CLASSES = {
  default: "max-w-7xl",
  narrow: "max-w-3xl",
  wide: "max-w-[90rem]",
} as const;

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: keyof typeof SIZE_CLASSES;
  as?: React.ElementType;
}

function Container({
  size = "default",
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", SIZE_CLASSES[size], className)}
      {...props}
    />
  );
}

export { Container };

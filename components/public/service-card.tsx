import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Globe,
  Megaphone,
  Palette,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Service } from "@/lib/constants/services";
import { formatServicePrice } from "@/lib/utilities/format";

export const serviceCategoryIcons: Record<string, LucideIcon> = {
  Websites: Globe,
  Ecommerce: ShoppingCart,
  "Social Media": Share2,
  SEO: Search,
  Marketing: Megaphone,
  Branding: Palette,
  Maintenance: ShieldCheck,
  Development: Code2,
};

export function ServiceCard({ service }: { service: Service }) {
  const Icon = serviceCategoryIcons[service.category] ?? Globe;

  return (
    <Card className="group flex h-full flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader className="border-b-0">
        <div className="flex size-11 items-center justify-center rounded-md bg-accent/10 text-accent">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-foreground">
          <Link href={`/services/${service.slug}`} className="hover:text-accent">
            {service.name}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.shortDescription}
        </p>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-0">
        <span className="text-sm text-muted-foreground">
          {service.isCustomPricing || service.startingPrice == null ? (
            <span className="font-semibold text-foreground">
              {formatServicePrice(service)}
            </span>
          ) : (
            <>
              From{" "}
              <span className="font-semibold text-foreground">
                {formatServicePrice(service)}
              </span>
              /mo
            </>
          )}
        </span>
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-all group-hover:gap-2"
        >
          Learn more
          <ArrowRight className="size-3.5" />
        </Link>
      </CardContent>
    </Card>
  );
}

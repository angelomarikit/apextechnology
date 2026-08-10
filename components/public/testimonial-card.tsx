import { Star } from "lucide-react";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { testimonials } from "@/lib/constants/content";

type Testimonial = (typeof testimonials)[number];

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="flex h-full flex-col justify-between">
      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex gap-0.5 text-warning" aria-hidden="true">
          {Array.from({ length: testimonial.rating }).map((_, index) => (
            <Star key={index} className="size-4 fill-current" />
          ))}
        </div>
        <p className="text-base leading-relaxed text-foreground">“{testimonial.quote}”</p>
      </CardContent>
      <CardFooter className="flex-col items-start gap-0.5 border-t border-border">
        <p className="text-sm font-semibold text-foreground">{testimonial.clientName}</p>
        <p className="text-sm text-muted-foreground">{testimonial.businessName}</p>
      </CardFooter>
    </Card>
  );
}

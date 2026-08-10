import type { Metadata } from "next";
import { Quote, Search, Star } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/lib/constants/content";

export const metadata: Metadata = {
  title: "Testimonials",
};

export default function AdminTestimonialsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Testimonials"
        description="Client quotes featured across the public website."
        actions={<Button>Add testimonial</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search testimonials…" className="pl-9" disabled />
      </div>

      {testimonials.length === 0 ? (
        <EmptyState icon={Quote} title="No testimonials yet" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.clientName}>
              <CardContent className="flex flex-col gap-3 p-5">
                <div className="flex items-center gap-1 text-warning">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="size-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">
                      {testimonial.clientName}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {testimonial.businessName}
                    </span>
                  </div>
                  <Badge variant="success">Published</Badge>
                </div>
                <Button variant="ghost" size="sm" className="self-end">
                  Edit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

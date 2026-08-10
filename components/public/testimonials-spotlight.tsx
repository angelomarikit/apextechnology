"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/constants/content";

export function TestimonialsSpotlight() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.07] blur-3xl"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Client feedback
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What working with Apex feels like.
          </h2>
        </div>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <Quote
            className="absolute -left-2 -top-4 size-10 text-accent/15 sm:-left-6"
            aria-hidden
          />

          <div className="min-h-[220px] rounded-2xl border border-border/70 bg-surface/80 px-6 py-10 shadow-[0_24px_60px_-36px_rgba(16,24,40,0.35)] backdrop-blur-sm sm:px-12">
            <blockquote className="text-center">
              <p className="text-lg leading-relaxed text-foreground sm:text-xl">
                “{active.quote}”
              </p>
              <footer className="mt-8">
                <p className="font-semibold text-foreground">{active.clientName}</p>
                <p className="text-sm text-muted-foreground">{active.businessName}</p>
              </footer>
            </blockquote>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous testimonial"
              onClick={() =>
                setIndex((current) =>
                  current === 0 ? testimonials.length - 1 : current - 1
                )
              }
            >
              <ChevronLeft className="size-4" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.clientName}
                  type="button"
                  aria-label={`Show testimonial from ${item.clientName}`}
                  onClick={() => setIndex(i)}
                  className={
                    i === index
                      ? "h-2 w-6 rounded-full bg-accent"
                      : "size-2 rounded-full bg-border hover:bg-muted-foreground/40"
                  }
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next testimonial"
              onClick={() =>
                setIndex((current) => (current + 1) % testimonials.length)
              }
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

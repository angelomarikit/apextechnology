import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CtaBanner } from "@/components/public/cta-banner";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { blogPosts } from "@/lib/constants/content";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides on subscription websites, ecommerce, and SEO from the Apex Technology team.",
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">Blog</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Practical guidance, not filler content.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Notes on websites, ecommerce, and SEO written for business owners, not other
            marketers.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="flex h-full flex-col justify-between">
                <CardHeader className="border-b-0">
                  <Badge variant="muted" className="w-fit">
                    {post.category}
                  </Badge>
                  <h2 className="mt-3 text-lg font-semibold text-foreground">
                    <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </CardHeader>
                <CardContent className="flex items-center justify-between pt-0">
                  <span className="text-xs text-muted-foreground">
                    {formatDate(post.publishedAt)}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent"
                  >
                    Read
                    <ArrowRight className="size-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have a topic you'd like us to cover?"
        description="Send us your questions about websites, ecommerce, or marketing and we may cover it in a future article."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}

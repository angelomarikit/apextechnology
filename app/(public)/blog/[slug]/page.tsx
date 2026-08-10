import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { CtaBanner } from "@/components/public/cta-banner";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/lib/constants/content";
import { formatDate } from "@/lib/utilities/format";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    return { title: "Article not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((entry) => entry.slug !== post.slug).slice(0, 2);

  return (
    <>
      <article className="py-16 sm:py-20">
        <div className="container-page max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-accent"
          >
            <ArrowLeft className="size-4" />
            Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <Badge variant="muted">{post.category}</Badge>
            <span className="text-sm text-muted-foreground">{formatDate(post.publishedAt)}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-6 text-xl leading-relaxed text-foreground">{post.excerpt}</p>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 ? (
        <section className="bg-muted/40 py-16 sm:py-20">
          <div className="container-page max-w-3xl">
            <h2 className="text-lg font-semibold text-foreground">Related reading</h2>
            <div className="mt-6 space-y-4">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="block rounded-lg border border-border bg-surface p-5 transition-shadow hover:shadow-sm"
                >
                  <p className="font-medium text-foreground">{related.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{related.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner
        title="Want this applied to your business?"
        description="Talk to our team about what this looks like for your specific website or marketing plan."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}

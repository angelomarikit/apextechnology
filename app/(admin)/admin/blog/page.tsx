import type { Metadata } from "next";
import { BookOpen, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { blogPosts } from "@/lib/constants/content";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Blog",
};

export default function AdminBlogPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Blog"
        description="Articles published to the Apex Technology resources hub."
        actions={<Button>New post</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search posts…" className="pl-9" disabled />
      </div>

      {blogPosts.length === 0 ? (
        <EmptyState icon={BookOpen} title="No blog posts yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Published</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {blogPosts.map((post) => (
              <TableRow key={post.slug}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{post.title}</span>
                    <span className="text-xs text-muted-foreground">{post.excerpt}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{post.category}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(post.publishedAt)}</TableCell>
                <TableCell>
                  <Badge variant="success">Published</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

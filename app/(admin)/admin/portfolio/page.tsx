import type { Metadata } from "next";
import { Image as ImageIcon, Search } from "lucide-react";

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
import { portfolio } from "@/lib/constants/content";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function AdminPortfolioPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Portfolio"
        description="Case studies and project showcases displayed on the public site."
        actions={<Button>Add project</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search portfolio…" className="pl-9" disabled />
      </div>

      {portfolio.length === 0 ? (
        <EmptyState icon={ImageIcon} title="No portfolio projects yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Service type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {portfolio.map((project) => (
              <TableRow key={project.slug}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{project.title}</span>
                    <span className="text-xs text-muted-foreground">{project.summary}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{project.industry}</TableCell>
                <TableCell className="text-muted-foreground">{project.serviceType}</TableCell>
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

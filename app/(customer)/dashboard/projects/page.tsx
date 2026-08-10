import type { Metadata } from "next";
import Link from "next/link";
import { FolderKanban, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { demoProjects } from "@/lib/demo/dashboard-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Projects",
};

export default function CustomerProjectsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Projects"
        description="Track delivery progress across every active and completed engagement."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search projects…" className="pl-9" disabled />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="sm:w-48">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="in_progress">In progress</SelectItem>
            <SelectItem value="review">In review</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {demoProjects.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects yet"
          description="Once your onboarding is complete, your projects will appear here."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {demoProjects.map((project) => (
            <Link key={project.id} href={`/dashboard/projects/${project.id}`}>
              <Card className="h-full transition-colors hover:border-accent/40">
                <CardContent className="flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-semibold text-foreground">
                        {project.title}
                      </span>
                      <span className="text-xs text-muted-foreground">{project.service}</span>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                  <Progress value={project.progress} />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{project.progress}% complete</span>
                    <span>Target: {formatDate(project.targetDate)}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

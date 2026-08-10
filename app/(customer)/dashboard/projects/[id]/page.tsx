import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, File, MessageSquare } from "lucide-react";

import { ActionButton } from "@/components/dashboard/action-button";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getDemoProjectById } from "@/lib/demo/dashboard-data";
import { formatDate, formatRelative } from "@/lib/utilities/format";

import { ProjectApprovals } from "./project-approvals";

export const metadata: Metadata = {
  title: "Project Details",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getDemoProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-3 -ml-2">
          <Link href="/dashboard/projects">
            <ArrowLeft className="mr-1 size-4" />
            Back to projects
          </Link>
        </Button>
        <PageHeader
          title={project.title}
          description={project.description}
          actions={<StatusBadge status={project.status} />}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Progress
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{project.progress}%</p>
            <Progress value={project.progress} className="mt-3" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Target date
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">
              {formatDate(project.targetDate)}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Started {formatDate(project.startDate)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Project manager
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">
              {project.projectManager}
            </p>
            <Badge variant="outline" className="mt-3 capitalize">
              {project.priority} priority
            </Badge>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="files">Files</TabsTrigger>
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="approvals">Approvals</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card>
            <CardHeader>
              <CardTitle>Project summary</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 text-sm text-muted-foreground">
              <p>{project.description}</p>
              <Separator />
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide">Service</span>
                  <p className="mt-1 text-foreground">{project.service}</p>
                </div>
                <div>
                  <span className="text-xs font-medium uppercase tracking-wide">Status</span>
                  <p className="mt-1">
                    <StatusBadge status={project.status} />
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="milestones">
          <Card>
            <CardHeader>
              <CardTitle>Milestones</CardTitle>
            </CardHeader>
            <CardContent>
              {project.milestones.length === 0 ? (
                <EmptyState title="No milestones yet" />
              ) : (
                <ol className="flex flex-col gap-4">
                  {project.milestones.map((milestone, index) => (
                    <li key={milestone.id} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                          milestone.status === "completed"
                            ? "bg-success/15 text-success"
                            : milestone.status === "in_progress"
                              ? "bg-accent/15 text-accent"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div className="flex flex-1 flex-col gap-0.5 border-b border-border pb-4 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {milestone.title}
                          </span>
                          <StatusBadge status={milestone.status} />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          Due {formatDate(milestone.dueDate)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card>
            <CardHeader>
              <CardTitle>Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              {project.tasks.length === 0 ? (
                <EmptyState title="No tasks recorded" />
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {project.tasks.map((task) => (
                    <div key={task.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-foreground">{task.title}</span>
                        <span className="text-xs text-muted-foreground">
                          Assigned to {task.assignee} · Due {formatDate(task.dueDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="capitalize">
                          {task.priority}
                        </Badge>
                        <StatusBadge status={task.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="files">
          <Card>
            <CardHeader>
              <CardTitle>Files</CardTitle>
            </CardHeader>
            <CardContent>
              {project.files.length === 0 ? (
                <EmptyState icon={File} title="No files uploaded yet" />
              ) : (
                <div className="flex flex-col divide-y divide-border">
                  {project.files.map((file) => (
                    <div key={file.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                          <File className="size-4" />
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium text-foreground">{file.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {file.size} · Uploaded by {file.uploadedBy} on {formatDate(file.uploadedAt)}
                          </span>
                        </div>
                      </div>
                      <ActionButton
                        variant="ghost"
                        size="sm"
                        successTitle="Download started"
                        successDescription={`${file.name} is ready.`}
                        demoDescription={`${file.name} download simulated in demo mode.`}
                      >
                        Download
                      </ActionButton>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="messages">
          <Card>
            <CardHeader>
              <CardTitle>Messages</CardTitle>
            </CardHeader>
            <CardContent>
              {project.messages.length === 0 ? (
                <EmptyState icon={MessageSquare} title="No messages yet" />
              ) : (
                <div className="flex flex-col gap-4">
                  {project.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex flex-col gap-1 rounded-md border p-3 text-sm ${
                        message.isTeam
                          ? "border-border bg-muted/40"
                          : "border-accent/30 bg-accent/5"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-foreground">{message.from}</span>
                        <span className="text-xs text-muted-foreground">
                          {formatRelative(message.sentAt)}
                        </span>
                      </div>
                      <p className="text-muted-foreground">{message.body}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approvals">
          <Card>
            <CardHeader>
              <CardTitle>Approvals</CardTitle>
            </CardHeader>
            <CardContent>
              <ProjectApprovals initial={project.approvals} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

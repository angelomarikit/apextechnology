"use client";

import * as React from "react";
import { File, Search } from "lucide-react";

import { ActionButton } from "@/components/dashboard/action-button";
import { EmptyState } from "@/components/shared/empty-state";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { demoFiles } from "@/lib/demo/dashboard-data";
import { formatDate } from "@/lib/utilities/format";

type FileItem = (typeof demoFiles)[number];

export function FilesBrowser({ files }: { files: FileItem[] }) {
  const [query, setQuery] = React.useState("");
  const [project, setProject] = React.useState("all");

  const projects = React.useMemo(
    () =>
      Array.from(new Set(files.map((file) => file.projectTitle))).sort(),
    [files]
  );

  const filtered = files.filter((file) => {
    const matchesQuery =
      !query ||
      file.name.toLowerCase().includes(query.toLowerCase()) ||
      file.projectTitle.toLowerCase().includes(query.toLowerCase());
    const matchesProject =
      project === "all" || file.projectTitle === project;
    return matchesQuery && matchesProject;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search files…"
            className="pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <Select value={project} onValueChange={setProject}>
          <SelectTrigger className="sm:w-56">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All projects</SelectItem>
            {projects.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={File}
          title="No files found"
          description="Try a different search or project filter."
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Uploaded by</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((file) => (
              <TableRow key={file.id}>
                <TableCell>
                  <div className="flex items-center gap-2 font-medium">
                    <File className="size-4 text-muted-foreground" />
                    {file.name}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {file.projectTitle}
                </TableCell>
                <TableCell className="text-muted-foreground">{file.size}</TableCell>
                <TableCell className="text-muted-foreground">
                  {file.uploadedBy}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(file.uploadedAt)}
                </TableCell>
                <TableCell className="text-right">
                  <ActionButton
                    variant="ghost"
                    size="sm"
                    successTitle="Download started"
                    successDescription={`${file.name} is ready.`}
                    demoDescription={`${file.name} download simulated in demo mode.`}
                  >
                    Download
                  </ActionButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

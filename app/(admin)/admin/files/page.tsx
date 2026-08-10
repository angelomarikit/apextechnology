import type { Metadata } from "next";
import { File, Search } from "lucide-react";

import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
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
import { demoAdminFiles } from "@/lib/demo/admin-data";
import { formatDate } from "@/lib/utilities/format";

export const metadata: Metadata = {
  title: "Files",
};

export default function AdminFilesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Files"
        description="Files uploaded across every customer project."
        actions={<Button>Upload file</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search files…" className="pl-9" disabled />
      </div>

      {demoAdminFiles.length === 0 ? (
        <EmptyState icon={File} title="No files yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Uploaded by</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoAdminFiles.map((file) => (
              <TableRow key={file.id}>
                <TableCell>
                  <div className="flex items-center gap-2 font-medium">
                    <File className="size-4 text-muted-foreground" />
                    {file.name}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{file.projectTitle}</TableCell>
                <TableCell className="text-muted-foreground">{file.customerName}</TableCell>
                <TableCell className="text-muted-foreground">{file.size}</TableCell>
                <TableCell className="text-muted-foreground">{file.uploadedBy}</TableCell>
                <TableCell className="text-muted-foreground">{formatDate(file.uploadedAt)}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Download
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

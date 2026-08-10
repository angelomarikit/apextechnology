import type { Metadata } from "next";
import { Briefcase, Search } from "lucide-react";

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
import { demoTeam } from "@/lib/demo/admin-data";

const ROLE_LABELS: Record<string, string> = {
  employee: "Employee",
  project_manager: "Project Manager",
  administrator: "Administrator",
  owner: "Owner",
};

export const metadata: Metadata = {
  title: "Team",
};

export default function AdminTeamPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Team"
        description="Staff accounts with access to the admin dashboard."
        actions={<Button>Invite team member</Button>}
      />

      <div className="relative sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search team…" className="pl-9" disabled />
      </div>

      {demoTeam.length === 0 ? (
        <EmptyState icon={Briefcase} title="No team members yet" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Active projects</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {demoTeam.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-foreground">{member.fullName}</span>
                    <span className="text-xs text-muted-foreground">{member.email}</span>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{member.title}</TableCell>
                <TableCell>
                  <Badge variant="outline">{ROLE_LABELS[member.role] ?? member.role}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">{member.activeProjects}</TableCell>
                <TableCell>
                  <Badge variant="success">Active</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">
                    Manage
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

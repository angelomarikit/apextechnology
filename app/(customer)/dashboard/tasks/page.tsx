import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { demoTasks } from "@/lib/demo/dashboard-data";

import { TasksBrowser } from "./tasks-browser";

export const metadata: Metadata = {
  title: "Tasks",
};

export default function CustomerTasksPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Tasks"
        description="Every task your team is working on across your active projects."
      />
      <TasksBrowser tasks={demoTasks} />
    </div>
  );
}

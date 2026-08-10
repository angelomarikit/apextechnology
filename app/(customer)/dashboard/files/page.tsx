import type { Metadata } from "next";

import { PageHeader } from "@/components/shared/page-header";
import { demoFiles } from "@/lib/demo/dashboard-data";

import { FilesBrowser } from "./files-browser";

export const metadata: Metadata = {
  title: "Files",
};

export default function CustomerFilesPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Files"
        description="Deliverables, assets, and documents shared by your project team."
      />
      <FilesBrowser files={demoFiles} />
    </div>
  );
}

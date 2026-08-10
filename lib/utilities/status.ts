export type StatusTone = "neutral" | "success" | "warning" | "danger" | "info";

const STATUS_MAP: Record<string, { label: string; tone: StatusTone }> = {
  active: { label: "Active", tone: "success" },
  trial: { label: "Trial", tone: "info" },
  past_due: { label: "Past Due", tone: "warning" },
  paused: { label: "Paused", tone: "warning" },
  cancelled: { label: "Cancelled", tone: "danger" },
  pending: { label: "Pending", tone: "neutral" },
  expired: { label: "Expired", tone: "danger" },
  draft: { label: "Draft", tone: "neutral" },
  published: { label: "Published", tone: "success" },
  archived: { label: "Archived", tone: "neutral" },
  open: { label: "Open", tone: "info" },
  in_progress: { label: "In Progress", tone: "info" },
  review: { label: "In Review", tone: "warning" },
  completed: { label: "Completed", tone: "success" },
  delayed: { label: "Delayed", tone: "danger" },
  paid: { label: "Paid", tone: "success" },
  unpaid: { label: "Unpaid", tone: "warning" },
  overdue: { label: "Overdue", tone: "danger" },
  resolved: { label: "Resolved", tone: "success" },
  closed: { label: "Closed", tone: "neutral" },
  approved: { label: "Approved", tone: "success" },
  rejected: { label: "Rejected", tone: "danger" },
  changes_requested: { label: "Changes Requested", tone: "warning" },
  new: { label: "New", tone: "info" },
  contacted: { label: "Contacted", tone: "info" },
  qualified: { label: "Qualified", tone: "success" },
  suspended: { label: "Suspended", tone: "danger" },
  submitted: { label: "Submitted", tone: "info" },
  in_review: { label: "In Review", tone: "warning" },
  accepted: { label: "Accepted", tone: "success" },
  not_required: { label: "No payment", tone: "neutral" },
  succeeded: { label: "Succeeded", tone: "success" },
  processing: { label: "Processing", tone: "info" },
};

export function getStatusMeta(status: string) {
  return (
    STATUS_MAP[status] ?? {
      label: status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      tone: "neutral" as StatusTone,
    }
  );
}

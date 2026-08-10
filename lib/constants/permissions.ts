export const PERMISSIONS = [
  "view_dashboard",
  "manage_users",
  "manage_customers",
  "manage_services",
  "manage_plans",
  "manage_subscriptions",
  "manage_projects",
  "manage_tasks",
  "manage_files",
  "manage_messages",
  "manage_tickets",
  "manage_invoices",
  "manage_payments",
  "manage_content",
  "manage_settings",
  "view_reports",
  "view_audit_logs",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const ROLES = [
  "customer",
  "employee",
  "project_manager",
  "administrator",
  "owner",
] as const;

export type Role = (typeof ROLES)[number];

export const ADMIN_ROLES: Role[] = ["administrator", "owner"];
export const STAFF_ROLES: Role[] = [
  "employee",
  "project_manager",
  "administrator",
  "owner",
];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  customer: ["view_dashboard"],
  employee: [
    "view_dashboard",
    "manage_tasks",
    "manage_files",
    "manage_messages",
    "manage_tickets",
  ],
  project_manager: [
    "view_dashboard",
    "manage_customers",
    "manage_projects",
    "manage_tasks",
    "manage_files",
    "manage_messages",
    "manage_tickets",
    "view_reports",
  ],
  administrator: [...PERMISSIONS],
  owner: [...PERMISSIONS],
};

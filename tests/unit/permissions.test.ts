import { describe, expect, it } from "vitest";
import {
  canAccessAdmin,
  hasPermission,
  isAdmin,
  isStaff,
} from "@/lib/permissions/check";

describe("permissions", () => {
  it("grants customers dashboard access only", () => {
    expect(hasPermission("customer", "view_dashboard")).toBe(true);
    expect(hasPermission("customer", "manage_customers")).toBe(false);
    expect(canAccessAdmin("customer")).toBe(false);
  });

  it("allows project managers to manage projects", () => {
    expect(hasPermission("project_manager", "manage_projects")).toBe(true);
    expect(hasPermission("project_manager", "manage_settings")).toBe(false);
    expect(isStaff("project_manager")).toBe(true);
  });

  it("treats owners and administrators as admins", () => {
    expect(isAdmin("owner")).toBe(true);
    expect(isAdmin("administrator")).toBe(true);
    expect(hasPermission("owner", "view_audit_logs")).toBe(true);
    expect(canAccessAdmin("administrator")).toBe(true);
  });
});

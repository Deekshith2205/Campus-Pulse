import type { Role } from "@prisma/client";
import type { NavItem } from "@/types";

// ──────────────────────────────────────────────────────────────────────────────
// Navigation configuration — single source of truth for sidebar links.
// Filter by role on the client to show only relevant items.
// ──────────────────────────────────────────────────────────────────────────────

export const navigationItems: NavItem[] = [
  // ── Shared ─────────────────────────────────────────────────────────────────
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["STUDENT", "STAFF", "ADMIN"],
  },

  // ── Student ────────────────────────────────────────────────────────────────
  {
    title: "My Complaints",
    href: "/complaints",
    icon: "FileText",
    roles: ["STUDENT"],
  },
  {
    title: "Submit Complaint",
    href: "/complaints/new",
    icon: "PlusCircle",
    roles: ["STUDENT"],
  },

  // ── Staff ──────────────────────────────────────────────────────────────────
  {
    title: "All Complaints",
    href: "/complaints",
    icon: "Inbox",
    roles: ["STAFF", "ADMIN"],
  },
  {
    title: "My Assignments",
    href: "/staff/assignments",
    icon: "ClipboardList",
    roles: ["STAFF"],
  },

  // ── Admin ──────────────────────────────────────────────────────────────────
  {
    title: "User Management",
    href: "/admin/users",
    icon: "Users",
    roles: ["ADMIN"],
  },
  {
    title: "Categories",
    href: "/admin/categories",
    icon: "Tag",
    roles: ["ADMIN"],
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: "Settings",
    roles: ["ADMIN"],
  },
];

/**
 * Returns navigation items filtered to the given role.
 */
export function getNavItemsForRole(role: Role): NavItem[] {
  return navigationItems.filter((item) => item.roles.includes(role));
}

// ── Role display config ───────────────────────────────────────────────────────
export const roleConfig: Record<
  Role,
  { label: string; color: string; bgColor: string }
> = {
  STUDENT: {
    label: "Student",
    color: "text-blue-700",
    bgColor: "bg-blue-100",
  },
  STAFF: {
    label: "Staff",
    color: "text-violet-700",
    bgColor: "bg-violet-100",
  },
  ADMIN: {
    label: "Admin",
    color: "text-rose-700",
    bgColor: "bg-rose-100",
  },
};

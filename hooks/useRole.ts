"use client";

import type { Role } from "@prisma/client";
import { useSession } from "@/hooks/useSession";

/**
 * Role-check hook for client components.
 * Use this to conditionally render UI based on the user's role.
 */
export function useRole() {
  const { user, isAuthenticated } = useSession();
  const role = user?.role;

  return {
    role,
    isAuthenticated,
    isStudent: role === "STUDENT",
    isStaff: role === "STAFF",
    isAdmin: role === "ADMIN",
    isStaffOrAdmin: role === "STAFF" || role === "ADMIN",
    hasRole: (requiredRole: Role | Role[]) => {
      if (!role) return false;
      if (Array.isArray(requiredRole)) return requiredRole.includes(role);
      return role === requiredRole;
    },
  };
}

"use client";

import { useSession as useNextAuthSession } from "next-auth/react";
import type { AuthUser } from "@/types";

/**
 * Typed wrapper around NextAuth's useSession.
 * Returns a strongly-typed session user object.
 */
export function useSession() {
  const { data: session, status, update } = useNextAuthSession();

  const user: AuthUser | null = session?.user
    ? {
        id: session.user.id,
        name: session.user.name ?? "",
        email: session.user.email ?? "",
        role: session.user.role,
        avatar: session.user.image,
      }
    : null;

  return {
    user,
    status,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    update,
  };
}

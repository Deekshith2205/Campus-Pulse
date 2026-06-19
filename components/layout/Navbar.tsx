"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { UserMenu } from "@/components/layout/UserMenu";
import { Button } from "@/components/ui/button";
import type { Role } from "@prisma/client";

interface NavbarProps {
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role: Role;
  };
}

/**
 * Generates a readable breadcrumb from the current pathname.
 * e.g. /admin/users → ["Admin", "Users"]
 */
function useBreadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return segments.map((seg, idx) => ({
    label: seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    href: "/" + segments.slice(0, idx + 1).join("/"),
    isLast: idx === segments.length - 1,
  }));
}

export function Navbar({ user }: NavbarProps) {
  const breadcrumbs = useBreadcrumbs();

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-6 shrink-0">
      {/* ── Breadcrumb ────────────────────────────────────────────────────── */}
      <nav className="flex items-center gap-1.5 text-sm">
        <Link
          href="/dashboard"
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Dashboard home"
        >
          <Home className="w-4 h-4" />
        </Link>

        {breadcrumbs.map((crumb) => (
          <span key={crumb.href} className="flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />
            {crumb.isLast ? (
              <span className="font-medium text-foreground">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {crumb.label}
              </Link>
            )}
          </span>
        ))}
      </nav>

      {/* ── Right actions ─────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        {/* Notification bell (placeholder — real-time in future) */}
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
          id="notifications-btn"
        >
          <Bell className="w-4.5 h-4.5" />
          {/* Unread dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full border-2 border-background" />
        </Button>

        {/* User menu (compact version for navbar) */}
        <UserMenu user={user} collapsed={false} compact />
      </div>
    </header>
  );
}

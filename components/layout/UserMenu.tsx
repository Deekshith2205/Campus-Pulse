"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/utils";
import { roleConfig } from "@/config/navigation";
import { LogOut, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "@prisma/client";

interface UserMenuProps {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role: Role;
  };
  collapsed?: boolean;
  compact?: boolean;
}

export function UserMenu({ user, collapsed = false, compact = false }: UserMenuProps) {
  const initials = getInitials(user.name ?? "U");
  const roleMeta = roleConfig[user.role];

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/login" });
  };

  const trigger = compact ? (
    /* Compact: avatar only (navbar) */
    <Avatar className="w-8 h-8 cursor-pointer ring-2 ring-transparent hover:ring-indigo-500 transition-all">
      <AvatarImage src={user.image ?? undefined} alt={user.name ?? "User"} />
      <AvatarFallback className="bg-indigo-600 text-white text-xs font-semibold">
        {initials}
      </AvatarFallback>
    </Avatar>
  ) : (
    /* Full: avatar + name (sidebar) */
    <button
      className={cn(
        "flex items-center gap-3 w-full rounded-lg px-2 py-2",
        "hover:bg-accent transition-colors text-left",
        collapsed && "justify-center"
      )}
    >
      <Avatar className="w-8 h-8 shrink-0">
        <AvatarImage src={user.image ?? undefined} alt={user.name ?? "User"} />
        <AvatarFallback className="bg-indigo-600 text-white text-xs font-semibold">
          {initials}
        </AvatarFallback>
      </Avatar>
      {!collapsed && (
        <div className="flex-1 overflow-hidden">
          <p className="text-sm font-medium text-foreground truncate">
            {user.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">{user.email}</p>
        </div>
      )}
    </button>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align={compact ? "end" : "start"}
        side={compact ? "bottom" : "top"}
        sideOffset={8}
        className="w-56"
      >
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.email}</p>
            <span
              className={cn(
                "inline-flex w-fit items-center text-xs font-medium px-2 py-0.5 rounded-full mt-1",
                roleMeta.color,
                roleMeta.bgColor
              )}
            >
              {roleMeta.label}
            </span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/profile" className="cursor-pointer">
            <User className="w-4 h-4 mr-2" />
            Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/settings" className="cursor-pointer">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleSignOut}
          className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
          id="signout-btn"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

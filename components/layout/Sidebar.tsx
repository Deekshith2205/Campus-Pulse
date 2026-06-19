"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, Bot, PlusCircle, FolderHeart, Navigation, Map, 
  Bell, BarChart3, FileText, Library, UserCircle, Settings, LogOut, ChevronLeft, ChevronRight, X
} from "lucide-react";
import { useApp } from "./AppProvider";
import { cn } from "@/lib/utils";

const links = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Complaint Assistant", href: "/ai-assistant", icon: Bot },
  { name: "Submit Complaint", href: "/complaints/new", icon: PlusCircle },
  { name: "My Complaints", href: "/complaints", icon: FolderHeart },
  { name: "Track Complaint", href: "/track", icon: Navigation },
  { name: "Campus Heatmap", href: "/heatmap", icon: Map },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Resources", href: "/resources", icon: Library },
  { name: "Profile", href: "/profile", icon: UserCircle },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isSidebarCollapsed, toggleSidebar, isMobileMenuOpen, setMobileMenuOpen } = useApp();

  const SidebarContent = () => (
    <>
      <div className={cn(
        "h-16 flex items-center border-b border-border/50 shrink-0",
        isSidebarCollapsed ? "justify-center px-0" : "px-6 justify-between"
      )}>
        <Link href="/dashboard" className={cn("flex items-center gap-3", isSidebarCollapsed && "justify-center")}>
          <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/20 shrink-0">
            <span className="text-white font-bold text-sm">CP</span>
          </div>
          {!isSidebarCollapsed && (
            <motion.span 
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              className="font-bold text-lg text-foreground tracking-tight whitespace-nowrap"
            >
              CampusPulse
            </motion.span>
          )}
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 space-y-1 px-3 custom-scrollbar">
        {!isSidebarCollapsed && (
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Main Menu</p>
        )}
        
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
          
          return (
            <Link key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="relative block group">
              {isActive && (
                <motion.div
                  layoutId="active-sidebar-pill"
                  className="absolute inset-0 bg-brand-50 dark:bg-brand-500/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className={cn(
                "relative flex items-center rounded-xl text-sm font-medium transition-colors z-10",
                isSidebarCollapsed ? "justify-center p-3" : "px-3 py-2.5 gap-3",
                isActive ? "text-brand-700 dark:text-brand-400" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}>
                <link.icon className={cn("shrink-0", isSidebarCollapsed ? "w-5 h-5" : "w-4 h-4")} />
                {!isSidebarCollapsed && <span className="whitespace-nowrap">{link.name}</span>}
              </div>
              
              {/* Tooltip for collapsed state */}
              {isSidebarCollapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-md border border-border">
                  {link.name}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border/50 shrink-0">
        <Link href="/login" className={cn(
          "flex items-center rounded-xl text-sm font-medium text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors",
          isSidebarCollapsed ? "justify-center p-3" : "px-3 py-2 gap-3"
        )}>
          <LogOut className={cn("shrink-0", isSidebarCollapsed ? "w-5 h-5" : "w-4 h-4")} />
          {!isSidebarCollapsed && <span className="whitespace-nowrap">Sign Out</span>}
        </Link>
      </div>

      {/* Collapse Toggle Button (Desktop Only) */}
      <button 
        onClick={toggleSidebar}
        className="hidden lg:flex absolute -right-3 top-20 w-6 h-6 bg-background border border-border rounded-full items-center justify-center text-muted-foreground hover:text-foreground hover:border-brand-500 transition-colors z-20 shadow-sm"
      >
        {isSidebarCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.div 
        initial={false}
        animate={{ width: isSidebarCollapsed ? "80px" : "280px" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="hidden lg:flex flex-col border-r border-border bg-card/50 backdrop-blur-xl h-screen sticky top-0 z-20"
      >
        <SidebarContent />
      </motion.div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 left-0 w-[280px] bg-card flex flex-col border-r border-border z-50 lg:hidden shadow-2xl"
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 bg-muted/50 rounded-full text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

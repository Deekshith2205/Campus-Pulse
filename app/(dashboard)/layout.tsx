"use client";

import { AppProvider } from "@/components/layout/AppProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background flex text-foreground font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 min-h-screen relative overflow-hidden">
          <Header />
          <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

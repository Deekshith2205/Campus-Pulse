"use client";

import { useApp } from "@/components/layout/AppProvider";
import { PageHeader } from "@/components/shared/PageHeader";
import { StudentDashboardMock } from "@/components/dashboard/StudentDashboardMock";
import { StaffDashboardMock } from "@/components/dashboard/StaffDashboardMock";
import { AdminDashboardMock } from "@/components/dashboard/AdminDashboardMock";

export default function DashboardPage() {
  const { role } = useApp();
  const firstName = "Jane";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${firstName} 👋`}
        description="Here's what's happening on campus today"
      />

      {role === "STUDENT" && <StudentDashboardMock />}
      {role === "STAFF" && <StaffDashboardMock />}
      {role === "ADMIN" && <AdminDashboardMock />}
    </div>
  );
}

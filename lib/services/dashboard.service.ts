import prisma from "@/lib/prisma";
import { ComplaintStatus, Role } from "@prisma/client";

export async function getStudentDashboardData(userId: string) {
  const [total, pending, resolved, recentComplaints] = await Promise.all([
    prisma.complaint.count({ where: { createdById: userId } }),
    prisma.complaint.count({ where: { createdById: userId, status: ComplaintStatus.PENDING } }),
    prisma.complaint.count({ where: { createdById: userId, status: ComplaintStatus.RESOLVED } }),
    prisma.complaint.findMany({
      where: { createdById: userId },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, complaintNumber: true, title: true, status: true, priority: true, createdAt: true },
    }),
  ]);

  // Group by status for chart
  const statusGroups = await prisma.complaint.groupBy({
    by: ["status"],
    where: { createdById: userId },
    _count: { _all: true },
  });

  const chartData = [
    { status: "Pending", count: statusGroups.find(s => s.status === "PENDING")?._count._all || 0 },
    { status: "In Progress", count: statusGroups.find(s => s.status === "IN_PROGRESS")?._count._all || 0 },
    { status: "Resolved", count: statusGroups.find(s => s.status === "RESOLVED")?._count._all || 0 },
    { status: "Rejected", count: statusGroups.find(s => s.status === "REJECTED")?._count._all || 0 },
  ];

  return { stats: { total, pending, resolved }, recentComplaints, chartData };
}

export async function getStaffDashboardData(userId: string) {
  const [assigned, inProgress, completed, activeComplaints] = await Promise.all([
    prisma.complaint.count({ where: { assignedToId: userId } }),
    prisma.complaint.count({ where: { assignedToId: userId, status: ComplaintStatus.IN_PROGRESS } }),
    prisma.complaint.count({ where: { assignedToId: userId, status: ComplaintStatus.RESOLVED } }),
    prisma.complaint.findMany({
      where: { assignedToId: userId, status: { notIn: [ComplaintStatus.RESOLVED, ComplaintStatus.REJECTED] } },
      orderBy: { priority: "desc" }, // Show highest priority first
      take: 5,
      select: { id: true, complaintNumber: true, title: true, status: true, priority: true, createdAt: true },
    }),
  ]);

  // Group by priority for chart
  const priorityGroups = await prisma.complaint.groupBy({
    by: ["priority"],
    where: { assignedToId: userId, status: { notIn: [ComplaintStatus.RESOLVED, ComplaintStatus.REJECTED] } },
    _count: { _all: true },
  });

  const chartData = [
    { priority: "Low", count: priorityGroups.find(p => p.priority === "LOW")?._count._all || 0, fill: "var(--color-low)" },
    { priority: "Medium", count: priorityGroups.find(p => p.priority === "MEDIUM")?._count._all || 0, fill: "var(--color-medium)" },
    { priority: "High", count: priorityGroups.find(p => p.priority === "HIGH")?._count._all || 0, fill: "var(--color-high)" },
    { priority: "Critical", count: priorityGroups.find(p => p.priority === "CRITICAL")?._count._all || 0, fill: "var(--color-critical)" },
  ];

  return { stats: { assigned, inProgress, completed }, activeComplaints, chartData };
}

export async function getAdminDashboardData() {
  const [total, critical, users, departments, recentActivity] = await Promise.all([
    prisma.complaint.count(),
    prisma.complaint.count({ where: { priority: "CRITICAL" } }),
    prisma.user.count(),
    prisma.department.count(),
    prisma.auditLog.findMany({
      orderBy: { timestamp: "desc" },
      take: 5,
      include: { performedBy: { select: { name: true, role: true } } },
    }),
  ]);

  // Department Distribution
  const deptGroups = await prisma.complaint.groupBy({
    by: ["departmentId"],
    _count: { _all: true },
  });

  // Fetch actual department names since groupBy returns IDs
  const depts = await prisma.department.findMany();
  const deptMap = new Map(depts.map(d => [d.id, d.name]));

  const departmentChartData = deptGroups.map(g => ({
    department: g.departmentId ? deptMap.get(g.departmentId) || "Unknown" : "Unassigned",
    count: g._count._all,
  }));

  // Simple complaints over time (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  
  const recentComplaints = await prisma.complaint.findMany({
    where: { createdAt: { gte: sevenDaysAgo } },
    select: { createdAt: true },
  });

  const daysCount: Record<string, number> = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    daysCount[d.toISOString().split("T")[0]] = 0;
  }

  recentComplaints.forEach(c => {
    const dateStr = c.createdAt.toISOString().split("T")[0];
    if (daysCount[dateStr] !== undefined) {
      daysCount[dateStr]++;
    }
  });

  const timelineChartData = Object.entries(daysCount).map(([date, count]) => ({
    date,
    count,
  }));

  return {
    stats: { total, critical, users, departments },
    recentActivity,
    departmentChartData,
    timelineChartData,
  };
}

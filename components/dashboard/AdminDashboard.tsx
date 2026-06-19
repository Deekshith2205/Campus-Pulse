import { getAdminDashboardData } from "@/lib/services/dashboard.service";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileText, AlertCircle, Users, Building2, Activity } from "lucide-react";
import { AdminTimelineChart, AdminDepartmentChart } from "./charts/AdminCharts";

export async function AdminDashboard() {
  const { stats, recentActivity, departmentChartData, timelineChartData } = await getAdminDashboardData();

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="glass relative overflow-hidden border-indigo-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-indigo-600/80">System Total</p>
              <p className="text-3xl font-bold text-indigo-950 dark:text-indigo-50">{stats.total}</p>
            </div>
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-red-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-red-600/80">Critical Issues</p>
              <p className="text-3xl font-bold text-red-950 dark:text-red-50">{stats.critical}</p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-red-900/50 rounded-xl text-red-600 dark:text-red-400 animate-pulse">
              <AlertCircle className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-emerald-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-emerald-600/80">Total Users</p>
              <p className="text-3xl font-bold text-emerald-950 dark:text-emerald-50">{stats.users}</p>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/50 rounded-xl text-emerald-600 dark:text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-amber-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-amber-600/80">Departments</p>
              <p className="text-3xl font-bold text-amber-950 dark:text-amber-50">{stats.departments}</p>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-900/50 rounded-xl text-amber-600 dark:text-amber-400">
              <Building2 className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Layer */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <AdminTimelineChart data={timelineChartData} />
        <AdminDepartmentChart data={departmentChartData} />
      </div>

      {/* System Activity Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            System Audit Log
          </CardTitle>
          <CardDescription>Latest actions performed across the platform</CardDescription>
        </CardHeader>
        <CardContent>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No system activity logged yet.</p>
          ) : (
            <ScrollArea className="w-full">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Entity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentActivity.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium text-xs text-muted-foreground whitespace-nowrap">
                        {log.timestamp.toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </TableCell>
                      <TableCell className="font-medium">{log.performedBy.name}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-[10px]">
                          {log.performedBy.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-foreground/80">{log.action}</span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-mono text-xs">
                          {log.entity}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

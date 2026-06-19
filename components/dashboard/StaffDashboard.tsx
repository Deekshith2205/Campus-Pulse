import { getStaffDashboardData } from "@/lib/services/dashboard.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, Clock, CheckCircle } from "lucide-react";
import { StaffPriorityChart } from "./charts/StaffCharts";

export async function StaffDashboard({ userId }: { userId: string }) {
  const { stats, activeComplaints, chartData } = await getStaffDashboardData(userId);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass relative overflow-hidden border-blue-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-blue-600/80">Assigned to Me</p>
              <p className="text-3xl font-bold text-blue-950 dark:text-blue-50">{stats.assigned}</p>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/50 rounded-xl text-blue-600 dark:text-blue-400">
              <ClipboardList className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-amber-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-amber-600/80">In Progress</p>
              <p className="text-3xl font-bold text-amber-950 dark:text-amber-50">{stats.inProgress}</p>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-900/50 rounded-xl text-amber-600 dark:text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-emerald-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-emerald-600/80">Completed</p>
              <p className="text-3xl font-bold text-emerald-950 dark:text-emerald-50">{stats.completed}</p>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/50 rounded-xl text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Workload Table */}
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Current Workload</CardTitle>
          </CardHeader>
          <CardContent>
            {activeComplaints.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No active assignments right now. Great job!</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeComplaints.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium text-xs text-muted-foreground">{complaint.complaintNumber}</TableCell>
                      <TableCell className="font-medium">{complaint.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          complaint.priority === "CRITICAL" ? "border-red-500 bg-red-50 text-red-700" :
                          complaint.priority === "HIGH" ? "border-orange-500 bg-orange-50 text-orange-700" :
                          "border-green-500 bg-green-50 text-green-700"
                        }>
                          {complaint.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={complaint.status === "IN_PROGRESS" ? "default" : "secondary"}>
                          {complaint.status.replace("_", " ")}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Charts */}
        <StaffPriorityChart data={chartData} />
      </div>
    </div>
  );
}

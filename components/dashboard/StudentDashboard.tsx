import { getStudentDashboardData } from "@/lib/services/dashboard.service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, Clock, CheckCircle } from "lucide-react";
import { StudentStatusChart } from "./charts/StudentCharts";

export async function StudentDashboard({ userId }: { userId: string }) {
  const { stats, recentComplaints, chartData } = await getStudentDashboardData(userId);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="glass relative overflow-hidden border-indigo-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-indigo-600/80">Total Complaints</p>
              <p className="text-3xl font-bold text-indigo-950 dark:text-indigo-50">{stats.total}</p>
            </div>
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/50 rounded-xl text-indigo-600 dark:text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-amber-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-amber-600/80">Pending Action</p>
              <p className="text-3xl font-bold text-amber-950 dark:text-amber-50">{stats.pending}</p>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-900/50 rounded-xl text-amber-600 dark:text-amber-400">
              <Clock className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass relative overflow-hidden border-emerald-100">
          <CardContent className="p-6 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-emerald-600/80">Resolved</p>
              <p className="text-3xl font-bold text-emerald-950 dark:text-emerald-50">{stats.resolved}</p>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-900/50 rounded-xl text-emerald-600 dark:text-emerald-400">
              <CheckCircle className="w-5 h-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Recent Activity Table */}
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            {recentComplaints.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No complaints submitted yet.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentComplaints.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium text-xs text-muted-foreground">{complaint.complaintNumber}</TableCell>
                      <TableCell className="font-medium">{complaint.title}</TableCell>
                      <TableCell>
                        <Badge variant={complaint.status === "RESOLVED" ? "default" : "secondary"}>
                          {complaint.status.replace("_", " ")}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          complaint.priority === "CRITICAL" ? "border-red-500 text-red-500" :
                          complaint.priority === "HIGH" ? "border-orange-500 text-orange-500" :
                          "border-green-500 text-green-500"
                        }>
                          {complaint.priority}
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
        <StudentStatusChart data={chartData} />
      </div>
    </div>
  );
}

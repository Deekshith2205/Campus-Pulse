"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, CheckCircle, Clock } from "lucide-react";
import { MOCK_STATS, MOCK_COMPLAINTS } from "@/lib/mock-data";
import { PieChart, Pie, Cell } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

const chartConfig = {
  count: { label: "Issues" },
  Critical: { color: "var(--destructive)", label: "Critical" },
  High: { color: "var(--chart-2)", label: "High" },
  Medium: { color: "var(--chart-4)", label: "Medium" },
  Low: { color: "var(--chart-3)", label: "Low" },
};

export function StaffDashboardMock() {
  const stats = MOCK_STATS.STAFF;
  const recent = MOCK_COMPLAINTS.filter(c => c.status !== "RESOLVED");

  const chartData = [
    { priority: "Critical", count: 1, fill: "var(--destructive)" },
    { priority: "High", count: 2, fill: "var(--chart-2)" },
    { priority: "Medium", count: 5, fill: "var(--chart-4)" },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Assigned to Me", value: stats.assigned, icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-200" },
          { label: "In Progress", value: stats.inProgress, icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
          { label: "Completed", value: stats.completed, icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" }
        ].map((stat, i) => (
          <motion.div key={i} variants={item}>
            <Card className={`glass relative overflow-hidden ${stat.border}`}>
              <CardContent className="p-6 flex justify-between items-start">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`p-3 ${stat.bg} rounded-xl ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <motion.div variants={item} className="col-span-1 lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Current Workload</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Priority</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recent.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium text-xs text-muted-foreground">{complaint.complaintNumber}</TableCell>
                      <TableCell className="font-medium">{complaint.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          complaint.priority === "CRITICAL" ? "bg-red-50 text-red-700 border-red-200" :
                          complaint.priority === "HIGH" ? "bg-orange-50 text-orange-700 border-orange-200" :
                          "bg-green-50 text-green-700 border-green-200"
                        }>
                          {complaint.priority}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="col-span-1 lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Priority Breakdown</CardTitle>
              <CardDescription>Your active assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <PieChart>
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Pie data={chartData} dataKey="count" nameKey="priority" innerRadius={60} strokeWidth={5} paddingAngle={2}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <ChartLegend content={<ChartLegendContent nameKey="priority" />} className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/3 [&>*]:justify-center" />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

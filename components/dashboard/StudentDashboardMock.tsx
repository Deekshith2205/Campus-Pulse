"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle, Clock } from "lucide-react";
import { MOCK_STATS, MOCK_COMPLAINTS } from "@/lib/mock-data";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartConfig = {
  count: { label: "Complaints", color: "var(--brand-500)" },
};

export function StudentDashboardMock() {
  const stats = MOCK_STATS.STUDENT;
  const recent = MOCK_COMPLAINTS.slice(0, 3);
  
  const chartData = [
    { status: "Pending", count: 3 },
    { status: "In Progress", count: 1 },
    { status: "Resolved", count: 8 },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Submitted", value: stats.total, icon: FileText, color: "text-brand-600", bg: "bg-brand-50", border: "border-brand-200" },
          { label: "Pending Action", value: stats.pending, icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
          { label: "Resolved", value: stats.resolved, icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" }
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
              <CardTitle>Recent Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recent.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium text-xs text-muted-foreground">{complaint.complaintNumber}</TableCell>
                      <TableCell className="font-medium">{complaint.title}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          complaint.status === "RESOLVED" ? "bg-green-50 text-green-700 border-green-200" :
                          complaint.status === "IN_PROGRESS" ? "bg-blue-50 text-blue-700 border-blue-200" :
                          "bg-amber-50 text-amber-700 border-amber-200"
                        }>
                          {complaint.status.replace("_", " ")}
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
              <CardTitle>Status Breakdown</CardTitle>
              <CardDescription>Your issues by current status</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="status" tickLine={false} axisLine={false} tickMargin={10} className="text-xs" />
                  <YAxis tickLine={false} axisLine={false} tickMargin={10} className="text-xs" />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} barSize={32} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

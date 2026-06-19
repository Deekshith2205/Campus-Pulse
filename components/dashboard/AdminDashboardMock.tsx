"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, AlertCircle, Users, Building2, Activity } from "lucide-react";
import { MOCK_STATS, MOCK_AUDIT_LOGS } from "@/lib/mock-data";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const timelineConfig = { count: { label: "Complaints", color: "var(--brand-500)" } };
const deptConfig = { count: { label: "Complaints", color: "var(--chart-1)" } };

export function AdminDashboardMock() {
  const stats = MOCK_STATS.ADMIN;
  
  const timelineData = [
    { date: "Jun 13", count: 12 }, { date: "Jun 14", count: 18 },
    { date: "Jun 15", count: 15 }, { date: "Jun 16", count: 25 },
    { date: "Jun 17", count: 20 }, { date: "Jun 18", count: 30 },
    { date: "Jun 19", count: 14 }
  ];

  const deptData = [
    { department: "IT Services", count: 120 },
    { department: "Facilities", count: 210 },
    { department: "Housing", count: 85 },
    { department: "Security", count: 42 }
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: "System Total", value: stats.total, icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-200" },
          { label: "Critical Issues", value: stats.critical, icon: AlertCircle, color: "text-red-600", bg: "bg-red-50", border: "border-red-200" },
          { label: "Total Users", value: stats.users, icon: Users, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
          { label: "Departments", value: stats.departments, icon: Building2, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" }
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
              <CardTitle>Complaints Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={timelineConfig} className="h-[300px] w-full">
                <AreaChart data={timelineData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-count)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--color-count)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} className="text-xs" />
                  <YAxis hide />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Area type="monotone" dataKey="count" stroke="var(--color-count)" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="col-span-1 lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Department Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={deptConfig} className="h-[300px] w-full">
                <BarChart data={deptData} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="department" type="category" tickLine={false} axisLine={false} tickMargin={10} className="text-xs font-medium" width={100} />
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-500" />
              System Audit Log
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_AUDIT_LOGS.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.user}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[10px]">{log.role}</Badge>
                    </TableCell>
                    <TableCell><span className="text-sm">{log.action}</span></TableCell>
                    <TableCell><Badge variant="outline" className="font-mono text-xs">{log.entity}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

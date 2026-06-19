"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Download, Filter, TrendingUp, TrendingDown, Clock, 
  AlertTriangle, ThumbsUp, ArrowUpRight
} from "lucide-react";
import { 
  Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

const MOCK_METRICS = [
  { label: "Avg Resolution Time", value: "4.2 hrs", trend: "-12%", isPositive: true, icon: Clock, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Critical Issues", value: "14", trend: "+2", isPositive: false, icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
  { label: "Satisfaction Rate", value: "94%", trend: "+3%", isPositive: true, icon: ThumbsUp, color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Escalation Rate", value: "2.1%", trend: "-0.5%", isPositive: true, icon: ArrowUpRight, color: "text-purple-600", bg: "bg-purple-50" },
];

const MONTHLY_TRENDS = [
  { name: 'Jan', received: 120, resolved: 110 }, { name: 'Feb', received: 132, resolved: 125 },
  { name: 'Mar', received: 101, resolved: 98 }, { name: 'Apr', received: 134, resolved: 120 },
  { name: 'May', received: 90, resolved: 95 }, { name: 'Jun', received: 145, resolved: 130 },
];

const DEPT_PERFORMANCE = [
  { name: 'Facilities', active: 45, resolved: 120 }, { name: 'IT Services', active: 12, resolved: 210 },
  { name: 'Housing', active: 30, resolved: 85 }, { name: 'Security', active: 5, resolved: 42 },
];

const CATEGORY_DIST = [
  { name: 'Infrastructure', value: 400, color: '#3b82f6' }, { name: 'Electrical', value: 300, color: '#f59e0b' },
  { name: 'Network', value: 300, color: '#10b981' }, { name: 'Water', value: 200, color: '#0ea5e9' },
];

export default function AnalyticsDashboardPage() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-[1600px] mx-auto pb-10">
      
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <PageHeader title="Executive Analytics" description="High-level insights into campus issue resolution performance." />
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-border bg-background"><Filter className="w-4 h-4 mr-2" /> Date Range</Button>
          <Button className="btn-brand rounded-xl"><Download className="w-4 h-4 mr-2" /> Export Report</Button>
        </div>
      </motion.div>

      {/* KPI Metrics */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {MOCK_METRICS.map((metric, i) => (
          <Card key={i} className="glass border-border/50 relative overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-2xl ${metric.bg} ${metric.color} flex items-center justify-center shrink-0`}>
                  <metric.icon className="w-6 h-6" />
                </div>
                <Badge variant="secondary" className={`${metric.isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'} border-transparent`}>
                  {metric.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {metric.trend}
                </Badge>
              </div>
              <h3 className="text-3xl font-bold tracking-tight mb-1">{metric.value}</h3>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{metric.label}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Main Trend Chart */}
        <motion.div variants={item} className="col-span-1 xl:col-span-2">
          <Card className="glass border-border/50 h-[450px] flex flex-col">
            <CardHeader className="border-b border-border/50 bg-muted/10 shrink-0">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Volume Trends (6 Months)</CardTitle>
                  <CardDescription>Comparison of issues received vs resolved</CardDescription>
                </div>
                <div className="flex items-center gap-4 text-sm font-medium">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-brand-500" /> Received</div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-brand-200" /> Resolved</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-500)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--brand-500)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-200)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--brand-200)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                  <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }}
                    itemStyle={{ fontSize: '14px', fontWeight: 500 }}
                  />
                  <Area type="monotone" dataKey="received" stroke="var(--brand-500)" strokeWidth={3} fillOpacity={1} fill="url(#colorReceived)" />
                  <Area type="monotone" dataKey="resolved" stroke="var(--brand-300)" strokeWidth={3} fillOpacity={1} fill="url(#colorResolved)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Category Distribution */}
        <motion.div variants={item} className="col-span-1">
          <Card className="glass border-border/50 h-[450px] flex flex-col">
            <CardHeader className="border-b border-border/50 bg-muted/10 shrink-0">
              <CardTitle>Category Breakdown</CardTitle>
              <CardDescription>Issue distribution across all time</CardDescription>
            </CardHeader>
            <CardContent className="p-6 flex-1 min-h-0 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CATEGORY_DIST}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {CATEGORY_DIST.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Department Performance */}
        <motion.div variants={item} className="col-span-1 xl:col-span-3">
          <Card className="glass border-border/50 h-[400px] flex flex-col">
            <CardHeader className="border-b border-border/50 bg-muted/10 shrink-0">
              <CardTitle>Department Performance</CardTitle>
              <CardDescription>Active workload vs historically resolved</CardDescription>
            </CardHeader>
            <CardContent className="p-6 flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEPT_PERFORMANCE} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs font-medium" />
                  <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }}
                  />
                  <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '20px' }} iconType="circle" />
                  <Bar dataKey="resolved" name="Resolved Issues" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} barSize={40} />
                  <Bar dataKey="active" name="Active Issues" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, 
  Clock, ShieldAlert, Sparkles, Activity, Building2, 
  ArrowRight, BrainCircuit, Users, Droplets, Zap
} from "lucide-react";
import { 
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const TOP_METRICS = [
  { label: "Total Complaints", value: "1,248", trend: "+12%", isPositive: false, icon: FileTextIcon },
  { label: "Critical Issues", value: "18", trend: "-5%", isPositive: true, icon: ShieldAlert },
  { label: "Pending Resolution", value: "142", trend: "+2%", isPositive: false, icon: Clock },
  { label: "Resolution Rate", value: "94.2%", trend: "+1.8%", isPositive: true, icon: CheckCircle2 },
];

const COMPLAINT_TRENDS = [
  { name: "Mon", current: 45, previous: 30 },
  { name: "Tue", current: 52, previous: 42 },
  { name: "Wed", current: 38, previous: 45 },
  { name: "Thu", current: 65, previous: 35 },
  { name: "Fri", current: 48, previous: 50 },
  { name: "Sat", current: 20, previous: 15 },
  { name: "Sun", current: 15, previous: 12 },
];

const DEPT_PERFORMANCE = [
  { name: "IT Services", resolved: 450, total: 480, score: 96 },
  { name: "Facilities", resolved: 320, total: 390, score: 82 },
  { name: "Security", resolved: 150, total: 160, score: 94 },
  { name: "Housing", resolved: 210, total: 290, score: 72 },
];

const ESCALATIONS = [
  { id: "CP-1042", issue: "Major Pipe Burst", location: "Hostel A", time: "10 mins ago", level: "Critical" },
  { id: "CP-1045", issue: "Network Core Down", location: "Library", time: "1 hr ago", level: "High" },
];

const RECENT_COMPLAINTS = [
  { id: "CP-1048", title: "Projector not working", dept: "IT Services", status: "In Progress", time: "2 mins ago" },
  { id: "CP-1047", title: "AC leaking water", dept: "Facilities", status: "Assigned", time: "15 mins ago" },
  { id: "CP-1046", title: "Broken door lock", dept: "Housing", status: "Resolved", time: "45 mins ago" },
];

function FileTextIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>;
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function ExecutiveDashboard() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 pb-20">
      
      {/* Header & Health Score */}
      <motion.div variants={item} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <PageHeader 
          title="Executive Overview" 
          description="CampusPulse AI master control dashboard." 
        />
        
        <Card className="glass border-border/50 shrink-0 border-t-4 border-t-emerald-500 shadow-xl shadow-emerald-500/5">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border-4 border-emerald-100 bg-emerald-500 flex items-center justify-center text-white shrink-0 shadow-inner">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Campus Health Score</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">92</span>
                <span className="text-sm font-semibold text-emerald-600">/ 100</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* ── TOP METRICS ROW ── */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TOP_METRICS.map((metric, i) => (
          <Card key={i} className="glass border-border/50 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 flex items-center justify-center shrink-0">
                  <metric.icon className="w-5 h-5" />
                </div>
                <Badge variant="outline" className={`font-mono text-[10px] ${metric.isPositive ? 'text-emerald-600 bg-emerald-50 border-emerald-200' : 'text-red-600 bg-red-50 border-red-200'}`}>
                  {metric.isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {metric.trend}
                </Badge>
              </div>
              <div>
                <p className="text-sm font-semibold text-muted-foreground">{metric.label}</p>
                <h3 className="text-3xl font-black tracking-tight mt-1">{metric.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* ── LEFT COLUMN (Larger) ── */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* AI Insights Banner */}
          <motion.div variants={item}>
            <Card className="glass border-brand-500/30 bg-gradient-to-r from-brand-500/10 to-transparent relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-64 bg-brand-500/10 blur-3xl" />
              <CardContent className="p-6 flex items-start sm:items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-brand-500/30">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-brand-700 dark:text-brand-400 mb-1">AI Executive Briefing</h3>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    Overall resolution rate is <span className="font-bold">up 1.8%</span> this week. However, predictive models show a <span className="font-bold text-orange-600">65% chance of HVAC failures</span> in Hostel A over the next 48 hours due to expected heatwaves. Recommend preemptive checks.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Volume Trends Chart */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="border-b border-border/50 bg-muted/10 pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-muted-foreground" /> Complaint Volume Trends
                  </CardTitle>
                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-brand-500" /> Current Week</div>
                    <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-slate-300" /> Previous Week</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={COMPLAINT_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--brand-500)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--brand-500)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                    <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }} />
                    <Area type="monotone" dataKey="previous" stroke="hsl(var(--muted))" strokeWidth={2} fillOpacity={0} />
                    <Area type="monotone" dataKey="current" stroke="var(--brand-500)" strokeWidth={3} fillOpacity={1} fill="url(#colorCurrent)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Department Performance */}
            <motion.div variants={item}>
              <Card className="glass border-border/50 h-full">
                <CardHeader className="border-b border-border/50 bg-muted/10 pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" /> Department Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 space-y-5">
                  {DEPT_PERFORMANCE.map((dept, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between items-end text-sm">
                        <span className="font-semibold">{dept.name}</span>
                        <span className="font-bold text-muted-foreground">{dept.score}%</span>
                      </div>
                      <Progress 
                        value={dept.score} 
                        className={`h-2 ${dept.score < 80 ? '[&>div]:bg-orange-500' : '[&>div]:bg-brand-500'}`} 
                      />
                      <p className="text-[10px] text-muted-foreground">{dept.resolved} / {dept.total} resolved</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Heatmap Preview & Predictive */}
            <motion.div variants={item} className="flex flex-col gap-6">
              
              {/* Heatmap Preview Widget */}
              <Card className="glass border-border/50 relative overflow-hidden flex-1 group cursor-pointer">
                <div className="absolute inset-0 bg-slate-900">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, #334155 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
                  {/* Fake map nodes */}
                  <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-full bg-red-500/20 blur-md"><div className="w-2 h-2 rounded-full bg-red-500 m-auto mt-3" /></div>
                  <div className="absolute top-1/2 right-1/3 w-12 h-12 rounded-full bg-orange-500/20 blur-md"><div className="w-3 h-3 rounded-full bg-orange-500 m-auto mt-4" /></div>
                </div>
                <div className="relative z-10 p-5 h-full flex flex-col justify-between bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent">
                  <Badge className="w-fit bg-red-500 hover:bg-red-600">2 Active Hotspots</Badge>
                  <div>
                    <h3 className="text-white font-bold flex items-center gap-2">
                      <Building2 className="w-4 h-4" /> Campus Heatmap
                    </h3>
                    <p className="text-slate-300 text-xs mt-1">Click to view real-time GIS data</p>
                  </div>
                </div>
              </Card>

              {/* Predictive Mini-widget */}
              <Card className="glass border-border/50">
                <CardContent className="p-4 flex items-center justify-between group cursor-pointer hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <BrainCircuit className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm">Predictive Analytics</h4>
                      <p className="text-xs text-muted-foreground">View 30-day forecast models</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform group-hover:text-brand-500" />
                </CardContent>
              </Card>

            </motion.div>

          </div>
        </div>

        {/* ── RIGHT COLUMN (Sidebar) ── */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Escalation Alerts */}
          <motion.div variants={item}>
            <Card className="glass border-red-500/30">
              <CardHeader className="border-b border-border/50 bg-red-50/50 dark:bg-red-500/10 pb-3">
                <CardTitle className="text-sm flex items-center gap-2 text-red-700 dark:text-red-400">
                  <AlertTriangle className="w-4 h-4" /> Escalation Alerts
                  <Badge variant="destructive" className="ml-auto rounded-full w-5 h-5 p-0 flex items-center justify-center text-[10px]">2</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-border/50">
                {ESCALATIONS.map((alert, i) => (
                  <div key={i} className="p-4 hover:bg-muted/30 transition-colors cursor-pointer border-l-4 border-l-transparent hover:border-l-red-500">
                    <div className="flex justify-between items-start mb-1">
                      <Badge variant="outline" className="text-[10px] text-red-600 border-red-200 bg-red-50">{alert.level}</Badge>
                      <span className="text-[10px] font-mono text-muted-foreground">{alert.id}</span>
                    </div>
                    <h4 className="font-bold text-sm text-foreground mt-2">{alert.issue}</h4>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-medium text-muted-foreground flex items-center gap-1"><Building2 className="w-3 h-3" /> {alert.location}</span>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" className="w-full h-10 rounded-none text-xs text-muted-foreground">View All Escalations</Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Complaints Stream */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="border-b border-border/50 bg-muted/10 pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Clock className="w-4 h-4 text-muted-foreground" /> Live Complaint Stream
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-border/50">
                {RECENT_COMPLAINTS.map((comp, i) => (
                  <div key={i} className="p-4 hover:bg-muted/30 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-sm group-hover:text-brand-600 transition-colors">{comp.title}</h4>
                      <span className="text-[10px] text-muted-foreground whitespace-nowrap">{comp.time}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-medium text-muted-foreground">{comp.dept}</span>
                      <Badge variant="secondary" className="text-[10px] font-normal bg-muted">{comp.status}</Badge>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" className="w-full h-10 rounded-none text-xs text-brand-600">View Full Inbox</Button>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Sparkles, AlertTriangle, TrendingUp, Cpu, 
  Target, Activity, ShieldAlert, BrainCircuit, Droplets
} from "lucide-react";
import { 
  Area, AreaChart, CartesianGrid, XAxis, YAxis, 
  Tooltip, ResponsiveContainer, Radar, RadarChart, PolarGrid, 
  PolarAngleAxis, PolarRadiusAxis, BarChart, Bar
} from "recharts";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const PREDICTED_TRENDS = [
  { month: "Jul", historical: 120, predicted: 125, upperBound: 140, lowerBound: 110 },
  { month: "Aug", historical: 135, predicted: 145, upperBound: 165, lowerBound: 125 },
  { month: "Sep", historical: null, predicted: 180, upperBound: 210, lowerBound: 150 }, // Back to school spike
  { month: "Oct", historical: null, predicted: 160, upperBound: 185, lowerBound: 135 },
  { month: "Nov", historical: null, predicted: 140, upperBound: 160, lowerBound: 120 },
];

const DEPT_LOAD_FORECAST = [
  { name: "Facilities", current: 45, predicted: 75, capacity: 80 },
  { name: "IT Network", current: 12, predicted: 40, capacity: 50 },
  { name: "Plumbing", current: 28, predicted: 65, capacity: 40 }, // Over capacity warning
  { name: "Security", current: 5, predicted: 10, capacity: 30 },
];

const RECURRING_ISSUES = [
  { subject: "Network Outages", A: 85, B: 100, fullMark: 100 },
  { subject: "Water Leaks", A: 92, B: 100, fullMark: 100 },
  { subject: "AC Failures", A: 45, B: 100, fullMark: 100 },
  { subject: "Elevator Jams", A: 78, B: 100, fullMark: 100 },
  { subject: "Pest Control", A: 30, B: 100, fullMark: 100 },
];

const HIGH_RISK_ZONES = [
  { location: "Hostel A (North Wing)", risk: 82, issue: "Water Leakage", confidence: 94, icon: Droplets, color: "text-blue-500" },
  { location: "Science Block 3", risk: 76, issue: "HVAC Failure", confidence: 88, icon: Target, color: "text-orange-500" },
  { location: "Main Library", risk: 65, issue: "Network Congestion", confidence: 91, icon: Activity, color: "text-emerald-500" },
];

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function PredictiveIntelligencePage() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 pb-20">
      
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-foreground flex items-center gap-3">
            <Cpu className="w-8 h-8 text-brand-500" />
            Predictive Command Center
          </h1>
          <p className="text-muted-foreground mt-1">AI-driven foresight into infrastructure failures before they happen.</p>
        </div>
        <Badge variant="outline" className="bg-brand-500/10 text-brand-500 border-brand-500/30 px-3 py-1 font-mono uppercase tracking-widest shadow-[0_0_15px_rgba(34,197,94,0.2)]">
          <span className="w-2 h-2 rounded-full bg-brand-500 mr-2 animate-pulse" />
          Model Active: v4.2
        </Badge>
      </motion.div>

      {/* ── Top Grid: Risk Zones & AI Recommendations ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Hotspot Forecasting */}
        <motion.div variants={item} className="xl:col-span-2">
          <Card className="glass border-border/50 bg-gradient-to-br from-background to-brand-500/5 shadow-2xl shadow-brand-500/10 h-full relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-orange-500 to-brand-500 opacity-50" />
            <CardHeader className="border-b border-border/50 bg-muted/10">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-500" /> Future Risk Predictions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {HIGH_RISK_ZONES.map((zone, i) => (
                  <div key={i} className="bg-background/40 border border-border/50 rounded-2xl p-5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-red-500/10 to-transparent rounded-bl-full pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center shrink-0 ${zone.color}`}>
                        <zone.icon className="w-5 h-5" />
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-black text-red-500">{zone.risk}%</span>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Risk Score</p>
                      </div>
                    </div>
                    
                    <h4 className="font-bold text-base mb-1">{zone.location}</h4>
                    <p className="text-xs text-muted-foreground mb-4">Predicted Issue: <strong className="text-foreground">{zone.issue}</strong></p>
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                        <span>AI Confidence</span>
                        <span className="text-brand-500">{zone.confidence}%</span>
                      </div>
                      <Progress value={zone.confidence} className="h-1.5 bg-muted/50" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div variants={item} className="xl:col-span-1">
          <Card className="glass border-brand-500/30 bg-brand-500/5 h-full relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2 text-brand-500">
                <BrainCircuit className="w-5 h-5" /> Strategic Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background/60 border border-brand-500/20 p-4 rounded-xl flex items-start gap-3 shadow-inner">
                <AlertTriangle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Pre-emptive Maintenance</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    <span className="font-bold text-foreground">Hostel A</span> has an 82% probability of water-related complaints next month. Schedule pipe inspections immediately.
                  </p>
                </div>
              </div>
              <div className="bg-background/60 border border-brand-500/20 p-4 rounded-xl flex items-start gap-3 shadow-inner">
                <Sparkles className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Resource Reallocation</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Plumbing department is forecast to exceed capacity by 162% in September. Consider hiring contract technicians early.
                  </p>
                </div>
              </div>
              <div className="bg-background/60 border border-brand-500/20 p-4 rounded-xl flex items-start gap-3 shadow-inner">
                <TrendingUp className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Network Upgrades Needed</p>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Library network complaints exhibit a repeating cyclical pattern indicating underlying hardware failure rather than user error.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>

      {/* ── Bottom Grid: Advanced Charts ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Trend Forecast */}
        <motion.div variants={item} className="xl:col-span-2">
          <Card className="glass border-border/50 h-[400px] flex flex-col">
            <CardHeader className="border-b border-border/50 bg-muted/10 shrink-0 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" /> Predicted Complaint Volume
                </CardTitle>
                <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-slate-400" /> Historical</div>
                  <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-sm bg-brand-500" /> Forecast</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PREDICTED_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--brand-500)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--brand-500)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} className="text-xs font-medium" />
                  <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }}
                  />
                  <Area type="monotone" dataKey="historical" stroke="hsl(var(--muted-foreground))" strokeWidth={3} fillOpacity={0} strokeDasharray="5 5" />
                  <Area type="monotone" dataKey="predicted" stroke="var(--brand-500)" strokeWidth={3} fillOpacity={1} fill="url(#colorPredicted)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recurring Issue Detection */}
        <motion.div variants={item} className="xl:col-span-1">
          <Card className="glass border-border/50 h-[400px] flex flex-col">
            <CardHeader className="border-b border-border/50 bg-muted/10 shrink-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Target className="w-4 h-4 text-muted-foreground" /> Recurring Issue Vectors
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 flex-1 min-h-0 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RECURRING_ISSUES}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="subject" className="text-[10px] font-semibold tracking-wider fill-muted-foreground" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Severity Vector" dataKey="A" stroke="var(--brand-500)" strokeWidth={2} fill="var(--brand-500)" fillOpacity={0.4} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--background))' }} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Department Load Forecast */}
        <motion.div variants={item} className="xl:col-span-3">
          <Card className="glass border-border/50 flex flex-col">
            <CardHeader className="border-b border-border/50 bg-muted/10 shrink-0 pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="w-4 h-4 text-muted-foreground" /> Department Load Forecast (Next 30 Days)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {DEPT_LOAD_FORECAST.map((dept, i) => {
                  const isOverCapacity = dept.predicted > dept.capacity;
                  const loadPercent = (dept.predicted / dept.capacity) * 100;
                  
                  return (
                    <div key={i} className="space-y-4 bg-muted/20 p-5 rounded-2xl border border-border/50">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold">{dept.name}</h4>
                        {isOverCapacity && <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 text-[10px]">Over Capacity</Badge>}
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs text-muted-foreground font-semibold">
                          <span>Predicted Load</span>
                          <span className={isOverCapacity ? "text-red-500" : "text-brand-500"}>{Math.round(loadPercent)}%</span>
                        </div>
                        <Progress value={Math.min(loadPercent, 100)} className={`h-2 ${isOverCapacity ? '[&>div]:bg-red-500' : '[&>div]:bg-brand-500'}`} />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-center pt-2">
                        <div className="bg-background rounded-lg py-2 border border-border/50">
                          <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Current</p>
                          <p className="text-lg font-black">{dept.current}</p>
                        </div>
                        <div className="bg-background rounded-lg py-2 border border-border/50">
                          <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Forecast</p>
                          <p className={`text-lg font-black ${isOverCapacity ? "text-red-500" : ""}`}>{dept.predicted}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </motion.div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Map as MapIcon, Layers, Filter, Sparkles, TrendingUp, AlertTriangle, 
  MapPin, Activity, Zap, ShieldAlert, Droplets, Wifi 
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const HOTSPOTS = [
  { id: "h1", location: "Block A Hostel", complaints: 24, trend: "+12%", severity: "HIGH", icon: Zap, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { id: "h2", location: "Central Library", complaints: 18, trend: "+5%", severity: "MEDIUM", icon: Wifi, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { id: "h3", location: "Science Block 3", complaints: 15, trend: "-2%", severity: "LOW", icon: Droplets, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { id: "h4", location: "Main Cafeteria", complaints: 32, trend: "+28%", severity: "CRITICAL", icon: ShieldAlert, color: "text-red-500", bg: "bg-red-500/10", border: "border-red-500/20" },
];

const AI_INSIGHTS = [
  "Hostel A has experienced a 35% increase in electrical complaints this week.",
  "Network issues in the Central Library correlate with peak study hours (6 PM - 10 PM).",
  "Plumbing complaints in Science Block 3 have decreased since the recent maintenance overhaul."
];

// ── Futuristic Map Component ───────────────────────────────────────────────
function MockGISMap() {
  // Define some random nodes for the map
  const nodes = [
    { x: 20, y: 30, size: 8, color: "bg-red-500", label: "Cafeteria", pulse: true },
    { x: 50, y: 40, size: 5, color: "bg-orange-500", label: "Block A", pulse: true },
    { x: 75, y: 25, size: 4, color: "bg-blue-500", label: "Library", pulse: false },
    { x: 30, y: 70, size: 6, color: "bg-emerald-500", label: "Science Block", pulse: false },
    { x: 80, y: 75, size: 7, color: "bg-orange-500", label: "Sports Complex", pulse: true },
    { x: 45, y: 85, size: 4, color: "bg-brand-500", label: "Admin Building", pulse: false },
  ];

  return (
    <div className="relative w-full h-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ 
          backgroundImage: "linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)", 
          backgroundSize: "40px 40px" 
        }}
      />
      
      {/* Map Paths / Roads */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
        <path d="M 0 150 Q 200 100 400 300 T 800 200" fill="none" stroke="#64748b" strokeWidth="4" strokeDasharray="8 8" />
        <path d="M 200 0 L 200 400 L 600 600" fill="none" stroke="#64748b" strokeWidth="6" />
        <path d="M 800 500 L 400 300 L 600 100" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />
      </svg>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <div 
          key={i} 
          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          {node.pulse && (
            <motion.div 
              animate={{ scale: [1, 2.5, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className={`absolute w-full h-full rounded-full ${node.color} opacity-40 blur-sm`}
            />
          )}
          <div className={`relative rounded-full border-2 border-slate-900 shadow-lg ${node.color}`} style={{ width: node.size * 4, height: node.size * 4 }} />
          <div className="absolute top-full mt-2 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-slate-300 border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
            {node.label}
          </div>
        </div>
      ))}

      {/* Map UI Overlay */}
      <div className="absolute top-4 left-4 flex gap-2">
        <div className="bg-slate-950/60 backdrop-blur-md p-2 rounded-lg border border-slate-800 flex flex-col gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800"><Layers className="w-4 h-4" /></Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-800"><MapPin className="w-4 h-4" /></Button>
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4 bg-slate-950/60 backdrop-blur-md px-3 py-2 rounded-lg border border-slate-800 flex items-center gap-4 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500" /> Critical</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-500" /> High</div>
        <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-500" /> Normal</div>
      </div>
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function HeatmapPage() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      
      {/* ── Top Section: Header & Filters ── */}
      <motion.div variants={item} className="shrink-0 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <PageHeader 
          title="Campus Intelligence Map" 
          description="Real-time GIS dashboard monitoring campus issue hotspots and severity." 
        />
        
        <div className="flex flex-wrap items-center gap-3 bg-card/50 backdrop-blur-xl border border-border/50 p-2 rounded-2xl shadow-sm">
          <div className="flex items-center px-3 text-sm font-medium text-muted-foreground border-r border-border/50">
            <Filter className="w-4 h-4 mr-2" /> Filters
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] h-9 bg-background border-transparent focus:ring-0 shadow-none"><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="infrastructure">Infrastructure</SelectItem>
              <SelectItem value="electrical">Electrical</SelectItem>
              <SelectItem value="network">Network</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="7d">
            <SelectTrigger className="w-[140px] h-9 bg-background border-transparent focus:ring-0 shadow-none"><SelectValue placeholder="Timeframe" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 Hours</SelectItem>
              <SelectItem value="7d">Last 7 Days</SelectItem>
              <SelectItem value="30d">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] h-9 bg-background border-transparent focus:ring-0 shadow-none"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="facilities">Facilities</SelectItem>
              <SelectItem value="it">IT Services</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </motion.div>

      {/* ── Main Layout: Map & Hotspots ── */}
      <div className="flex-1 min-h-0 flex flex-col xl:flex-row gap-6">
        
        {/* Left: Interactive Campus Map */}
        <motion.div variants={item} className="flex-1 h-full min-h-[400px]">
          <Card className="h-full glass border-border/50 overflow-hidden flex flex-col p-1 bg-muted/10 shadow-inner">
            <MockGISMap />
          </Card>
        </motion.div>

        {/* Right: Campus Hotspots Sidebar */}
        <motion.div variants={item} className="w-full xl:w-[400px] shrink-0 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
          
          <Card className="glass border-border/50 shadow-2xl shadow-brand-500/5">
            <CardHeader className="border-b border-border/50 bg-muted/10 pb-4">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="w-5 h-5 text-brand-500" /> Active Hotspots
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border/50">
                {HOTSPOTS.map((hotspot) => (
                  <div key={hotspot.id} className="p-5 hover:bg-muted/30 transition-colors group cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${hotspot.bg} ${hotspot.color} border ${hotspot.border} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                          <hotspot.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm group-hover:text-brand-600 transition-colors">{hotspot.location}</h4>
                          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                            <AlertTriangle className="w-3 h-3" /> {hotspot.severity} Severity
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className={`font-mono text-xs ${hotspot.trend.startsWith('+') ? 'text-red-500 bg-red-500/10 border-red-500/20' : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'}`}>
                        {hotspot.trend.startsWith('+') ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingUp className="w-3 h-3 mr-1 rotate-180" />}
                        {hotspot.trend}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="text-2xl font-bold tracking-tight">{hotspot.complaints}</p>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Active Issues</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </motion.div>
      </div>

      {/* ── Bottom Section: AI Insights ── */}
      <motion.div variants={item} className="shrink-0">
        <Card className="glass border-brand-500/20 bg-brand-50/30 dark:bg-brand-500/5 shadow-lg shadow-brand-500/10">
          <CardContent className="p-5 flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-500/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-brand-700 dark:text-brand-400 mb-2 uppercase tracking-wider flex items-center gap-2">
                Predictive AI Insights
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {AI_INSIGHTS.map((insight, i) => (
                  <div key={i} className="text-sm font-medium text-foreground/80 bg-background/50 border border-border/50 p-3 rounded-xl">
                    {insight}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
      
    </motion.div>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search, QrCode, Sparkles, MapPin, Building2, Calendar, Clock, 
  CheckCircle2, AlertTriangle, MessageSquare, ImageIcon, Paperclip, 
  Send, Maximize2, MoreHorizontal, ArrowRight, ShieldAlert, Star
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const MOCK_TRACKING_DATA = {
  id: "CP-2094",
  title: "Major Water Leak in Ceiling",
  category: "Plumbing",
  location: "Hostel Block A, Floor 3, Corridor",
  priority: "HIGH",
  department: "Facilities & Maintenance",
  dateSubmitted: "18 Jun 2026",
  expectedResolution: "19 Jun 2026",
  status: "IN_PROGRESS", // SUBMITTED, ASSIGNED, IN_PROGRESS, VERIFICATION, RESOLVED
  progressPercent: 65,
  daysOpen: 1,
  supportersCount: 14,
  assignedTeam: "Plumbing Squad B"
};

const VERTICAL_TIMELINE = [
  { id: 1, title: "Complaint Submitted", date: "18 Jun 2026 | 10:30 AM", status: "completed" },
  { id: 2, title: "Reviewed by AI Router", date: "18 Jun 2026 | 10:32 AM", status: "completed" },
  { id: 3, title: "Assigned to Maintenance Team", date: "18 Jun 2026 | 11:15 AM", status: "completed" },
  { id: 4, title: "Inspection Completed", date: "19 Jun 2026 | 09:00 AM", status: "completed" },
  { id: 5, title: "Repair In Progress", date: "Current Stage", status: "current" },
  { id: 6, title: "Awaiting Verification", date: "-", status: "upcoming" },
  { id: 7, title: "Resolved", date: "-", status: "upcoming" },
];

const LIVE_ACTIVITY = [
  { action: "Parts requested from inventory (Valve)", time: "2 hours ago", user: "Tech Mike" },
  { action: "Inspection completed", time: "5 hours ago", user: "Tech Mike" },
  { action: "Technician assigned", time: "Yesterday", user: "System" },
  { action: "Maintenance Team viewed complaint", time: "Yesterday", user: "Facilities" },
];

const RELATED_COMPLAINTS = [
  { title: "Low Water Pressure", location: "Hostel A", status: "Resolved" },
  { title: "Broken Tap", location: "Hostel A, Floor 3", status: "In Progress" },
];

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function TrackComplaintPage() {
  const [search, setSearch] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
    }, 1000);
  };

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 pb-20">
      
      {/* ── HEADER SECTION ── */}
      <motion.div variants={item} className="flex flex-col gap-6">
        <PageHeader 
          title="Track Complaint" 
          description="Monitor complaint progress in real-time and receive updates." 
        />

        <Card className="glass border-border/50 max-w-3xl mx-auto w-full shadow-2xl shadow-brand-500/5">
          <CardContent className="p-4 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search by Complaint ID, Title, or QR..." 
                className="pl-10 h-14 text-base bg-background/50 border-border/50 rounded-xl"
              />
              <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-500">
                <QrCode className="w-5 h-5" />
              </Button>
            </div>
            <Button onClick={handleSearch} disabled={isSearching || !search} className="btn-brand h-14 px-8 rounded-xl shrink-0 text-base">
              {isSearching ? "Searching..." : "Track Now"}
            </Button>
          </CardContent>
          <div className="bg-muted/10 px-4 py-3 border-t border-border/50 flex flex-wrap gap-2 items-center text-xs text-muted-foreground rounded-b-xl">
            <span className="font-semibold">Quick Search:</span>
            <button onClick={() => setSearch("CP-2094")} className="px-2 py-1 rounded-md bg-muted hover:bg-muted/80 transition-colors">CP-2094</button>
            <button onClick={() => setSearch("Water Leak")} className="px-2 py-1 rounded-md bg-muted hover:bg-muted/80 transition-colors">Water Leak</button>
          </div>
        </Card>
      </motion.div>

      {/* ── CONDITIONAL TRACKING DASHBOARD ── */}
      <AnimatePresence mode="wait">
        {hasSearched && (
          <motion.div key="results" variants={container} initial="hidden" animate="show" exit={{ opacity: 0 }} className="space-y-6 pt-4">
            
            {/* ── HORIZONTAL PROGRESS TRACKER ── */}
            <motion.div variants={item}>
              <Card className="glass border-border/50 overflow-hidden">
                <CardContent className="p-6 sm:p-8 relative">
                  <div className="absolute right-6 top-6 text-sm font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
                    {MOCK_TRACKING_DATA.progressPercent}% Completed
                  </div>
                  
                  <div className="relative mt-8 max-w-4xl mx-auto">
                    {/* Background track line */}
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2 rounded-full" />
                    {/* Active track line */}
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${MOCK_TRACKING_DATA.progressPercent}%` }} 
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="absolute top-1/2 left-0 h-1 bg-brand-500 -translate-y-1/2 rounded-full" 
                    />

                    <div className="relative flex justify-between">
                      {["Submitted", "Assigned", "In Progress", "Verification", "Resolved"].map((stage, i) => {
                        const isCompleted = i < 2;
                        const isCurrent = i === 2;
                        return (
                          <div key={stage} className="flex flex-col items-center gap-2">
                            <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 flex items-center justify-center transition-colors z-10 ${
                              isCompleted ? "border-brand-100 bg-brand-500" : isCurrent ? "border-brand-100 bg-brand-500 ring-4 ring-brand-500/20" : "border-background bg-muted"
                            }`}>
                              {isCompleted && <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />}
                              {isCurrent && <div className="w-2 h-2 rounded-full bg-white animate-pulse" />}
                            </div>
                            <span className={`text-[10px] sm:text-xs font-bold tracking-tight absolute -bottom-6 whitespace-nowrap ${isCurrent || isCompleted ? "text-foreground" : "text-muted-foreground"}`}>
                              {stage}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              
              {/* ── LEFT COLUMN (Main Content) ── */}
              <div className="xl:col-span-2 space-y-6">
                
                {/* Complaint Overview Card */}
                <motion.div variants={item}>
                  <Card className="glass border-border/50">
                    <CardHeader className="border-b border-border/50 bg-muted/10 pb-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <Badge variant="outline" className="mb-2 bg-background font-mono">{MOCK_TRACKING_DATA.id}</Badge>
                          <CardTitle className="text-xl sm:text-2xl">{MOCK_TRACKING_DATA.title}</CardTitle>
                        </div>
                        <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-sm py-1">In Progress</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y border-b border-border/50">
                        <div className="p-4 space-y-1">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Category</p>
                          <p className="font-medium text-sm">{MOCK_TRACKING_DATA.category}</p>
                        </div>
                        <div className="p-4 space-y-1">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Priority</p>
                          <p className="font-bold text-sm text-orange-600">{MOCK_TRACKING_DATA.priority}</p>
                        </div>
                        <div className="p-4 space-y-1 col-span-2 md:col-span-2">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Department</p>
                          <p className="font-medium text-sm">{MOCK_TRACKING_DATA.department}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 divide-x divide-y md:divide-y-0">
                        <div className="p-4 space-y-1">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold flex items-center gap-1"><Calendar className="w-3 h-3" /> Submitted</p>
                          <p className="font-medium text-sm">{MOCK_TRACKING_DATA.dateSubmitted}</p>
                        </div>
                        <div className="p-4 space-y-1 bg-brand-50/30">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold flex items-center gap-1"><Clock className="w-3 h-3" /> Est. Resolution</p>
                          <p className="font-medium text-sm text-brand-700">{MOCK_TRACKING_DATA.expectedResolution}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Vertical Real-Time Timeline */}
                  <motion.div variants={item}>
                    <Card className="glass border-border/50 h-full">
                      <CardHeader className="border-b border-border/50 bg-muted/10">
                        <CardTitle className="text-base">Real-Time Status</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <div className="relative pl-6 space-y-6">
                          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border rounded-full" />
                          <div className="absolute left-[11px] top-2 w-0.5 bg-brand-500 rounded-full h-[60%]" />

                          {VERTICAL_TIMELINE.map((step) => (
                            <div key={step.id} className={`relative ${step.status === 'upcoming' ? 'opacity-40' : ''}`}>
                              <div className={`absolute -left-9 w-5 h-5 rounded-full border-4 flex items-center justify-center bg-background ${
                                step.status === 'completed' ? 'border-brand-500 bg-brand-500' :
                                step.status === 'current' ? 'border-brand-500 animate-pulse' : 'border-muted'
                              }`}>
                                {step.status === 'completed' && <CheckCircle2 className="w-2.5 h-2.5 text-white" />}
                              </div>
                              <h4 className={`text-sm font-bold tracking-tight ${step.status === 'current' ? 'text-brand-600' : ''}`}>
                                {step.status === 'current' ? <span className="flex items-center gap-2">⏳ {step.title}</span> : step.title}
                              </h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{step.date}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Live Activity & Location */}
                  <div className="space-y-6">
                    <motion.div variants={item}>
                      <Card className="glass border-border/50">
                        <CardHeader className="border-b border-border/50 bg-muted/10 pb-3">
                          <CardTitle className="text-sm flex items-center gap-2">
                            <Activity className="w-4 h-4 text-blue-500" /> Live Activity Feed
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0 divide-y divide-border/50">
                          {LIVE_ACTIVITY.map((act, i) => (
                            <div key={i} className="p-4 hover:bg-muted/30 transition-colors">
                              <p className="text-sm font-medium">{act.action}</p>
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-xs text-muted-foreground">{act.time}</span>
                                <Badge variant="secondary" className="text-[10px] bg-muted">{act.user}</Badge>
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div variants={item}>
                      <Card className="glass border-border/50 overflow-hidden relative">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
                        <CardContent className="p-5 flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5 text-brand-600" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Complaint Location</p>
                            <p className="font-bold text-sm">{MOCK_TRACKING_DATA.location}</p>
                            <Button variant="link" className="h-auto p-0 text-xs text-brand-600 mt-1">View Mini Map</Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </div>

                {/* Evidence Section */}
                <motion.div variants={item}>
                  <Card className="glass border-border/50">
                    <CardHeader className="border-b border-border/50">
                      <CardTitle className="text-base flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-muted-foreground" /> Evidence Gallery
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2].map((i) => (
                          <div key={i} className="aspect-video rounded-xl bg-muted/40 border border-border/50 flex items-center justify-center group cursor-pointer relative overflow-hidden">
                            <ImageIcon className="w-8 h-8 text-muted-foreground/30 group-hover:scale-110 transition-transform" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Maximize2 className="w-5 h-5 text-white" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Comments & Updates */}
                <motion.div variants={item}>
                  <Card className="glass border-border/50">
                    <CardHeader className="border-b border-border/50">
                      <CardTitle className="text-base flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-muted-foreground" /> Communication
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center shrink-0 text-xs font-bold">ME</div>
                        <div className="bg-muted/30 p-3 rounded-2xl rounded-tl-none border border-border/50 text-sm">
                          Is there any update on this? The leak is getting worse.
                          <span className="block text-[10px] text-muted-foreground mt-2">Today, 8:00 AM</span>
                        </div>
                      </div>
                      <div className="flex gap-4 flex-row-reverse">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 text-xs font-bold">TM</div>
                        <div className="bg-blue-50 dark:bg-blue-900/10 p-3 rounded-2xl rounded-tr-none border border-blue-100 dark:border-blue-900/30 text-sm text-blue-900 dark:text-blue-100">
                          Hi, we have acquired the necessary parts and are currently on-site fixing the issue. Expect resolution within 2 hours.
                          <span className="block text-[10px] opacity-70 mt-2">Today, 8:15 AM</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-3 pt-4">
                        <Textarea placeholder="Type a reply..." className="min-h-[60px] resize-none bg-background/50 rounded-xl" />
                        <Button className="h-auto shrink-0 rounded-xl"><Send className="w-4 h-4" /></Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

              </div>

              {/* ── RIGHT COLUMN (Sidebar) ── */}
              <div className="space-y-6">
                
                {/* Quick Stats */}
                <motion.div variants={item}>
                  <Card className="glass border-border/50">
                    <CardHeader className="border-b border-border/50 bg-muted/10 pb-3">
                      <CardTitle className="text-sm">Quick Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 divide-y divide-border/50">
                      <div className="flex justify-between items-center p-4">
                        <span className="text-sm text-muted-foreground">Days Open</span>
                        <span className="font-bold">{MOCK_TRACKING_DATA.daysOpen} Day</span>
                      </div>
                      <div className="flex justify-between items-center p-4">
                        <span className="text-sm text-muted-foreground">Assigned Team</span>
                        <span className="font-bold text-sm">{MOCK_TRACKING_DATA.assignedTeam}</span>
                      </div>
                      <div className="flex justify-between items-center p-4">
                        <span className="text-sm text-muted-foreground">Supporters</span>
                        <Badge variant="secondary">{MOCK_TRACKING_DATA.supportersCount} Upvotes</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* AI Insights Panel */}
                <motion.div variants={item}>
                  <Card className="glass border-brand-500/20 bg-brand-50/30 dark:bg-brand-500/5 relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2 text-brand-700 dark:text-brand-400">
                        <Sparkles className="w-4 h-4" /> AI Insights
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 relative z-10">
                      <div className="text-sm bg-background/50 border border-border/50 p-3 rounded-xl leading-relaxed">
                        Based on similar complaints, resolution is expected within <span className="font-bold text-foreground">2 hours</span>.
                      </div>
                      <div className="text-sm bg-background/50 border border-border/50 p-3 rounded-xl leading-relaxed">
                        Complaint priority was <span className="font-bold text-orange-600">automatically increased</span> due to multiple reports in this zone.
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Escalation History */}
                <motion.div variants={item}>
                  <Card className="glass border-orange-500/20">
                    <CardHeader className="border-b border-border/50 bg-orange-50/30 dark:bg-orange-500/5 pb-3">
                      <CardTitle className="text-sm flex items-center gap-2 text-orange-700 dark:text-orange-400">
                        <ShieldAlert className="w-4 h-4" /> Escalation History
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="border-l-2 border-orange-200 dark:border-orange-900/50 pl-4 py-1 space-y-4">
                        <div className="relative">
                          <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-orange-500 ring-4 ring-orange-50 dark:ring-background" />
                          <p className="text-sm font-semibold">Escalated to Facilities Head</p>
                          <p className="text-xs text-muted-foreground mt-0.5">Reason: Severe water damage risk</p>
                          <p className="text-[10px] text-muted-foreground mt-1">18 Jun, 4:00 PM</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Related Complaints */}
                <motion.div variants={item}>
                  <Card className="glass border-border/50">
                    <CardHeader className="border-b border-border/50 bg-muted/10 pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-muted-foreground" /> Related Nearby Issues
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 divide-y divide-border/50">
                      {RELATED_COMPLAINTS.map((c, i) => (
                        <div key={i} className="p-4 hover:bg-muted/30 transition-colors cursor-pointer group">
                          <h4 className="text-sm font-semibold group-hover:text-brand-600 transition-colors">{c.title}</h4>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-muted-foreground">{c.location}</span>
                            <Badge variant="outline" className="text-[10px]">{c.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Quick inline component mock since Lucide Activity is already used
function Activity(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;
}

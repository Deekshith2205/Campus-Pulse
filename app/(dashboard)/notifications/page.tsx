"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Bell, CheckCircle2, Settings, Search, AlertTriangle, 
  MessageSquare, Calendar, Trash2, ArrowRight, Activity, 
  Sparkles, Zap, MapPin, Inbox, Check
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const SUMMARY_CARDS = [
  { title: "Total Notifications", value: 48, icon: Bell, color: "text-brand-500", bg: "bg-brand-500/10" },
  { title: "Unread Messages", value: 12, icon: Inbox, color: "text-blue-500", bg: "bg-blue-500/10" },
  { title: "Complaint Updates", value: 24, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { title: "Campus Alerts", value: 3, icon: AlertTriangle, color: "text-red-500", bg: "bg-red-500/10" },
];

const MOCK_NOTIFICATIONS = [
  { 
    id: 1, 
    type: "update",
    title: "Complaint Assigned", 
    desc: "Your complaint CMP-2026-002 has been assigned to the Electrical Department.",
    time: "2 minutes ago",
    unread: true,
    icon: CheckCircle2,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  { 
    id: 2, 
    type: "escalation",
    title: "Escalation Notice", 
    desc: "Complaint CMP-2026-004 has been escalated due to delayed response.",
    time: "45 minutes ago",
    unread: true,
    icon: AlertTriangle,
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  },
  { 
    id: 3, 
    type: "resolved",
    title: "Complaint Resolved", 
    desc: "Your complaint regarding Wi-Fi outage has been resolved.",
    time: "1 hour ago",
    unread: false,
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  { 
    id: 4, 
    type: "announcement",
    title: "Campus Announcement", 
    desc: "Library maintenance scheduled for tomorrow from 9 AM to 2 PM.",
    time: "Yesterday",
    unread: false,
    icon: Calendar,
    color: "text-brand-500",
    bg: "bg-brand-500/10"
  },
  { 
    id: 5, 
    type: "ai",
    title: "AI Suggestion", 
    desc: "Similar complaints to CMP-2026-008 have been resolved on average within 12 hours.",
    time: "2 days ago",
    unread: false,
    icon: Sparkles,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
];

const TIMELINE = [
  { time: "10:30 AM", title: "Complaint Submitted", desc: "CMP-2026-015 logged by system" },
  { time: "11:15 AM", title: "Assigned to Maintenance Team", desc: "Plumbing squad notified" },
  { time: "01:45 PM", title: "Inspection Completed", desc: "Status updated to verification" },
];

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === "unread" && !n.unread) return false;
    if (activeTab === "escalations" && n.type !== "escalation") return false;
    if (activeTab === "announcements" && n.type !== "announcement") return false;
    if (search && !n.title.toLowerCase().includes(search.toLowerCase()) && !n.desc.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
  const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 pb-20">
      
      {/* ── HEADER SECTION ── */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <PageHeader 
          title="Notifications & Activity" 
          description="Stay updated with complaint progress, escalations and campus announcements." 
        />
        <div className="flex items-center gap-3 shrink-0">
          <Button variant="outline" onClick={markAllAsRead} className="h-10 text-brand-600 border-brand-200 hover:bg-brand-50">
            <Check className="w-4 h-4 mr-2" /> Mark All Read
          </Button>
          <Button variant="outline" size="icon" className="h-10 w-10">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* ── SUMMARY CARDS ── */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY_CARDS.map((card, i) => (
          <Card key={i} className="glass border-border/50 hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${card.bg} ${card.color} flex items-center justify-center shrink-0`}>
                <card.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-3xl font-black">{card.value}</p>
                <p className="text-[10px] uppercase font-bold text-muted-foreground">{card.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* ── MAIN LAYOUT ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* ── LEFT SIDE (70% - Notification Feed) ── */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          
          {/* Filters & Search */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full overflow-x-auto custom-scrollbar">
                  <TabsList className="bg-transparent h-auto p-0 flex flex-nowrap w-max">
                    <TabsTrigger value="all" className="data-[state=active]:bg-muted/50 rounded-lg px-4 py-2">All</TabsTrigger>
                    <TabsTrigger value="unread" className="data-[state=active]:bg-muted/50 rounded-lg px-4 py-2">Unread</TabsTrigger>
                    <TabsTrigger value="escalations" className="data-[state=active]:bg-muted/50 rounded-lg px-4 py-2">Escalations</TabsTrigger>
                    <TabsTrigger value="announcements" className="data-[state=active]:bg-muted/50 rounded-lg px-4 py-2">Announcements</TabsTrigger>
                  </TabsList>
                </Tabs>
                <div className="relative w-full sm:w-[250px] shrink-0">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search notifications..." 
                    value={search} onChange={e => setSearch(e.target.value)}
                    className="pl-9 h-10 bg-background/50 border-border/50 w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Feed */}
          <motion.div variants={item}>
            <Card className="glass border-border/50 flex-1 min-h-[500px]">
              <CardContent className="p-0">
                <AnimatePresence mode="popLayout">
                  {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((notification, i) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={notification.id}
                        className={`group relative p-5 border-b border-border/50 hover:bg-muted/30 transition-colors flex gap-4 ${
                          notification.unread ? 'bg-brand-50/10 dark:bg-brand-500/5' : ''
                        }`}
                      >
                        {notification.unread && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500" />
                        )}
                        
                        <div className={`w-10 h-10 rounded-full ${notification.bg} ${notification.color} flex items-center justify-center shrink-0`}>
                          <notification.icon className="w-5 h-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="font-semibold text-sm flex items-center gap-2">
                              {notification.title}
                              {notification.unread && <span className="w-2 h-2 rounded-full bg-brand-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />}
                            </h4>
                            <span className="text-[10px] text-muted-foreground whitespace-nowrap">{notification.time}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                            {notification.desc}
                          </p>
                          <div className="flex items-center gap-4 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="link" className="h-auto p-0 text-xs text-brand-600">View Details</Button>
                            {notification.unread && (
                              <Button variant="link" className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground" onClick={() => markAsRead(notification.id)}>
                                Mark as read
                              </Button>
                            )}
                          </div>
                        </div>

                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-start">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10" onClick={() => deleteNotification(notification.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-[500px] text-center p-6">
                      <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                        <Bell className="w-10 h-10 text-muted-foreground/30" />
                      </div>
                      <h3 className="text-lg font-bold">No notifications yet</h3>
                      <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                        You'll receive complaint updates and campus announcements here. You're all caught up!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="border-b border-border/50 bg-muted/10">
                <CardTitle className="text-base flex items-center gap-2">
                  <Activity className="w-4 h-4 text-brand-500" /> Recent Activity Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative pl-6 space-y-6">
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border rounded-full" />
                  {TIMELINE.map((step, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-9 w-5 h-5 rounded-full border-4 border-background bg-muted z-10" />
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <span className="text-xs font-mono text-muted-foreground shrink-0 w-20">{step.time}</span>
                        <div>
                          <h4 className="text-sm font-semibold">{step.title}</h4>
                          <p className="text-xs text-muted-foreground">{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>

        {/* ── RIGHT SIDE (30% - Insights Panel) ── */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Widget 1: Activity Summary */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Today's Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0"><CheckCircle2 className="w-4 h-4" /></div>
                    <p className="text-sm"><span className="font-bold">5</span> complaint updates</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0"><AlertTriangle className="w-4 h-4" /></div>
                    <p className="text-sm"><span className="font-bold">2</span> escalations</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0"><Zap className="w-4 h-4" /></div>
                    <p className="text-sm"><span className="font-bold">3</span> resolved issues</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Widget 2: Resolution Tracker */}
          <motion.div variants={item}>
            <Card className="glass border-border/50 overflow-hidden relative">
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-brand-500/5 blur-2xl" />
              <CardHeader className="pb-0">
                <CardTitle className="text-sm">Resolution Tracker</CardTitle>
              </CardHeader>
              <CardContent className="p-6 flex flex-col items-center justify-center relative z-10">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" className="text-muted opacity-20" />
                    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" fill="none" strokeDasharray="251.2" strokeDashoffset={251.2 - (251.2 * 75) / 100} strokeLinecap="round" className="text-brand-500 transition-all duration-1000" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-brand-600 dark:text-brand-400">75%</span>
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">Resolved</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Widget 3: AI Insights */}
          <motion.div variants={item}>
            <Card className="glass border-brand-500/20 bg-brand-50/30 dark:bg-brand-500/5">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2 text-brand-700 dark:text-brand-400">
                  <Sparkles className="w-4 h-4" /> AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm bg-background/50 border border-border/50 p-3 rounded-xl leading-relaxed">
                  Your complaint has a <span className="font-bold text-foreground">92% chance</span> of being resolved within 24 hours.
                </div>
                <div className="text-sm bg-background/50 border border-border/50 p-3 rounded-xl leading-relaxed">
                  <span className="font-bold text-foreground">3 other students</span> from Hostel A reported similar issues recently.
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Widget 4: Upcoming Events */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="pb-3 border-b border-border/50 bg-muted/10">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" /> Upcoming Campus Events
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-border/50">
                <div className="p-4 hover:bg-muted/30 transition-colors">
                  <h4 className="text-sm font-semibold">Fire Drill Schedule</h4>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> All Hostels</p>
                  <p className="text-[10px] uppercase font-bold text-orange-500 mt-2">Tomorrow • 10:00 AM</p>
                </div>
                <div className="p-4 hover:bg-muted/30 transition-colors">
                  <h4 className="text-sm font-semibold">Network Downtime</h4>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> Science Block</p>
                  <p className="text-[10px] uppercase font-bold text-brand-500 mt-2">Friday • 02:00 AM</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}

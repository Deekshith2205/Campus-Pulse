"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  User, Mail, Phone, MapPin, Building, Calendar, 
  Award, Star, ShieldCheck, Zap, Clock, CheckCircle2,
  TrendingUp, FileText, Settings, Camera, Flame
} from "lucide-react";

// ── Mock Data ──────────────────────────────────────────────────────────────────
const USER_PROFILE = {
  name: "Alex Johnson",
  role: "Student Representative",
  department: "Computer Science",
  email: "alex.j@university.edu",
  phone: "+1 (555) 123-4567",
  joinDate: "September 2024",
  score: 840,
  level: 12,
  nextLevelScore: 1000
};

const STATS = [
  { label: "Reported Issues", value: 24, icon: FileText, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Resolved", value: 18, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { label: "In Progress", value: 4, icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
  { label: "Upvotes Earned", value: 156, icon: TrendingUp, color: "text-brand-500", bg: "bg-brand-500/10" },
];

const BADGES = [
  { title: "Active Reporter", description: "Reported 20+ valid campus issues", icon: Zap, active: true, color: "from-yellow-400 to-orange-500" },
  { title: "Problem Solver", description: "Helped resolve 10+ critical issues", icon: ShieldCheck, active: true, color: "from-emerald-400 to-teal-500" },
  { title: "Community Contributor", description: "Earned 100+ upvotes from peers", icon: Star, active: true, color: "from-blue-400 to-indigo-500" },
  { title: "Campus Guardian", description: "Maintained a 100% accuracy score", icon: Flame, active: false, color: "from-slate-400 to-slate-500" },
];

const ACTIVITY_TIMELINE = [
  { id: 1, action: "Earned 'Problem Solver' Badge", type: "achievement", time: "2 days ago", icon: Award, color: "text-yellow-500", bg: "bg-yellow-500/10" },
  { id: 2, action: "Reported: Water leak in Library", type: "complaint", time: "1 week ago", icon: FileText, color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: 3, action: "Issue Resolved: Broken Projector", type: "resolution", time: "2 weeks ago", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { id: 4, action: "Upvoted: Wi-Fi outage in Block B", type: "interaction", time: "3 weeks ago", icon: TrendingUp, color: "text-brand-500", bg: "bg-brand-500/10" },
];

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-[1600px] mx-auto space-y-6 pb-20">
      <motion.div variants={item}>
        <PageHeader 
          title="User Profile" 
          description="Manage your personal information and track your campus contributions." 
        />
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* ── LEFT COLUMN ── */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Profile Identity Card */}
          <motion.div variants={item}>
            <Card className="glass border-border/50 relative overflow-hidden text-center sm:text-left">
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-r from-brand-600 to-brand-400" />
              <CardContent className="pt-16 pb-6 px-6 relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="relative group">
                  <div className="w-28 h-28 rounded-full border-4 border-background bg-muted flex items-center justify-center overflow-hidden shadow-xl">
                    <User className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex-1 mt-2">
                  <h2 className="text-2xl font-bold tracking-tight">{USER_PROFILE.name}</h2>
                  <p className="text-brand-600 dark:text-brand-400 font-medium">{USER_PROFILE.role}</p>
                  <div className="flex flex-col gap-2 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 justify-center sm:justify-start">
                      <Building className="w-4 h-4 shrink-0" /> {USER_PROFILE.department}
                    </div>
                    <div className="flex items-center gap-2 justify-center sm:justify-start">
                      <Mail className="w-4 h-4 shrink-0" /> {USER_PROFILE.email}
                    </div>
                    <div className="flex items-center gap-2 justify-center sm:justify-start">
                      <Phone className="w-4 h-4 shrink-0" /> {USER_PROFILE.phone}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Campus Contribution Score */}
          <motion.div variants={item}>
            <Card className="glass border-border/50 border-t-4 border-t-brand-500">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Flame className="w-5 h-5 text-brand-500" /> Contribution Score
                </CardTitle>
                <CardDescription>Your impact on campus improvement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-4xl font-black text-brand-600 dark:text-brand-400">{USER_PROFILE.score}</p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-1">Level {USER_PROFILE.level}</p>
                  </div>
                  <Badge variant="outline" className="bg-brand-50 text-brand-700 border-brand-200">Top 5%</Badge>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress to Level {USER_PROFILE.level + 1}</span>
                    <span>{USER_PROFILE.score} / {USER_PROFILE.nextLevelScore} XP</span>
                  </div>
                  <Progress value={(USER_PROFILE.score / USER_PROFILE.nextLevelScore) * 100} className="h-2 bg-muted/50" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div variants={item} className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <Card key={i} className="glass border-border/50 hover:shadow-md transition-shadow">
                <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                  <div className={`w-10 h-10 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-[10px] uppercase font-semibold text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Achievements & Badges */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="border-b border-border/50 bg-muted/10">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="w-5 h-5 text-brand-500" /> Achievements & Badges
                  </CardTitle>
                  <Button variant="ghost" size="sm" className="text-brand-600 h-8">View All</Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BADGES.map((badge, i) => (
                    <div key={i} className={`relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 ${
                      badge.active 
                        ? "bg-card border-border hover:border-brand-500/50 hover:shadow-lg hover:shadow-brand-500/5" 
                        : "bg-muted/30 border-dashed border-border/40 opacity-70 grayscale"
                    }`}>
                      {badge.active && (
                        <div className={`absolute -right-4 -top-4 w-16 h-16 bg-gradient-to-br ${badge.color} rounded-full blur-2xl opacity-20`} />
                      )}
                      <div className="flex items-start gap-4 relative z-10">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-inner ${
                          badge.active ? `bg-gradient-to-br ${badge.color} text-white` : "bg-muted text-muted-foreground"
                        }`}>
                          <badge.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm mb-1">{badge.title}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{badge.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div variants={item}>
            <Card className="glass border-border/50">
              <CardHeader className="border-b border-border/50 bg-muted/10">
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="w-5 h-5 text-brand-500" /> Activity Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="relative pl-6 space-y-8">
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-border rounded-full" />
                  
                  {ACTIVITY_TIMELINE.map((activity, i) => (
                    <div key={activity.id} className="relative group">
                      <div className={`absolute -left-9 w-6 h-6 rounded-full border-4 border-background ${activity.bg} ${activity.color} flex items-center justify-center z-10 shadow-sm group-hover:scale-110 transition-transform`}>
                        <activity.icon className="w-3 h-3" />
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                        <div>
                          <p className="text-sm font-semibold">{activity.action}</p>
                          <Badge variant="outline" className="mt-2 text-[10px] uppercase bg-muted/30">{activity.type}</Badge>
                        </div>
                        <span className="text-xs text-muted-foreground shrink-0">{activity.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <Button variant="outline" className="rounded-xl w-full sm:w-auto">Load More Activity</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
